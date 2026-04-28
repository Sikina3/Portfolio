import MyButton from "@/Components/MyButton";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import myPhoto from '../../../public/images/image 1.png';
import Typewriter from "typewriter-effect";

const StatCard = ({ value, label }) => (
  <Box
    sx={{
      backgroundColor: "var(--primary100)",
      p: 2,
      borderRadius: "md",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minWidth: "180px",
      transition: "all 0.3s ease",
      cursor: "pointer",
      border: "1px solid transparent",
      "&:hover": {
        transform: "translateY(-8px)",
        boxShadow: "0 10px 25px rgba(165, 61, 255, 0.15)",
        borderColor: "var(--primary300)",
        backgroundColor: "var(--bg-white)",
      },
    }}
  >
    <Typography
      level="h2"
      sx={{
        color: "var(--primary900)",
        fontWeight: "bold",
        fontSize: "2rem",
        mb: 0.5,
      }}
    >
      {value}
    </Typography>
    <Typography
      level="body-sm"
      sx={{
        color: "var(--gray600)",
        fontWeight: 500,
        textAlign: "center",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
      }}
    >
      {label}
    </Typography>
  </Box>
);

export default function Hero({ settings }) {
  const nameParts = settings?.name?.split(' ') || ["ANDRIAMASINORO", "Iato Sikina Muella Anais"];
  const lastName = nameParts[0];
  const firstNames = nameParts.slice(1).join(' ');

  return (
    <Box
      component="section"
      id="home"
      sx={{
        width: "100%",
        minHeight: { xs: "auto", md: "calc(100vh - 70px)" },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: { xs: "column-reverse", md: "row" },
        px: { xs: 2, sm: 4, md: 10, lg: 20 },
        py: { xs: 8, md: 5 },
        gap: { xs: 6, md: 0 },
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flex: 1.2,
          flexDirection: "column",
          justifyContent: "center",
          alignItems: { xs: "center", md: "flex-start" },
          textAlign: { xs: "center", md: "left" },
          px: { xs: 0, md: 6 },
        }}
      >
        <Typography
          level="h1"
          sx={{
            fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.5rem" },
            color: "var(--gray900)",
            lineHeight: 1.1,
            mb: 3,
            fontWeight: 800,
          }}
        >
          Bonjour, Je m'appelle <br />
          <span style={{ color: "var(--primary500)" }}>
            {lastName}
          </span>{" "}
          <br />
          <Typewriter 
            options={{
              strings: [firstNames || settings?.title || "Développeuse Full-Stack"],
              autoStart: true,
              loop: true,
            }}/>
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "1rem", md: "1.1rem" },
            color: "var(--gray600)",
            maxWidth: "600px",
            lineHeight: 1.7,
            mb: 4,
          }}
        >
          {settings?.bio || "Développeuse passionnée par la création d'expériences numériques modernes et intuitives."}
        </Typography>
        
        <Box sx={{ mb: 6 }}>
          <a href="#contact" style={{ textDecoration: 'none' }}>
            <MyButton 
              nom={"Contactez-moi"} 
              variant="soft" 
              sx={{ 
                fontSize: "1rem",
                px: 4,
                py: 1.5
              }} 
            />
          </a>
        </Box>

        <Box 
          sx={{ 
            display: "flex", 
            gap: { xs: 2, md: 3 }, 
            mt: 2,
            flexWrap: "wrap",
            justifyContent: { xs: "center", md: "flex-start" }
          }}
        >
          <StatCard value={`${settings?.experience_years || '0'} Y.`} label="Expérience" />
          <StatCard value={settings?.projects_count || '0+'} label="Projets fini" />
          <StatCard value={settings?.clients_count || '0'} label="Client Heureux" />
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flex: 0.8,
          width: { xs: "100%", md: "auto" },
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          mb: { xs: 2, md: 0 },
        }}
      >
        {/* Lueur de fond (Glow) */}
        <Box
          sx={{
            width: { xs: "280px", md: "350px" },
            height: { xs: "280px", md: "350px" },
            backgroundColor: "var(--primary100)",
            borderRadius: "50%",
            opacity: 0.7,
            filter: "blur(60px)",
            position: "absolute",
          }}
        />

        {/* Conteneur de l'image (Cadre) */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: { xs: "280px", sm: "320px", md: "380px" },
            aspectRatio: "4/5",
            borderRadius: { xs: "30px", md: "40px" },
            overflow: "hidden",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            border: { xs: "6px solid white", md: "8px solid white" },
            zIndex: 1,
            transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
            "&:hover": {
              transform: "scale(1.03) translateY(-10px)",
              boxShadow: "0 35px 60px -15px rgba(165, 61, 255, 0.3)",
            },
            backgroundColor: "white"
          }}
        >
          <img
            src={settings?.avatar ? `/storage/${settings.avatar}` : myPhoto}
            alt={settings?.name || "Iato Sikina Muella Anais"}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
