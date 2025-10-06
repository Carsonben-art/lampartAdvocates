import React from "react";
import {
  Box,
  Stack,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Link as MuiLink,
  Chip,
} from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmailIcon from "@mui/icons-material/Email";
import LanguageIcon from "@mui/icons-material/Language";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import TranslateIcon from "@mui/icons-material/Translate";
import ArticleIcon from "@mui/icons-material/Article";
import { motion } from "framer-motion";

import sarah from "../../assets/images/Sarah.png"
import david from "../../assets/images/jk.png"
import william from "../../assets/images/lawyer.jpg"

// ---------- animations ----------
const ease = [0.2, 0.65, 0.3, 0.9];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease } },
};

const staggerCol = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

// ---------- mock data (replace with your own) ----------
const TEAM = [
  {
    id: 1,
    name: "Sarah Johnson",
    title: "Managing Partner",
    specialization: "Corporate Law",
    photo: sarah,
    bio:
      "Sarah Johnson brings over 15 years of corporate law experience to her role as Managing Partner at Justice Advocates. She specializes in mergers and acquisitions, corporate governance, and securities law, representing clients ranging from startups to Fortune 500 companies.",
    education: [
      "J.D., Harvard Law School, magna cum laude",
      "B.A., Economics, Yale University, summa cum laude",
    ],
    experience: [
      "Managing Partner, Justice Advocates (2015–Present)",
      "Partner, Global Law Associates (2010–2015)",
      "Associate, Morgan & Sterling LLP (2005–2010)",
    ],
    achievements: [
      'Named “Top 50 Women Lawyers” by Legal Excellence Magazine (2020)',
      "Board Member, Corporate Legal Counsel Association",
      'Author, “Modern Corporate Governance,” Harvard Law Review',
    ],
    languages: ["English", "Spanish", "Mandarin"],
    featured: {
      summary:
        "Handled numerous significant cases and contributed to legal scholarship in corporate law.",
      linkText: "View featured cases and publications",
      href: "#",
    },
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "mailto:sarah@example.com",
      website: "#",
    },
  },
  {
    id: 2,
    name: "David Williams",
    title: "Managing Partner",
    specialization: "Corporate Law",
    photo: david,
    bio:
      "David advises on complex cross-border transactions, risk, and governance for high-growth and blue-chip clients. He is known for practical, business-first counsel.",
    education: [
      "J.D., Harvard Law School, magna cum laude",
      "B.A., Economics, Yale University, summa cum laude",
    ],
    experience: [
      "Managing Partner, Justice Advocates (2015–Present)",
      "Partner, Global Law Associates (2010–2015)",
      "Associate, Morgan & Sterling LLP (2005–2010)",
    ],
    achievements: [
      'Named “Top 50 Women Lawyers” by Legal Excellence Magazine (2020)',
      "Board Member, Corporate Legal Counsel Association",
      'Author, “Modern Corporate Governance,” Harvard Law Review',
    ],
    languages: ["English", "Spanish", "Mandarin"],
    featured: {
      summary:
        "Successfully led multi-jurisdictional M&A matters and thought leadership on corporate governance.",
      linkText: "View featured cases and publications",
      href: "#",
    },
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "mailto:david@example.com",
      website: "#",
    },
  },
  {
    id: 3,
    name: "David Williams",
    title: "Managing Partner",
    specialization: "Corporate Law",
    photo: william,
    bio:
      "David focuses on strategic litigation avoidance and negotiating high-stakes commercial agreements with measurable impact for clients.",
    education: [
      "J.D., Harvard Law School, magna cum laude",
      "B.A., Economics, Yale University, summa cum laude",
    ],
    experience: [
      "Managing Partner, Justice Advocates (2015–Present)",
      "Partner, Global Law Associates (2010–2015)",
      "Associate, Morgan & Sterling LLP (2005–2010)",
    ],
    achievements: [
      'Named “Top 50 Women Lawyers” by Legal Excellence Magazine (2020)',
      "Board Member, Corporate Legal Counsel Association",
      'Author, “Modern Corporate Governance,” Harvard Law Review',
    ],
    languages: ["English", "Spanish", "Mandarin"],
    featured: {
      summary:
        "Advised on headline transactions and contributed to governance best-practice frameworks.",
      linkText: "View featured cases and publications",
      href: "#",
    },
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "mailto:david2@example.com",
      website: "#",
    },
  },
];

