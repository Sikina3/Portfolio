import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AdminLayout from './AdminLayout';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Textarea from '@mui/joy/Textarea';
import Button from '@mui/joy/Button';
import Avatar from '@mui/joy/Avatar';
import { motion, AnimatePresence } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import StarIcon from '@mui/icons-material/Star';
import ImageIcon from '@mui/icons-material/Image';

const inputSx = {
    borderRadius: '12px',
    backgroundColor: '#f8f9fa',
    border: '1.5px solid #e2e8f0',
    fontSize: '0.9rem',
    '--Input-focusedHighlight': '#6366f1',
};

export default function Testimonials({ testimonials }) {
    const [adding, setAdding] = useState(false);
    const { data, setData, post, processing, reset } = useForm({
        client_name: '',
        client_role: '',
        content: '',
        client_avatar: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/panel/testimonials', {
            onSuccess: () => { reset(); setAdding(false); },
        });
    };

    const handleDelete = (id) => {
        if (!confirm('Supprimer ce témoignage ?')) return;
        router.delete(`/panel/testimonials/${id}`);
    };

    return (
        <AdminLayout title="Témoignages" currentPath="/panel/testimonials">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#1e293b' }}>Avis clients</Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.88rem' }}>{testimonials.length} témoignage(s) affiché(s)</Typography>
                </Box>
                <Button 
                    onClick={() => setAdding(!adding)}
                    startDecorator={adding ? null : <AddIcon />}
                    sx={{ 
                        borderRadius: '12px', 
                        background: adding ? '#f1f5f9' : 'linear-gradient(135deg, #6366f1, #a855f7)', 
                        color: adding ? '#64748b' : '#fff',
                        border: 'none',
                        '&:hover': { background: adding ? '#e2e8f0' : 'linear-gradient(135deg, #4f46e5, #9333ea)' }
                    }}
                >
                    {adding ? 'Annuler' : 'Ajouter un avis'}
                </Button>
            </Box>

            <AnimatePresence>
                {adding && (
                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        sx={{ overflow: 'hidden', mb: 5 }}
                    >
                        <Box component="form" onSubmit={submit} sx={{ backgroundColor: '#fff', p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5, mb: 2.5 }}>
                                <Box>
                                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, mb: 1, color: '#475569', textTransform: 'uppercase' }}>Nom du client *</Typography>
                                    <Input value={data.client_name} onChange={e => setData('client_name', e.target.value)} required sx={inputSx} placeholder="ex: Jean Dupont" />
                                </Box>
                                <Box>
                                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, mb: 1, color: '#475569', textTransform: 'uppercase' }}>Rôle / Entreprise</Typography>
                                    <Input value={data.client_role} onChange={e => setData('client_role', e.target.value)} sx={inputSx} placeholder="ex: CEO @ TechCorp" />
                                </Box>
                            </Box>

                            <Box sx={{ mb: 2.5 }}>
                                <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, mb: 1, color: '#475569', textTransform: 'uppercase' }}>Témoignage *</Typography>
                                <Textarea value={data.content} onChange={e => setData('content', e.target.value)} required minRows={3} sx={{ ...inputSx, '--Textarea-focusedHighlight': '#6366f1' }} placeholder="Ce que le client dit de vous..." />
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <Box sx={{ flexGrow: 1 }}>
                                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, mb: 1, color: '#475569', textTransform: 'uppercase' }}>Photo du client</Typography>
                                    <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1.5, borderRadius: '12px', border: '2px dashed #e2e8f0', cursor: 'pointer', '&:hover': { borderColor: '#6366f1' } }}>
                                        <ImageIcon sx={{ color: '#94a3b8' }} />
                                        <Typography sx={{ fontSize: '0.85rem', color: '#64748b' }}>
                                            {data.client_avatar ? data.client_avatar.name : 'Choisir une image'}
                                        </Typography>
                                        <input type="file" hidden accept="image/*" onChange={e => setData('client_avatar', e.target.files[0])} />
                                    </Box>
                                </Box>
                                <Button type="submit" loading={processing} sx={{ mt: 3, borderRadius: '12px', px: 4, background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff', fontWeight: 700 }}>
                                    Enregistrer
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                )}
            </AnimatePresence>

            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 3 }}>
                <AnimatePresence>
                    {testimonials.map((t, i) => (
                        <Box
                            component={motion.div}
                            key={t.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            sx={{
                                backgroundColor: '#fff', p: 3.5, borderRadius: '24px', border: '1px solid #f1f5f9',
                                boxShadow: '0 2px 12px rgba(0,0,0,0.04)', position: 'relative',
                                display: 'flex', flexDirection: 'column', gap: 2,
                                '&:hover': { boxShadow: '0 8px 32px rgba(0,0,0,0.08)', transform: 'translateY(-4px)' },
                                transition: 'all 0.3s'
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar src={t.avatar_url} sx={{ width: 50, height: 50, border: '2px solid #eef2ff' }} />
                                <Box>
                                    <Typography sx={{ fontWeight: 800, color: '#1e293b' }}>{t.client_name}</Typography>
                                    <Typography sx={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>{t.client_role}</Typography>
                                </Box>
                                <Box sx={{ ml: 'auto', color: '#f59e0b', display: 'flex' }}><StarIcon sx={{ fontSize: '1.2rem' }} /></Box>
                            </Box>
                            
                            <Typography sx={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.6, fontStyle: 'italic' }}>
                                "{t.content}"
                            </Typography>

                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 'auto' }}>
                                <Box 
                                    component="button"
                                    onClick={() => handleDelete(t.id)}
                                    sx={{ p: 1, borderRadius: '10px', border: 'none', backgroundColor: '#fee2e2', color: '#ef4444', cursor: 'pointer', '&:hover': { backgroundColor: '#fecaca' } }}
                                >
                                    <DeleteIcon sx={{ fontSize: '1rem' }} />
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </AnimatePresence>
            </Box>
        </AdminLayout>
    );
}
