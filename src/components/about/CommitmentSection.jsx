import React from "react";
import { Box, Container, Stack, Typography, Avatar } from "@mui/material";
import { motion } from "framer-motion";
import GavelIcon from "@mui/icons-material/Gavel";
import BalanceIcon from "@mui/icons-material/Balance";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

import topImgA from "../../assets/images/cbg.jpg"
import topImgB from "../../assets/images/cbg2.jpg"

import bottomImgA from "../../assets/images/cbg3.jpg"
import bottomImgB from "../../assets/images/cbg4.jpg"
const MotionBox = motion(Box);

export default function CommitmentSection({
  title = "Commitment to Excellence in Our Work",
  description = `At J. K. Lampart & Co. Advocates, we uphold the highest standards of professionalism by conducting thorough legal analysis, maintaining transparent communication, paying attention to detail, adopting a client-centered approach, and ensuring efficiency and timeliness in every case we handle.\nThis dedication to excellence ensures that our clients receive not only top-tier legal representation but also the confidence that their matters are handled with integrity, diligence, and expertise. At J. K. Lampart & Co. Advocates, we don't just meet expectations—we exceed them.`,
 

  points = [
    {
      icon: <GavelIcon />,
      title: "Professionalism & Ethics",
      body:
        "We adhere to strict professional and moral standards, ensuring that every legal decision and action is guided by honesty, fairness, and respect for the law.",
    },
    {
      icon: <BalanceIcon />,
      title: "Client-Centered Practice",
      body:
        "Our clients are our top priority. We take the time to understand their needs, provide clear legal guidance, and remain dedicated to achieving the best possible outcomes.",
    },
    {
      icon: <WorkspacePremiumIcon />,
      title: "Transparency & Trust",
      body:
        "We believe in open and honest communication. From legal advice to case progress, our clients are always informed and empowered to make the right decisions.",
    },
  ],
}) {
  return (
    <Box component={motion.section} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      sx={{ py: { xs: 8, md: 12 }, backgroundColor: "#fff", color: "#121212" }}>
      <Container>
        
        <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 6, md: 8 }} alignItems={{ xs: "flex-start", md: "center" }}>
          <Stack flex={1} spacing={2}>
            <Typography component={motion.h2} initial={{ y: 16, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              sx={{
                fontSize: { xs: 28, sm: 34, md: 42 },
                fontWeight: 900,
                color: "#121212",
                WebkitTextStroke: "1px rgba(255,255,255,0.3)",
                textShadow: "0 2px 18px rgba(255,255,255,0.06)",
              }}>
              {title}
            </Typography>
            <Typography component={motion.p} initial={{ y: 14, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.05 }}
              sx={{ whiteSpace: "pre-line", color: "#121212d8", maxWidth: 640, lineHeight: 1.8 }}>
              {description}
            </Typography>
          </Stack>

          {/* Collage right */}
          <Box flex={1} sx={{ position: "relative", width: "100%", minHeight: 320 }}>
            <MotionBox
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              sx={{
                position: "absolute",
                right: { xs: 0, md: 32 },
                top: 0,
                width: { xs: "70%", sm: 300, md: 340 },
                height: { xs: 180, sm: 200, md: 440 },
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: 3,
                backgroundImage: `url(${topImgA})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <MotionBox
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              sx={{
                position: "absolute",
                right: { xs: 16, md: 80 },
                top: { xs: 120, sm: 140, md: 160 },
                width: { xs: "60%", sm: 260, md: 300 },
                height: { xs: 180, sm: 200, md: 340 },
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: 4,
                backgroundImage: `url(${topImgB})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </Box>
        </Stack>

        {/* Spacing between rows */}
        <Box sx={{ height: { xs: 64, md: 140 } }} />

        {/* Row 2: Collage (left) + Bullet points (right) */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 6, md: 8 }} alignItems={{ xs: "flex-start", md: "center" }}>
          {/* Collage left */}
          <Box flex={1} sx={{ position: "relative", width: "100%", minHeight: 360 }}>
            <MotionBox
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              sx={{
                position: "absolute",
                left: { xs: 0, md: 24 },
                bottom: { xs: 40, md: 0 },
                width: { xs: "75%", sm: 360, md: 420 },
                height: { xs: 200, sm: 220, md: 460 },
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: 3,
                backgroundImage: `url(${bottomImgA})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <MotionBox
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              sx={{
                position: "absolute",
                left: { xs: 80, md: 160 },
                bottom: { xs: 0, md: -40 },
                width: { xs: "55%", sm: 260, md: 300 },
                height: { xs: 180, sm: 200, md: 240 },
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: 4,
                backgroundImage: `url(${bottomImgB})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </Box>

          {/* Points right */}
          <Stack flex={1} spacing={4}>
            {points.map((p, idx) => (
              <Stack key={idx} direction="row" spacing={2} alignItems="flex-start"
                component={motion.div}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Avatar variant="rounded" sx={{ bgcolor: "#7b1c1c", color: "#fff", width: 40, height: 40 }}>
                  {p.icon}
                </Avatar>
                <Stack spacing={0.5}>
                  <Typography fontWeight={800} sx={{ color: "#121212" }}>{p.title}</Typography>
                  <Typography sx={{ color: "#121212d8", lineHeight: 1.8 }}>{p.body}</Typography>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
