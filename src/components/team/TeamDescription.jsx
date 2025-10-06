import React from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function TeamDescription({
  title = "About Our Team",
  text = `At JK Lampart & Co Advocates, our attorneys combine exceptional legal expertise with a commitment to client service. Each member of our team brings specialized knowledge in their practice area, along with a shared dedication to achieving the best possible outcomes for our clients. Our diverse team offers a broad range of perspectives and approaches, allowing us to develop creative and effective solutions to even the most complex legal challenges. Get to know the professionals who will work tirelessly on your behalf.`,
  accentWidth = 72,
}) {
  // Animation variants
  const wrapper = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] },
    },
  };

  const paragraph = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { delay: 0.15, duration: 0.6 },
    },
  };

  return (
    <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ maxWidth: { xs: "100%", md: "80%" } }}>
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                fontSize: { xs: 24, sm: 32, md: 46 },
                color: "text.primary",
              }}
            >
              {title}
            </Typography>
          </motion.div>

          {/* Accent line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: accentWidth, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Box
              sx={{
                height: 4,
                bgcolor: "#580d0d",
                borderRadius: 2,
              }}
            />
          </motion.div>

          {/* Copy */}
          <motion.div
            variants={wrapper}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.45 }}
          >
            <Typography
              variant="body1"
              sx={{
                color: "text.primary",
                lineHeight: 1.8,
                letterSpacing: 0.2,
                fontSize: { xs: 14, sm: 16, md: 18 },
              }}
              component={motion.p}
              variants={paragraph}
            >
              {text}
            </Typography>
          </motion.div>
        </Stack>
      </Container>
    </Box>
  );
}
