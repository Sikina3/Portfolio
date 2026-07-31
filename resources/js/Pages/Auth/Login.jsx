import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Button from '@mui/joy/Button';
import { motion } from 'framer-motion';
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from '@mui/icons-material/Email';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

export default function Login({ errors }) {
    const [showPwd, setShowPwd] = useState(false);
    const { data, setData, post, processing } = useForm({ email: '', password: '' });

    const submit = (e) => {
        e.preventDefault();
        post(window.location.pathname);
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0f0c29 0%, #1a1245 60%, #24243e 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            p: 2,
        }}>
            {/* Décoration fond */}
            <Box sx={{ position: 'fixed', top: '-100px', left: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <Box sx={{ position: 'fixed', bottom: '-80px', right: '-80px', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <Box
                component={motion.div}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                sx={{
                    width: '100%', maxWidth: '420px',
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '24px',
                    p: 5,
                    boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
                }}
            >
                {/* Logo / icône */}
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
                    <Box sx={{
                        width: 56, height: 56, borderRadius: '16px',
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        mb: 2, boxShadow: '0 8px 24px rgba(99,102,241,0.4)',
                    }}>
                        <LockIcon sx={{ color: '#fff', fontSize: '1.5rem' }} />
                    </Box>
                    <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '1.4rem' }}>
                        Espace Admin
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', mt: 0.5 }}>
                        Accès restreint — Portfolio CRM
                    </Typography>
                </Box>

                <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    {/* Email */}
                    <Box>
                        <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem', fontWeight: 600, mb: 1 }}>
                            Adresse email
                        </Typography>
                        <Input
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            startDecorator={<EmailIcon sx={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)' }} />}
                            placeholder="admin@portfolio.com"
                            required
                            sx={{
                                backgroundColor: 'rgba(255,255,255,0.08)',
                                border: '1px solid rgba(255,255,255,0.15)',
                                color: '#fff',
                                borderRadius: '12px',
                                '&:hover': { borderColor: 'rgba(255,255,255,0.3)' },
                                '--Input-focusedHighlight': '#6366f1',
                                '& input': { color: '#fff' },
                                '& input::placeholder': { color: 'rgba(255,255,255,0.3)' },
                            }}
                        />
                        {errors?.email && <Typography sx={{ color: '#f87171', fontSize: '0.78rem', mt: 0.5 }}>{errors.email}</Typography>}
                    </Box>

                    {/* Mot de passe */}
                    <Box>
                        <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem', fontWeight: 600, mb: 1 }}>
                            Mot de passe
                        </Typography>
                        <Input
                            type={showPwd ? 'text' : 'password'}
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            endDecorator={
                                <Box component="button" type="button" onClick={() => setShowPwd(v => !v)}
                                    sx={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', display: 'flex' }}>
                                    {showPwd ? <VisibilityOffIcon sx={{ fontSize: '1.1rem' }} /> : <VisibilityIcon sx={{ fontSize: '1.1rem' }} />}
                                </Box>
                            }
                            required
                            sx={{
                                backgroundColor: 'rgba(255,255,255,0.08)',
                                border: '1px solid rgba(255,255,255,0.15)',
                                borderRadius: '12px',
                                '&:hover': { borderColor: 'rgba(255,255,255,0.3)' },
                                '--Input-focusedHighlight': '#6366f1',
                                '& input': { color: '#fff' },
                            }}
                        />
                    </Box>

                    <Button
                        type="submit"
                        loading={processing}
                        sx={{
                            mt: 1, borderRadius: '12px', py: 1.5,
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            color: '#fff', fontWeight: 700, fontSize: '0.95rem',
                            border: 'none',
                            '&:hover': { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', transform: 'translateY(-1px)' },
                            transition: 'all 0.2s ease',
                        }}
                    >
                        Se connecter
                    </Button>
                </Box>

                <Typography sx={{ textAlign: 'center', color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem', mt: 4 }}>
                    Cet espace n'est pas accessible depuis le portfolio.
                </Typography>
            </Box>
        </Box>
    );
}
