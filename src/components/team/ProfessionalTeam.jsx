import React from "react";
import {
  Box,
  Typography,
  Stack,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";
import { motion } from "framer-motion";

const ease = [0.2, 0.65, 0.3, 0.9];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const teamMembers = [
  {
    id: 1,
    name: "Rebecca Martinez",
    role: "Chief Operating Officer",
    description:
      "Oversees all operational aspects of the firm, ensuring efficient service delivery and client satisfaction.",
    photo:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "James Wilson",
    role: "Director of Paralegal Services",
    description:
      "Leads our team of paralegals, coordinating research and case preparation across all practice areas.",
    photo:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Lisa Nakamura",
    role: "Client Relations Manager",
    description:
      "Ensures exceptional client experience from initial consultation through case resolution.",
    photo:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Robert Taylor",
    role: "Legal Technology Specialist",
    description:
      "Implements and manages legal technology solutions to enhance client service and firm efficiency.",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
  },
];

export default function ProfessionalTeam() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
      {/* Section Header */}
      <Stack
        alignItems="center"
        spacing={1.5}
        component={motion.div}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
        sx={{ mb: { xs: 6, md: 8 }, px: 2 }}
      >
        <Typography variant="h5" fontWeight={800} align="center">
          Professional Support Team
        </Typography>
        <Box
          sx={{
            width: 72,
            height: 4,
            bgcolor: "#7a0f1a",
            borderRadius: 2,
          }}
        />
        <Typography
          variant="body1"
          color="text.secondary"
          align="center"
          sx={{ maxWidth: 720 }}
        >
          Behind our attorneys stands a dedicated team of professionals who
          ensure that our firm operates smoothly and that our clients receive
          exceptional service at every touchpoint.
        </Typography>
      </Stack>

      {/* Cards */}
      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="center"
        spacing={{ xs: 2, md: 4 }}
        sx={{ maxWidth: 1200, mx: "auto", px: 2 }}
      >
        {teamMembers.map((member) => (
          <Card
            key={member.id}
            component={motion.div}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            whileHover={{ y: -6, boxShadow: "0px 12px 28px rgba(0,0,0,0.12)" }}
            transition={{ duration: 0.4, ease }}
            sx={{
              width: { xs: "100%", sm: "47%", md: "45%" },
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <CardMedia
              component="img"
              height="220"
              image={member.photo}
              alt={member.name}
            />
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <Typography variant="subtitle1" fontWeight={800}>
                {member.name}
              </Typography>
              <Typography
                variant="body2"
                color="error"
                fontWeight={600}
                sx={{ mb: 1 }}
              >
                {member.role}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ lineHeight: 1.6 }}
              >
                {member.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
