import Box from '@mui/joy/Box';
import Link from '@mui/joy/Link';
import Typography from '@mui/joy/Typography';
import Avatar from '@mui/joy/Avatar';
import MyButton from './MyButton';
import { useState } from "react";
import IconButton from "@mui/joy/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/joy/Drawer";
import Sheet from "@mui/joy/Sheet";
import { ModalClose } from '@mui/joy';

export default function Header({ settings }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Box
        component="header"
        sx={{
          width: "100%",
          boxSizing: "border-box",
          py: 2,
          px: { xs: 4, sm: 4, md: 8, lg: 16 },
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: "sticky",
          top: 0,
          zIndex: 1100,
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--gray100)'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar 
            src={settings?.avatar ? `/storage/${settings.avatar}` : null}
            sx={{ backgroundColor: 'var(--primary500)', color: '#fff' }}
          >
            {settings?.name?.[0] || 'A'}
          </Avatar>
          <Typography level="h2" sx={{ fontSize: { xs: 15, md: 18 }, color: 'var(--gray900)', fontWeight: 800 }}>
            {settings?.name || "An.Si.Mue"}
          </Typography>
        </Box>

        {/**Menu desktop */}
        <Box sx={{ display: { md: "flex", xs: "none" }, gap: 4, alignItems: 'center' }}>
          <Link href="#home" color="neutral" level="title-md" variant="plain" underline='none' sx={{ "&:hover": { color: "var(--primary500)" } }}>
            Accueil
          </Link>
          <Link href="#about" color="neutral" level="title-md" variant="plain" underline='none' sx={{ "&:hover": { color: "var(--primary500)" } }}>
            À propos
          </Link>
          <Link href="#services" color="neutral" level="title-md" variant="plain" underline='none' sx={{ "&:hover": { color: "var(--primary500)" } }}>
            Services
          </Link>
          <Link href="#projects" color="neutral" level="title-md" variant="plain" underline='none' sx={{ "&:hover": { color: "var(--primary500)" } }}>
            Portfolio
          </Link>
          <a href="#contact" style={{ textDecoration: 'none' }}>
            <MyButton nom={"Contact"} />
          </a>
        </Box>

        {/**Menu Mobile */}
        <IconButton variant="plain" onClick={() => setOpen(true)} sx={{ display: { xs: "flex", md: "none" } }}>
          <MenuIcon />
        </IconButton>
      </Box>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        anchor='right'
        sx={{ display: { xs: "block", md: "none" } }}>
        <Sheet
          sx={{ width: 260, p: 3, display: "flex", flexDirection: "column", gap: 3 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2, fontWeight: 800 }}>Navigation</Typography>
          
          <Link href="#home" color="neutral" level="title-lg" onClick={() => setOpen(false)} underline="none">
            Accueil
          </Link>
          <Link href="#about" color="neutral" level="title-lg" onClick={() => setOpen(false)} underline="none">
            À propos
          </Link>
          <Link href="#services" color="neutral" level="title-lg" onClick={() => setOpen(false)} underline="none">
            Services
          </Link>
          <Link href="#projects" color="neutral" level="title-lg" onClick={() => setOpen(false)} underline="none">
            Portfolio
          </Link>

          <Box sx={{ mt: 2 }}>
            <a href="#contact" style={{ textDecoration: 'none' }} onClick={() => setOpen(false)}>
              <MyButton nom={"Contact"} />
            </a>
          </Box>
        </Sheet>
      </Drawer>
    </>
  );
}
