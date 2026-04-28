import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import { motion } from "framer-motion";

export default function CardServices({ nom, description, icon: Icon }) {
  return (
    <Box
      component={motion.div}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      sx={{
        backgroundColor: 'var(--bg-white, #fff)',
        py: 3,
        px: 4,
        borderRadius: "16px",
        borderLeft: "6px solid var(--primary400)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        transition: "box-shadow 0.3s ease",
        width: "100%",
        "&:hover": {
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        {Icon && (
          <Box
            sx={{
              p: 1,
              borderRadius: "10px",
              backgroundColor: "var(--primary50, #f0f7ff)",
              color: "var(--primary600, #006adc)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon sx={{ fontSize: "1.5rem" }} />
          </Box>
        )}
        <Typography level="h4" sx={{ fontSize: "1.1rem", fontWeight: 700 }}>
          {nom}
        </Typography>
      </Box>
      <Typography
        level="body-sm"
        sx={{ color: 'var(--gray600)', lineHeight: 1.6 }}
      >
        {description}
      </Typography>
    </Box>
  );
}