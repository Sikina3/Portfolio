import { useState } from 'react';
import { router } from '@inertiajs/react';
import AdminLayout from './AdminLayout';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Button from '@mui/joy/Button';
import { motion, AnimatePresence } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import CodeIcon from '@mui/icons-material/Code';

export default function Skills({ skills }) {
    const [form, setForm] = useState({ name: '', icon: '' });
    const [adding, setAdding] = useState(false);

    const handleAdd = (e) => {
        e.preventDefault();
        setAdding(true);
        router.post('/panel/skills', form, {
            onFinish: () => { setAdding(false); setForm({ name: '', icon: '' }); }
        });
    };

    const handleDelete = (id) => {
        if (!confirm('Supprimer cette compétence ?')) return;
        router.delete(`/panel/skills/${id}`);
    };

    return (
        <AdminLayout title="Compétences" currentPath="/panel/skills">
            <Box sx={{ maxWidth: '800px' }}>
                <Box sx={{ mb: 4 }}>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#1e293b' }}>Compétences techniques</Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.88rem' }}>{skills.length} compétence(s)</Typography>
                </Box>

                {/* Formulaire ajout */}
                <Box
                    component="form"
                    onSubmit={handleAdd}
                    sx={{
                        backgroundColor: '#fff', borderRadius: '20px', p: 4,
                        boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', mb: 4,
                    }}
                >
                    <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b', mb: 2.5 }}>
                        Ajouter une compétence
                    </Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 2, alignItems: 'flex-end' }}>
                        <Box>
                            <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#374151', mb: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Nom *
                            </Typography>
                            <Input
                                value={form.name}
                                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                placeholder="ex: React Native"
                                required
                                sx={{ borderRadius: '10px', backgroundColor: '#f8f9fa', border: '1.5px solid #e2e8f0', '--Input-focusedHighlight': '#6366f1' }}
                            />
                        </Box>
                        <Box>
                            <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#374151', mb: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Icône (ex: react, laravel)
                            </Typography>
                            <Input
                                value={form.icon}
                                onChange={e => setForm(f => ({ ...f, icon: e.target.value }))}
                                placeholder="react"
                                sx={{ borderRadius: '10px', backgroundColor: '#f8f9fa', border: '1.5px solid #e2e8f0', '--Input-focusedHighlight': '#6366f1' }}
                            />
                        </Box>
                        <Button
                            type="submit"
                            loading={adding}
                            startDecorator={<AddIcon />}
                            sx={{ borderRadius: '10px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', fontWeight: 700, height: '40px', '&:hover': { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' } }}
                        >
                            Ajouter
                        </Button>
                    </Box>
                </Box>

                {/* Liste */}
                <Box sx={{ backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', overflow: 'hidden' }}>
                    {skills.length === 0 ? (
                        <Box sx={{ p: 6, textAlign: 'center', color: '#94a3b8' }}>
                            <CodeIcon sx={{ fontSize: '2.5rem', opacity: 0.4, mb: 1 }} />
                            <Typography>Aucune compétence. Commencez par en ajouter une.</Typography>
                        </Box>
                    ) : (
                        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 0, p: 0 }}>
                            <AnimatePresence>
                                {skills.map((skill, i) => (
                                    <Box
                                        component={motion.div}
                                        key={skill.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ delay: i * 0.03 }}
                                        sx={{
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            p: 2, borderBottom: '1px solid #f8fafc', borderRight: '1px solid #f8fafc',
                                            '&:hover': { backgroundColor: '#fafafa' },
                                        }}
                                    >
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <Box sx={{ width: 32, height: 32, borderRadius: '8px', backgroundColor: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <CodeIcon sx={{ fontSize: '1rem', color: '#6366f1' }} />
                                            </Box>
                                            <Typography sx={{ fontWeight: 600, fontSize: '0.88rem', color: '#1e293b' }}>{skill.name}</Typography>
                                        </Box>
                                        <Box
                                            component="button"
                                            onClick={() => handleDelete(skill.id)}
                                            sx={{ p: 0.5, borderRadius: '6px', border: 'none', backgroundColor: 'transparent', color: '#94a3b8', cursor: 'pointer', display: 'flex', '&:hover': { backgroundColor: '#fee2e2', color: '#ef4444' }, transition: 'all 0.2s' }}
                                        >
                                            <DeleteIcon sx={{ fontSize: '1rem' }} />
                                        </Box>
                                    </Box>
                                ))}
                            </AnimatePresence>
                        </Box>
                    )}
                </Box>
            </Box>
        </AdminLayout>
    );
}
