import * as React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  Chip,
} from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import FamilyRestroomRoundedIcon from "@mui/icons-material/FamilyRestroomRounded";
import InterestsRoundedIcon from "@mui/icons-material/InterestsRounded";
import HomeWorkRoundedIcon from "@mui/icons-material/HomeWorkRounded";
import { motion } from "framer-motion";

import CorporateImg from "../../assets/images/corporate.png";
import CriminalImg from "../../assets/images/criminal.png";
import FamilyImg from "../../assets/images/family.png";
import IntellectualImg from "../../assets/images/intellectual.png";
import RealEstateImg from "../../assets/images/real.png";

// --------- THEME TWEAKS ----------
const ACCENT = "#7D0C1A"; // maroon

// --------- ANIMATIONS ----------
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const sectionReveal = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const listContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const listItem = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

function AccentUnderline() {
  return (
    <Box
      sx={{
        mt: { xs: 1.5, md: 2 },
        mb: { xs: 2, md: 2.5 },
        width: 88,
        height: 4,
        bgcolor: ACCENT,
        borderRadius: 2,
      }}
    />
  );
}

function BulletedList({ items }) {
  return (
    <Box
      component={motion.div}
      variants={listContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      sx={{
        mt: 1,
        display: "flex",
        flexWrap: "wrap",
        columnGap: { xs: 2, md: 6 },
        rowGap: 1.5,
      }}
    >
      {items.map((text, i) => (
        <Stack
          key={i}
          component={motion.div}
          variants={listItem}
          direction="row"
          alignItems="flex-start"
          sx={{ width: { xs: "100%", sm: "calc(50% - 16px)" } }}
          spacing={1.2}
        >
          <CheckCircleRoundedIcon sx={{ mt: "2px", fontSize: 20, color: ACCENT }} />
          <Typography sx={{ color: "text.primary" }}>{text}</Typography>
        </Stack>
      ))}
    </Box>
  );
}

function SectionCard({ title, icon: Icon, image, description, bullets, approach }) {
  return (
    <Box component="section" sx={{ py: { xs: 5, md: 8 } }}>
      <Container maxWidth="lg">
        {/* FLEX ROW: image (left) + content (right) */}
        <Box
          component={motion.div}
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "stretch", md: "center" },
            gap: { xs: 3, md: 6 },
          }}
        >
          {/* Image (left) */}
          <Paper
            component={motion.div}
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            elevation={6}
            sx={{
              flex: { md: "0 0 44%" },
              borderRadius: 3,
              overflow: "hidden",
              boxShadow:
                "0 10px 25px rgba(16,24,40,.06), 0 4px 8px rgba(16,24,40,.04)",
            }}
          >
            <Box
              component={motion.img}
              src={image}
              alt={title}
              initial={{ scale: 1.02 }}
              whileInView={{ scale: 1, transition: { duration: 0.8 } }}
              viewport={{ once: true }}
              style={{ display: "block", width: "100%" }}
              sx={{
                height: { xs: 280, sm: 360, md: 420 },
                objectFit: "cover",
              }}
            />
          </Paper>

          {/* Content (right) */}
          <Box component={motion.div} variants={fadeUp} sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Chip
                icon={<Icon sx={{ color: "#fff" }} />}
                label=""
                sx={{
                  bgcolor: ACCENT,
                  color: "#fff",
                  borderRadius: "999px",
                  "& .MuiChip-icon": { ml: 1 },
                  width: 44,
                  height: 44,
                }}
              />
              <Typography
                component="h2"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "1.7rem", sm: "2rem", md: "2.2rem" },
                }}
              >
                {title}
              </Typography>
            </Stack>

            <AccentUnderline />

            <Typography
              sx={{
                color: "text.secondary",
                fontSize: { xs: "0.98rem", md: "1.05rem" },
                lineHeight: { xs: 1.8, md: 1.9 },
                maxWidth: 920,
              }}
            >
              {description}
            </Typography>

            <Typography
              component="h3"
              sx={{
                mt: { xs: 3, md: 4 },
                fontWeight: 800,
                fontSize: { xs: "1.1rem", md: "1.25rem" },
              }}
            >
              Our {title} Services
            </Typography>

            <BulletedList items={bullets} />

            <Typography
              component="h3"
              sx={{
                mt: { xs: 3.5, md: 4 },
                fontWeight: 800,
                fontSize: { xs: "1.1rem", md: "1.25rem" },
              }}
            >
              Our Approach
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                mt: 1,
                lineHeight: { xs: 1.8, md: 1.9 },
              }}
            >
              {approach}
            </Typography>

            <Button
              variant="contained"
              size="large"
              component={motion.button}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              sx={{
                mt: { xs: 3, md: 4 },
                bgcolor: ACCENT,
                ":hover": { bgcolor: "#6b0a16" },
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 700,
                px: 3,
              }}
            >
              Schedule a Consultation
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

