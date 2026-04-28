import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import { motion } from "framer-motion";

// ─── Données clients (logos texte-fallback en attendant les vraies images) ───
const defaultClients = [
    { id: 1, nom: "Habitat Pro", logo: null },
    { id: 2, nom: "WUSU", logo: null },
    { id: 3, nom: "Orthodoxe Russia Toamasina", logo: null },
    { id: 4, nom: "DigitalSub", logo: null },
];

function ClientLogo({ nom, logo }) {
    return (
        <Box
            sx={{
                minWidth: "160px",
                height: "72px",
                mx: 2,
                px: 4,
                borderRadius: "14px",
                backgroundColor: "var(--bg-white, #fff)",
                border: "1.5px solid var(--gray100, #f1f5f9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                flexShrink: 0,
                transition: "all 0.3s ease",
                "&:hover": {
                    borderColor: "var(--primary300)",
                    boxShadow: "0 4px 20px rgba(99,102,241,0.12)",
                    transform: "translateY(-2px)",
                },
            }}
        >
            {logo ? (
                <Box component="img" src={logo} alt={nom} sx={{ maxHeight: "36px", maxWidth: "120px", objectFit: "contain", filter: "grayscale(1)", opacity: 0.7, "&:hover": { filter: "grayscale(0)", opacity: 1 }, transition: "all 0.3s" }} />
            ) : (
                <Typography
                    sx={{
                        fontWeight: 800,
                        fontSize: "1rem",
                        color: "var(--gray500, #94a3b8)",
                        letterSpacing: "-0.02em",
                        userSelect: "none",
                        "&:hover": { color: "var(--primary500)" },
                        transition: "color 0.3s",
                    }}
                >
                    {nom}
                </Typography>
            )}
        </Box>
    );
}

export default function HappyClients({ clients: propClients }) {
    const dataClients = (propClients && propClients.length > 0) 
        ? propClients.map(c => ({ id: c.id, nom: c.name, logo: c.logo_url }))
        : defaultClients;

    // On ne fait défiler que si on a assez de clients pour justifier un mouvement infini
    const shouldScroll = dataClients.length > 4;
    const loopClients = shouldScroll 
        ? [...dataClients, ...dataClients, ...dataClients] 
        : dataClients;

    return (
        <Box
            component="section"
            id="clients"
            sx={{
                py: { xs: 8, md: 10 },
                backgroundColor: "var(--gray50, #f8f9fa)",
                overflow: "hidden",
            }}
        >
            {/* ── En-tête ── */}
            <Box
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                sx={{ textAlign: "center", mb: 6, px: 4 }}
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
                    Ils m'ont fait confiance, et vous alors?
                </Typography>
                <Typography
                    level="h2"
                    sx={{ fontWeight: 900, fontSize: { xs: "1.8rem", md: "2.4rem" }, lineHeight: 1.2 }}
                >
                    Clients heureux
                </Typography>
            </Box>

            {/* ── Bande défilante ── */}
            <Box sx={{ position: "relative" }}>
                <Box sx={{
                    position: "absolute", left: 0, top: 0, bottom: 0, width: "100px", zIndex: 2,
                    background: "linear-gradient(to right, var(--gray50, #f8f9fa), transparent)",
                    pointerEvents: "none",
                }} />
                <Box sx={{
                    position: "absolute", right: 0, top: 0, bottom: 0, width: "100px", zIndex: 2,
                    background: "linear-gradient(to left, var(--gray50, #f8f9fa), transparent)",
                    pointerEvents: "none",
                }} />

                <Box
                    component={motion.div}
                    animate={shouldScroll ? { x: ["0%", "-33.33%"] } : {}}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    sx={{ 
                        display: "flex", 
                        width: "max-content", 
                        py: 1,
                        mx: shouldScroll ? 0 : "auto", // Centrer si pas assez de clients
                        justifyContent: "center"
                    }}
                >
                    {loopClients.map((client, i) => (
                        <ClientLogo key={`${client.id}-${i}`} nom={client.nom} logo={client.logo} />
                    ))}
                </Box>
            </Box>
        </Box>
    );
}
