import React from "react";
import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

export default function StatsSection() {
  const stats = [
    { value: "28+", label: "Years of Experience" },
    { value: "3,500+", label: "Cases Resolved" },
    { value: "42", label: "Expert Attorneys" },
    { value: "95%", label: "Success Rate" },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#7b1c1c",
        color: "#fff",
      }}
    >
      <Container>
        {/* Wrapper draws the cross using pseudo-elements (no big boxes) */}
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "stretch",
            justifyContent: "center",
            // Cross lines
            "&::before": {
              content: '""',
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              height: { xs: 0, sm: "70%" },
              width: "1px",
              backgroundColor: "rgba(255,255,255,0.7)",
              display: { xs: "none", sm: "block" },
              pointerEvents: "none",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: { xs: 0, sm: "70%" },
              height: "1px",
              backgroundColor: "rgba(255,255,255,0.7)",
              display: { xs: "none", sm: "block" },
              pointerEvents: "none",
            },
          }}
        >
          {stats.map((stat, i) => (
            <MotionBox
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              sx={{
                flex: { xs: "1 1 100%", sm: "1 1 50%" },
                minHeight: { xs: 120, sm: 180 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                py: { xs: 3, md: 8 },
                textAlign: "center",
              }}
            >
              <Box>
                <Typography variant="h4" fontWeight={800} sx={{ mb: 1 }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.95 }}>
                  {stat.label}
                </Typography>
              </Box>
            </MotionBox>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
