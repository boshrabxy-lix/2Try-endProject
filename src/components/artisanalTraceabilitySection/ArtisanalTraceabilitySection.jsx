import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Chip, Divider, useTheme, } from '@mui/material';
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import QrCode2OutlinedIcon from '@mui/icons-material/QrCode2Outlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import EcoOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useTranslation } from 'react-i18next';

export default function ArtisanalTraceabilitySection() {
    const { t } = useTranslation();
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;

    const FEATURES = [
        {
            id: 1, MainIcon: WaterDropOutlinedIcon, FooterIcon: VerifiedOutlinedIcon, title: t('100% Zero-Carbon Looming'),
            description: t('Woven in historical Lake Como mills hydro-powered entirely by glacial alpine run-off, maintaining a carbon-neutral footprint across all silk filament prep.'),
            footerText: t('Lake Como, Italy'),
            tintBg: mode === 'light' ? 'rgba(134, 225, 255, 0.22)' : 'rgba(134, 225, 255, 0.14)',
            tintFg: mode === 'light' ? palette.primary.dark : palette.primary.main,
        },
        {
            id: 2, MainIcon: SpaOutlinedIcon, FooterIcon: EcoOutlinedIcon, footerText: t('OEKO-TEX® Grade I'),
            title: t('Botanical Mineral Pigments'),
            description: t('Crafted with zero petrochem synthetics. Infused with soft lavender petal extracts and mica river minerals to create luminous, skin-protective luster.'),
            tintBg: mode === 'light' ? 'rgba(208, 169, 254, 0.25)' : 'rgba(208, 169, 254, 0.14)',
            tintFg: mode === 'light' ? palette.secondary.dark : palette.secondary.main,
        },
        {
            id: 3, MainIcon: QrCode2OutlinedIcon, FooterIcon: LockOutlinedIcon, title: t('Digital Authenticity Passport'),
            description: t('An encapsulated encrypted micro-chip embedded delicately within the inner left hem enables touchless authentication, archival provenance, and repair histories.'),
            footerText: t('Encrypted NFC Chip'),
            tintBg: mode === 'light' ? 'rgba(134, 193, 252, 0.22)' : 'rgba(134, 193, 252, 0.14)',
            tintFg: mode === 'light' ? palette.info.dark : palette.info.main,
        },
    ];

    return (
        <Box component="section" sx={{ py: { xs: 4, md: 8 }, bgcolor: 'background.default' }} >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        borderRadius: { xs: 4, md: 6 }, p: { xs: 3, sm: 5, md: 6 },
                        background: mode === 'light' ? 'linear-gradient(180deg, #FFFFFF 0%, #EBF2F7 100%)' : 'linear-gradient(180deg, #16181d2c 0%, #0f0f0f 100%)',
                        boxShadow: mode === 'light' ? '0 20px 50px rgba(47, 62, 70, 0.08)' : '0 20px 50px rgba(0, 0, 0, 0.45)',
                        border: '1px solid',
                        borderColor: mode === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.08)',
                    }}
                >
                    <Grid container spacing={{ xs: 2.5, md: 4 }} sx={{ mb: { xs: 4, md: 5 }, alignItems: 'flex-end' }} >
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Chip label={t('PROVENIENCE & CONSCIOUS CRAFT')} size="small"
                                sx={{
                                    mb: 2, px: 1, height: 28, fontWeight: 700, fontSize: '0.7rem',
                                    letterSpacing: '0.08em', color: mode === 'light' ? 'primary.dark' : 'primary.main',
                                    bgcolor: mode === 'light' ? 'rgba(134, 225, 255, 0.25)' : 'rgba(134, 225, 255, 0.15)',
                                }}
                            />
                            <Typography variant="h3" component="h2" sx={{
                                fontWeight: 500, fontSize: { xs: '16px', sm: '29px', md: '28px' }, lineHeight: 1.2, color: 'text.primary',
                            }}
                            >
                                {t('Artisanal Traceability & Digital Passport')}
                            </Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 5 }}>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: { xs: '10px', sm: '12px', md: '14px' }, lineHeight: 1.6, }} >
                                {t('Every creation carries a permanent, cryptographically verified lineage. Transparent luxury anchored in ethical stewardship.')}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Grid container spacing={{ xs: 2.5, md: 4 }}>
                        {FEATURES.map((item) => {
                            const { MainIcon, FooterIcon } = item;
                            return (
                                <Grid key={item.id} size={{ xs: 12,sm:6, md: 4 }}>
                                    <Card
                                        elevation={0}
                                        sx={{
                                            display: 'flex', flexDirection: 'column', borderRadius: 4, bgcolor: mode === 'light' ? '#FFFFFF' : 'background.paper', border: '1px solid',
                                            borderColor:
                                                mode === 'light'
                                                    ? 'rgba(47, 62, 70, 0.06)'
                                                    : 'rgba(255, 255, 255, 0.06)',
                                            boxShadow: '0 10px 30px rgba(124, 180, 210, 0.21)',height: '100%',
                                            transition:
                                                'transform 0.25s ease, box-shadow 0.25s ease',
                                            '&:hover': { transform: 'translateY(-4px)', },
                                        }}
                                    >
                                        <CardContent sx={{ p: { xs: 3, sm: 3.5 }, flexGrow: 1, display: 'flex', flexDirection: 'column', }} >
                                            <Box sx={{
                                                width: 48, height: 48, borderRadius: 2.5, bgcolor: item.tintBg,
                                                color: item.tintFg, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3,
                                            }} >
                                                <MainIcon fontSize="small" />
                                            </Box>
                                            <Typography variant="body1" component="h3" sx={{ fontWeight: 600, color: 'text.primary', mb: 1.5, }} > {item.title} </Typography>

                                            <Typography variant="body2" sx={{ color: 'text.secondary', }} > {item.description} </Typography>
                                            <Divider
                                                sx={{
                                                    my: 2.5,
                                                    borderColor: mode === 'light' ? 'rgba(47, 62, 70, 0.07)' : 'rgba(255, 255, 255, 0.07)',
                                                }}
                                            />

                                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: item.tintFg, }} >
                                                <Typography variant="caption" sx={{ fontWeight: 500, }} > {item.footerText} </Typography>
                                                <FooterIcon sx={{ fontSize: 14, color: 'inherit' }} />
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            );
                        })}
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
}