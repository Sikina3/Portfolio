import { useState } from "react";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import MyButton from '@/Components/MyButton';
import CardServices from '@/Components/CardServices';
import { motion } from "framer-motion";
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import LanguageIcon from '@mui/icons-material/Language';
import BugReportIcon from '@mui/icons-material/BugReport';
import CodeIcon from '@mui/icons-material/Code';

const getTechIconUrl = (iconName) => {
    if (!iconName) return null;
    const name = iconName.toLowerCase().trim();
    const mapping = {
        'vue': 'vuejs',
        'js': 'javascript',
        'ts': 'typescript',
        'css': 'css3',
        'html': 'html5',
        'node': 'nodejs',
        'postgres': 'postgresql',
        'mongo': 'mongodb',
        'c#': 'csharp',
        'c++': 'cplusplus',
        'golang': 'go',
        'rails': 'ruby',
    };
    const deviconKey = mapping[name] || name;
    return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${deviconKey}/${deviconKey}-original.svg`;
};

function SkillBadge({ name, icon }) {
    const [imgFailed, setImgFailed] = useState(false);
    const iconUrl = getTechIconUrl(icon || name);

    return (
        <Box
            component={motion.div}
            whileHover={{ y: -5, scale: 1.05, boxShadow: '0 12px 24px rgba(165, 61, 255, 0.15)', borderColor: 'var(--primary300)' }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: 2.5,
                py: 1.5,
                borderRadius: '16px',
                backgroundColor: 'var(--bg-white, #fff)',
                border: '1.5px solid var(--gray100, #e6e8eb)',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                cursor: 'default',
                transition: 'border-color 0.2s ease',
            }}
        >
            {!imgFailed && iconUrl ? (
                <Box 
                    component="img" 
                    src={iconUrl} 
                    onError={() => setImgFailed(true)} 
                    sx={{ width: 28, height: 28, objectFit: 'contain' }} 
                />
            ) : (
                <CodeIcon sx={{ color: 'var(--primary500)', fontSize: '1.5rem' }} />
            )}
            <Typography sx={{ fontWeight: 600, color: 'var(--gray800)', fontSize: '0.95rem' }}>
                {name}
            </Typography>
        </Box>
    );
}

export default function Services({ skills }) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <Box 
            component="section"
            id="services"
            sx={{ 
                minHeight: "100vh", 
                backgroundColor: "var(--gray50, #f8f9fa)", 
                display: "flex", 
                flexDirection: "column",
                px: { xs: 4, md: 10 }, 
                py: 10, 
                alignItems: "center",
                overflow: "hidden"
            }}
        >
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, width: "100%", alignItems: "center" }}>
                <Box 
                    component={motion.div}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    sx={{ display: "flex", flex: 1, flexDirection: "column", px: { xs: 2, md: 10 }, mb: { xs: 8, md: 0 } }}
                >
                    <Typography level="h4" sx={{ color: "var(--primary500)", fontWeight: 600, mb: 1 }}>
                        MES SERVICES
                    </Typography>
                    <Typography level="h2" sx={{ fontSize: "2.5rem", fontWeight: 800, mb: 3 }}>
                        Comment je peux vous aider ?
                    </Typography>
                    <Typography sx={{ color: "var(--gray600)", mb: 4, fontSize: "1.1rem", maxWidth: "500px", lineHeight: 1.7 }}>
                        Je transforme vos idées en solutions numériques performantes. Que ce soit pour une application mobile intuitive, un site web élégant ou l'optimisation de votre code existant, je m'engage à fournir un travail de qualité supérieure.
                    </Typography>
                    <Box> 
                        <a href="#contact" style={{ textDecoration: 'none' }}>
                            <MyButton nom={"Démarrer un projet"} /> 
                        </a>
                    </Box>
                </Box>

                <Box 
                    component={motion.div}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    sx={{ display: "flex", flex: 1, flexDirection: "column", px: { xs: 2, md: 10 }, gap: 3, width: "100%" }}
                >
                    <motion.div variants={itemVariants}>
                        <CardServices 
                            icon={SmartphoneIcon}
                            nom={"Développement Mobile"}
                            description={"Création d'applications mobiles iOS et Android performantes avec une expérience utilisateur fluide et moderne."} 
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <CardServices
                            icon={LanguageIcon}
                            nom={"Développement Web"}
                            description={"Conception de sites et applications web responsives, rapides et optimisés pour le SEO."}
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <CardServices
                            icon={BugReportIcon}
                            nom={"Audit & Correction"}
                            description={"Analyse technique de votre code, correction de bugs et optimisation des performances."}
                        />
                    </motion.div>
                </Box>
            </Box>

            {/* Section Compétences Techniques */}
            {skills && skills.length > 0 && (
                <Box sx={{ width: "100%", mt: { xs: 8, md: 12 }, pt: { xs: 6, md: 8 }, borderTop: "1.5px solid var(--gray100, #e6e8eb)" }}>
                    <Typography 
                        level="h4" 
                        sx={{ 
                            color: "var(--primary500)", 
                            fontWeight: 700, 
                            fontSize: "0.85rem", 
                            letterSpacing: "0.15em", 
                            textTransform: "uppercase", 
                            textAlign: "center",
                            mb: 1.5 
                        }}
                    >
                        Mes Compétences
                    </Typography>
                    <Typography 
                        level="h2" 
                        sx={{ 
                            fontSize: { xs: "2rem", md: "2.5rem" }, 
                            fontWeight: 800, 
                            textAlign: "center",
                            mb: 5 
                        }}
                    >
                        Technologies & Outils
                    </Typography>
                    <Box 
                        sx={{ 
                            display: "flex", 
                            flexWrap: "wrap", 
                            justifyContent: "center", 
                            gap: 2,
                            maxWidth: "1000px",
                            mx: "auto"
                        }}
                    >
                        {skills.map((skill) => (
                            <SkillBadge key={skill.id} name={skill.name} icon={skill.icon} />
                        ))}
                    </Box>
                </Box>
            )}
        </Box>
    );
}

