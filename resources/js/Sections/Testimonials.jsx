import { useRef } from "react";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import { motion } from "framer-motion";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import StarIcon from "@mui/icons-material/Star";

const defaultTestimonials = [
    {
        id: 1, nom: "Père Séraphim", role: "Prêtre, Église Catholique Orthodoxe Russe", initials: "P. S", note: 5,
        avis: "Travail exceptionnel ! Le site Web Radio est fluide, moderne et exactement ce que nous voulions.",
        color: "#6366f1",
    },
];

function StarRating({ note }) {
    return (
        <Box sx={{ display: "flex", gap: 0.3, mb: 2 }}>
            {[1, 2, 3, 4, 5].map((i) => (
                <StarIcon key={i} sx={{ fontSize: "1rem", color: i <= note ? "#f59e0b" : "var(--gray200, #e2e8f0)" }} />
            ))}
        </Box>
    );
}

function TestimonialCard({ nom, role, initials, note, avis, avatar, color }) {
    return (
        <Box sx={{
            minWidth: { xs: "82vw", sm: "380px" },
            maxWidth: "430px",
            backgroundColor: "var(--bg-white, #fff)",
            borderRadius: "20px",
            p: 4, mx: 1.5,
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
            border: "1.5px solid var(--gray100, #f1f5f9)",
            display: "flex", flexDirection: "column", gap: 2,
            flexShrink: 0,
            position: "relative",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": { transform: "translateY(-5px)", boxShadow: "0 12px 40px rgba(0,0,0,0.1)" },
        }}>
            <Box sx={{ position: "absolute", top: 16, right: 20, color, opacity: 0.1 }}>
                <FormatQuoteIcon sx={{ fontSize: "4rem" }} />
            </Box>

            <StarRating note={note || 5} />

            <Typography sx={{ color: "var(--gray700, #374151)", lineHeight: 1.75, fontSize: "0.95rem", fontStyle: "italic", flexGrow: 1 }}>
                "{avis}"
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 1 }}>
                {avatar ? (
                    <Box component="img" src={avatar} alt={nom} sx={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} />
                ) : (
                    <Box sx={{
                        width: 44, height: 44, borderRadius: "50%",
                        background: `linear-gradient(135deg, ${color}99, ${color})`,
                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                    }}>
                        <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: "0.85rem" }}>{initials}</Typography>
                    </Box>
                )}
                <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>{nom}</Typography>
                    <Typography sx={{ color: "var(--gray500)", fontSize: "0.78rem" }}>{role}</Typography>
                </Box>
            </Box>
        </Box>
    );
}

export default function Testimonials({ testimonials: propTestimonials }) {
    const dataTestimonials = (propTestimonials && propTestimonials.length > 0)
        ? propTestimonials.map(t => ({
            id: t.id,
            nom: t.client_name,
            role: t.client_role,
            avis: t.content,
            avatar: t.avatar_url,
            color: "#6366f1",
            initials: t.client_name.split(' ').map(n => n[0]).join('')
        }))
        : defaultTestimonials;

    const scrollRef = useRef(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    const onMouseDown = (e) => {
        isDragging.current = true;
        startX.current = e.pageX - scrollRef.current.offsetLeft;
        scrollLeft.current = scrollRef.current.scrollLeft;
        scrollRef.current.style.cursor = "grabbing";
    };
    const onMouseUp = () => { isDragging.current = false; if (scrollRef.current) scrollRef.current.style.cursor = "grab"; };
    const onMouseMove = (e) => {
        if (!isDragging.current) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        scrollRef.current.scrollLeft = scrollLeft.current - (x - startX.current) * 1.5;
    };

    return (
        <Box component="section" id="testimonials" sx={{ py: { xs: 8, md: 12 }, backgroundColor: "var(--bg-white, #fff)", overflow: "hidden" }}>
            <Box
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                sx={{ textAlign: "center", mb: 6, px: 4 }}
            >
                <Typography level="h4" sx={{ color: "var(--primary500)", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", mb: 1.5 }}>
                    Ce qu'ils disent
                </Typography>
                <Typography level="h2" sx={{ fontWeight: 900, fontSize: { xs: "1.8rem", md: "2.4rem" }, lineHeight: 1.2 }}>
                    Témoignages clients
                </Typography>
            </Box>

            <Box sx={{ position: "relative" }}>
                <Box sx={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "80px", zIndex: 2, background: "linear-gradient(to right, var(--bg-white,#fff), transparent)", pointerEvents: "none" }} />
                <Box sx={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "80px", zIndex: 2, background: "linear-gradient(to left, var(--bg-white,#fff), transparent)", pointerEvents: "none" }} />

                <Box
                    ref={scrollRef}
                    onMouseDown={onMouseDown}
                    onMouseUp={onMouseUp}
                    onMouseLeave={onMouseUp}
                    onMouseMove={onMouseMove}
                    sx={{
                        display: "flex",
                        overflowX: "auto",
                        pb: 3,
                        px: { xs: 3, md: 8 },
                        cursor: "grab",
                        userSelect: "none",
                        scrollSnapType: "x mandatory",
                        scrollbarWidth: "none",
                        "&::-webkit-scrollbar": { display: "none" },
                        "& > *": { scrollSnapAlign: "start" },
                    }}
                >
                    {dataTestimonials.map((t) => <TestimonialCard key={t.id} {...t} />)}
                </Box>
            </Box>

            <Typography sx={{ textAlign: "center", color: "var(--gray400, #94a3b8)", fontSize: "0.78rem", mt: 1, letterSpacing: "0.05em" }}>
                ← Glissez pour voir plus →
            </Typography>
        </Box>
    );
}
