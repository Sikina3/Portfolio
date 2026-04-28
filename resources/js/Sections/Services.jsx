import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import MyButton from '@/Components/MyButton';
import CardServices from '@/Components/CardServices';
import { motion } from "framer-motion";
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import LanguageIcon from '@mui/icons-material/Language';
import BugReportIcon from '@mui/icons-material/BugReport';

export default function Services() {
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
                flexDirection: { xs: "column", md: "row" },
                px: { xs: 4, md: 10 }, 
                py: 10, 
                alignItems: "center",
                overflow: "hidden"
            }}
        >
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
    );
}
