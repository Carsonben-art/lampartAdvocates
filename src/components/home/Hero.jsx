import React from "react";
import { Box, Button, Container, Typography, Stack } from "@mui/material";

// import your images
import hero1 from "../../assets/images/hero1.jpg";
import hero2 from "../../assets/images/hero2.jpg";
import hero3 from "../../assets/images/hero3.jpg";

const AUTOPLAY_MS = 5000;

export default function Hero() {
  const images = [hero1, hero2, hero3];
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  // autoplay
  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % images.length),
      AUTOPLAY_MS
    );
    return () => clearInterval(id);
  }, [paused, images.length]);

  return (
    <Box
      component="section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "90vh", md: "100vh" },
        overflow: "hidden",
        bgcolor: "grey.900",
      }}
    >
      {/* Background carousel */}
      <Box sx={{ position: "absolute", inset: 0, zIndex: 0 }}>
        {images.map((src, i) => (
          <Box
            key={i}
            component="img"
            src={src}
            alt={`Hero ${i + 1}`}
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              userSelect: "none",
              pointerEvents: "none",
              // cross-fade + subtle zoom
              opacity: index === i ? 1 : 0,
              transform: index === i ? "scale(1.05)" : "scale(1.0)",
              transition: "opacity 900ms ease, transform 900ms ease",
            }}
          />
        ))}
      </Box>

      {/* Dark overlay for text contrast */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.5)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "grid",
          placeItems: "center",
          textAlign: "center",
          px: { xs: 3, sm: 4, md: 6 },
        }}
      >
        <Box>
          <Typography
            component="h1"
            sx={{
              color: "common.white",
              fontWeight: 800,
              fontSize: { xs: "2.4rem", sm: "3.2rem", md: "4.6rem", lg: "5.2rem" },
              lineHeight: 1.05,
              letterSpacing: 0.5,
              mb: 2,
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            Your Trusted Advocates
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.85)",
              fontSize: { xs: "1rem", sm: "1.15rem", md: "1.35rem" },
              maxWidth: 900,
              mx: "auto",
              lineHeight: 1.5,
              mb: 4,
              textShadow: "0 1px 4px rgba(0,0,0,0.4)",
            }}
          >
            Dedicated legal partners protecting your interests with integrity and
            professionalism always.
          </Typography>

          <Button
            href="#contact"
            size="large"
            variant="contained"
            sx={{
              px: { xs: 3, md: 4 },
              py: { xs: 1, md: 1.2 },
              borderRadius: 999,
              fontWeight: 700,
              boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
              bgcolor: "#6d0f16",
              ":hover": { bgcolor: "#5b0c12" },
            }}
          >
            Book Free Consultation
          </Button>

          {/* Dots / controls */}
          <Stack
            direction="row"
            spacing={1}
            sx={{
              position: "absolute",
              left: "50%",
              bottom: { xs: 16, md: 24 },
              transform: "translateX(-50%)",
            }}
          >
            {images.map((_, i) => (
              <Box
                key={i}
                onClick={() => setIndex(i)}
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  cursor: "pointer",
                  bgcolor: index === i ? "common.white" : "rgba(255,255,255,0.55)",
                  border: "1px solid rgba(0,0,0,0.25)",
                }}
              />
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
