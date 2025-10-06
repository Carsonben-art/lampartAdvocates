import React from "react";
import {
  Box,
  Container,
  Stack,
  Typography,
  Chip,
  useTheme,
} from "@mui/material";
import Groups2OutlinedIcon from "@mui/icons-material/Groups2Outlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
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

const cultureItems = [
  { icon: <Groups2OutlinedIcon fontSize="small" />, label: "Collaborative Approach" },
  { icon: <SchoolOutlinedIcon fontSize="small" />, label: "Continuous Learning" },
  { icon: <WorkspacePremiumOutlinedIcon fontSize="small" />, label: "Excellence in Service" },
];

const images = {
  topLeft:
    "https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=1400&auto=format&fit=crop",
  topRight:
    "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1400&auto=format&fit=crop",
  tallLeft:
    "https://images.unsplash.com/photo-1522071901873-411886a10004?q=80&w=1200&auto=format&fit=crop",
  bottomRight:
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1400&auto=format&fit=crop",
};

export default function FirmCulture() {
  const theme = useTheme();

  return (
    <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack
          spacing={2}
          component={motion.div}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={stagger}
          sx={{ maxWidth: 860 }}
        >
          <Typography variant="h5" fontWeight={800} component={motion.h2} variants={fadeUp}>
            Our Firm Culture
          </Typography>

          <Box
            component={motion.div}
            variants={fadeUp}
            sx={{
              width: 90,
              height: 4,
              bgcolor: "#7a0f1a",
              borderRadius: 2,
            }}
          />

          <Typography
            component={motion.p}
            variants={fadeUp}
            variant="body1"
            color="text.secondary"
            sx={{ lineHeight: 1.8 }}
          >
            At JK Lampart Advocates, we foster a collaborative environment where expertise is
            shared, innovation is encouraged, and professional growth is prioritized. Our attorneys
            and staff work together seamlessly to deliver exceptional results for our clients.
          </Typography>

          <Typography
            component={motion.p}
            variants={fadeUp}
            variant="body1"
            color="text.secondary"
            sx={{ lineHeight: 1.8 }}
          >
            We are committed to diversity and inclusion, recognizing that different perspectives
            enhance our ability to serve our diverse clientele effectively. Our team members actively
            participate in continuing education and professional development to stay at the forefront
            of legal developments.
          </Typography>

          {/* Culture pills */}
          <Stack
            direction="row"
            spacing={1.5}
            flexWrap="wrap"
            component={motion.div}
            variants={stagger}
            sx={{ pt: 1 }}
          >
            {cultureItems.map((c) => (
              <Chip
                key={c.label}
                icon={c.icon}
                label={c.label}
                component={motion.div}
                variants={fadeUp}
                whileHover={{ y: -2, boxShadow: "0px 6px 16px rgba(0,0,0,0.08)" }}
                sx={{
                  bgcolor: theme.palette.grey[50],
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  px: 1,
                  "& .MuiChip-label": { fontWeight: 600 },
                }}
              />
            ))}
          </Stack>
        </Stack>

        {/* Image mosaic */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 2.5, md: 3 }}
          sx={{ mt: { xs: 5, md: 7 } }}
        >
          {/* Left column */}
          <Stack spacing={2.5} sx={{ flex: 1 }}>
            {/* Top-left */}
            <MotionImageCard src={images.topLeft} alt="Team collaboration" ratio="16/9" />
            {/* Tall-left spans visually more height */}
            <MotionImageCard src={images.tallLeft} alt="Hands stacked" ratio="3/4" />
          </Stack>

          {/* Right column */}
          <Stack spacing={2.5} sx={{ flex: 1 }}>
            <MotionImageCard src={images.topRight} alt="Handshake" ratio="16/9" />
            <MotionImageCard src={images.bottomRight} alt="Workshop" ratio="16/9" />
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

/** Helper: image card with aspect-ratio, shadow, rounded corners + animations */
function MotionImageCard({ src, alt, ratio = "16/9" }) {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease }}
      whileHover={{ y: -4, boxShadow: "0px 16px 32px rgba(0,0,0,0.12)" }}
      sx={{
        position: "relative",
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: "0px 6px 18px rgba(0,0,0,0.08)",
        aspectRatio: ratio,
        bgcolor: "grey.100",
      }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </Box>
  );
}
