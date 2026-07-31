import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AdminLayout from './AdminLayout';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Textarea from '@mui/joy/Textarea';
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import Button from '@mui/joy/Button';
import Modal from '@mui/joy/Modal';
import ModalClose from '@mui/joy/ModalClose';
import Chip from '@mui/joy/Chip';
import { motion, AnimatePresence } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ImageIcon from '@mui/icons-material/Image';
import FolderIcon from '@mui/icons-material/Folder';
import CloseIcon from '@mui/icons-material/Close';

const PROJECT_TYPES = [
    'Site Web', 'Application Mobile', 'API / Backend', 'UI/UX Design', 'Machine Learning'
];

const typeColors = {
    'Application Mobile': { color: '#6366f1', bg: '#eef2ff' },
    'Site Web':           { color: '#0ea5e9', bg: '#e0f2fe' },
    'UI/UX Design':       { color: '#a855f7', bg: '#f3e8ff' },
    'API / Backend':      { color: '#10b981', bg: '#d1fae5' },
    'Machine Learning':   { color: '#f59e0b', bg: '#fef3c7' },
};

const inputSx = {
    borderRadius: '10px',
    backgroundColor: '#f8f9fa',
    border: '1.5px solid #e2e8f0',
    fontSize: '0.9rem',
    '--Input-focusedHighlight': '#6366f1',
};

