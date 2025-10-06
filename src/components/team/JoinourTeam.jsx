import React from "react";
import {
  Box,
  Container,
  Stack,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Divider,
} from "@mui/material";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { motion } from "framer-motion";

const ease = [0.2, 0.65, 0.3, 0.9];
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const stagger = {
  hidden: { opacity: 1 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const JOBS = [
  {
    id: 1,
    title: "Litigation Associate",
    tag: "Full-time",
    summary: "3–5 years experience required",
    posted: "Posted 2 weeks ago",
  },
  {
    id: 2,
    title: "Corporate Law Paralegal",
    tag: "Full-time",
    summary: "2+ years experience preferred",
    posted: "Posted 1 week ago",
  },
];

const JobCard = ({ job }) => (
  <Card
    component={motion.div}
    variants={fadeUp}
    whileHover={{ y: -3, boxShadow: "0px 10px 24px rgba(0,0,0,0.12)" }}
    transition={{ duration: 0.35, ease }}
    sx={{
      flex: 1,
      minWidth: { xs: "100%", sm: "48%" },
      borderRadius: 2,
      border: "1px solid",
      borderColor: "divider",
      bgcolor: "#fff",
    }}
  >
    <CardContent sx={{ p: 2.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Typography variant="subtitle1" fontWeight={800}>
          {job.title}
        </Typography>
        <Chip
          size="small"
          label={job.tag}
          color="success"
          sx={{ fontWeight: 600 }}
        />
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.25 }}>
        {job.summary}
      </Typography>

      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1.25 }}>
        <CalendarMonthOutlinedIcon fontSize="small" />
        <Typography variant="caption" color="text.secondary">
          {job.posted}
        </Typography>
      </Stack>
    </CardContent>
  </Card>
);

export default function JoinOurTeam() {
  return (
    <Box component="section" sx={{ bgcolor: "#f7f7f7", py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        {/* Header */}
        <Stack
          alignItems="center"
          spacing={1.5}
          component={motion.div}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <Typography variant="h4" fontWeight={800} textAlign="center" component={motion.h2} variants={fadeUp}>
            Join Our Team
          </Typography>
          <Box
            component={motion.div}
            variants={fadeUp}
            sx={{ width: 80, height: 4, bgcolor: "#7a0f1a", borderRadius: 2 }}
          />
          <Typography
            variant="body1"
            color="text.secondary"
            textAlign="center"
            component={motion.p}
            variants={fadeUp}
            sx={{ maxWidth: 800 }}
          >
            We’re always looking for talented attorneys and legal professionals to join our team.
            If you’re passionate about the law and committed to client service, we’d love to hear from you.
          </Typography>
        </Stack>

        {/* Openings Card */}
        <Card
          elevation={0}
          component={motion.div}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
          sx={{
            mt: { xs: 5, md: 7 },
            p: { xs: 2.5, sm: 3 },
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "#fff",
            boxShadow: "0px 10px 24px rgba(0,0,0,0.06)",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
          >
            <Stack spacing={0.5}>
              <Typography variant="h6" fontWeight={800}>
                Current Openings
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Explore available positions at Justice Advocates
              </Typography>
            </Stack>

            <Button
              variant="contained"
              component={motion.button}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              sx={{
                bgcolor: "#7a0f1a",
                textTransform: "none",
                fontWeight: 700,
                px: 2.5,
                ":hover": { bgcolor: "#5d0b14" },
              }}
            >
              View Open Positions
            </Button>
          </Stack>

          <Divider sx={{ my: 2.5 }} />

          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            {JOBS.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </Stack>
        </Card>

        {/* Contact CTA */}
        <Stack alignItems="center" sx={{ mt: { xs: 5, md: 6 } }}>
          <Button
            variant="outlined"
            component={motion.button}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            sx={{
              borderWidth: 2,
              borderColor: "#7a0f1a",
              color: "#7a0f1a",
              fontWeight: 700,
              textTransform: "none",
              px: 4,
              py: 1.25,
              borderRadius: 2,
              ":hover": { borderColor: "#5d0b14", color: "#5d0b14" },
            }}
          >
            Contact Us
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
