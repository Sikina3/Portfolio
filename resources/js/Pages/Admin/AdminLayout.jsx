import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import SettingsIcon from '@mui/icons-material/Settings';
import PsychologyIcon from '@mui/icons-material/Psychology';
import LogoutIcon from '@mui/icons-material/Logout';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import StarIcon from '@mui/icons-material/Star';
import PeopleIcon from '@mui/icons-material/People';
import Avatar from '@mui/joy/Avatar';

const navItems = [
    { label: 'Dashboard',  icon: DashboardIcon, href: '/panel' },
    { label: 'Projets',    icon: FolderIcon,    href: '/panel/projects' },
    { label: 'Compétences',icon: PsychologyIcon, href: '/panel/skills' },
    { label: 'Témoignages',icon: StarIcon,       href: '/panel/testimonials' },
    { label: 'Clients',    icon: PeopleIcon,     href: '/panel/clients' },
    { label: 'Messages',   icon: ChatBubbleIcon, href: '/panel/messages' },
    { label: 'Paramètres', icon: SettingsIcon,  href: '/panel/settings' },
];

function NavItem({ label, icon: Icon, href, active }) {
    return (
        <Link href={href} style={{ textDecoration: 'none' }}>
            <Box sx={{
                display: 'flex', alignItems: 'center', gap: 1.5,
                px: 2.5, py: 1.2, borderRadius: '12px',
                backgroundColor: active ? 'rgba(99,102,241,0.12)' : 'transparent',
                color: active ? '#818cf8' : 'rgba(255,255,255,0.5)',
                fontWeight: active ? 700 : 500,
                fontSize: '0.85rem',
                transition: 'all 0.2s ease',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.05)', color: '#fff' },
            }}>
                <Icon sx={{ fontSize: '1.1rem' }} />
                {label}
            </Box>
        </Link>
    );
}

export default function AdminLayout({ children, title, currentPath }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const logout = () => router.post('/logout');

    const Sidebar = () => (
        <Box sx={{
            width: '260px', flexShrink: 0,
            background: '#0a0a0c',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            display: 'flex', flexDirection: 'column',
            minHeight: '100vh', position: 'sticky', top: 0,
        }}>
            {/* Logo */}
            <Box sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{
                        width: 40, height: 40, borderRadius: '12px',
                        background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 8px 16px rgba(99,102,241,0.2)',
                    }}>
                        <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '1rem' }}>S</Typography>
                    </Box>
                    <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '0.95rem', lineHeight: 1.2 }}>Sikina CRM</Typography>
                        <Typography sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Administration</Typography>
                    </Box>
                </Box>
            </Box>

            {/* Nav */}
            <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 0.8, flexGrow: 1 }}>
                {navItems.map(item => (
                    <NavItem key={item.href} {...item} active={currentPath === item.href} />
                ))}
            </Box>

            {/* Footer */}
            <Box sx={{ p: 2, borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Link href="/" target="_blank" style={{ textDecoration: 'none' }}>
                    <Box sx={{
                        display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 1.2,
                        borderRadius: '12px', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem',
                        '&:hover': { color: '#fff', backgroundColor: 'rgba(255,255,255,0.05)' },
                        transition: 'all 0.2s',
                    }}>
                        <OpenInNewIcon sx={{ fontSize: '1rem' }} />
                        Aperçu Site
                    </Box>
                </Link>
                <Box
                    component="button"
                    onClick={logout}
                    sx={{
                        display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 1.2,
                        borderRadius: '12px', color: '#f87171', fontSize: '0.8rem', fontWeight: 600,
                        background: 'none', border: 'none', cursor: 'pointer', width: '100%',
                        '&:hover': { backgroundColor: 'rgba(248,113,113,0.08)' },
                        transition: 'all 0.2s',
                    }}
                >
                    <LogoutIcon sx={{ fontSize: '1rem' }} />
                    Déconnexion
                </Box>
            </Box>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#fcfcfd' }}>
            {/* Sidebar desktop */}
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                <Sidebar />
            </Box>

            {/* Sidebar mobile overlay */}
            {sidebarOpen && (
                <Box sx={{ position: 'fixed', inset: 0, zIndex: 1200, display: { md: 'none' } }}>
                    <Box onClick={() => setSidebarOpen(false)} sx={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }} />
                    <Box sx={{ position: 'absolute', left: 0, top: 0, bottom: 0 }}>
                        <Sidebar />
                    </Box>
                </Box>
            )}

            {/* Main */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                {/* Top bar */}
                <Box sx={{
                    px: { xs: 3, md: 6 }, py: 2.5,
                    backgroundColor: 'rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid #f1f5f9',
                    display: 'flex', alignItems: 'center', gap: 2,
                    position: 'sticky', top: 0, zIndex: 1100,
                }}>
                    <Box
                        component="button"
                        onClick={() => setSidebarOpen(v => !v)}
                        sx={{ display: { md: 'none' }, background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
                    >
                        {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
                    </Box>
                    <Typography sx={{ fontWeight: 800, fontSize: '1.15rem', color: '#1e293b', flexGrow: 1 }}>
                        {title}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                            <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', lineHeight: 1 }}>Anais Muella</Typography>
                            <Typography sx={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>Administrateur</Typography>
                        </Box>
                        <Avatar sx={{ width: 36, height: 36, background: 'linear-gradient(135deg, #6366f1, #a855f7)', fontSize: '0.9rem', fontWeight: 700 }}>A</Avatar>
                    </Box>
                </Box>

                {/* Page content */}
                <Box sx={{ flex: 1, p: { xs: 3, md: 6 }, overflowY: 'auto' }}>
                    {children}
                </Box>
            </Box>
        </Box>
    );
}
