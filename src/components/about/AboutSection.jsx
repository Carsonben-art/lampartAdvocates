import React from "react";
import { Box, Stack, Typography, Container, Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";
import client from "../../assets/images/corporate.png";
import expertise from "../../assets/images/hero2.jpg";
import court from "../../assets//images/court.jpg";

const MotionBox = motion(Box);

export default function AboutSection() {
  const cards = [
    {
      title: "Client-Centered Approach",
      body:
        "At J. K. Lampart & Co. Advocates, our clients are at the heart of everything we do. We prioritize your needs and provide tailored legal solutions that align with your unique goals and challenges.",
      image: client,
    },
    {
      title: "Expertise and Excellence",
      body:
        "With a team of highly skilled and experienced legal professionals, we offer top-tier legal advice and representation across various practice areas. Our commitment to excellence ensures that we consistently deliver results you can trust.",
      image: expertise,
    },
    {
      title: "Integrity and Transparency",
      body:
        "We are dedicated to maintaining the highest ethical standards in all our legal dealings. Our clients benefit from clear, honest communication and a transparent approach that fosters trust and long-term relationships.",
      image: court,
    },
  ];

  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, backgroundColor: "#fff", color: "#121212" }}>
      <Container>
        {/* Section Title */}
        <Stack spacing={1} alignItems="flex-start" textAlign="left" mb={{ xs: 4, md: 6 }}>
          <Typography
            component={motion.h2}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            variant="h4"
            fontWeight={800}
            sx={{ color: "#0f172a" }}
          >
            About Us
          </Typography>
          <Box sx={{ width: 56, height: 4, backgroundColor: "#b71c1c", borderRadius: 2 }} />
        </Stack>

        {/* Intro Text */}
        <Stack spacing={3} alignItems="flex-start" textAlign="left" mb={{ xs: 6, md: 8 }}>
          <Typography
            component={motion.p}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            sx={{
              maxWidth: 1100,
              color: "rgba(0, 0, 0, 0.80)",
              fontSize: { xs: 14, sm: 15, md: 16 },
              lineHeight: 1.85,
            }}
          >
            J. K. Lampart & Co. Advocates is a leading law firm dedicated to providing comprehensive legal services with a
            focus on delivering effective, client-centered solutions. Established with a vision to offer expert legal
            counsel and representation, we serve individuals, businesses, and organizations across various sectors. Our
            team of experienced attorneys brings in-depth knowledge and a client-focused approach to every case. Whether
            you're seeking advice on corporate law, estate planning, family matters, or navigating complex litigation, we
            are committed to providing clear, actionable legal guidance. At J. K. Lampart & Co. Advocates, we pride
            ourselves on our integrity, transparency, and dedication to achieving the best possible outcomes for our
            clients. Our high standards of professionalism and ethical practice ensure that your legal matters are handled
            with the utmost care and expertise.
          </Typography>
        </Stack>

        {/* Value Cards */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          gap={{ xs: 3, md: 3 }}
          flexWrap="wrap"
          justifyContent={{ md: "space-between" }}
        >
          {cards.map((card, i) => (
            <MotionBox
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              sx={{
                flex: "1 1 300px",
                maxWidth: { md: "32%" },
              }}
            >
              <Card
                component={motion.div}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 2,
                  border: "1px solid rgba(0,0,0,0.2)",
                  overflow: "hidden",
                  boxShadow: "0 6px 24px rgba(0,0,0,0.01)",
                  bgcolor: "#fff",
                }}
              >
                <Box
                  sx={{
                    height: { xs: 180, sm: 200 },
                    backgroundImage: `url(${card.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                  }}
                />
                <CardContent sx={{ bgcolor: "#fff" }}>
                  <Typography variant="h6" fontWeight={800} sx={{ color: "#0f172a", mb: 1 }}>
                    {card.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#4b5563", lineHeight: 1.7 }}>
                    {card.body}
                  </Typography>
                </CardContent>
              </Card>
            </MotionBox>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
