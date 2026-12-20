import React from 'react';
import { Box, Button, Chip, Divider, InputAdornment, Paper, Stack, TextField, Typography, useTheme } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VpnKeyOutlinedIcon from '@mui/icons-material/VpnKeyOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import { useTranslation } from 'react-i18next';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import EnhancedEncryptionOutlinedIcon from '@mui/icons-material/EnhancedEncryptionOutlined';

export default function ConfidentialAtelierPortal() {
    const { t } = useTranslation();
    const theme = useTheme();
    const mode = theme.palette.mode;

    return (
        <Box component='section' sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: { xs: 3, sm: 4, md: 12 }, bgcolor: 'background.paper', }} >
            <Paper
                elevation={0}
                sx={{
                    width: '100%', textAlign: 'center', maxWidth: 1080,
                    bgcolor: mode === 'light' ? "#feffff53" : '#2a2a2a',
                    borderRadius: { xs: 5, sm: 7, md: 8 },
                    px: { xs: 3, sm: 6, md: 10 }, py: { xs: 5, sm: 7, md: 9 },
                    boxShadow: mode === 'light' ? '0 28px 70px rgba(15, 23, 42, 0.09)' : '0 28px 70px rgba(0, 0, 0, 0.45)',
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: "center", gap: { xs: 3, sm: 3 } }}>
                    <Chip
                        icon={<LockOutlinedIcon color={mode === 'light' ? 'primary.dark' : 'primary.main'}  sx={{ fontSize: 16, }} />}
                    label={t('Exclusive Client Sanctuary')}
                    sx={{
                        px: 1, display: 'flex', py: 2.2, Width: '360', borderRadius: 360, fontWeight: 500,
                        alignItems: 'center', fontSize: { xs: '0.8rem', sm: '0.875rem' }, color: mode === 'light' ? 'primary.dark' : 'primary.main', bgcolor: '#00607325',
                    }}
                    />
                    <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, fontSize: { xs: '24px', sm: '30px', md: '40px' }, color: mode === 'light' ? 'primary.dark' : 'primary.main', }}
                    >
                        {t('Confidential Atelier Feedback')}
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{ maxWidth: 620, color: 'text.secondary', fontSize: { xs: '12px', sm: '16px' }, }}
                    >
                        {t('Share your impressions of recent boutique or bespoke consultations to ensure our craft remains without peer.')}
                    </Typography>


                    <Box sx={{ width: '100%', maxWidth: 640, pt: { xs: 1, sm: 1.5 }, }} >
                        <Box sx={{ display: 'flex', alignItems: "center", justifyContent: "center", gap: { xs: 1.5, sm: 2 }, flexDirection: { xs: 'column', sm: 'row' } }} >
                            <TextField
                                fullWidth
                                placeholder={t('Client Passcode / VIP ID')}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <VpnKeyOutlinedIcon sx={{ color: 'text.secondary', fontSize: 18 }} />
                                            </InputAdornment>
                                        ),
                                    }
                                }}
                                sx={{
                                    flex: { sm: '1 1 auto' },
                                    '& .MuiOutlinedInput-root': {
                                        height: 60,
                                        borderRadius: 999,
                                        px: 2.5,
                                        bgcolor: mode === 'light' ? "#E7F6FF" : '#40515c',
                                        '& fieldset': {
                                            borderColor: (t) =>
                                                `color-mix(in srgb, ${t.palette.primary.main} 45%, transparent)`,
                                        },
                                        '&:hover fieldset': {
                                            borderColor: 'primary.dark',
                                        },
                                    },
                                    '& .MuiFormHelperText-root': {
                                        mx: 2,
                                    },
                                }}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                disableElevation
                                endIcon={<ArrowForwardIcon />}
                                sx={{
                                    height: 60,
                                    px: { xs: 3.5, sm: 8 },
                                    borderRadius: 999,
                                    fontWeight: 500,
                                    fontSize: '14px',
                                    textTransform: 'none',
                                    whiteSpace: 'nowrap',
                                    color: '#fff',
                                    background: 'linear-gradient(90deg, #C7A2FE 0%, #E79CF6 100%)',
                                    boxShadow: '0 12px 28px rgba(208, 169, 254, 0.45)',
                                    '&:hover': {
                                        background: 'linear-gradient(90deg, #B88DFC 0%, #DF89F2 100%)',
                                    },
                                }}
                            >
                                {t('Enter Private Portal')}
                            </Button>
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, pt: { xs: 1, sm: 2 }, color: 'text.secondary',
                            fontSize: { xs: '0.8rem', sm: '0.875rem' }, gap: { xs: 1.25, sm: 3 }, justifyContent: "center", alignItems: "center"
                        }}
                    >
                        <Stack direction="row" spacing={0.75} alignItems="center">
                            <ShieldOutlinedIcon sx={{ fontSize: 16, color: mode === 'light' ? 'primary.dark' : 'primary.main' }} />
                            <Typography variant="body" sx={{ fontSize: 12 }} >{t('Discreet & Confidential')}</Typography>
                        </Stack>

                        <Divider
                            orientation="vertical"
                            flexItem
                            sx={{ display: { xs: 'none', sm: 'block' }, height: 14, alignSelf: 'center' }}
                        />
                        <Stack direction="row" spacing={0.75} alignItems="center">
                            <EnhancedEncryptionOutlinedIcon sx={{ fontSize: 16, color: mode === 'light' ? 'primary.dark' : 'primary.main' }} />
                            <Typography variant="body" sx={{ fontSize: 12 }} >{t('End-to-End Encrypted')}</Typography>
                        </Stack>
                        <Divider
                            orientation="vertical"
                            flexItem
                            sx={{ display: { xs: 'none', sm: 'block' }, height: 14, alignSelf: 'center' }}
                        />
                        <Stack direction="row" spacing={0.75} alignItems="center">
                            <CheckCircleOutlinedIcon sx={{ fontSize: 16, color: mode === 'light' ? 'primary.dark' : 'primary.main' }} />
                            <Typography variant="body" sx={{ fontSize: 12 }} >{t('Verified KASHOP Protocol')}</Typography>
                        </Stack>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}