// ---------- small UI helpers ----------
const SectionTitle = ({ children }) => (
  <Stack spacing={1} direction="row" alignItems="center" sx={{ mb: 1 }}>
    <Typography variant="h6" fontWeight={700}>
      {children}
    </Typography>
  </Stack>
);

const BulletList = ({ icon, items }) => (
  <List dense disablePadding component={motion.ul} variants={staggerCol}>
    {items.map((t, i) => (
      <ListItem
        key={i}
        disableGutters
        sx={{ alignItems: "flex-start" }}
        component={motion.li}
        variants={fadeIn}
      >
        <ListItemIcon sx={{ minWidth: 32, mt: "2px" }}>{icon}</ListItemIcon>
        <ListItemText
          primaryTypographyProps={{ variant: "body2" }}
          primary={t}
        />
      </ListItem>
    ))}
  </List>
);

// ---------- main components ----------
const ProfileCard = ({ m, index = 0 }) => (
  <Card
    elevation={2}
    component={motion.div}
    variants={fadeUp}
    whileHover={{ y: -6, boxShadow: "0px 12px 28px rgba(0,0,0,0.12)" }}
    transition={{ duration: 0.35, ease }}
    sx={{
      width: { xs: "100%", md: 420 },
      borderRadius: 3,
      overflow: "hidden",
      alignSelf: { xs: "stretch", md: "flex-start" },
    }}
  >
    <CardMedia
      component={motion.img}
      initial={{ scale: 1.02 }}
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.35, ease }}
      src={m.photo}
      alt={m.name}
      style={{ height: "auto", maxHeight: 520, width: "100%", objectFit: "cover" }}
    />
    <CardContent sx={{ p: 2.5 }} component={motion.div} variants={staggerCol}>
      <Typography variant="h6" fontWeight={800} component={motion.h3} variants={fadeIn}>
        {m.name}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 0.5 }}
        component={motion.p}
        variants={fadeIn}
      >
        <strong>{m.title}</strong>
      </Typography>
      <Typography variant="body2" sx={{ mt: 0.5 }} component={motion.p} variants={fadeIn}>
        <strong>Specialization:</strong> {m.specialization}
      </Typography>

      {/* Socials */}
      <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
        {[["linkedin", <LinkedInIcon fontSize="small" />],
          ["twitter", <TwitterIcon fontSize="small" />],
          ["email", <EmailIcon fontSize="small" />],
          ["website", <LanguageIcon fontSize="small" />],
        ].map(([k, icon]) => (
          <IconButton
            key={k}
            size="small"
            component="a"
            href={m.socials[k]}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.96 }}
          >
            {icon}
          </IconButton>
        ))}
      </Stack>

      <Button
        fullWidth
        variant="contained"
        component={motion.button}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        sx={{
          mt: 1.75,
          textTransform: "none",
          fontWeight: 700,
          bgcolor: "#7a0f1a",
          ":hover": { bgcolor: "#5d0b14" },
        }}
      >
        Schedule a Consultation
      </Button>
    </CardContent>
  </Card>
);

