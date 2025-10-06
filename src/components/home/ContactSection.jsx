// ContactSection.jsx (with Framer Motion)
import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { motion } from "framer-motion";

const BRAND_MAROON = "#7a0e18";

// ——— framer-motion variants ———
const ease = [0.2, 0.65, 0.3, 0.9];

const sectionStagger = {
  hidden: { opacity: 1 },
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
  hidden: { width: 0, opacity: 0.7 },
  show: { width: 72, opacity: 1, transition: { duration: 0.5, ease } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
};

export default function ContactSection() {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send to your API
    console.log("Contact form:", form);
  };

  return (
    <Box component="section" id="contact" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* Heading */}
        <Box
          component={motion.div}
          variants={sectionStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}
        >
          <Typography variant="h4" component={motion.h2} variants={fadeUp} sx={{ fontWeight: 800, mb: 1 }}>
            Get In Touch
          </Typography>

          <Box
            component={motion.div}
            variants={growLine}
            sx={{ height: 4, bgcolor: BRAND_MAROON, borderRadius: 999, mx: "auto", mb: 2 }}
          />

          <Typography
            component={motion.p}
            variants={fadeUp}
            sx={{ maxWidth: 760, mx: "auto", color: "text.secondary", lineHeight: 1.7 }}
          >
            Schedule a consultation with our experienced attorneys to discuss your legal needs.
          </Typography>
        </Box>

        {/* Two-column layout (flex) */}
        <Box
          component={motion.div}
          variants={sectionStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            alignItems: "flex-start",
            justifyContent: "center",
          }}
        >
          {/* Left: Form */}
          <Box sx={{ flexBasis: { xs: "100%", md: "56%" }, maxWidth: { xs: "100%", md: "56%" } }}>
            <Card
              component={motion.div}
              variants={cardVariant}
              whileHover={{ y: -4, boxShadow: "0 16px 32px rgba(0,0,0,0.12)" }}
              transition={{ duration: 0.3, ease }}
              sx={{
                borderRadius: 3,
                border: "1px dashed rgba(0,0,0,0.18)",
                boxShadow: "0 1px 1px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.08)",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography component={motion.p} variants={fadeUp} sx={{ fontWeight: 800, mb: 2 }}>
                  Get in Touch
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>
                  <Stack
                    component={motion.div}
                    variants={sectionStagger}
                    spacing={2}
                    direction={{ xs: "column", sm: "row" }}
                    sx={{ mb: 2 }}
                  >
                    <Box component={motion.div} variants={fadeUp} sx={{ flex: 1 }}>
                      <TextField
                        label="Full Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        fullWidth
                      />
                    </Box>
                    <Box component={motion.div} variants={fadeUp} sx={{ flex: 1 }}>
                      <TextField
                        label="Email Address"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        type="email"
                        fullWidth
                      />
                    </Box>
                  </Stack>

                  <Box component={motion.div} variants={fadeUp}>
                    <TextField
                      label="Phone Number"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      fullWidth
                      sx={{ mb: 2 }}
                    />
                  </Box>

                  <Box component={motion.div} variants={fadeUp}>
                    <Select
                      displayEmpty
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      fullWidth
                      sx={{ mb: 2 }}
                      renderValue={(v) =>
                        v ? v : <span style={{ color: "#888" }}>Select a service</span>
                      }
                    >
                      <MenuItem value="Corporate Law">Corporate Law</MenuItem>
                      <MenuItem value="Family Law">Family Law</MenuItem>
                      <MenuItem value="Real Estate Law">Real Estate Law</MenuItem>
                      <MenuItem value="IP Law">Intellectual Property</MenuItem>
                      <MenuItem value="Personal Injury">Personal Injury</MenuItem>
                      <MenuItem value="Criminal Defense">Criminal Defense</MenuItem>
                    </Select>
                  </Box>

                  <Box component={motion.div} variants={fadeUp}>
                    <TextField
                      label="Your Message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      fullWidth
                      multiline
                      minRows={4}
                      sx={{ mb: 3 }}
                    />
                  </Box>

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    component={motion.button}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    sx={{
                      py: 1.4,
                      fontWeight: 700,
                      textTransform: "none",
                      borderRadius: 2,
                      bgcolor: BRAND_MAROON,
                      "&:hover": { bgcolor: "#5b0c12" },
                    }}
                  >
                    Schedule Consultation
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Box>

          {/* Right: Office Info + Callout */}
          <Box
            sx={{
              flexBasis: { xs: "100%", md: "40%" },
              maxWidth: { xs: "100%", md: "40%" },
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            {/* Office info */}
            <Card
              component={motion.div}
              variants={cardVariant}
              whileHover={{ y: -4, boxShadow: "0 16px 32px rgba(0,0,0,0.12)" }}
              transition={{ duration: 0.3, ease }}
              sx={{
                borderRadius: 3,
                border: "1px dashed rgba(0,0,0,0.18)",
                boxShadow: "0 1px 1px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.08)",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography component={motion.p} variants={fadeUp} sx={{ fontWeight: 800, mb: 2 }}>
                  Our Office
                </Typography>

                <InfoRow
                  icon={<LocationOnIcon color="error" />}
                  title="Address"
                  body={
                    <>
                      123 Sarit Avenue, Suite 500
                      <br />
                      Westlands, Kenya
                    </>
                  }
                />

                <InfoRow
                  icon={<PhoneIcon color="error" />}
                  title="Phone"
                  body={<a href="tel:+254712332667">(+254) 712332667</a>}
                />

                <InfoRow
                  icon={<EmailIcon color="error" />}
                  title="Email"
                  body={<a href="mailto:legal@jklampartadvocates.co.ke">legal@jklampartadvocates.co.ke</a>}
                />

                <InfoRow
                  icon={<AccessTimeIcon color="error" />}
                  title="Office Hours"
                  body={
                    <>
                      Monday – Friday: 9:00 AM – 6:00 PM
                      <br />
                      Saturday: 10:00 AM – 2:00 PM
                      <br />
                      Sunday: Closed
                    </>
                  }
                />
              </CardContent>
            </Card>

            {/* Callout */}
            <Card
              component={motion.div}
              variants={cardVariant}
              whileHover={{ y: -4, boxShadow: "0 16px 32px rgba(0,0,0,0.18)" }}
              transition={{ duration: 0.3, ease }}
              sx={{
                borderRadius: 3,
                bgcolor: BRAND_MAROON,
                color: "common.white",
                boxShadow: "0 1px 1px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.16)",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography component={motion.p} variants={fadeUp} sx={{ fontWeight: 800, mb: 1.5 }}>
                  Free Case Evaluation
                </Typography>
                <Typography component={motion.p} variants={fadeUp} sx={{ opacity: 0.95, mb: 2 }}>
                  We offer a free initial consultation to discuss your case and explore your legal options.
                  Contact us today to schedule your appointment.
                </Typography>

                <Button
                  variant="contained"
                  href="tel:+254712332667"
                  component={motion.a}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  sx={{
                    bgcolor: "common.white",
                    color: BRAND_MAROON,
                    fontWeight: 700,
                    textTransform: "none",
                    borderRadius: 2,
                    "&:hover": { bgcolor: "#f7f7f7" },
                  }}
                >
                  Call (+254) 712-332667
                </Button>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

/* Small helper for office rows */
function InfoRow({ icon, title, body }) {
  return (
    <Stack
      component={motion.div}
      variants={fadeUp}
      direction="row"
      spacing={2}
      sx={{ mb: 2.5 }}
      whileHover={{ x: 2 }}
      transition={{ duration: 0.2 }}
    >
      <Box component={motion.div} initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.6 }}>
        <Box sx={{ mt: "2px" }}>{icon}</Box>
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{title}</Typography>
        <Typography sx={{ color: "text.secondary" }}>{body}</Typography>
      </Box>
    </Stack>
  );
}