// --------- DATA ---------
const sections = [
  {
    title: "Corporate Law",
    icon: ApartmentRoundedIcon,
    image: CorporateImg,
    description:
      "Our corporate law team provides comprehensive legal services to businesses of all sizes, from startups to Fortune 500 companies. We understand the complex legal challenges that businesses face and offer strategic counsel to help our clients achieve their objectives while minimizing legal risks.",
    bullets: [
      "Business Formation & Entity Selection",
      "Corporate Governance",
      "Regulatory Compliance",
      "Corporate Restructuring",
      "Mergers & Acquisitions",
      "Contract Drafting & Negotiation",
      "Securities Law",
      "Joint Ventures & Strategic Alliances",
    ],
    approach:
      "We take a business-minded approach to legal problems, ensuring advice is practical and aligned with commercial objectives. We work closely with management teams to craft strategies that protect interests while facilitating growth.",
  },
  {
    title: "Criminal Defense",
    icon: GavelRoundedIcon,
    image: CriminalImg,
    description:
      "When facing criminal charges, skilled legal representation is essential to protecting your rights, freedom, and future. Our defense attorneys have extensive experience handling cases ranging from misdemeanors to serious felonies.",
    bullets: [
      "Felony & Misdemeanor Defense",
      "White Collar Crime",
      "Drug Offenses",
      "Theft & Property Crimes",
      "Federal Criminal Defense",
      "DUI/DWI Defense",
      "Violent Crime Defense",
      "Appeals & Post-Conviction Relief",
    ],
    approach:
      "We build robust defenses through thorough fact investigation, procedural scrutiny, and strategic negotiation. We prepare meticulously for trial and pursue the most favorable outcome at every stage.",
  },
  {
    title: "Family Law",
    icon: FamilyRestroomRoundedIcon,
    image: FamilyImg,
    description:
      "Family law matters require not only legal expertise but also sensitivity and understanding. We combine technical knowledge with compassion to help clients navigate emotionally challenging situations while protecting their rights and interests.",
    bullets: [
      "Divorce & Legal Separation",
      "Child Support & Alimony",
      "Prenuptial & Postnuptial Agreements",
      "Domestic Violence Protection",
      "Child Custody & Visitation",
      "Property Division",
      "Adoption & Surrogacy",
      "Mediation & Collaborative Divorce",
    ],
    approach:
      "We emphasize constructive solutions that minimize conflict and protect children’s wellbeing whenever possible, while always being prepared to advocate vigorously in court.",
  },
  {
    title: "Intellectual Property",
    icon: InterestsRoundedIcon,
    image: IntellectualImg,
    description:
      "In today’s knowledge-based economy, intellectual property often represents a company’s most valuable assets. We help clients identify, protect, and leverage their IP rights, creating strategic portfolios that enhance value and competitive advantage.",
    bullets: [
      "Patent Prosecution & Litigation",
      "Copyright Registration & Enforcement",
      "IP Licensing & Transactions",
      "Internet & Domain Name Disputes",
      "Trademark Registration & Protection",
      "Trade Secret Protection",
      "IP Portfolio Management",
      "IP Due Diligence",
    ],
    approach:
      "We align IP protection with business goals and tailor strategies that maximize the value of our clients’ intellectual assets.",
  },
  {
    title: "Real Estate Law",
    icon: HomeWorkRoundedIcon,
    image: RealEstateImg,
    description:
      "Real estate transactions and disputes involve significant investments and complex legal considerations. Our attorneys handle all types of real estate matters for individuals, businesses, developers, and investors.",
    bullets: [
      "Residential & Commercial Transactions",
      "Land Use & Zoning",
      "Landlord–Tenant Matters",
      "Title Issues & Quiet Title Actions",
      "Real Estate Development",
      "Construction Law",
      "Property Disputes & Litigation",
      "Real Estate Finance & Lending",
    ],
    approach:
      "We combine technical expertise with practical business sense to facilitate smooth transactions and resolve disputes efficiently, proactively addressing issues to avoid costly problems.",
  },
];

// --------- PAGE WRAPPER ---------
export default function PracticeAreasSections() {
  return (
    <Box sx={{ bgcolor: "#fafafa" }}>
      {sections.map((s) => (
        <SectionCard key={s.title} {...s} />
      ))}
    </Box>
  );
}
