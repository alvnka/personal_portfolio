import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { keyframes } from "@mui/system";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { experience } from "../data/content";
import { palette } from "../theme/theme";
import TechChip from "./TechChip";

const currentRolePulse = keyframes`
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 ${palette.availabilityGreenBright};
  }
  50% {
    transform: scale(1.12);
    box-shadow: 0 0 0 7px ${palette.availabilityGreenTint};
  }
`;

export default function Experience() {
  return (
    <Box id="experience" component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
      <Container maxWidth="lg">
        <Typography variant="overline" color="primary.main" fontWeight={700} letterSpacing={2}>
          CAREER JOURNEY
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" }, mb: 2 }}>
          Professional Experience
        </Typography>
        <Typography variant="body1" color="text.secondary" maxWidth={620} mb={6}>
          Bridging the gap between high-level product strategy and low-level architectural
          execution, with hands-on contributions to full-stack systems and ML research.
        </Typography>

        <Stack spacing={4} sx={{ position: "relative" }}>
          <Box
            sx={{
              position: "absolute",
              left: { xs: 10, md: 196 },
              top: 12,
              bottom: 12,
              width: 2,
              bgcolor: "divider",
              display: { xs: "none", sm: "block" },
            }}
          />

          {experience.map((job, idx) => (
            <Box
              key={job.role}
              sx={{
                position: "relative",
                pl: { xs: 4, md: 0 },
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "164px 64px 1fr" },
                alignItems: "start",
                columnGap: { md: 0 },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 4, md: 190 },
                  top: 8,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  bgcolor: idx === 0 ? palette.availabilityGreenBright : "primary.main",
                  border: "3px solid",
                  borderColor: "background.paper",
                  boxShadow: 1,
                  animation: idx === 0
                    ? `${currentRolePulse} 1.8s ease-in-out infinite`
                    : "none",
                  display: { xs: "none", sm: "block" },
                  zIndex: 1,
                }}
              />
              <Box sx={{ pt: 0.25, pr: { md: 2 }, mb: { xs: 2, md: 0 } }}>
                <Chip
                  label={job.period}
                  size="small"
                  sx={{
                    bgcolor: palette.maroonTint08,
                    color: "primary.main",
                    fontWeight: 700,
                  }}
                />
                <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                  {idx === 0 ? "Current role" : "Previous role"}
                </Typography>
              </Box>

              <Box sx={{ display: { xs: "none", md: "block" } }} />

              <Box>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                  <Typography variant="h5" fontWeight={800} mb={0.5}>
                    {job.role}
                  </Typography>
                  <Typography variant="subtitle1" color="primary.main" fontWeight={700} mb={2}>
                    {job.company}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontStyle="italic" mb={1.5}>
                    {job.summary}
                  </Typography>
                  <List dense disablePadding>
                    {job.bullets.map((bullet) => (
                      <ListItem key={bullet} disableGutters sx={{ alignItems: "flex-start", py: 0.4 }}>
                        <ListItemIcon sx={{ minWidth: 24, mt: 0.7 }}>
                          <FiberManualRecordIcon sx={{ fontSize: 7, color: "primary.main" }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={bullet}
                          primaryTypographyProps={{ variant: "body2", color: "text.secondary" }}
                        />
                      </ListItem>
                    ))}
                  </List>
                  <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" mt={2}>
                    {job.tags.map((tag) => (
                      <TechChip key={tag} label={tag} />
                    ))}
                  </Stack>
                </Paper>
              </Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
