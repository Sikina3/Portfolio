import { useState } from "react";
import { useForm } from "@inertiajs/react";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import Input from "@mui/joy/Input";
import Textarea from "@mui/joy/Textarea";
import { motion } from "framer-motion";
import MyButton from "@/Components/MyButton";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SendIcon from "@mui/icons-material/Send";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";

const inputSx = {
    borderRadius: "12px",
    backgroundColor: "var(--gray50, #f8f9fa)",
    border: "1.5px solid var(--gray200, #e2e8f0)",
    fontSize: "0.95rem",
    "--Input-focusedHighlight": "var(--primary400)",
    "&:hover": { borderColor: "var(--primary300)" },
};

export default function Contact({ settings }) {
    const { data, setData, post, processing, reset, wasSuccessful } = useForm({
        nom: "",
        email: "",
        sujet: "",
        message: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => reset(),
            preserveScroll: true
        });
    };

    const contactInfo = [
        { icon: EmailIcon, label: "Email", value: settings?.email || "anaissikina48@gmail.com", color: "var(--primary400)" },
        { icon: PhoneIcon, label: "Whatsapp", value: settings?.phone || "+261 34 29 438 02", color: "var(--gray600)" },
        { icon: LocationOnIcon, label: "Localisation", value: settings?.location || "Toamasina Tanamakoa, Madagascar", color: "var(--primary900)" },
    ];

    return (
        <Box
            component="section"
            id="contact"
            sx={{
                minHeight: "100vh",
                backgroundColor: "var(--gray50, #f8f9fa)",
                px: { xs: 3, md: 10 },
                py: { xs: 10, md: 14 },
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            {/* ── En-tête ── */}
            <Box
                component={motion.div}
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                sx={{ textAlign: "center", mb: { xs: 6, md: 10 } }}
            >
                <Typography
                    level="h4"
                    sx={{
                        color: "var(--primary500)",
                        fontWeight: 700,
                        fontSize: "0.8rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        mb: 1.5,
                    }}
                >
                    Contact
                </Typography>
                <Typography
                    level="h2"
                    sx={{ fontWeight: 900, fontSize: { xs: "2rem", md: "2.8rem" }, lineHeight: 1.2, mb: 2 }}
                >
                    Parlons de votre projet
                </Typography>
                <Typography sx={{ color: "var(--gray600)", fontSize: "1.05rem", maxWidth: "500px", mx: "auto", lineHeight: 1.7 }}>
                    Une idée, une question, une collaboration ? Envoyez-moi un message et je vous réponds sous 24h.
                </Typography>
                <Box sx={{ width: "60px", height: "4px", borderRadius: "2px", background: "linear-gradient(90deg, var(--primary400), var(--primary600))", mx: "auto", mt: 3 }} />
            </Box>

            {/* ── Grille 2 colonnes ── */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "1fr 1.6fr" },
                    gap: { xs: 4, md: 6 },
                    width: "100%",
                    maxWidth: "1100px",
                }}
            >
                {/* ── Infos de contact ── */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    sx={{ display: "flex", flexDirection: "column", gap: 3 }}
                >
                    {contactInfo.map(({ icon: Icon, label, value, color }) => (
                        <Box
                            key={label}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                                p: 2.5,
                                borderRadius: "16px",
                                backgroundColor: "var(--bg-white, #fff)",
                                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                                border: "1.5px solid var(--gray100, #f1f5f9)",
                                transition: "all 0.3s ease",
                                "&:hover": { borderColor: color, boxShadow: `0 4px 20px ${color}22`, transform: "translateX(4px)" },
                            }}
                        >
                            <Box sx={{ p: 1.5, borderRadius: "12px", backgroundColor: `${color}18`, color, display: "flex", flexShrink: 0 }}>
                                <Icon sx={{ fontSize: "1.3rem" }} />
                            </Box>
                            <Box>
                                <Typography sx={{ fontSize: "0.75rem", color: "var(--gray500)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                                    {label}
                                </Typography>
                                <Typography sx={{ fontWeight: 700, fontSize: "0.95rem" }}>{value}</Typography>
                            </Box>
                        </Box>
                    ))}

                    {/* Réseaux */}
                    <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                        {settings?.linkedin && (
                            <Box
                                component="a"
                                href={settings.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                    width: 48, height: 48,
                                    borderRadius: "12px",
                                    backgroundColor: "var(--bg-white, #fff)",
                                    border: "1.5px solid var(--gray100)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "#0077b5",
                                    transition: "all 0.25s ease",
                                    "&:hover": { backgroundColor: "#0077b5", color: "#fff", borderColor: "#0077b5", transform: "translateY(-3px)" },
                                }}
                            >
                                <LinkedInIcon />
                            </Box>
                        )}
                        {settings?.github && (
                            <Box
                                component="a"
                                href={settings.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                    width: 48, height: 48,
                                    borderRadius: "12px",
                                    backgroundColor: "var(--bg-white, #fff)",
                                    border: "1.5px solid var(--gray100)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "#24292e",
                                    transition: "all 0.25s ease",
                                    "&:hover": { backgroundColor: "#24292e", color: "#fff", borderColor: "#24292e", transform: "translateY(-3px)" },
                                }}
                            >
                                <GitHubIcon />
                            </Box>
                        )}
                    </Box>
                </Box>

                {/* ── Formulaire ── */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        sx={{
                            backgroundColor: "var(--bg-white, #fff)",
                            borderRadius: "24px",
                            p: { xs: 3, md: 5 },
                            boxShadow: "0 4px 32px rgba(0,0,0,0.07)",
                            border: "1.5px solid var(--gray100, #f1f5f9)",
                            display: "flex",
                            flexDirection: "column",
                            gap: 2.5,
                        }}
                    >
                        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
                            <Box>
                                <Typography sx={{ fontSize: "0.82rem", fontWeight: 600, mb: 0.8, color: "var(--gray700)" }}>Votre nom</Typography>
                                <Input
                                    name="nom"
                                    value={data.nom}
                                    onChange={e => setData('nom', e.target.value)}
                                    placeholder=""
                                    required
                                    sx={inputSx}
                                />
                            </Box>
                            <Box>
                                <Typography sx={{ fontSize: "0.82rem", fontWeight: 600, mb: 0.8, color: "var(--gray700)" }}>Email</Typography>
                                <Input
                                    name="email"
                                    type="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    placeholder=""
                                    required
                                    sx={inputSx}
                                />
                            </Box>
                        </Box>

                        <Box>
                            <Typography sx={{ fontSize: "0.82rem", fontWeight: 600, mb: 0.8, color: "var(--gray700)" }}>Sujet</Typography>
                            <Input
                                name="sujet"
                                value={data.sujet}
                                onChange={e => setData('sujet', e.target.value)}
                                placeholder="Développement d'une application mobile..."
                                required
                                sx={inputSx}
                            />
                        </Box>

                        <Box>
                            <Typography sx={{ fontSize: "0.82rem", fontWeight: 600, mb: 0.8, color: "var(--gray700)" }}>Message</Typography>
                            <Textarea
                                name="message"
                                value={data.message}
                                onChange={e => setData('message', e.target.value)}
                                placeholder="Décrivez votre projet, vos besoins, votre budget approximatif..."
                                minRows={5}
                                required
                                sx={{
                                    ...inputSx,
                                    "--Textarea-focusedHighlight": "var(--primary400)",
                                }}
                            />
                        </Box>

                        {wasSuccessful && (
                            <Box sx={{ p: 2, borderRadius: "12px", backgroundColor: "#d1fae5", border: "1px solid #6ee7b7" }}>
                                <Typography sx={{ color: "#065f46", fontWeight: 600, fontSize: "0.9rem", textAlign: "center" }}>
                                    ✅ Message envoyé ! Je vous réponds sous 24h.
                                </Typography>
                            </Box>
                        )}

                        <MyButton
                            type="submit"
                            nom={processing ? "Envoi..." : "Envoyer le message"}
                            disabled={processing}
                            iconRight={<SendIcon sx={{ fontSize: "1rem" }} />}
                            variant="solid"
                            sx={{
                                borderRadius: "12px",
                                py: 1.5,
                                fontWeight: 700,
                                fontSize: "0.95rem",
                                alignSelf: "flex-end",
                                px: 5,
                            }}
                        />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}