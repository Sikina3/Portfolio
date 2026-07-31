import { useState } from "react";
import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import Chip from "@mui/joy/Chip";
import { motion, AnimatePresence } from "framer-motion";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import LanguageIcon from "@mui/icons-material/Language";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import StorageIcon from "@mui/icons-material/Storage";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ImageNotSupportedIcon from "@mui/icons-material/ImageNotSupported";

const typeConfig = {
    "Application Mobile": { icon: SmartphoneIcon, color: "var(--primary500)", bg: "var(--primary50, #f0f4ff)" },
    "Site Web": { icon: LanguageIcon, color: "#0ea5e9", bg: "#e0f2fe" },
    "UI/UX Design": { icon: DesignServicesIcon, color: "#a855f7", bg: "#f3e8ff" },
    "API / Backend": { icon: StorageIcon, color: "#10b981", bg: "#d1fae5" },
};

// ── Galerie de screenshots ───────────────────────────────────────────────────
function ScreenshotGallery({ screenshots }) {
    const [current, setCurrent] = useState(0);

    if (!screenshots || screenshots.length === 0) {
        return (
            <Box sx={{
                height: "260px",
                borderRadius: "16px",
                backgroundColor: "var(--gray100, #f1f5f9)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                color: "var(--gray400)",
            }}>
                <ImageNotSupportedIcon sx={{ fontSize: "2.5rem" }} />
                <Typography sx={{ fontSize: "0.85rem", color: "var(--gray400)" }}>
                    Captures d'écran à venir
                </Typography>
            </Box>
        );
    }

    const prev = () => setCurrent((c) => (c - 1 + screenshots.length) % screenshots.length);
    const next = () => setCurrent((c) => (c + 1) % screenshots.length);

    return (
        <Box>
            {/* Image principale */}
            <Box sx={{ position: "relative", borderRadius: "16px", overflow: "hidden", height: { xs: "200px", sm: "300px", md: "380px" }, backgroundColor: "var(--gray100)" }}>
                <AnimatePresence mode="wait">
                    <motion.img
                        key={current}
                        src={screenshots[current]}
                        alt={`Screenshot ${current + 1}`}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.25 }}
                        style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                    />
                </AnimatePresence>

                {/* Boutons prev/next */}
                {screenshots.length > 1 && (
                    <>
                        <Box
                            component="button"
                            onClick={prev}
                            sx={{
                                position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
                                width: 40, height: 40, borderRadius: "50%",
                                backgroundColor: "rgba(255,255,255,0.9)",
                                border: "none", cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                                transition: "all 0.2s",
                                "&:hover": { backgroundColor: "#fff", transform: "translateY(-50%) scale(1.1)" },
                            }}
                        >
                            <ArrowBackIosNewIcon sx={{ fontSize: "0.9rem", color: "var(--gray700)" }} />
                        </Box>
                        <Box
                            component="button"
                            onClick={next}
                            sx={{
                                position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                                width: 40, height: 40, borderRadius: "50%",
                                backgroundColor: "rgba(255,255,255,0.9)",
                                border: "none", cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                                transition: "all 0.2s",
                                "&:hover": { backgroundColor: "#fff", transform: "translateY(-50%) scale(1.1)" },
                            }}
                        >
                            <ArrowForwardIosIcon sx={{ fontSize: "0.9rem", color: "var(--gray700)" }} />
                        </Box>
                    </>
                )}

                {/* Compteur */}
                <Box sx={{
                    position: "absolute", bottom: 12, right: 14,
                    backgroundColor: "rgba(0,0,0,0.5)", color: "#fff",
                    px: 1.5, py: 0.5, borderRadius: "20px", fontSize: "0.75rem", fontWeight: 600,
                }}>
                    {current + 1} / {screenshots.length}
                </Box>
            </Box>

            {/* Thumbnails */}
            {screenshots.length > 1 && (
                <Box sx={{ display: "flex", gap: 1.5, mt: 2, overflowX: "auto", pb: 1, scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
                    {screenshots.map((src, i) => (
                        <Box
                            key={i}
                            component="img"
                            src={src}
                            alt={`thumb-${i}`}
                            onClick={() => setCurrent(i)}
                            sx={{
                                width: 72, height: 52, objectFit: "cover",
                                borderRadius: "8px", flexShrink: 0, cursor: "pointer",
                                border: i === current ? "2.5px solid var(--primary500)" : "2.5px solid transparent",
                                opacity: i === current ? 1 : 0.6,
                                transition: "all 0.2s",
                                "&:hover": { opacity: 1 },
                            }}
                        />
                    ))}
                </Box>
            )}
        </Box>
    );
}

