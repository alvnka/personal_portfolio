import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { keyframes } from "@mui/system";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import SchoolIcon from "@mui/icons-material/School";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import { techStack, certifications, education } from "../data/content";
import TechChip from "./TechChip";
import { palette } from "../theme/theme";
import abstractBackgroundUrl from "../assets/abstract-background.jpg";

const expertiseReveal = keyframes`
  from { opacity: 0.25; transform: translateX(24px); }
  to { opacity: 1; transform: translateX(0); }
`;

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [isMouseHovered, setIsMouseHovered] = useState(false);
  const [isTouchHeld, setIsTouchHeld] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const isPausedRef = useRef(false);

  const expertiseCategories = [
    { title: "System Development Tools", items: techStack.development },
    { title: "Hosting Tools", items: techStack.hosting },
    { title: "DB Tools", items: techStack.databases },
    { title: "Storage Tools", items: techStack.storage },
    { title: "Payment Integrations", items: techStack.payments },
  ];

  const moveCategory = (direction: "previous" | "next") => {
    setActiveCategory((current) => {
      if (direction === "next") {
        return (current + 1) % expertiseCategories.length;
      }
      return (current - 1 + expertiseCategories.length) % expertiseCategories.length;
    });
  };

  const isCarouselPaused = isMouseHovered || isTouchHeld;

  useEffect(() => {
    isPausedRef.current = isCarouselPaused;
  }, [isCarouselPaused]);

  useEffect(() => {
    if (isCarouselPaused) {
      return;
    }

    const autoAdvanceTimer = window.setInterval(() => {
      if (isPausedRef.current) {
        return;
      }
      setActiveCategory((current) => (current + 1) % expertiseCategories.length);
    }, 8000);

    return () => window.clearInterval(autoAdvanceTimer);
  }, [isCarouselPaused, expertiseCategories.length]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartX.current = event.clientX;
    setIsTouchHeld(true);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) {
      setIsTouchHeld(false);
      return;
    }

    const dragDistance = event.clientX - dragStartX.current;
    dragStartX.current = null;
    setIsTouchHeld(false);

    if (Math.abs(dragDistance) < 48) {
      return;
    }

    moveCategory(dragDistance < 0 ? "next" : "previous");
  };

  const activeExpertise = expertiseCategories[activeCategory];

  return (
    <Box id="skills" component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.default" }}>
      <Container maxWidth="lg">
        {/* Detailed tech stack */}
        <Stack spacing={1} alignItems="center" textAlign="center" mb={4}>
          <Typography variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" } }}>
            Technical Expertise
          </Typography>
          <Typography variant="body1" color="text.secondary">
            A comprehensive overview of my technical stack, certifications, and academic background.
          </Typography>
        </Stack>

        <Box mb={8}>
          <Box
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              dragStartX.current = null;
              setIsTouchHeld(false);
            }}
            onMouseEnter={() => setIsMouseHovered(true)}
            onMouseLeave={() => setIsMouseHovered(false)}
            sx={{
              touchAction: "pan-y",
              userSelect: "none",
            }}
          >
            <Paper
              variant="outlined"
              sx={{
                minHeight: { xs: 300, sm: 330 },
                height: { xs: 300, sm: 330 },
                p: { xs: 3, sm: 4 },
                borderRadius: 4,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                overflow: "hidden",
                backgroundImage:
                  `linear-gradient(135deg, ${palette.navyTint22}, ${palette.maroonTint08}), url(${abstractBackgroundUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                border: `1px solid ${palette.surfaceTint72}`,
                boxShadow: `0 18px 50px ${palette.navyShadow18}`,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  zIndex: 0,
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  background:
                    `linear-gradient(135deg, ${palette.backgroundTint20}, ${palette.navyTint22})`,
                },
              }}
            >
              <Box
                key={activeExpertise.title}
                sx={{
                  position: "relative",
                  zIndex: 1,
                  width: { xs: "100%", sm: "min(760px, 88%)" },
                  p: { xs: 2.5, sm: 3.5 },
                  borderRadius: 3,
                  bgcolor: palette.surfaceTint94,
                  border: `1px solid ${palette.surfaceTint72}`,
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  boxShadow: `0 16px 40px ${palette.navyShadow18}`,
                  animation: `${expertiseReveal} 320ms ease-out`,
                }}
              >
                <Typography variant="h5" fontWeight={800} mb={3}>
                  {activeExpertise.title}
                </Typography>
                <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  flexWrap="wrap"
                  justifyContent="center"
                  maxWidth={760}
                >
                  {activeExpertise.items.map((item) => (
                    <TechChip key={item} label={item} size="medium" />
                  ))}
                </Stack>
              </Box>
            </Paper>
          </Box>

          <Stack
            direction="row"
            alignItems="center"
            justifyContent="center"
            spacing={2}
            mt={2.5}
          >
            <IconButton
              aria-label="Previous expertise category"
              onClick={() => moveCategory("previous")}
              sx={{
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <ArrowBackIcon />
            </IconButton>

            <Stack direction="row" spacing={1} alignItems="center">
              {expertiseCategories.map((category, index) => (
                <Box
                  component="button"
                  type="button"
                  key={category.title}
                  aria-label={`Show ${category.title}`}
                  aria-current={index === activeCategory ? "page" : undefined}
                  onClick={() => setActiveCategory(index)}
                  sx={{
                    width: index === activeCategory ? 12 : 8,
                    height: index === activeCategory ? 12 : 8,
                    p: 0,
                    border: 0,
                    borderRadius: "50%",
                    cursor: "pointer",
                    bgcolor:
                      index === activeCategory ? "primary.main" : palette.navyTint22,
                    transition: "all 180ms ease",
                  }}
                />
              ))}
            </Stack>

            <IconButton
              aria-label="Next expertise category"
              onClick={() => moveCategory("next")}
              sx={{
                bgcolor: "primary.main",
                color: palette.surface,
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              <ArrowForwardIcon />
            </IconButton>
          </Stack>
        </Box>

        {/* Education & Certifications */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={1} alignItems="center" mb={3}>
              <SchoolIcon color="primary" />
              <Typography variant="h5" fontWeight={700}>
                Education
              </Typography>
            </Stack>
            <Stack spacing={3}>
              {education.map((ed) => (
                <Box key={ed.title} sx={{ pl: 2, borderLeft: "2px solid", borderColor: "primary.main" }}>
                  <Typography variant="caption" color="primary.main" fontWeight={700}>
                    {ed.period}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {ed.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {ed.institution}
                  </Typography>
                  {ed.description && (
                    <Typography variant="body2" color="text.secondary">
                      {ed.description}
                    </Typography>
                  )}
                </Box>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={1} alignItems="center" mb={3}>
              <WorkspacePremiumIcon color="primary" />
              <Typography variant="h5" fontWeight={700}>
                Certifications
              </Typography>
            </Stack>
            <Stack spacing={2}>
              {certifications.map((cert) => (
                <Paper key={cert.title} variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {cert.title}
                  </Typography>
                  <Typography variant="body2" color="primary.main" fontWeight={600}>
                    {cert.issuer} · {cert.date}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mt={0.5}>
                    {cert.description}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
