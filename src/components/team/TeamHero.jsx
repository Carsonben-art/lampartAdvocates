import React from "react";
import { Box, Container, Stack, Typography } from "@mui/material";

import image from "../../assets/images/teambg.png"

export default function TeamHero({
  title = "Our Legal Team",
  subtitle =
    "Meet the dedicated attorneys and professionals who will advocate for your interests with expertise, integrity, and personalized attention.",
  
}) {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        color: "common.white",
        minHeight: { xs: "56vh", sm: "62vh", md: "100vh" },
        display: "flex",
        alignItems: "center",
        
        backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ maxWidth: { xs: "100%", md: "70%" } }}>
          <Box>
            <Typography
              variant="h1"
              sx={{
                fontWeight: 800,
                lineHeight: 1.1,
                fontSize: { xs: 40, sm: 56, md: 72 },
                letterSpacing: { xs: 0, md: 0.2 },
              }}
            >
              {title}
            </Typography>
            {/* Accent underline */}
            <Box
              sx={{
                mt: 1,
                height: 4,
                width: { xs: 72, sm: 96 },
                bgcolor: "#580d0d",
                borderRadius: 2,
              }}
            />
          </Box>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: 14, sm: 16, md: 18 },
              opacity: 0.95,
              maxWidth: { xs: "100%", sm: "90%", md: "70%" },
            }}
          >
            {subtitle}
          </Typography>
        </Stack>
      </Container>

      {/* Subtle bottom fade to blend into next section */}
      <Box
        aria-hidden
        sx={{
          pointerEvents: "none",
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.25) 60%, rgba(0,0,0,0.45) 100%)",
        }}
      />
    </Box>
  );
}

