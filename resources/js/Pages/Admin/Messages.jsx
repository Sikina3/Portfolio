import { router } from '@inertiajs/react';
import AdminLayout from './AdminLayout';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import { motion, AnimatePresence } from 'framer-motion';
import DeleteIcon from '@mui/icons-material/Delete';
import EmailIcon from '@mui/icons-material/Email';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';

export default function Messages({ messages }) {
    const handleDelete = (id) => {
        if (!confirm('Supprimer ce message ?')) return;
        router.delete(`/panel/messages/${id}`);
    };

    const handleRead = (id) => {
        router.post(`/panel/messages/${id}/read`);
    };

    return (
        <AdminLayout title="Boîte de réception" currentPath="/panel/messages">
            <Box sx={{ mb: 4 }}>
                <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#1e293b' }}>Messages reçus</Typography>
                <Typography sx={{ color: '#64748b', fontSize: '0.88rem' }}>
                    {messages.filter(m => !m.is_read).length} nouveau(x) message(s)
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <AnimatePresence>
                    {messages.length === 0 ? (
                        <Box sx={{ p: 10, textAlign: 'center', backgroundColor: '#fff', borderRadius: '24px', border: '1px solid #f1f5f9' }}>
                            <ChatBubbleIcon sx={{ fontSize: '3rem', color: '#e2e8f0', mb: 1 }} />
                            <Typography sx={{ color: '#94a3b8' }}>Aucun message pour le moment.</Typography>
                        </Box>
                    ) : (
                        messages.map((m, i) => (
                            <Box
                                component={motion.div}
                                key={m.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                sx={{
                                    backgroundColor: '#fff',
                                    p: 3,
                                    borderRadius: '20px',
                                    border: '1px solid',
                                    borderColor: m.is_read ? '#f1f5f9' : '#e0e7ff',
                                    boxShadow: m.is_read ? '0 2px 8px rgba(0,0,0,0.02)' : '0 4px 16px rgba(99,102,241,0.08)',
                                    display: 'flex', gap: 3,
                                    position: 'relative',
                                    transition: 'all 0.2s',
                                    '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(0,0,0,0.06)' },
                                }}
                            >
                                <Box sx={{
                                    width: 48, height: 48, borderRadius: '12px',
                                    backgroundColor: m.is_read ? '#f8fafc' : '#eef2ff',
                                    color: m.is_read ? '#94a3b8' : '#6366f1',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                }}>
                                    <EmailIcon sx={{ fontSize: '1.2rem' }} />
                                </Box>

                                <Box sx={{ flex: 1 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                                        <Box>
                                            <Typography sx={{ fontWeight: 800, color: '#1e293b', fontSize: '1rem' }}>{m.subject}</Typography>
                                            <Typography sx={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
                                                De: {m.name} ({m.email}) • {new Date(m.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', gap: 1 }}>
                                            {!m.is_read && (
                                                <Box
                                                    component="button"
                                                    onClick={() => handleRead(m.id)}
                                                    sx={{ p: 1, borderRadius: '10px', border: 'none', backgroundColor: '#eef2ff', color: '#6366f1', cursor: 'pointer', '&:hover': { backgroundColor: '#e0e7ff' } }}
                                                >
                                                    <DoneAllIcon sx={{ fontSize: '1.1rem' }} />
                                                </Box>
                                            )}
                                            <Box
                                                component="button"
                                                onClick={() => handleDelete(m.id)}
                                                sx={{ p: 1, borderRadius: '10px', border: 'none', backgroundColor: '#fee2e2', color: '#ef4444', cursor: 'pointer', '&:hover': { backgroundColor: '#fecaca' } }}
                                            >
                                                <DeleteIcon sx={{ fontSize: '1.1rem' }} />
                                            </Box>
                                        </Box>
                                    </Box>
                                    <Typography sx={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                                        {m.content}
                                    </Typography>
                                </Box>
                                
                                {!m.is_read && (
                                    <Box sx={{
                                        position: 'absolute', top: 12, right: 12, width: 8, height: 8, borderRadius: '50%', backgroundColor: '#6366f1'
                                    }} />
                                )}
                            </Box>
                        ))
                    )}
                </AnimatePresence>
            </Box>
        </AdminLayout>
    );
}
