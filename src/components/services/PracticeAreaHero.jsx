import * as React from "react";
import { Box, Container, Typography } from "@mui/material";

import imageUrl from "../../assets/images/serviceBg.jpg"

export default function PracticeAreaHero() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        color: "common.white",
        // Height scales by breakpoint (mobile -> desktop)
        minHeight: { xs: 420, sm: 500, md: 740 },
        display: "flex",
        alignItems: "center",
        // Background image
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: { xs: "center", md: "center right" },
        backgroundRepeat: "no-repeat",
        // Dark overlay
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(0,0,0,.65) 0%, rgba(0,0,0,.55) 45%, rgba(0,0,0,.25) 100%)",
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            width: { xs: "100%", md: "64%" },
            maxWidth: { md: 820 },
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: { xs: -0.5, md: -1.5 },
              fontSize: { xs: "2.4rem", sm: "3rem", md: "4.25rem" },
            }}
          >
            Our Practice Areas
          </Typography>

          
          <Box
            sx={{
              mt: { xs: 1.5, md: 2 },
              mb: { xs: 2.5, md: 3 },
              width: 72,
              height: 4,
              borderRadius: 2,
              bgcolor: "#C41230" 
            }}
          />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 400,
              color: "rgba(255,255,255,0.9)",
              fontSize: { xs: "0.98rem", sm: "1.05rem", md: "1.15rem" },
              lineHeight: { xs: 1.65, md: 1.8 },
              maxWidth: { xs: "100%", md: 880 },
            }}
          >
            JK Lampart &amp; Co Advocates offers comprehensive legal services
            across a wide range of practice areas, delivering expert advice and
            representation tailored to your specific needs.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
