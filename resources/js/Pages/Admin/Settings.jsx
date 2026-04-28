import { useForm } from '@inertiajs/react';
import AdminLayout from './AdminLayout';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Textarea from '@mui/joy/Textarea';
import Button from '@mui/joy/Button';
import SaveIcon from '@mui/icons-material/Save';

const FIELDS = [
    { key: 'name',       label: 'Votre nom complet',      type: 'text',  placeholder: 'Anais Sikina' },
    { key: 'title',      label: 'Titre / Poste',           type: 'text',  placeholder: 'Développeuse Full-Stack' },
    { key: 'email',      label: 'Email de contact',        type: 'email', placeholder: 'votre@email.com' },
    { key: 'phone',      label: 'WhatsApp / Téléphone',    type: 'text',  placeholder: '+261 34 ...' },
    { key: 'location',   label: 'Localisation',            type: 'text',  placeholder: 'Toamasina, Madagascar' },
    { key: 'github',     label: 'GitHub URL',              type: 'url',   placeholder: 'https://github.com/...' },
    { key: 'linkedin',   label: 'LinkedIn URL',            type: 'url',   placeholder: 'https://linkedin.com/in/...' },
    { key: 'bio',        label: 'Bio courte (Hero)',        type: 'textarea', placeholder: 'Je suis développeuse...' },
    { key: 'about',      label: 'À propos (section About)', type: 'textarea', placeholder: 'Texte long de la section About...' },
    { key: 'experience_years', label: "Années d'expérience", type: 'text', placeholder: '3' },
    { key: 'projects_count',   label: 'Projets réalisés',    type: 'text', placeholder: '20+' },
    { key: 'clients_count',    label: 'Clients satisfaits',  type: 'text', placeholder: '10+' },
];

const inputSx = {
    borderRadius: '10px',
    backgroundColor: '#f8f9fa',
    border: '1.5px solid #e2e8f0',
    fontSize: '0.9rem',
    '--Input-focusedHighlight': '#6366f1',
};

export default function Settings({ settings }) {
    const { data, setData, post, processing, wasSuccessful } = useForm(
        Object.fromEntries(FIELDS.map(f => [f.key, settings?.[f.key] ?? '']))
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/panel/settings');
    };

    return (
        <AdminLayout title="Paramètres" currentPath="/panel/settings">
            <Box sx={{ maxWidth: '780px' }}>
                <Box sx={{ mb: 4 }}>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#1e293b' }}>Paramètres du portfolio</Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.88rem' }}>
                        Ces informations s'affichent dynamiquement sur votre portfolio.
                    </Typography>
                </Box>

                {wasSuccessful && (
                    <Box sx={{ mb: 3, p: 2, borderRadius: '12px', backgroundColor: '#d1fae5', border: '1px solid #6ee7b7' }}>
                        <Typography sx={{ color: '#065f46', fontWeight: 600, fontSize: '0.9rem' }}>
                            ✅ Paramètres sauvegardés avec succès !
                        </Typography>
                    </Box>
                )}

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{ backgroundColor: '#fff', borderRadius: '20px', p: { xs: 3, md: 5 }, boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9' }}
                >
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                        {FIELDS.map(({ key, label, type, placeholder }) => (
                            <Box key={key} sx={{ gridColumn: type === 'textarea' ? '1 / -1' : 'auto' }}>
                                <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#374151', mb: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    {label}
                                </Typography>
                                {type === 'textarea' ? (
                                    <Textarea
                                        value={data[key]}
                                        onChange={e => setData(key, e.target.value)}
                                        placeholder={placeholder}
                                        minRows={3}
                                        sx={{ ...inputSx, '--Textarea-focusedHighlight': '#6366f1' }}
                                    />
                                ) : (
                                    <Input
                                        type={type}
                                        value={data[key]}
                                        onChange={e => setData(key, e.target.value)}
                                        placeholder={placeholder}
                                        sx={inputSx}
                                    />
                                )}
                            </Box>
                        ))}
                    </Box>

                    {/* Upload CV */}
                    <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid #f1f5f9' }}>
                        <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#374151', mb: 1, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            CV (fichier PDF)
                        </Typography>
                        <Box component="label" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, px: 3, py: 1.5, borderRadius: '10px', border: '2px dashed #e2e8f0', cursor: 'pointer', '&:hover': { borderColor: '#6366f1' }, transition: 'all 0.2s' }}>
                            <Typography sx={{ fontSize: '0.85rem', color: '#64748b' }}>
                                {data.cv_file?.name ?? (settings?.cv_file ? 'CV actuel (changer)' : 'Choisir un PDF')}
                            </Typography>
                            <input type="file" accept=".pdf" hidden onChange={e => setData('cv_file', e.target.files[0])} />
                        </Box>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
                        <Button
                            type="submit"
                            loading={processing}
                            startDecorator={<SaveIcon />}
                            sx={{ borderRadius: '12px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', fontWeight: 700, px: 4, '&:hover': { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' } }}
                        >
                            Sauvegarder
                        </Button>
                    </Box>
                </Box>
            </Box>
        </AdminLayout>
    );
}
