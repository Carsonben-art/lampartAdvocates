import React from "react";
import { Box, Stack, Typography, Container, Button } from "@mui/material";
import { motion } from "framer-motion";

export default function FooterBanner() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#580d0d",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <Container>
        <Stack spacing={3} alignItems="center">
          <Typography
            component={motion.h2}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            variant="h2"
            fontWeight={800}
          >
            Ready to Work With Us?
          </Typography>

          <Typography
            component={motion.p}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            sx={{ color: "rgba(255,255,255,0.9)", maxWidth: 600, lineHeight: 1.7 }}
          >
            Schedule a consultation with our experienced attorneys to discuss your legal needs and how we can help you
            achieve your objectives.
          </Typography>

          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#fff",
                color: "#7b1c1c",
                fontWeight: 600,
                px: 3,
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              Schedule a Consultation
            </Button>
            <Button
              variant="outlined"
              sx={{
                borderColor: "#fff",
                color: "#fff",
                fontWeight: 600,
                px: 3,
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
              }}
            >
              Explore Our Services
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
