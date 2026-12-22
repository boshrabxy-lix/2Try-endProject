import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Container, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function InnerCircle() {
    const { t } = useTranslation();
    const theme = useTheme();
    const mode = theme.palette.mode;
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        console.log('Subscribed:', email);
        setEmail('');
    };

    return (
        <Box component="section"
            sx={{ width: '100%', px: 2, textAlign: 'center', py: { xs: 10, md: 16 }, bgcolor: mode == 'light' ? '#EAF6FC' : 'background.paper', }}
        >
            <Container maxWidth="md">
                <Typography variant="h2" component="h2"
                    sx={{ color: 'primary.dark', fontWeight: 700, mb: 3, fontSize: { xs: '2rem', sm: '2.5rem', md: '2.85rem' }, letterSpacing: '-0.5px', }}
                >
                    {t('Join the Inner Circle')}
                </Typography>

                <Typography variant="body1"
                    sx={{ mb: 5, fontSize: { xs: '12px', sm: '14px', md: '15px' }, fontWeight: 300, mx: 'auto', letterSpacing: '1px', }}
                >
                    {t('Receive private invitations to new collection previews and artisanal stories delivered to your inbox.')}
                </Typography>

                <Box component="form" onSubmit={handleSubmit}
                    sx={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: { xs: 2, sm: 2 },
                        mt: 5, mb: 3, flexDirection: { xs: 'column', sm: 'row' }, maxWidth: '680px', mx: 'auto',
                    }}
                >
                    <TextField
                        type="email"
                        placeholder={t('Your email address')}
                        variant="outlined"
                        fullWidth required
                        autoComplete="email"
                        sx={{
                            flex: 1, width: '100%',
                            '& .MuiOutlinedInput-root': {
                                bgcolor: mode == 'light' ? '#FFFFFF' : 'background.default',
                                borderRadius: '50px', height: '58px',
                                px: 1.5, overflow: 'hidden', color: 'text.primary',
                                '& fieldset': {
                                    borderColor: mode == 'light' ? '#DCE7EE' : 'rgba(255,255,255,0.15)',
                                    borderWidth: '1px',
                                },
                                '&:hover fieldset': {
                                    borderColor: 'primary.dark',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: ' primary.dark', borderWidth: '1.5px',
                                },
                            },
                            '& .MuiOutlinedInput-input': {
                                height: '100%', boxSizing: 'border-box', px: 2, borderRadius: '50px',
                            },
                            '& input::placeholder': {
                                color: mode == 'light' ? '#8A99A4' : 'text.secondary',
                                opacity: 1, fontSize: '0.95rem',
                            },
                        }}
                    />
                    <Button
                        variant="contained"
                        href="/auth/register"
                        disableElevation
                        sx={{
                            bgcolor: 'primary.dark', color: '#FFFFFF', textTransform: 'none', fontWeight: 500,
                            fontSize: '14px', borderRadius: '50px', height: '58px', px: 5,
                            width: { xs: '100%', sm: 'auto' }, transition: 'all 0.25s ease',
                            boxShadow: '0 6px 16px rgba(0, 95, 115, 0.18)',
                            '&:hover': {
                                bgcolor: '#004A5A', boxShadow: '0 8px 20px rgba(0, 95, 115, 0.25)', transform: 'translateY(-1px)',
                            },
                        }}
                    >
                        {t('Subscribe')}
                    </Button>

                </Box>

                <Typography variant="caption" sx={{ color: ' text.secondary', fontSize: '0.8rem', display: 'block', }} >
                    {t('By subscribing, you agree to our Privacy Policy and terms of service.')}
                </Typography>
            </Container>
        </Box>
    );
}