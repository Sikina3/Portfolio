import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import { motion } from "framer-motion";
import MyButton from "@/Components/MyButton";
import EastIcon from "@mui/icons-material/East";
import LightbulbIcon from "@mui/icons-material/Lightbulb";

export default function ProjectCTA() {
    return (
        <Box
            component="section"
            id="project-cta"
            sx={{
                position: "relative",
                overflow: "hidden",
                background: "var(--gray900)",
                px: { xs: 4, md: 6 },
                py: { xs: 10, md: 6 },
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
            }}
        >

            {/* ── Icône animée ── */}
            <Box
                component={motion.div}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                sx={{
                    mb: 3,
                    width: 64, height: 64, borderRadius: "18px",
                    background: "linear-gradient(135deg, var(--primary400), var(--primary600))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    // boxShadow: "0 8px 32px rgba(99,102,241,0.4)",
                }}
            >
                <LightbulbIcon sx={{ fontSize: "1.8rem", color: "#fff" }} />
            </Box>

            {/* ── Texte ── */}
            <Box
                component={motion.div}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <Typography
                    level="h2"
                    sx={{
                        color: "#fff",
                        fontSize: { xs: "2rem", md: "2.8rem" },
                        fontWeight: 900,
                        lineHeight: 1.2,
                        mb: 2,
                    }}
                >
                    Avez-vous une idée de projet ?
                </Typography>

                <Typography
                    sx={{
                        color: "var(--gray300)",
                        fontSize: "1.1rem",
                        maxWidth: "540px",
                        mx: "auto",
                        lineHeight: 1.8,
                        mb: 5,
                    }}
                >
                    Discutons-en ensemble ! Que ce soit une application mobile, un site web ou une application web, je suis là pour donner vie à votre vision avec passion et expertise.
                </Typography>

                <Box
                    component={motion.div}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                >
                    <a href="#contact" style={{ textDecoration: 'none' }}>
                        <MyButton
                            nom="Discutons de votre projet"
                            iconRight={<EastIcon />}
                            variant="solid"
                            sx={{
                                borderRadius: "50px",
                                px: 5,
                                py: 1.5,
                                fontSize: "1rem",
                                fontWeight: 700,
                                "&:hover": {
                                    transform: "translateY(-2px)",
                                    backgroundColor: "var(--primary500)"
                                },
                                transition: "all 0.25s ease",
                            }}
                        />
                    </a>
                </Box>
            </Box>
        </Box>
    );
}
