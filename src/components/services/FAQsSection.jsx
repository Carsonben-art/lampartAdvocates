import React from "react";
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const defaultFaqs = [
  {
    q: "Do you handle matters that span multiple practice areas?",
    a: "Yes. During your initial consultation, our attorneys assess your situation and assemble the right cross‑disciplinary team. We collaborate across practice areas when your matter benefits from it.",
  },
  {
    q: "What should I expect at the initial consultation?",
    a: "We learn your goals, discuss potential approaches and likely outcomes, and explain our fee structure. Bring any relevant documents and questions so we can advise you clearly.",
  },
  {
    q: "How do your fees work?",
    a: "Depending on the matter, we offer hourly, flat‑fee, contingency, and retainer options. We’ll recommend the most appropriate arrangement and provide transparent estimates.",
  },
  {
    q: "Do you represent clients outside your city or country?",
    a: "Yes. With secure technology we serve clients nationally and internationally for many matters. For local court appearances, we coordinate with trusted partner firms or arrange travel as needed.",
  },
  {
    q: "How do you keep clients informed?",
    a: "Client communication is a priority. Expect regular updates through your preferred channels, direct access to your attorney, and a secure portal for documents, messages, and billing.",
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

export default function FAQsSection({ faqs = defaultFaqs }) {
  

  return (
    <Box
      component="section"
      sx={{
        bgcolor: "#fff",
        color: "#1f2937",
        py: { xs: 8, sm: 10 },
      }}
    >
      <Container maxWidth="md">
        {/* Title */}
        <MotionBox
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={containerVariants}
          sx={{ textAlign: "center", mb: { xs: 5, sm: 7 } }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 1,
              color: "#111827",
            }}
          >
            Frequently Asked Questions
          </Typography>
          <Box
            sx={{
              width: 56,
              height: 4,
              mx: "auto",
              mb: 2,
              borderRadius: 2,
              bgcolor: "#e91e63",
            }}
          />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 400,
              color: "#374151",
              letterSpacing: 0.2,
            }}
          >
            Find answers to common questions about our legal services and approach.
          </Typography>
        </MotionBox>

        {/* FAQ List */}
        <Box>
          {faqs.map((item, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={itemVariants}
            >
              <Accordion
                disableGutters
                sx={{
                  bgcolor: "#ffffff",
                  color: "#1f2937",
                  boxShadow: "none",
                  
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: "#6b7280" }} />}
                  sx={{
                    px: 2,
                    minHeight: 64,
                    "& .MuiAccordionSummary-content": {
                      my: 1,
                    },
                    "&:hover": {
                      color: "#111827",
                    },
                  }}
                >
                  <Typography
                    component="h3"
                    variant="h6"
                    sx={{ fontWeight: 600, fontSize: { xs: 16, sm: 18 } }}
                  >
                    {item.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
                  <Typography sx={{ color: "#4b5563", lineHeight: 1.8 }}>
                    {item.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Divider
                sx={{
                  my: { xs: 2, sm: 3 },
                  borderColor: "#e5e7eb",
                }}
              />
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