function ProjectForm({ initial, onSubmit, processing, onClose }) {
    const { data, setData } = useForm({
        title: initial?.title ?? '',
        type: initial?.type ?? 'Site Web',
        client_name: initial?.client_name ?? '',
        description: initial?.description ?? '',
        url: initial?.url ?? '',
        tech_stack: Array.isArray(initial?.tech_stack) 
            ? initial.tech_stack 
            : (typeof initial?.tech_stack === 'string' ? JSON.parse(initial.tech_stack) : []),
        cover_photo: null,
        presentation_photos: [],
        presentation_photos_retained: initial?.presentation_photos ?? [],
    });

    const [stackInput, setStackInput] = useState('');

    const addStack = () => {
        if (stackInput.trim()) {
            setData('tech_stack', [...data.tech_stack, stackInput.trim()]);
            setStackInput('');
        }
    };
    const removeStack = (i) => setData('tech_stack', data.tech_stack.filter((_, idx) => idx !== i));

    const handleSubmit = (e) => {
        e.preventDefault();
        const fd = new FormData();
        Object.entries(data).forEach(([k, v]) => {
            if (k === 'tech_stack') fd.append(k, JSON.stringify(v));
            else if (k === 'presentation_photos') {
                Array.from(v).forEach(f => fd.append('presentation_photos[]', f));
            }
            else if (k === 'presentation_photos_retained') {
                fd.append(k, JSON.stringify(v));
            }
            else if (v !== null) fd.append(k, v);
        });
        onSubmit(fd);
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                    <Typography sx={labelSx}>Titre du projet *</Typography>
                    <Input value={data.title} onChange={e => setData('title', e.target.value)} required sx={inputSx} />
                </Box>
                <Box>
                    <Typography sx={labelSx}>Type *</Typography>
                    <Select value={data.type} onChange={(_, v) => setData('type', v)} sx={{ ...inputSx, minWidth: '100%' }}>
                        {PROJECT_TYPES.map(t => <Option key={t} value={t}>{t}</Option>)}
                    </Select>
                </Box>
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                    <Typography sx={labelSx}>Client</Typography>
                    <Input value={data.client_name} onChange={e => setData('client_name', e.target.value)} sx={inputSx} />
                </Box>
                <Box>
                    <Typography sx={labelSx}>URL live</Typography>
                    <Input value={data.url} onChange={e => setData('url', e.target.value)} placeholder="https://..." sx={inputSx} />
                </Box>
            </Box>

            <Box>
                <Typography sx={labelSx}>Description *</Typography>
                <Textarea value={data.description} onChange={e => setData('description', e.target.value)} minRows={4} required sx={{ ...inputSx, '--Textarea-focusedHighlight': '#6366f1' }} />
            </Box>

            {/* Stack tech */}
            <Box>
                <Typography sx={labelSx}>Stack technique</Typography>
                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                    <Input
                        value={stackInput}
                        onChange={e => setStackInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addStack())}
                        placeholder="React, Laravel... (Entrée pour ajouter)"
                        sx={{ ...inputSx, flex: 1 }}
                    />
                    <Button onClick={addStack} variant="outlined" sx={{ borderRadius: '10px', borderColor: '#e2e8f0' }}>
                        <AddIcon />
                    </Button>
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {data.tech_stack.map((t, i) => (
                        <Chip key={i} size="sm" endDecorator={<CloseIcon sx={{ fontSize: '0.75rem', cursor: 'pointer' }} onClick={() => removeStack(i)} />}
                            sx={{ backgroundColor: '#eef2ff', color: '#6366f1', fontWeight: 600 }}>
                            {t}
                        </Chip>
                    ))}
                </Box>
            </Box>

            {/* Cover photo */}
            <Box>
                <Typography sx={labelSx}>Image de couverture</Typography>
                <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: '10px', border: '2px dashed #e2e8f0', cursor: 'pointer', '&:hover': { borderColor: '#6366f1' }, transition: 'all 0.2s' }}>
                    <ImageIcon sx={{ color: '#94a3b8' }} />
                    <Typography sx={{ fontSize: '0.85rem', color: '#64748b' }}>
                        {data.cover_photo?.name ?? (initial?.cover_photo_url ? 'Image actuelle (changer)' : 'Choisir une image')}
                    </Typography>
                    <input type="file" accept="image/*" hidden onChange={e => setData('cover_photo', e.target.files[0])} />
                </Box>
            </Box>

            {/* Screenshots existantes */}
            {initial && data.presentation_photos_retained && data.presentation_photos_retained.length > 0 && (
                <Box>
                    <Typography sx={labelSx}>Captures d'écran existantes (cliquez sur la croix pour supprimer)</Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
                        {data.presentation_photos_retained.map((path) => {
                            const index = initial.presentation_photos.indexOf(path);
                            const fullUrl = initial.screenshots && initial.screenshots[index] ? initial.screenshots[index] : `/storage/${path}`;
                            return (
                                <Box key={path} sx={{ position: 'relative', width: 90, height: 68, borderRadius: '8px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                                    <Box component="img" src={fullUrl} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <Box 
                                        component="button" 
                                        type="button" 
                                        onClick={() => {
                                            setData('presentation_photos_retained', data.presentation_photos_retained.filter(p => p !== path));
                                        }}
                                        sx={{ 
                                            position: 'absolute', top: 4, right: 4, 
                                            width: 18, height: 18, borderRadius: '50%', 
                                            backgroundColor: 'rgba(239, 68, 68, 0.9)', color: '#fff', 
                                            border: 'none', cursor: 'pointer', 
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            transition: 'all 0.2s',
                                            '&:hover': { backgroundColor: 'rgba(220, 38, 38, 1)', transform: 'scale(1.1)' }
                                        }}
                                    >
                                        <CloseIcon sx={{ fontSize: '0.7rem' }} />
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            )}

            {/* Screenshots */}
            <Box>
                <Typography sx={labelSx}>Captures d'écran (plusieurs possible)</Typography>
                <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: '10px', border: '2px dashed #e2e8f0', cursor: 'pointer', '&:hover': { borderColor: '#6366f1' }, transition: 'all 0.2s' }}>
                    <ImageIcon sx={{ color: '#94a3b8' }} />
                    <Typography sx={{ fontSize: '0.85rem', color: '#64748b' }}>
                        {data.presentation_photos.length > 0 ? `${data.presentation_photos.length} fichier(s) sélectionné(s)` : 'Choisir des captures'}
                    </Typography>
                    <input type="file" accept="image/*" multiple hidden onChange={e => setData('presentation_photos', e.target.files)} />
                </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 1 }}>
                <Button variant="outlined" onClick={onClose} sx={{ borderRadius: '10px', borderColor: '#e2e8f0', color: '#64748b' }}>
                    Annuler
                </Button>
                <Button type="submit" loading={processing} sx={{ borderRadius: '10px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', fontWeight: 700, '&:hover': { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' } }}>
                    {initial ? 'Mettre à jour' : 'Créer le projet'}
                </Button>
            </Box>
        </Box>
    );
}

const labelSx = { fontSize: '0.8rem', fontWeight: 600, color: '#374151', mb: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' };

export default function Projects({ projects }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editProject, setEditProject] = useState(null);
    const [processing, setProcessing] = useState(false);

    const openCreate = () => { setEditProject(null); setModalOpen(true); };
    const openEdit   = (p) => { setEditProject(p);   setModalOpen(true); };
    const closeModal = () => { setModalOpen(false); setEditProject(null); };

    const handleSubmit = (fd) => {
        setProcessing(true);
        const url = editProject ? `/panel/projects/${editProject.id}` : '/panel/projects';
        router.post(url, fd, { onFinish: () => { setProcessing(false); closeModal(); } });
    };

    const handleDelete = (id) => {
        if (!confirm('Supprimer ce projet ?')) return;
        router.delete(`/panel/projects/${id}`);
    };

    return (
        <AdminLayout title="Projets" currentPath="/panel/projects">
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#1e293b' }}>Mes Projets</Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.88rem' }}>{projects.length} projet(s) au total</Typography>
                </Box>
                <Button onClick={openCreate} startDecorator={<AddIcon />}
                    sx={{ borderRadius: '12px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', fontWeight: 700, '&:hover': { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' } }}>
                    Nouveau projet
                </Button>
            </Box>

            {/* Tableau */}
            <Box sx={{ backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', overflow: 'hidden' }}>
                {projects.length === 0 ? (
                    <Box sx={{ p: 8, textAlign: 'center', color: '#94a3b8' }}>
                        <FolderIcon sx={{ fontSize: '3rem', mb: 1, opacity: 0.5 }} />
                        <Typography>Aucun projet. Créez votre premier projet !</Typography>
                    </Box>
                ) : (
                    <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse' }}>
                        <Box component="thead">
                            <Box component="tr" sx={{ borderBottom: '1px solid #f1f5f9', backgroundColor: '#fafafa' }}>
                                {['Projet', 'Type', 'Client', 'URL', 'Actions'].map(h => (
                                    <Box component="th" key={h} sx={{ p: 2, textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</Box>
                                ))}
                            </Box>
                        </Box>
                        <Box component="tbody">
                            <AnimatePresence>
                                {projects.map((p, i) => {
                                    const tc = typeColors[p.type] ?? { color: '#64748b', bg: '#f1f5f9' };
                                    return (
                                        <Box component={motion.tr} key={p.id}
                                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                                            sx={{ borderBottom: '1px solid #f8fafc', '&:hover': { backgroundColor: '#fafafa' }, '&:last-child': { borderBottom: 'none' } }}>
                                            <Box component="td" sx={{ p: 2 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                    {p.cover_photo_url ? (
                                                        <Box component="img" src={p.cover_photo_url} sx={{ width: 44, height: 36, objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }} />
                                                    ) : (
                                                        <Box sx={{ width: 44, height: 36, borderRadius: '8px', backgroundColor: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                            <ImageIcon sx={{ fontSize: '1rem', color: '#a5b4fc' }} />
                                                        </Box>
                                                    )}
                                                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: '#1e293b' }}>{p.title}</Typography>
                                                </Box>
                                            </Box>
                                            <Box component="td" sx={{ p: 2 }}>
                                                <Chip size="sm" sx={{ backgroundColor: tc.bg, color: tc.color, fontWeight: 600, fontSize: '0.72rem' }}>{p.type}</Chip>
                                            </Box>
                                            <Box component="td" sx={{ p: 2 }}>
                                                <Typography sx={{ fontSize: '0.85rem', color: '#64748b' }}>{p.client_name ?? '—'}</Typography>
                                            </Box>
                                            <Box component="td" sx={{ p: 2 }}>
                                                {p.url ? (
                                                    <Box component="a" href={p.url} target="_blank" rel="noopener noreferrer"
                                                        sx={{ fontSize: '0.8rem', color: '#6366f1', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                                                        Voir →
                                                    </Box>
                                                ) : <Typography sx={{ fontSize: '0.85rem', color: '#94a3b8' }}>—</Typography>}
                                            </Box>
                                            <Box component="td" sx={{ p: 2 }}>
                                                <Box sx={{ display: 'flex', gap: 1 }}>
                                                    <Box component="button" onClick={() => openEdit(p)}
                                                        sx={{ p: 1, borderRadius: '8px', border: 'none', backgroundColor: '#eef2ff', color: '#6366f1', cursor: 'pointer', display: 'flex', '&:hover': { backgroundColor: '#c7d7fd' }, transition: 'all 0.2s' }}>
                                                        <EditIcon sx={{ fontSize: '1rem' }} />
                                                    </Box>
                                                    <Box component="button" onClick={() => handleDelete(p.id)}
                                                        sx={{ p: 1, borderRadius: '8px', border: 'none', backgroundColor: '#fee2e2', color: '#ef4444', cursor: 'pointer', display: 'flex', '&:hover': { backgroundColor: '#fecaca' }, transition: 'all 0.2s' }}>
                                                        <DeleteIcon sx={{ fontSize: '1rem' }} />
                                                    </Box>
                                                </Box>
                                            </Box>
                                        </Box>
                                    );
                                })}
                            </AnimatePresence>
                        </Box>
                    </Box>
                )}
            </Box>

            {/* Modal */}
            <Modal open={modalOpen} onClose={closeModal} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
                <Box sx={{
                    backgroundColor: '#fff', borderRadius: '20px', width: '100%', maxWidth: '700px',
                    maxHeight: '90vh', overflowY: 'auto', p: 4,
                    boxShadow: '0 24px 80px rgba(0,0,0,0.2)', outline: 'none',
                    scrollbarWidth: 'thin',
                }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography sx={{ fontWeight: 800, fontSize: '1.2rem', color: '#1e293b' }}>
                            {editProject ? 'Modifier le projet' : 'Nouveau projet'}
                        </Typography>
                        <ModalClose onClick={closeModal} />
                    </Box>
                    <ProjectForm initial={editProject} onSubmit={handleSubmit} processing={processing} onClose={closeModal} />
                </Box>
            </Modal>
        </AdminLayout>
    );
}
