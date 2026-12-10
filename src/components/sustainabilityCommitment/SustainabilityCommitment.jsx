import React from 'react';
import { Box, Container, Stack, Typography, Paper, useTheme, Grid, } from '@mui/material';
import DiamondRoundedIcon from '@mui/icons-material/DiamondRounded';
import AllInclusiveRoundedIcon from '@mui/icons-material/AllInclusiveRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useTranslation } from 'react-i18next';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import SolarPowerOutlinedIcon from '@mui/icons-material/SolarPowerOutlined';


export default function SustainabilityCommitment() {
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;
    const { t } = useTranslation();

    const getAccents = (mode, palette) => [
        {
            Icon: SpaOutlinedIcon,
            iconColor: mode === 'light' ? palette.primary.dark : palette.primary.main,
            chipBg: mode === 'light' ? '#E3F7FB' : '#123138',
            titleEn: t('Circular Silk Alchemy'),
            titleAr: 'حرير عضوي دائري',
            body: t('Zero-harm mulberry cultivation and 100% biodegradable organic silk fibres spun without chemical additives.'),
        },
        {
            Icon: SolarPowerOutlinedIcon,
            iconColor: mode === 'light' ? palette.secondary.dark : palette.secondary.main,
            chipBg: mode === 'light' ? '#F5E9FF' : '#2A1B35',
            titleEn: t('Carbon-Neutral Ateliers'),
            titleAr: 'استوديوهات محايدة كربونياً',
            body: t('Powered entirely by alpine hydroelectric energy and solar architectural glass with zero operational footprint.'),
        },
        {
            Icon: DiamondRoundedIcon,
            iconColor: mode === 'light' ? palette.primary.dark : palette.primary.main,
            chipBg: mode === 'light' ? '#EAF2FF' : '#13263F',
            titleEn: t('Ethical Gold & Gemstones'),
            titleAr: 'معادن كريمة مستدامة',
            body: t('Fairmined conflict-free noble metals with cryptographic provenance tokens tracking each piece from source to salon.'),
        },
        {
            Icon: AllInclusiveRoundedIcon,
            iconColor: mode === 'light' ? palette.secondary.dark : palette.secondary.main,
            chipBg: mode === 'light' ? '#F0EAFF' : '#241A3D',
            titleEn: t('Lifetime Archival Care'),
            titleAr: 'عناية أرشيفية مدى الحياة',
            body: t('Complimentary restoration and rejuvenation program spanning generations to ensure enduring emotional value.'),
        },
    ];
    const accents = getAccents(mode, palette);

    return (
        <Box component="section" sx={{ bgcolor: 'background.paper', py: { xs: 9, md: 12 } }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mx: 'auto', mb: { xs: 6, md: 8 } }}>
                    <Typography dir="rtl" variant="caption"
                        sx={{ display: 'block', mb: 2, color: 'primary.dark', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase' }}
                    >
                        {`${t('HONORING THE EARTH')} /  ميثاق الاستدامة والأصالة`}
                    </Typography>

                    <Typography component="h2" variant="h2" sx={{ fontWeight: 700, color: 'text.primary', fontSize: { xs: 24, sm: 32, md: 38 }, lineHeight: 1.2, mb: 2 }}
                    > {t('Timeless Reverence for Nature')} </Typography>

                    <Typography sx={{ fontSize: 20, color: 'text.primary', mb: 2, alignItems: 'center', }} > استدامة متجذرة في الإبداع </Typography>

                    <Typography sx={{ color: 'text.secondary', alignItems: 'center', mx: 'auto', mb: { xs: 6, md: 8 }, }} >
                        {t('True luxury is deliberate, regenerative, and profoundly respectful of ')}
                        {t("our planet's sacred rhythm.")}
                    </Typography>
                </Box>


                <Grid container spacing={3}  >
                    {accents.map(({ Icon, iconColor, chipBg, titleEn, titleAr, body }) => (
                        <Grid Item size={{ xs: 12, sm: 6, md: 3 }} sx={{ mb: { xs: 3, sm: 5, md: 7, } }}>
                            <Box key={titleEn} sx={{
                                p: 5, borderRadius: 7,
                                boxShadow: '0 20px 45px rgba(0, 96, 115, 0.28)', bgcolor: (theme.palette.mode === 'dark' ? (theme) => '#0000009c' : "#fff"),
                                height: '100%', display: 'flex', flexDirection: 'column',
                            }} >
                                <Box sx={{ px: 3, width: 48, height: 48, borderRadius: 3, bgcolor: chipBg, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2.5, }} >
                                    <Icon sx={{ color: iconColor, fontSize: 20 }} />
                                </Box>

                                <Typography sx={{ fontWeight: 700, fontSize: 19, color: 'text.primary', mb: 0.5 }} > {titleEn} </Typography>
                                <Typography sx={{ fontSize: 14, color: iconColor, fontWeight: 600, mb: 1.5 }} > {titleAr} </Typography>
                                <Typography sx={{ fontSize: 14, color: 'text.secondary', lineHeight: 1.6 }}> {body} </Typography>
                            </Box>
                        </Grid>
                    ))}

                </Grid>

                <Box sx={{
                    borderRadius: 5, px: { xs: 3, md: 4 }, py: { xs: 3, md: 5 }, display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', gap: 2,
                    boxShadow: '0 20px 45px rgba(74, 21, 75, 0.12)', background: (theme.palette.mode === 'dark' ? (theme) => `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})` : `linear-gradient(135deg, color-mix(in srgb, ${theme.palette.primary.main} 20%, transparent), color-mix(in srgb, ${theme.palette.secondary.main} 20%, transparent))`),
                    backdropFilter: 'blur(8px)',
                }}
                >
                    <Box sx={{ display: 'flex', gap: 2, alignItems: "center" }}>
                        <Box sx={{
                            width: 44, height: 44, borderRadius: '50%', bgcolor: 'primary.dark', bgcolor: '#2bbcdc81',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, opacity: .6,
                        }}
                        >
                            <VerifiedOutlinedIcon sx={{ color: 'primary.dark', fontSize: 22, }} />
                        </Box>
                        <Box>
                            <Typography sx={{ fontWeight: 700, fontSize: 22, color: 'text.primary' }}>
                                {t('98.4% Renewable Resource Integration')}
                            </Typography>
                            <Typography sx={{ fontSize: 12, color: 'text.secondary' }}> {t('Across all 2025 Collections — Verified by Conscious Heritage Council')}</Typography>
                        </Box>
                    </Box>

                    <Box sx={{
                        display: 'flex', gap: .5, alignItems: "center", color: 'primary.dark', fontWeight: 600, fontSize: 12,
                        textDecoration: 'none', borderBottom: '1px solid', borderColor: 'primary.dark', pb: 0.3, alignSelf: 'center',
                    }} >
                        <Typography variant='span'>{t('Read Full 2025 ESG Audit')}</Typography>
                        <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                    </Box>
                </Box>
            </Container>
        </Box >
    );
}