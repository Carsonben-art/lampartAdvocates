// PracticeAreas.jsx
import React from "react";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Container,
  Typography,
} from "@mui/material";

import corporate from "../../assets/images/corporate.png";
import family from "../../assets/images/family.png";
import realestate from "../../assets/images/real.png";
import ip from "../../assets/images/intellectual.png";
import personal from "../../assets/images/personal.png";
import criminal from "../../assets/images/criminal.png";

const BRAND_MAROON = "#580d0d";

const AREAS = [
  {
    title: "Corporate Law",
    desc:
      "Expert guidance for businesses on formation, compliance, contracts, and corporate governance.",
    img: corporate,
    href: "#corporate-law",
  },
  {
    title: "Family Law",
    desc:
      "Compassionate representation for divorce, child custody, and other family-related legal matters.",
    img: family,
    href: "#family-law",
  },
  {
    title: "Real Estate Law",
    desc:
      "Comprehensive legal services for property transactions, disputes, and development projects.",
    img: realestate,
    href: "#real-estate-law",
  },
  {
    title: "Intellectual Property",
    desc:
      "Protection for your innovations, creative works, and brand through patents, trademarks, and copyrights.",
    img: ip,
    href: "#intellectual-property",
  },
  {
    title: "Personal Injury",
    desc:
      "Dedicated advocacy for victims of accidents and negligence to secure fair compensation.",
    img: personal,
    href: "#personal-injury",
  },
  {
    title: "Criminal Defense",
    desc:
      "Vigorous defense strategies to protect your rights and freedom against criminal charges.",
    img: criminal,
    href: "#criminal-defense",
  },
];

export default function PracticeAreas() {
  return (
    <Box component="section" id="practice" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* Heading */}
        <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
          <Typography variant="h3" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
            Practice Areas
          </Typography>
          <Box
            sx={{
              width: 64,
              height: 4,
              bgcolor: BRAND_MAROON,
              borderRadius: 999,
              mx: "auto",
              mb: 2,
            }}
          />
          <Typography
            sx={{
              maxWidth: 820,
              mx: "auto",
              color: "text.secondary",
              fontSize: { xs: "0.98rem", md: "1.06rem" },
              lineHeight: 1.7,
            }}
          >
            We offer comprehensive legal services across a wide range of practice
            areas, delivering expert advice and representation tailored to your
            specific needs.
          </Typography>
        </Box>

        {/* Cards — Flex layout */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 3, // theme spacing (24px)
          }}
        >
          {AREAS.map((a) => (
            <Box
              key={a.title}
              sx={{
                flexBasis: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",      // (100% - gap)/2  with gap=24px
                  md: "calc(33.333% - 16px)",  // (100% - 2*gap)/3
                },
                maxWidth: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",
                  md: "calc(33.333% - 16px)",
                },
              }}
            >
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid rgba(0,0,0,0.18)",
                  overflow: "hidden",
                
                  
                }}
              >
                <CardActionArea onClick={() => (window.location.href = a.href)}>
                  <CardMedia
                    component="img"
                    src={a.img}
                    alt={a.title}
                    sx={{ height: 180, objectFit: "cover" }}
                  />
                </CardActionArea>

                <CardContent sx={{ pt: 2.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                    {a.title}
                  </Typography>
                  <Typography sx={{ color: "text.secondary", mb: 2 }}>
                    {a.desc}
                  </Typography>
                  <Button
                    onClick={() => (window.location.href = a.href)}
                    size="small"
                    sx={{
                      px: 0,
                      textTransform: "none",
                      fontWeight: 700,
                      color: BRAND_MAROON,
                      "&:hover": { bgcolor: "transparent", textDecoration: "underline" },
                    }}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
