import AdminLayout from './AdminLayout';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import { motion } from 'framer-motion';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PeopleIcon from '@mui/icons-material/People';
import FolderIcon from '@mui/icons-material/Folder';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const statConfig = [
    { label: 'Visites totales',    key: 'totalVisits',    icon: VisibilityIcon, color: '#6366f1', bg: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)' },
    { label: 'Visiteurs uniques',  key: 'uniqueVisitors', icon: PeopleIcon,     color: '#0ea5e9', bg: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)' },
    { label: 'Projets publiés',    key: 'totalProjects',  icon: FolderIcon,     color: '#10b981', bg: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)' },
];

function StatCard({ label, value, icon: Icon, color, bg, delay }) {
    return (
        <Box
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            sx={{
                backgroundColor: '#fff',
                borderRadius: '24px',
                p: 4,
                boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                border: '1px solid #f1f5f9',
                display: 'flex', flexDirection: 'column', gap: 2,
                '&:hover': { boxShadow: '0 12px 40px rgba(0,0,0,0.08)', transform: 'translateY(-4px)' },
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            }}
        >
            <Box sx={{ width: 48, height: 48, borderRadius: '16px', background: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon sx={{ fontSize: '1.5rem' }} />
            </Box>
            <Box>
                <Typography sx={{ color: '#64748b', fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 0.5 }}>
                    {label}
                </Typography>
                <Typography sx={{ fontWeight: 900, fontSize: '2.2rem', color: '#1e293b', lineHeight: 1 }}>
                    {value?.toLocaleString() ?? '0'}
                </Typography>
            </Box>
        </Box>
    );
}

export default function Dashboard({ stats }) {
    return (
        <AdminLayout title="Tableau de bord" currentPath="/panel">
            <Box sx={{ mb: 6 }}>
                <Typography sx={{ fontWeight: 900, fontSize: '2rem', color: '#1e293b', mb: 0.5, letterSpacing: '-0.02em' }}>
                    Content de vous revoir, Anais
                </Typography>
                <Typography sx={{ color: '#64748b', fontWeight: 500, fontSize: '1rem' }}>
                    Voici l'activité de votre portfolio au cours des derniers jours.
                </Typography>
            </Box>

            {/* Stats */}
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
                gap: 4, mb: 6,
            }}>
                {statConfig.map(({ key, ...rest }, i) => (
                    <StatCard key={key} value={stats?.[key]} delay={i * 0.1} {...rest} />
                ))}
            </Box>

        </AdminLayout>
    );
}
