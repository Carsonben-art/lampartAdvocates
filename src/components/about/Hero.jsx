import React from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import image from "../../assets/images/aboutBg.jpg"

export default function AboutHero({
  title = "Clarity. Strategy. Results.",
  subtitle = "Expert legal counsel tailored to your needs, delivered with precision and integrity.",
  imageUrl = image, 
}) {
  return (
    <Box
      component={motion.section}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      sx={{
        position: "relative",
        display: "flex",
        alignItems: { xs: "flex-end", md: "center" },
        minHeight: { xs: 420, sm: 520, md: 640 },
        width: "100%",
        overflow: "hidden",
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* overlay for readability */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Stack
          component={motion.div}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          spacing={2}
          sx={{ py: { xs: 6, md: 10 }, maxWidth: { md: "75%" } }}
        >
          <Typography
            component={motion.h1}
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            sx={{
              fontSize: { xs: 40, sm: 52, md: 72 },
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: { xs: 0.2, md: 0.5 },
              color: "#fff",
              textShadow: "0 2px 16px rgba(0,0,0,0.45)",
            }}
          >
            {title}
          </Typography>

          <Typography
            component={motion.p}
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            sx={{ fontSize: { xs: 16, sm: 18, md: 20 }, color: "rgba(255,255,255,0.92)", maxWidth: 900 }}
          >
            {subtitle}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