// ── Modal principal ──────────────────────────────────────────────────────────
export default function ProjectModal({ project, open, onClose }) {
    if (!project) return null;

    const config = typeConfig[project.type] || typeConfig["Site Web"];
    const TypeIcon = config.icon;

    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: { xs: 1, md: 3 },
            }}
        >
            <Box
                component={motion.div}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                sx={{
                    position: "relative",
                    backgroundColor: "var(--bg-white, #fff)",
                    borderRadius: "24px",
                    boxShadow: "0 24px 80px rgba(0,0,0,0.2)",
                    width: "100%",
                    maxWidth: "760px",
                    maxHeight: "90vh",
                    overflowY: "auto",
                    p: { xs: 3, md: 5 },
                    scrollbarWidth: "thin",
                    "&::-webkit-scrollbar": { width: "4px" },
                    "&::-webkit-scrollbar-thumb": { backgroundColor: "var(--gray200)", borderRadius: "4px" },
                    outline: "none",
                }}
            >
                <ModalClose
                    onClick={onClose}
                    sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        zIndex: 10,
                        backgroundColor: "var(--gray100)",
                        borderRadius: "50%",
                        "&:hover": { backgroundColor: "var(--gray200)" },
                    }}
                />

                {/* ── Header ── */}
                <Box sx={{ mb: 3 }}>
                    <Chip
                        size="sm"
                        startDecorator={<TypeIcon sx={{ fontSize: "0.85rem" }} />}
                        sx={{
                            mb: 2,
                            backgroundColor: config.bg,
                            color: config.color,
                            fontWeight: 700,
                            fontSize: "0.7rem",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                        }}
                    >
                        {project.type}
                    </Chip>

                    <Typography level="h2" sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "2rem" }, mb: 1.5 }}>
                        {project.nom}
                    </Typography>

                    <Typography sx={{ color: "var(--gray600)", lineHeight: 1.8, fontSize: "0.97rem" }}>
                        {project.description}
                    </Typography>
                </Box>

                {/* ── Stack tech ── */}
                {project.stack && project.stack.length > 0 && (
                    <Box sx={{ mb: 3 }}>
                        <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gray500)", mb: 1.5 }}>
                            Stack technique
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                            {Array.isArray(project.stack) && project.stack.map((tech) => (
                                <Chip
                                    key={tech}
                                    size="sm"
                                    sx={{
                                        backgroundColor: "var(--gray100)",
                                        color: "var(--gray700)",
                                        fontWeight: 600,
                                        fontSize: "0.78rem",
                                        borderRadius: "8px",
                                    }}
                                >
                                    {tech}
                                </Chip>
                            ))}
                        </Box>
                    </Box>
                )}

                {/* Séparateur */}
                <Box sx={{ height: "1px", backgroundColor: "var(--gray100)", mb: 3 }} />

                {/* ── Galerie captures ── */}
                <Box sx={{ mb: 3 }}>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gray500)", mb: 2 }}>
                        Captures d'écran
                    </Typography>
                    <ScreenshotGallery screenshots={project.screenshots} />
                </Box>

                {/* ── Bouton lien si dispo ── */}
                {project.liveUrl && (
                    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                        <Box
                            component="a"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 1,
                                color: "#fff",
                                fontWeight: 700,
                                fontSize: "0.875rem",
                                textDecoration: "none",
                                px: 3,
                                py: 1.2,
                                borderRadius: "12px",
                                background: "linear-gradient(135deg, var(--primary500), var(--primary600))",
                                boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
                                transition: "all 0.25s ease",
                                "&:hover": { transform: "translateY(-2px)", boxShadow: "0 8px 24px rgba(99,102,241,0.45)" },
                            }}
                        >
                            <OpenInNewIcon sx={{ fontSize: "1rem" }} />
                            Voir le site en ligne
                        </Box>
                    </Box>
                )}
            </Box>
        </Modal>
    );
}
