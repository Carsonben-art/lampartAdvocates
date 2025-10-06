// Footer.jsx
import React from "react";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Link as MUILink,
  Stack,
  Divider,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import { Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";

import logoLight from "../assets/images/JKSymbol.png";

const textDim = "rgba(255,255,255,0.75)";
const textFaint = "rgba(255,255,255,0.6)";

// animations
const ease = [0.2, 0.65, 0.3, 0.9];
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};
const stagger = {
  hidden: { opacity: 1 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "#121212", color: textDim, pt: 8, pb: 4 }}>
      <Container maxWidth="lg">
        {/* Top: columns */}
        <Box
          component={motion.div}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 4, md: 6 },
            justifyContent: { xs: "flex-start", md: "space-between" },
          }}
        >
          {/* Brand + blurb + social */}
          <FooterCol title={null}>
            <Box
              component={motion.div}
              variants={fadeUp}
              sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}
            >
              <Box
                component={RouterLink}
                to="/"
                aria-label="Go to home"
                style={{ display: "inline-flex" }}
              >
                <Box component="img" src={logoLight} alt="JK Lampart & Co Advocates" sx={{ height: 56 }} />
              </Box>
            </Box>

            <Typography component={motion.p} variants={fadeUp} variant="subtitle1" sx={{ fontWeight: 800, color: "common.white", mb: 1 }}>
              JK Lampart & Co Advocates
            </Typography>
            <Typography component={motion.p} variants={fadeUp} variant="body2" sx={{ color: textFaint, mb: 2 }}>
              Committed to excellence in legal representation and client service since 1995.
            </Typography>

            <Stack component={motion.div} variants={fadeUp} direction="row" spacing={1}>
              <SocialIcon href="https://facebook.com" label="Facebook"><FacebookIcon fontSize="small" /></SocialIcon>
              <SocialIcon href="https://twitter.com" label="Twitter"><TwitterIcon fontSize="small" /></SocialIcon>
              <SocialIcon href="https://linkedin.com" label="LinkedIn"><LinkedInIcon fontSize="small" /></SocialIcon>
              <SocialIcon href="https://instagram.com" label="Instagram"><InstagramIcon fontSize="small" /></SocialIcon>
            </Stack>
          </FooterCol>

          {/* Practice Areas (route to Services page anchors) */}
          <FooterCol title="Practice Areas">
            <FooterLink to="/services#corporate-law">Corporate Law</FooterLink>
            <FooterLink to="/services#family-law">Family Law</FooterLink>
            <FooterLink to="/services#criminal-defense">Criminal Defense</FooterLink>
            <FooterLink to="/services#real-estate-law">Real Estate Law</FooterLink>
            <FooterLink to="/services#intellectual-property">Intellectual Property</FooterLink>
            <FooterLink to="/services#personal-injury">Personal Injury</FooterLink>
          </FooterCol>

          {/* Quick Links */}
          <FooterCol title="Quick Links">
            <FooterLink to="/">Home</FooterLink>
            <FooterLink to="/about">About Us</FooterLink>
            <FooterLink to="/team">Our Team</FooterLink>
            <FooterLink to="/#testimonials">Testimonials</FooterLink>
            <FooterLink to="/contacts">Contact</FooterLink>
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
          </FooterCol>

          {/* Contact Us */}
          <FooterCol title="Contact Us" grow>
            <Typography component={motion.p} variants={fadeUp} variant="body2" sx={{ color: textDim }}>
              Western Heights Building,
              <br /> 6th floor, Karuna Road,
              <br /> Westlands, P.O. BOX
              <br /> 630-00606
              <br /> Sarit Center
            </Typography>

            <Box sx={{ height: 12 }} />
            <Typography component={motion.p} variants={fadeUp} variant="body2">
              Phone:{" "}
              <MUILink href="tel:+254712332667" color="inherit" underline="hover">
                (+254) 712332667
              </MUILink>
            </Typography>
            <Typography component={motion.p} variants={fadeUp} variant="body2">
              Email:{" "}
              <MUILink href="mailto:legal@jklampartadvocates.co.ke" color="inherit" underline="hover">
                legal@jklampartadvocates.co.ke
              </MUILink>
            </Typography>
          </FooterCol>
        </Box>

        {/* Divider + bottom bar */}
        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.12)" }} />
        <Typography
          component={motion.p}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          align="center"
          variant="body2"
          sx={{ color: textFaint }}
        >
          © {new Date().getFullYear()} &nbsp;JK Lampart & Co Advocates. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}

/* ——— Small helpers ——— */

function FooterCol({ title, children, grow = false }) {
  return (
    <Box
      component={motion.div}
      variants={fadeUp}
      sx={{
        flexBasis: { xs: "100%", sm: "45%", md: grow ? "28%" : "18%" },
        maxWidth: { xs: "100%", sm: "45%", md: grow ? "28%" : "18%" },
        minWidth: { md: 220 },
      }}
    >
      {title && (
        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "common.white", mb: 1.5 }}>
          {title}
        </Typography>
      )}
      <Stack spacing={1.1}>{children}</Stack>
    </Box>
  );
}

/** Router-aware link with a subtle framer hover slide */
function FooterLink({ to, href, children }) {
  const isInternal = Boolean(to);
  const LinkCmp = isInternal ? RouterLink : "a";
  const linkProps = isInternal ? { to } : { href, target: href?.startsWith("http") ? "_blank" : undefined, rel: "noopener" };

  return (
    <Box component={motion.div} whileHover={{ x: 2 }} transition={{ duration: 0.2 }}>
      <MUILink
        component={LinkCmp}
        {...linkProps}
        underline="none"
        sx={{
          color: textDim,
          fontSize: "0.95rem",
          "&:hover": { color: "common.white", textDecoration: "underline" },
        }}
      >
        {children}
      </MUILink>
    </Box>
  );
}

/** Social icon with framer hover/tap */
function SocialIcon({ href, label, children }) {
  return (
    <IconButton
      size="small"
      component={motion.a}
      href={href}
      aria-label={label}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.15 }}
      sx={{ color: textDim, "&:hover": { color: "common.white" } }}
    >
      {children}
    </IconButton>
  );
}
