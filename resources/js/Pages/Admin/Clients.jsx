import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AdminLayout from './AdminLayout';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Button from '@mui/joy/Button';
import { motion, AnimatePresence } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ImageIcon from '@mui/icons-material/Image';
import PeopleIcon from '@mui/icons-material/People';

export default function Clients({ clients }) {
    const { data, setData, post, processing, reset } = useForm({
        name: '',
        logo: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/panel/clients', {
            onSuccess: () => reset(),
        });
    };

    const handleDelete = (id) => {
        if (!confirm('Supprimer ce client ?')) return;
        router.delete(`/panel/clients/${id}`);
    };

    return (
        <AdminLayout title="Clients Satisfaits" currentPath="/panel/clients">
            <Box sx={{ maxWidth: '900px' }}>
                <Box sx={{ mb: 4 }}>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#1e293b' }}>Logos Clients</Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.88rem' }}>Ces logos défilent horizontalement sur votre portfolio.</Typography>
                </Box>

                {/* Formulaire ajout */}
                <Box 
                    component="form" 
                    onSubmit={submit}
                    sx={{ backgroundColor: '#fff', p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', mb: 5 }}
                >
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr auto' }, gap: 2.5, alignItems: 'flex-end' }}>
                        <Box>
                            <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, mb: 1, color: '#475569', textTransform: 'uppercase' }}>Nom de l'entreprise</Typography>
                            <Input 
                                value={data.name} 
                                onChange={e => setData('name', e.target.value)} 
                                required 
                                placeholder="ex: Google, Amazon..."
                                sx={{ borderRadius: '12px', backgroundColor: '#f8f9fa', border: '1.5px solid #e2e8f0', '--Input-focusedHighlight': '#6366f1' }}
                            />
                        </Box>
                        <Box>
                            <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, mb: 1, color: '#475569', textTransform: 'uppercase' }}>Logo (PNG/SVG transparent)</Typography>
                            <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1.2, borderRadius: '12px', border: '2px dashed #e2e8f0', cursor: 'pointer', '&:hover': { borderColor: '#6366f1' } }}>
                                <ImageIcon sx={{ color: '#94a3b8' }} />
                                <Typography sx={{ fontSize: '0.82rem', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '200px' }}>
                                    {data.logo ? data.logo.name : 'Choisir le logo'}
                                </Typography>
                                <input type="file" hidden accept="image/*" onChange={e => setData('logo', e.target.files[0])} />
                            </Box>
                        </Box>
                        <Button 
                            type="submit" 
                            loading={processing} 
                            startDecorator={<AddIcon />}
                            sx={{ borderRadius: '12px', background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff', fontWeight: 700, px: 3, height: '44px' }}
                        >
                            Ajouter
                        </Button>
                    </Box>
                </Box>

                {/* Grille */}
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 3 }}>
                    <AnimatePresence>
                        {clients.length === 0 ? (
                            <Box sx={{ gridColumn: '1 / -1', p: 8, textAlign: 'center', color: '#94a3b8' }}>
                                <PeopleIcon sx={{ fontSize: '3rem', opacity: 0.3, mb: 1 }} />
                                <Typography>Aucun client ajouté.</Typography>
                            </Box>
                        ) : (
                            clients.map((c, i) => (
                                <Box
                                    component={motion.div}
                                    key={c.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    sx={{
                                        backgroundColor: '#fff', p: 3, borderRadius: '24px', border: '1px solid #f1f5f9',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                                        '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.06)', transform: 'translateY(-2px)' },
                                        transition: 'all 0.2s', position: 'relative'
                                    }}
                                >
                                    <Box sx={{ width: '100%', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {c.logo_url ? (
                                            <Box component="img" src={c.logo_url} sx={{ maxWidth: '100%', maxHeight: '100%', filter: 'grayscale(100%)', opacity: 0.6, transition: 'all 0.3s', '&:hover': { filter: 'grayscale(0%)', opacity: 1 } }} />
                                        ) : (
                                            <Typography sx={{ fontWeight: 800, fontSize: '0.9rem', color: '#94a3b8' }}>
                                                {c.name}
                                            </Typography>
                                        )}
                                    </Box>
                                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#1e293b' }}>{c.name}</Typography>
                                    
                                    <Box 
                                        component="button" 
                                        onClick={() => handleDelete(c.id)}
                                        sx={{ position: 'absolute', top: 8, right: 8, p: 0.5, borderRadius: '8px', border: 'none', backgroundColor: '#fee2e2', color: '#ef4444', cursor: 'pointer', '&:hover': { backgroundColor: '#fecaca' }, opacity: 0, '.MuiBox-root:hover &': { opacity: 1 }, transition: 'opacity 0.2s' }}
                                    >
                                        <DeleteIcon sx={{ fontSize: '0.9rem' }} />
                                    </Box>
                                </Box>
                            ))
                        )}
                    </AnimatePresence>
                </Box>
            </Box>
        </AdminLayout>
    );
}
