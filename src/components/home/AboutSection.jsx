// AboutSection.jsx
import React from "react";
import { Box, Card, CardContent, Container, Typography } from "@mui/material";
import GavelIcon from "@mui/icons-material/Gavel";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { motion } from "framer-motion";

const BRAND_MAROON = "#6d0f16";

const FEATURES = [
  {
    title: "Integrity",
    desc:
      "Our practice is built on a foundation of honesty, transparency, and ethical conduct in all our client relationships.",
    Icon: GavelIcon,
  },
  {
    title: "Excellence",
    desc:
      "We strive for excellence in every aspect of our practice, delivering superior legal representation and personalized service.",
    Icon: VerifiedUserIcon,
  },
  {
    title: "Expertise",
    desc:
      "Our attorneys bring specialized knowledge and extensive experience across a wide range of legal practice areas.",
    Icon: MenuBookIcon,
  },
];

// ——— framer-motion variants ———
const ease = [0.2, 0.65, 0.3, 0.9];

const container = {
  hidden: { opacity: 1 }, // keep parent visible to avoid layout shift
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

const growLine = {
  hidden: { width: 0, opacity: 0.6 },
  show: {
    width: 64,
    opacity: 1,
    transition: { duration: 0.55, ease },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 26, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
};

const iconPop = {
  hidden: { scale: 0.9, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.45, ease, delay: 0.1 },
  },
};

export default function AboutSection() {
  return (
    <Box
      component="section"
      id="about"
      sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.default" }}
    >
      <Container maxWidth="lg">
        {/* Heading + intro */}
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          variants={container}
          sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}
        >
          <Typography
            variant="h3"
            component={motion.h2}
            variants={fadeUp}
            sx={{ fontWeight: 800, mb: 1 }}
          >
            About Our Firm
          </Typography>

          {/* Maroon underline */}
          <Box
            component={motion.div}
            variants={growLine}
            sx={{
              height: 4,
              bgcolor: BRAND_MAROON,
              borderRadius: 999,
              mx: "auto",
              mb: 3,
            }}
          />

          <Typography
            component={motion.p}
            variants={fadeUp}
            sx={{
              maxWidth: 900,
              mx: "auto",
              color: "text.secondary",
              fontSize: { xs: "1rem", md: "1.15rem" },
              lineHeight: 1.7,
            }}
          >
            JKLampart Advocates is a premier law firm dedicated to providing exceptional legal
            services with integrity and professionalism. With decades of combined experience,
            our attorneys are committed to achieving the best possible outcomes for our clients.
          </Typography>
        </Box>

        {/* Feature cards (Flex) */}
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={container}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 3,
          }}
        >
          {FEATURES.map(({ title, desc, Icon }) => (
            <Box
              key={title}
              component={motion.div}
              variants={cardVariant}
              whileHover={{
                y: -6,
                boxShadow: "0 16px 36px rgba(0,0,0,0.18)",
              }}
              transition={{ duration: 0.28, ease }}
              sx={{
                flexBasis: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",
                  md: "calc(33.333% - 16px)",
                },
                maxWidth: {
                  xs: "100%",
                  sm: "calc(50% - 12px)",
                  md: "calc(33.333% - 16px)",
                },
                willChange: "transform",
              }}
            >
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  bgcolor: "#580d0d",
                  color: "common.white",
                  borderRadius: 3,
                  boxShadow: "0 12px 28px rgba(0,0,0,0.05)",
                }}
              >
                <CardContent
                  sx={{
                    textAlign: "center",
                    px: { xs: 3, md: 4 },
                    py: { xs: 5, md: 6 },
                  }}
                >
                  {/* Icon inside subtle circle */}
                  <Box
                    component={motion.div}
                    variants={iconPop}
                    whileHover={{ scale: 1.04 }}
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: "50%",
                      bgcolor: "rgba(255,255,255,0.10)",
                      display: "grid",
                      placeItems: "center",
                      mx: "auto",
                      mb: 2.5,
                    }}
                  >
                    <Icon sx={{ fontSize: 36, color: "common.white" }} />
                  </Box>

                  <Typography
                    component={motion.h3}
                    variants={fadeUp}
                    variant="h5"
                    sx={{ fontWeight: 800, mb: 1 }}
                  >
                    {title}
                  </Typography>

                  <Typography
                    component={motion.p}
                    variants={fadeUp}
                    sx={{ color: "rgba(255,255,255,0.9)", lineHeight: 1.6 }}
                  >
                    {desc}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
