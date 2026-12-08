import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { keyframes } from "@mui/system";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { projects } from "../data/content";
import { palette } from "../theme/theme";
import TechChip from "./TechChip";

const PROJECT_BACKGROUND_URL = `${import.meta.env.BASE_URL}hero.png`;

const nextPage = keyframes`
  from { opacity: 0.4; transform: translateY(26px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const previousPage = keyframes`
  from { opacity: 0.4; transform: translateY(-26px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const frostedPulse = keyframes`
  0%, 100% {
    opacity: 0.72;
  }
  50% {
    opacity: 0.92;
  }
`;

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [direction, setDirection] = useState<"next" | "previous">("next");
  const [isDragging, setIsDragging] = useState(false);
  const [isMouseHovered, setIsMouseHovered] = useState(false);
  const [isPointerHeld, setIsPointerHeld] = useState(false);
  const [isCardScrolling, setIsCardScrolling] = useState(false);
  const isPausedRef = useRef(false);
  const scrollPauseTimerRef = useRef<number | null>(null);
  const scrollPauseActiveRef = useRef(false);

  const dragRef = useRef({
    active: false,
    startY: 0,
    startTime: 0,
    lastY: 0,
    lastTime: 0,
  });

  const activeProject = projects[activeIndex];
  const isCardPaused = isMouseHovered || isPointerHeld || isCardScrolling;

  useEffect(() => {
    isPausedRef.current = isCardPaused;
  }, [isCardPaused]);

  const pauseWhileScrolling = (duration = 1800) => {
    scrollPauseActiveRef.current = true;
    setIsCardScrolling(true);

    if (scrollPauseTimerRef.current !== null) {
      window.clearTimeout(scrollPauseTimerRef.current);
      scrollPauseActiveRef.current = false;
    }

    scrollPauseTimerRef.current = window.setTimeout(() => {
      scrollPauseActiveRef.current = false;
      setIsCardScrolling(false);
      scrollPauseTimerRef.current = null;
    }, duration);
  };

  useEffect(() => {
    if (isCardPaused) {
      return;
    }

    const autoAdvanceTimer = window.setInterval(() => {
      if (isPausedRef.current) {
        return;
      }
      setDirection("next");
      setDragOffset(0);
      setActiveIndex((currentIndex) => (currentIndex + 1) % projects.length);
    }, 8000);

    return () => window.clearInterval(autoAdvanceTimer);
  }, [isCardPaused]);

  useEffect(() => {
    return () => {
      if (scrollPauseTimerRef.current !== null) {
        window.clearTimeout(scrollPauseTimerRef.current);
      }
    };
  }, []);

  const moveToPage = (nextDirection: "next" | "previous") => {
    setDirection(nextDirection);
    setDragOffset(0);

    setActiveIndex((currentIndex) => {
      if (nextDirection === "next") {
        return (currentIndex + 1) % projects.length;
      }

      return (currentIndex - 1 + projects.length) % projects.length;
    });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsPointerHeld(true);
    dragRef.current = {
      active: true,
      startY: event.clientY,
      startTime: event.timeStamp,
      lastY: event.clientY,
      lastTime: event.timeStamp,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) {
      return;
    }

    const offset = event.clientY - dragRef.current.startY;
    setDragOffset(Math.max(-220, Math.min(220, offset)));
    dragRef.current.lastY = event.clientY;
    dragRef.current.lastTime = event.timeStamp;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) {
      return;
    }

    const finalOffset = event.clientY - dragRef.current.startY;
    const elapsed = Math.max(event.timeStamp - dragRef.current.startTime, 1);
    const velocity = finalOffset / elapsed;
    const shouldChangePage =
      Math.abs(finalOffset) > 72 ||
      (Math.abs(finalOffset) > 28 && Math.abs(velocity) > 0.55);

    dragRef.current.active = false;
    setIsDragging(false);
    setIsPointerHeld(false);

    if (scrollPauseActiveRef.current) {
      setDragOffset(0);
      return;
    }

    if (shouldChangePage) {
      moveToPage(finalOffset < 0 ? "next" : "previous");
      return;
    }

    setDragOffset(0);
  };

  const handlePointerCancel = () => {
    dragRef.current.active = false;
    setIsDragging(false);
    setIsPointerHeld(false);
    setDragOffset(0);
  };

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "background.default",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Stack alignItems="center" textAlign="center" spacing={1} mb={{ xs: 4, md: 6 }}>
          <Typography variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" } }}>
            Portfolio &amp; Previous Projects
          </Typography>
          <Typography variant="body1" color="text.secondary" maxWidth={560}>
            A selection of production-ready software across mobile, web, backend,
            financial workflows and logistics.
          </Typography>
        </Stack>

        <Box
          sx={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 64px" },
            gap: { xs: 2, md: 2.5 },
            alignItems: "center",
          }}
        >
          <Box
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onMouseEnter={() => setIsMouseHovered(true)}
            onMouseLeave={() => setIsMouseHovered(false)}
            sx={{
              position: "relative",
              width: "100%",
              height: { xs: "min(72vh, 680px)", sm: "680px", md: "760px" },
              minHeight: { xs: 560, sm: 680 },
              borderRadius: { xs: 4, md: 5 },
              overflow: "hidden",
              cursor: isDragging ? "grabbing" : "grab",
              touchAction: "pan-x",
              userSelect: "none",
              transform: `translateY(${dragOffset}px)`,
              transition: isDragging
                ? "none"
                : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
              backgroundImage:
                `radial-gradient(circle at 18% 20%, ${palette.maroonTint24}, ${palette.transparent} 30%), radial-gradient(circle at 82% 78%, ${palette.navyTint38}, ${palette.transparent} 34%), url(${PROJECT_BACKGROUND_URL})`,
              backgroundSize: "70% 70%, 75% 75%, cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              boxShadow: `0 28px 80px ${palette.navyShadow18}`,
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                zIndex: 1,
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                backgroundImage:
                  `linear-gradient(180deg, ${palette.backgroundTint20}, ${palette.navyTint32}), radial-gradient(circle at 18% 20%, ${palette.maroonTint24}, ${palette.transparent} 30%), radial-gradient(circle at 82% 78%, ${palette.navyTint38}, ${palette.transparent} 34%)`,
                backgroundSize: "cover, 70% 70%, 75% 75%",
                backgroundPosition: "center, 18% 20%, 82% 78%",
                backgroundRepeat: "no-repeat",
                animation: `${frostedPulse} 8s ease-in-out infinite`,
              },
            }}
          >
            <Box
              sx={{
                position: "relative",
                  zIndex: 2,
                height: "100%",
                display: "grid",
                placeItems: "center",
                p: { xs: 2.5, sm: 4, md: 6 },
              }}
            >
              <Paper
                key={`${activeIndex}-${direction}`}
                elevation={0}
                onWheel={() => pauseWhileScrolling(2400)}
                onScroll={() => pauseWhileScrolling(2400)}
                onTouchStart={() => pauseWhileScrolling(2500)}
                onTouchMove={() => pauseWhileScrolling(2500)}
                onTouchEnd={() => pauseWhileScrolling(2500)}
                sx={{
                  width: "min(720px, 88%)",
                  maxHeight: "90%",
                  overflowY: "auto",
                  borderRadius: { xs: 3, md: 4 },
                  bgcolor: palette.surfaceTint94,
                  border: `1px solid ${palette.surfaceTint72}`,
                  boxShadow: `0 18px 50px ${palette.navyShadow18}`,
                  p: { xs: 3, sm: 4, md: 5 },
                  color: "text.primary",
                  textAlign: "left",
                  scrollbarWidth: "none",
                  animation: `${direction === "next" ? nextPage : previousPage} 420ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  "&::-webkit-scrollbar": {
                    display: "none",
                  },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={2}
                  mb={2.5}
                >
                  <Chip
                    label={activeProject.number}
                    size="small"
                    color="primary"
                    sx={{ fontWeight: 800, minWidth: 44 }}
                  />

                  <Typography variant="caption" color="text.secondary" fontWeight={700}>
                    {activeIndex + 1} / {projects.length}
                  </Typography>
                </Stack>

                <Typography
                  variant="h3"
                  sx={{
                    fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.75rem" },
                    lineHeight: 1.08,
                    mb: 1,
                  }}
                >
                  {activeProject.title}
                </Typography>

                <Typography
                  variant="subtitle2"
                  color="primary.main"
                  fontWeight={700}
                  mb={2}
                >
                  {activeProject.category}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    lineHeight: 1.75,
                    mb: 1.5,
                    fontSize: { xs: "0.95rem", md: "1.05rem" },
                  }}
                >
                  {activeProject.description}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ lineHeight: 1.7, mb: 3 }}
                >
                  {activeProject.overview}
                </Typography>

                <Typography variant="subtitle1" fontWeight={800} mb={1}>
                  {activeProject.highlightsLabel}
                </Typography>
                <Stack spacing={0.65} mb={3}>
                  {activeProject.highlights.map((highlight) => (
                    <Stack
                      key={highlight}
                      direction="row"
                      spacing={1}
                      alignItems="flex-start"
                    >
                      <FiberManualRecordIcon
                        sx={{
                          fontSize: 7,
                          color: "primary.main",
                          mt: "0.65em",
                        }}
                      />
                      <Typography variant="body2" color="text.secondary" lineHeight={1.65}>
                        {highlight}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>

                <Typography variant="subtitle1" fontWeight={800} mb={1}>
                  {activeProject.contributionLabel}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ lineHeight: 1.7, mb: 1.5 }}
                >
                  {activeProject.contribution}
                </Typography>
                <Stack spacing={0.65} mb={3}>
                  {activeProject.contributionHighlights.map((contribution) => (
                    <Stack
                      key={contribution}
                      direction="row"
                      spacing={1}
                      alignItems="flex-start"
                    >
                      <FiberManualRecordIcon
                        sx={{
                          fontSize: 7,
                          color: "primary.main",
                          mt: "0.65em",
                        }}
                      />
                      <Typography variant="body2" color="text.secondary" lineHeight={1.65}>
                        {contribution}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>

                {activeProject.impact && activeProject.impactLabel && (
                  <Box mb={3}>
                    <Typography variant="subtitle1" fontWeight={800} mb={1}>
                      {activeProject.impactLabel}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                      {activeProject.impact}
                    </Typography>
                  </Box>
                )}

                <Typography variant="subtitle2" fontWeight={800} mb={1}>
                  Technologies
                </Typography>
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                  {activeProject.tags.map((tag) => (
                    <TechChip key={tag} label={tag} />
                  ))}
                </Stack>
              </Paper>
            </Box>
          </Box>

          <Stack
            direction={{ xs: "row", md: "column" }}
            spacing={1.5}
            alignItems="center"
            justifyContent={{ xs: "center", md: "flex-start" }}
          >
            <Stack
              direction={{ xs: "row", md: "column" }}
              spacing={0.75}
              alignItems="center"
              justifyContent="center"
            >
              {projects.map((project, index) => (
                <Box
                  component="button"
                  key={project.title}
                  type="button"
                  aria-label={`Go to project ${index + 1}`}
                  aria-current={index === activeIndex ? "page" : undefined}
                  onClick={() => {
                    if (index === activeIndex) {
                      return;
                    }
                    setDirection(index > activeIndex ? "next" : "previous");
                    setDragOffset(0);
                    setActiveIndex(index);
                  }}
                  sx={{
                    width: index === activeIndex ? 10 : 8,
                    height: index === activeIndex ? 10 : 8,
                    p: 0,
                    border: 0,
                    borderRadius: "50%",
                    cursor: "pointer",
                    bgcolor:
                      index === activeIndex ? "primary.main" : palette.navyTint22,
                    transition: "all 180ms ease",
                  }}
                />
              ))}
            </Stack>

            <IconButton
              aria-label="Next project"
              onClick={() => moveToPage("next")}
              sx={{
                width: 56,
                height: 56,
                bgcolor: "primary.main",
                color: palette.surface,
                boxShadow: `0 12px 32px ${palette.maroonTint28}`,
                "&:hover": {
                  bgcolor: "primary.dark",
                  transform: "translateY(-2px)",
                },
                transition: "transform 180ms ease, background-color 180ms ease",
              }}
            >
              <ArrowDownwardIcon />
            </IconButton>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
