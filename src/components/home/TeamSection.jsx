// TeamSection.jsx
import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  IconButton,
  Typography,
} from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import MailOutlineIcon from "@mui/icons-material/MailOutline";


import m1 from "../../assets/images/Sarah.png";
import m2 from "../../assets/images/Sarah.png";
import m3 from "../../assets/images/lawyer.jpg";
import m4 from "../../assets/images/jk.png";

const BRAND_MAROON = "#580d0d";

const TEAM = [
  {
    name: "Sarah Johnson",
    role: "Managing Partner",
    specialization: "Corporate Law",
    bio:
      "With over 15 years of experience, Sarah leads our corporate law practice with expertise in mergers and acquisitions.",
    image: m1,
    links: {
      li: "#",
      tw: "#",
      mail: "mailto:sarah@example.com",
    },
  },
  {
    name: "Michael Chen",
    role: "Senior Partner",
    specialization: "Criminal Defense",
    bio:
      "Former prosecutor with an impressive record of successful defense cases and negotiated settlements.",
    image: m3,
    links: { li: "#", tw: "#", mail: "mailto:michael@example.com" },
  },
  {
    name: "Elena Rodriguez",
    role: "Partner",
    specialization: "Family Law",
    bio:
      "Elena brings compassion and expertise to complex family matters, with particular focus on child advocacy.",
    image: m2,
    links: { li: "#", tw: "#", mail: "mailto:elena@example.com" },
  },
  {
    name: "JK Lampart",
    role: "Founder",
    specialization: "Real Estate Law",
    bio:
      "Specialized in commercial property transactions and development projects across multiple jurisdictions.",
    image: m4,
    links: { li: "#", tw: "#", mail: "mailto:jk@example.com" },
  },
];

export default function TeamSection() {
  return (
    <Box component="section" id="team" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* Heading */}
        <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
          <Typography variant="h3" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
            Our Expert Team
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
            Our attorneys combine exceptional legal expertise with a commitment to client
            service. Meet the dedicated professionals who will advocate for your interests.
          </Typography>
        </Box>

        {/* Cards — FLEX layout */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 3, // 24px
          }}
        >
          {TEAM.map((m) => (
            <Box
              key={m.name}
              sx={{
                flexBasis: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",      // 2-up on small screens
                  md: "calc(25% - 18px)",      // 4-up on desktops
                },
                maxWidth: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",
                  md: "calc(25% - 18px)",
                },
              }}
            >
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  overflow: "hidden",
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow:
                    "0 1px 1px rgba(0,0,0,0.02), 0 8px 20px rgba(0,0,0,0.02)",
                }}
              >
                <CardMedia
                  component="img"
                  src={m.image}
                  alt={m.name}
                  sx={{ height: 230, objectFit: "cover" }}
                />
                <CardContent
                  sx={{
                    bgcolor: "rgba(88,13,13,0.06)",
                    borderTop: "1px solid",
                    borderColor: "divider",
                    p: { xs: 2.5, md: 3 },
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    {m.name}
                  </Typography>
                  <Typography
                    sx={{ color: BRAND_MAROON, fontWeight: 700, mb: 0.5 }}
                  >
                    {m.role}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", mb: 1 }}
                  >
                    <strong>Specialization:</strong>&nbsp; {m.specialization}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", mb: 1.5, lineHeight: 1.6 }}
                  >
                    {m.bio}
                  </Typography>

                  {/* Socials */}
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <IconButton
                      size="small"
                      component="a"
                      href={m.links.li}
                      target="_blank"
                      rel="noopener"
                      sx={{ color: "text.secondary", "&:hover": { color: BRAND_MAROON } }}
                      aria-label={`${m.name} on LinkedIn`}
                    >
                      <LinkedInIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      component="a"
                      href={m.links.tw}
                      target="_blank"
                      rel="noopener"
                      sx={{ color: "text.secondary", "&:hover": { color: BRAND_MAROON } }}
                      aria-label={`${m.name} on Twitter`}
                    >
                      <TwitterIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      component="a"
                      href={m.links.mail}
                      sx={{ color: "text.secondary", "&:hover": { color: BRAND_MAROON } }}
                      aria-label={`Email ${m.name}`}
                    >
                      <MailOutlineIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>

        {/* CTA */}
        <Box sx={{ textAlign: "center", mt: { xs: 5, md: 6 } }}>
          <Button
            variant="contained"
            size="large"
            href="#contact"
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              px: 3.5,
              bgcolor: BRAND_MAROON,
              "&:hover": { bgcolor: "#420a0a" },
            }}
          >
            Schedule a Consultation
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
