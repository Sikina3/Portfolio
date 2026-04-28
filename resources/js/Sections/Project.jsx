import { useState, useMemo } from "react";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import { motion, AnimatePresence } from "framer-motion";
import CardProject from "@/Components/CardProject";
import ProjectModal from "@/Components/ProjectModal";
import MyButton from "@/Components/MyButton";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

// ─── Données projets ──────────────────────────────────────────────────────────
const defaultProjects = [
  {
    id: 1,
    type: "Site web",
    nom: "RTO (Radio Toamasina Orthodoxe)",
    description:
      "Un Web Radio ",
    image: null,
    liveUrl: null,
    stack: ["NextJS", "Docker", "PostgreSQL"],
    screenshots: [],
  }
];

// ─── Filtres disponibles (extraits automatiquement des projets) ──────────────
const ALL = "Tous";

// ─── Variants Framer Motion ──────────────────────────────────────────────────
const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, scale: 0.97, transition: { duration: 0.2 } },
};

const INITIAL_COUNT = 3;

// ─── Chip filtre ─────────────────────────────────────────────────────────────
function FilterChip({ label, active, onClick }) {
  return (
    <Box
      component="button"
      onClick={onClick}
      sx={{
        px: { xs: 2, md: 3 },
        py: 1,
        borderRadius: "50px",
        border: "1.5px solid",
        borderColor: active ? "var(--primary500)" : "var(--gray200, #e2e8f0)",
        backgroundColor: active ? "var(--primary500)" : "transparent",
        color: active ? "#fff" : "var(--gray600, #64748b)",
        fontWeight: 600,
        fontSize: "0.82rem",
        cursor: "pointer",
        whiteSpace: "nowrap",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "var(--primary500)",
          color: active ? "#fff" : "var(--primary500)",
          backgroundColor: active ? "var(--primary600)" : "var(--primary50, #eef2ff)",
        },
      }}
    >
      {label}
    </Box>
  );
}

export default function Project({ projects: propProjects }) {
  const [activeFilter, setActiveFilter] = useState(ALL);
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Utilise les projets passés en prop, sinon les projets hardcodés par défaut
  const dataProjects = useMemo(() => {
    const dbProjects = (propProjects || []).map(p => ({
      ...p,
      nom: p.title,
      image: p.cover_photo_url,
      liveUrl: p.url,
      // On s'assure que stack est un tableau même si les données existantes sont corrompues
      stack: Array.isArray(p.tech_stack) 
        ? p.tech_stack 
        : (typeof p.tech_stack === 'string' ? JSON.parse(p.tech_stack) : []),
    }));

    return [...defaultProjects, ...dbProjects];
  }, [propProjects]);

  // Extrait les types uniques présents dans les données
  const filters = useMemo(() => {
    const types = [...new Set(dataProjects.map((p) => p.type))];
    return [ALL, ...types];
  }, [dataProjects]);

  // Filtre + limite
  const filtered = useMemo(
    () => (activeFilter === ALL ? dataProjects : dataProjects.filter((p) => p.type === activeFilter)),
    [activeFilter, dataProjects]
  );

  // Réinitialise "voir plus" quand on change de filtre
  const handleFilter = (f) => {
    setActiveFilter(f);
    setShowAll(false);
  };

  const visibleProjects = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);
  const hasMore = filtered.length > INITIAL_COUNT;

  return (
    <>
      <ProjectModal
        project={selectedProject}
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />

      <Box
        component="section"
        id="projects"
        sx={{
          minHeight: "100vh",
          backgroundColor: "var(--bg-white, #fff)",
          px: { xs: 3, md: 10 },
          py: { xs: 8, md: 12 },
        }}
      >
        {/* ── En-tête ── */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: "center", mb: { xs: 5, md: 6 } }}
        >
          <Typography
            level="h4"
            sx={{
              color: "var(--primary500)",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              mb: 1.5,
            }}
          >
            Mes Réalisations
          </Typography>

          <Typography
            level="h2"
            sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, fontWeight: 900, lineHeight: 1.2, mb: 2 }}
          >
            Projets récents
          </Typography>

          <Typography
            sx={{ color: "var(--gray600, #64748b)", fontSize: "1.05rem", maxWidth: "520px", mx: "auto", lineHeight: 1.7 }}
          >
            Une sélection de mes travaux — applications mobiles, sites web et
            quelques projets d'études que j'ai réalisés avec passion.
          </Typography>

          <Box sx={{ width: "60px", height: "4px", borderRadius: "2px", background: "linear-gradient(90deg, var(--primary400), var(--primary600))", mx: "auto", mt: 3 }} />
        </Box>

        {/* ── Filtres ── */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
            justifyContent: "center",
            mb: { xs: 5, md: 7 },
            px: { xs: 1, md: 4 },
          }}
        >
          {filters.map((f) => (
            <FilterChip
              key={f}
              label={f}
              active={activeFilter === f}
              onClick={() => handleFilter(f)}
            />
          ))}
        </Box>

        {/* ── Grille projets ── */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
            gap: { xs: 3, md: 4 },
            maxWidth: "1200px",
            mx: "auto",
          }}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.length > 0 ? (
              visibleProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout
                >
                  <CardProject
                    type={project.type}
                    nom={project.nom}
                    description={project.description}
                    image={project.image}
                    liveUrl={project.liveUrl}
                    onDetails={() => setSelectedProject(project)}
                  />
                </motion.div>
              ))
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0" }}
              >
                <Typography sx={{ color: "var(--gray400)", fontSize: "1rem" }}>
                  Aucun projet dans cette catégorie pour le moment.
                </Typography>
              </motion.div>
            )}
          </AnimatePresence>
        </Box>

        {/* ── Voir plus / moins ── */}
        {hasMore && (
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.4 }}
            sx={{ display: "flex", justifyContent: "center", mt: { xs: 6, md: 8 } }}
          >
            <MyButton
              nom={showAll ? "Voir moins" : `Voir les ${filtered.length - INITIAL_COUNT} autres projets`}
              iconRight={showAll ? <RemoveIcon /> : <AddIcon />}
              variant="outlined"
              onClick={() => setShowAll((prev) => !prev)}
              sx={{ px: 5, py: 1.5, borderRadius: "50px", fontWeight: 700 }}
            />
          </Box>
        )}
      </Box>
    </>
  );
}