// ContactSection.jsx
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

const BRAND_MAROON = "#7a0e18"; // tweak to your brand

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
        <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            Get In Touch
          </Typography>
          <Box
            sx={{
              width: 72,
              height: 4,
              bgcolor: BRAND_MAROON,
              borderRadius: 999,
              mx: "auto",
              mb: 2,
            }}
          />
          <Typography
            sx={{
              maxWidth: 760,
              mx: "auto",
              color: "text.secondary",
              lineHeight: 1.7,
            }}
          >
            Schedule a consultation with our experienced attorneys to discuss
            your legal needs.
          </Typography>
        </Box>

        {/* Two-column layout (flex) */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            alignItems: "flex-start",
            justifyContent: "center",
          }}
        >
          {/* Left: Form */}
          <Box
            sx={{
              flexBasis: { xs: "100%", md: "56%" },
              maxWidth: { xs: "100%", md: "56%" },
            }}
          >
            <Card
              sx={{
                borderRadius: 3,
                border: "1px dashed rgba(0,0,0,0.18)",
                boxShadow:
                  "0 1px 1px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.08)",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography sx={{ fontWeight: 800, mb: 2 }}>
                  Get in Touch
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{ mb: 2 }}
                  >
                    <TextField
                      label="Full Name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      fullWidth
                    />
                    <TextField
                      label="Email Address"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      type="email"
                      fullWidth
                    />
                  </Stack>

                  <TextField
                    label="Phone Number"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    fullWidth
                    sx={{ mb: 2 }}
                  />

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

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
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
              sx={{
                borderRadius: 3,
                border: "1px dashed rgba(0,0,0,0.18)",
                boxShadow:
                  "0 1px 1px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.08)",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography sx={{ fontWeight: 800, mb: 2 }}>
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
                  body={<a href="tel:+254743987455">(+254) 712332667</a>}
                />

                <InfoRow
                  icon={<EmailIcon color="error" />}
                  title="Email"
                  body={<a href="mailto:info@jkadvocates.com">legal@jklampartadvocates.co.ke</a>}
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
              sx={{
                borderRadius: 3,
                bgcolor: BRAND_MAROON,
                color: "common.white",
                boxShadow:
                  "0 1px 1px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.16)",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography sx={{ fontWeight: 800, mb: 1.5 }}>
                  Free Case Evaluation
                </Typography>
                <Typography sx={{ opacity: 0.95, mb: 2 }}>
                  We offer a free initial consultation to discuss your case and
                  explore your legal options. Contact us today to schedule your
                  appointment.
                </Typography>

                <Button
                  variant="contained"
                  href="tel:+2541234567"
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
    <Stack direction="row" spacing={2} sx={{ mb: 2.5 }}>
      <Box sx={{ mt: "2px" }}>{icon}</Box>
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 0.5 }}>{title}</Typography>
        <Typography sx={{ color: "text.secondary" }}>{body}</Typography>
      </Box>
    </Stack>
  );
}
