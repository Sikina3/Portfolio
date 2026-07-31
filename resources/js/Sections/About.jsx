import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';
import myPhoto from '../../../public/images/izy.png';
import MyButton from '@/Components/MyButton';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { motion, translateAxis } from "motion/react"

export default function About({ settings }) {
  return (
    <Box component="section" id="about" sx={{ minHeight: "80vh", px: { xs: 2, md: 10, lg: 25 }, py: { xs: 5, md: 0 } }}>
      <Box sx={{ 
        backgroundColor: "var(--bg-white)", 
        display: "flex", 
        flexDirection: { xs: "column", md: "row" },
        px: { xs: 4, md: 10 }, 
        py: 10, 
        justifyContent: "space-between", 
        alignItems: "center",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)", 
        transform: { md: "translateY(15%)" }, 
        borderRadius: 15,
        gap: { xs: 6, md: 0 }
      }}>
        {/* Photo de gauche */}
        <Box sx={{ position: "relative", display: "inline-block", pb: "36px" }}>
          {/* Photo */}
          <Box
            sx={{
              position: "relative",
              width: { xs: "280px", sm: "320px", md: "380px" },
              aspectRatio: "1/1",
              overflow: "hidden",
              border: "2px solid var(--gray50)",
              backgroundColor: 'var(--gray50)',
              borderRadius: "15px"
            }}
          >
            <img
              src={myPhoto}
              alt={settings?.name || "Anais"}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 20%",
                display: "block",
              }}
            />
          </Box>

          {/* Badge à cheval sur le bord inférieur de la photo */}
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
              px: 3,
              py: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 2,
              zIndex: 2,
              whiteSpace: "nowrap",
            }}
          >
            {settings?.linkedin && (
              <a href={settings.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon sx={{ color: "var(--primary300)", "&:hover": { color: "var(--primary500)" } }} />
              </a>
            )}
            {settings?.github && (
              <a href={settings.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon sx={{ color: "var(--primary300)", "&:hover": { color: "var(--primary500)" } }} />
              </a>
            )}
            <InstagramIcon sx={{ color: "var(--primary300)", "&:hover": { color: "var(--primary500)" } }} />
            <FacebookOutlinedIcon sx={{ color: "var(--primary300)", "&:hover": { color: "var(--primary500)" } }} />
          </Box>
        </Box>

        {/** description de droite */}
        <Box sx={{ display: "flex", flexDirection: "column", width: { xs: "100%", md: "50%" }, justifyContent: "center" }}>
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <Typography level='h2' sx={{ color: 'var(--gray900)', marginBottom: 4 }}>
              Je suis une <span style={{ color: "var(--primary500)" }}>{settings?.title?.split(' ')[0] || "Développeuse"}</span> <br />
              et <span style={{ color: "var(--primary500)" }}>{settings?.title?.split(' ').slice(1).join(' ') || "Web fullstack"}</span>
            </Typography>
          </motion.div>
          <Typography sx={{ color: 'var(--gray600)', lineHeight: 1.7 }}>
            {settings?.about || "Je suis passionnée par le développement de solutions innovantes et performantes..."}
          </Typography>
          <Box sx={{ marginTop: 4, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
            <a href="#projects" style={{ textDecoration: 'none' }}>
              <MyButton nom={"Mes projets"} />
            </a>
            {settings?.cv_file && (
              <a href={`/storage/${settings.cv_file}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <MyButton nom={"Télécharger mon CV"} variant='outlined' iconLeft={<DownloadRoundedIcon />} />
              </a>
            )}
          </Box>

          <Box>
            
          </Box>
        </Box>
      </Box>
    </Box>
  );
}