import React from "react";
import {
  Box,
  Card,
  Container,
  IconButton,
  Typography,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";

const BRAND_MAROON = "#580d0d";

const TESTIMONIALS = [
  {
    quote:
      "Justice Advocates provided exceptional representation in my corporate merger case. Their attention to detail and strategic approach led to an outstanding outcome.",
    name: "Reagan Riako",
    title: "CEO, BestMark Designers",
  },
  {
    quote:
      "Professional, responsive, and genuinely dedicated to clients. They explained every step clearly and secured a quick resolution for our dispute.",
    name: "Stacy Nick",
    title: "Founder, Starting Point Solutions",
  },
  {
    quote:
      "Their team blends sharp legal insight with practical business sense. We felt supported from the first consultation through to a successful closing.",
    name: "Doskies Otewa",
    title: "Founder, Epesipay",
  },
];

export default function Testimonials() {
  const [index, setIndex] = React.useState(0);

  const go = (dir) =>
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);

  // Simple touch-swipe
  const startX = React.useRef(null);
  const deltaX = React.useRef(0);

  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    deltaX.current = 0;
  };
  const onTouchMove = (e) => {
    if (startX.current != null) {
      deltaX.current = e.touches[0].clientX - startX.current;
    }
  };
  const onTouchEnd = () => {
    const threshold = 60;
    if (deltaX.current > threshold) go(-1);
    else if (deltaX.current < -threshold) go(1);
    startX.current = null;
    deltaX.current = 0;
  };

  const t = TESTIMONIALS[index];

  return (
    <Box
      component="section"
      id="testimonials"
      sx={{
        bgcolor: BRAND_MAROON,
        py: { xs: 8, md: 12 },
        color: "common.white",
      }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="h4"
            component="h2"
            sx={{ fontWeight: 800, mb: 1, color: "common.white" }}
          >
            Client Testimonials
          </Typography>
          <Box
            sx={{
              width: 80,
              height: 4,
              bgcolor: "common.white",
              opacity: 0.8,
              borderRadius: 999,
              mx: "auto",
              mb: 2,
            }}
          />
          <Typography
            sx={{
              maxWidth: 900,
              mx: "auto",
              color: "rgba(255,255,255,0.85)",
              fontSize: { xs: "0.98rem", md: "1.06rem" },
              lineHeight: 1.7,
            }}
          >
            Hear what our clients have to say about their experience working with
            Justice Advocates.
          </Typography>
        </Box>

        {/* Testimonial Card */}
        <Card
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          sx={{
            mx: "auto",
            maxWidth: 800,
            borderRadius: 2.5,
            p: { xs: 3, sm: 4, md: 6 },
            boxShadow:
              "0 6px 24px rgba(0,0,0,0.20), 0 1px 2px rgba(0,0,0,0.06)",
          }}
        >
          {/* Quote icon */}
          <FormatQuoteRoundedIcon
            sx={{
              fontSize: 48,
              color: BRAND_MAROON,
              opacity: 0.25,
              mb: 1,
            }}
          />

          <Typography
            sx={{
              color: "text.primary",
              fontSize: { xs: "1.05rem", md: "1.25rem" },
              lineHeight: 1.8,
              mb: 3,
            }}
          >
            “{t.quote}”
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Typography sx={{ fontWeight: 800, color: "text.primary" }}>
              {t.name}
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>{t.title}</Typography>
          </Box>

          {/* Controls */}
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
            <IconButton
              aria-label="Previous testimonial"
              onClick={() => go(-1)}
              sx={{
                bgcolor: "rgba(0,0,0,0.04)",
                "&:hover": { bgcolor: "rgba(0,0,0,0.08)" },
              }}
            >
              <ChevronLeftIcon sx={{ color: BRAND_MAROON }} />
            </IconButton>
            <IconButton
              aria-label="Next testimonial"
              onClick={() => go(1)}
              sx={{
                bgcolor: "rgba(0,0,0,0.04)",
                "&:hover": { bgcolor: "rgba(0,0,0,0.08)" },
              }}
            >
              <ChevronRightIcon sx={{ color: BRAND_MAROON }} />
            </IconButton>
          </Box>
        </Card>
      </Container>
    </Box>
  );
}