const BioPanel = ({ m }) => (
  <Card
    elevation={0}
    component={motion.div}
    variants={fadeUp}
    sx={{
      flex: 1,
      p: { xs: 2, sm: 3 },
      borderRadius: 3,
      border: "1px solid",
      borderColor: "divider",
      bgcolor: "background.paper",
    }}
  >
    <Typography variant="h6" fontWeight={800} sx={{ mb: 0.5 }} component={motion.h4} variants={fadeIn}>
      Biography
    </Typography>
    <Divider
      component={motion.hr}
      variants={fadeIn}
      sx={{
        width: 56,
        height: 3,
        bgcolor: "#7a0f1a",
        borderRadius: 2,
        mb: 2.5,
        border: 0,
      }}
    />
    <Typography
      variant="body2"
      color="text.primary"
      sx={{ mb: 3, lineHeight: 1.8 }}
      component={motion.p}
      variants={fadeIn}
    >
      {m.bio}
    </Typography>

    <Stack spacing={2.5} component={motion.div} variants={staggerCol}>
      <Box component={motion.div} variants={fadeIn}>
        <SectionTitle>
          <SchoolIcon sx={{ mr: 1, fontSize: 20 }} />
          Education
        </SectionTitle>
        <BulletList icon={<SchoolIcon fontSize="small" />} items={m.education} />
      </Box>

      <Box component={motion.div} variants={fadeIn}>
        <SectionTitle>
          <WorkIcon sx={{ mr: 1, fontSize: 20 }} />
          Professional Experience
        </SectionTitle>
        <BulletList icon={<WorkIcon fontSize="small" />} items={m.experience} />
      </Box>

      <Box component={motion.div} variants={fadeIn}>
        <SectionTitle>
          <EmojiEventsIcon sx={{ mr: 1, fontSize: 20 }} />
          Achievements & Recognition
        </SectionTitle>
        <BulletList icon={<EmojiEventsIcon fontSize="small" />} items={m.achievements} />
      </Box>

      <Box component={motion.div} variants={fadeIn}>
        <SectionTitle>
          <TranslateIcon sx={{ mr: 1, fontSize: 20 }} />
          Languages
        </SectionTitle>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {m.languages.map((lng) => (
            <Chip
              key={lng}
              label={lng}
              size="small"
              component={motion.div}
              whileHover={{ scale: 1.06 }}
              sx={{ mr: 1, mb: 1 }}
            />
          ))}
        </Stack>
      </Box>

      {/* Featured Work card */}
      <Card
        elevation={0}
        component={motion.div}
        variants={fadeIn}
        whileHover={{ scale: 1.01 }}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "grey.50",
          p: 2,
          borderRadius: 2,
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
          <ArticleIcon fontSize="small" />
          <Typography variant="subtitle2" fontWeight={800}>
            Featured Work
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {m.featured.summary}
        </Typography>
        <MuiLink
          href={m.featured.href}
          underline="hover"
          sx={{ fontWeight: 700 }}
          component={motion.a}
          whileHover={{ x: 3 }}
        >
          {m.featured.linkText}
        </MuiLink>
      </Card>
    </Stack>
  </Card>
);

// ---------- exported section ----------
export default function TeamSection() {
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: "#fff" }}>
      {/* Section header */}
      <Stack
        spacing={1}
        sx={{ maxWidth: 1120, mx: "auto", px: 2, mb: { xs: 4, md: 6 } }}
        component={motion.div}
        variants={staggerCol}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        <Typography variant="h4" fontWeight={800} component={motion.h2} variants={fadeUp}>
          Meet the Team
        </Typography>
        <Divider
          component={motion.hr}
          variants={fadeIn}
          sx={{
            width: 72,
            height: 4,
            bgcolor: "#7a0f1a",
            borderRadius: 2,
            border: 0,
          }}
        />
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: 800 }}
          component={motion.p}
          variants={fadeIn}
        >
          Our attorneys combine deep expertise with practical, business-first advice.
        </Typography>
      </Stack>

      {/* Members */}
      <Stack spacing={{ xs: 6, md: 10 }} sx={{ maxWidth: 1120, mx: "auto", px: 2 }}>
        {TEAM.map((m, i) => (
          <Stack
            key={m.id}
            component={motion.div}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerCol}
            direction={{ xs: "column", md: "row" }}
            spacing={{ xs: 2.5, md: 4 }}
            alignItems={{ xs: "stretch", md: "flex-start" }}
          >
            <ProfileCard m={m} index={i} />
            <BioPanel m={m} />
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
