import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import Chip from "@mui/joy/Chip";
import { motion } from "framer-motion";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import LanguageIcon from "@mui/icons-material/Language";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import StorageIcon from "@mui/icons-material/Storage";
import PsychologyIcon from "@mui/icons-material/Psychology";

const typeConfig = {
  "Application Mobile": {
    icon: SmartphoneIcon,
    color: "var(--primary500)",
    bg: "var(--primary50, #f0f4ff)",
  },
  "Site Web": {
    icon: LanguageIcon,
    color: "#0ea5e9",
    bg: "#e0f2fe",
  },
  "UI/UX Design": {
    icon: DesignServicesIcon,
    color: "#a855f7",
    bg: "#f3e8ff",
  },
  "API / Backend": {
    icon: StorageIcon,
    color: "#10b981",
    bg: "#d1fae5",
  },
  "Machine Learning": {
    icon: PsychologyIcon,
    color: "#f59e0b",
    bg: "#fef3c7",
  },
};

export default function CardProject({
  type = "Site Web",
  nom,
  description,
  image,
  liveUrl,
  stack = [],
  onDetails,
}) {
  const config = typeConfig[type] || typeConfig["Site Web"];
  const TypeIcon = config.icon;

  return (
    <Box
      component={motion.div}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      sx={{
        backgroundColor: "var(--bg-white, #fff)",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
        display: "flex",
        flexDirection: "column",
        cursor: "default",
        "&:hover": {
          boxShadow: "0 16px 48px rgba(0,0,0,0.14)",
        },
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* ── Image / Thumbnail ── */}
      <Box
        sx={{
          position: "relative",
          height: "200px",
          overflow: "hidden",
          backgroundColor: "var(--gray100, #f1f5f9)",
        }}
      >
        {image ? (
          <Box
            component="img"
            src={image}
            alt={nom}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.5s ease",
              "&:hover": { transform: "scale(1.06)" },
            }}
          />
        ) : (
          /* Placeholder gradient si pas d'image */
          <Box
            sx={{
              width: "100%",
              height: "100%",
              background:
                "linear-gradient(135deg, var(--primary200, #c7d7fd) 0%, var(--primary500, #6366f1) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TypeIcon sx={{ fontSize: "3rem", color: "#fff", opacity: 0.6 }} />
          </Box>
        )}

        {/* Badge type — positionné sur l'image */}
        <Chip
          size="sm"
          startDecorator={<TypeIcon sx={{ fontSize: "0.85rem" }} />}
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            backgroundColor: config.bg,
            color: config.color,
            fontWeight: 700,
            fontSize: "0.7rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            border: `1px solid ${config.color}30`,
            backdropFilter: "blur(4px)",
            px: 1.5,
          }}
        >
          {type}
        </Chip>
      </Box>

      {/* ── Contenu ── */}
      <Box
        sx={{
          p: 3,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
          flexGrow: 1,
        }}
      >
        <Typography
          level="h4"
          sx={{ fontWeight: 800, fontSize: "1.05rem", lineHeight: 1.3 }}
        >
          {nom}
        </Typography>

        <Typography
          level="body-sm"
          sx={{
            color: "var(--gray600, #64748b)",
            lineHeight: 1.7,
            flexGrow: 1,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {description}
        </Typography>

        {/* ── Stack tech (tags) ── */}
        {stack && stack.length > 0 && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mt: 0.5 }}>
            {stack.map((tech) => (
              <Chip
                key={tech}
                size="sm"
                sx={{
                  backgroundColor: "var(--primary100, #edd8ff)",
                  color: "var(--primary700, #632599)",
                  fontWeight: 600,
                  fontSize: "0.72rem",
                  borderRadius: "6px",
                  border: "1px solid var(--primary200, #dbb1ff)",
                }}
              >
                {tech}
              </Chip>
            ))}
          </Box>
        )}

        {/* ── Séparateur ── */}
        <Box
          sx={{
            height: "1px",
            backgroundColor: "var(--gray100, #f1f5f9)",
            my: 0.5,
          }}
        />

        {/* ── Bouton CTA ── */}
        <Box sx={{ display: "flex", gap: 1.5, mt: "auto" }}>
          <Box
            component="button"
            onClick={onDetails}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              color: "var(--primary600, #8431cc)",
              fontWeight: 700,
              fontSize: "0.82rem",
              px: 2,
              py: 1,
              borderRadius: "10px",
              border: "1.5px solid var(--primary200, #dbb1ff)",
              backgroundColor: "var(--primary50, #f5f3ff)",
              cursor: "pointer",
              transition: "all 0.25s ease",
              flex: 1,
              background: "none",
              "&:hover": {
                backgroundColor: "var(--primary500)",
                color: "#fff",
                borderColor: "var(--primary500)",
              },
            }}
          >
            <InfoOutlinedIcon sx={{ fontSize: "1rem" }} />
            Détails
          </Box>
          {liveUrl && (
            <Box
              component="a"
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                color: config.color,
                fontWeight: 700,
                fontSize: "0.82rem",
                textDecoration: "none",
                px: 2,
                py: 1,
                borderRadius: "10px",
                border: `1.5px solid ${config.color}40`,
                backgroundColor: config.bg,
                transition: "all 0.25s ease",
                flex: 1,
                "&:hover": {
                  backgroundColor: config.color,
                  color: "#fff",
                  borderColor: config.color,
                },
              }}
            >
              <OpenInNewIcon sx={{ fontSize: "1rem" }} />
              Visiter
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
