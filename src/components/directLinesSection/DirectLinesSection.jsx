import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material/styles';
import { Box, Container, Grid, Typography, Avatar, Chip, Button, Paper } from '@mui/material';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import VideoCallOutlinedIcon from '@mui/icons-material/VideoCallOutlined';

export default function DirectLinesSection() {
    const { t } = useTranslation();
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;
    const cards = [
        {
            key: 1, title: 'Private Client Concierge Line', icon: <SupportAgentIcon />, badge: 'Available 24/7',
            iconBg: mode === 'light' ? '#caebfb' : '#123B47',
            iconColor: mode === "light" ? "primary.dark" : "primary.main",
            accent: mode === "light" ? "primary.dark" : "primary.main",
            badgeBg: mode === 'light' ? '#cee5f4' : '#2A2F33',
            badgeColor: mode === "light" ? "primary.dark" : "primary.main",
            ctaIcon: <PhoneOutlinedIcon fontSize="small" />,
            description: 'Dedicated encrypted line for instant styling consults, salon access, and private holds with senior advisors.',
            cta: 'Connect to Concierge',
        },
        {
            key: 2, title: 'Private Aviation & Suite Delivery', icon: <FlightTakeoffIcon />, badge: 'Global Capitals',
            iconBg: mode === 'light' ? '#F3E8FF' : '#3A2340',
            iconColor: mode === "light" ? "secondary.dark" : "secondary.main",
            accent: mode === "light" ? "secondary.dark" : "secondary.main",
            badgeBg: mode === 'light' ? '#F1E6FB' : '#352039',
            badgeColor: mode === "light" ? "secondary.dark" : "secondary.main",
            ctaIcon: <ArrowForwardRoundedIcon fontSize="small" />,
            description: 'White-glove logistics synchronized with private terminals, chartered yachts, or luxury residences worldwide.',
            cta: 'Inquire Protocol',
        },
        {
            key: 3, title: 'Virtual Vault & Gemology Appraisal', icon: <DiamondOutlinedIcon />, badge: 'By Appointment',
            iconBg: mode === 'light' ? '#caebfb' : '#123B47',
            iconColor: mode === "light" ? "primary.dark" : "primary.main",
            accent: mode === "light" ? "primary.dark" : "primary.main",
            badgeBg: mode === 'light' ? '#cee5f4' : '#2A2F33',
            badgeColor: mode === "light" ? "primary.dark" : "primary.main",
            ctaIcon: <VideoCallOutlinedIcon fontSize="small" />,
            description: 'Private HD digital consultations with our master archivists and gemologists for provenance examination.',
            cta: 'Book Consultation',
        },
    ];

    return (
        <Box component="section" sx={{ bgcolor: 'background.paper', py: { xs: 6, sm: 8, md: 12 }, }} >
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
                    <Typography
                        variant="overline"
                        sx={{ display: 'block', color: mode === "light" ? "primary.dark" : "primary.main", fontWeight: 700, letterSpacing: 2, mb: 1, fontSize: { xs: '.5rem', sm: '.8rem', md: '1rem' }, }}
                    >
                        {t('Bespoke Accessibility')}
                    </Typography>

                    <Typography
                        variant="h3" sx={{ color:  mode === "light" ? "primary.dark" : "primary.main", fontWeight: 700, fontSize: { xs: '1.7rem', sm: '2.2rem', md: '3rem' }, mb: 2, }} >
                        {t('Direct Lines to the Maison')}
                    </Typography>

                    <Typography
                        variant="body1" sx={{ color: 'text.secondary', maxWidth: 640, mx: 'auto', fontSize: { xs: '.7rem', sm: '1rem', md: '1.2rem' }, }}
                    >{t('Tailored communication streams curated for collectors, private salon patrons, and bespoke commissions.')}
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {cards.map((card) => (
                        <Grid key={card.key} size={{ xs: 12, sm: 6, md: 4 }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    height: '100%', display: 'flex', flexDirection: 'column',
                                    bgcolor: mode=='light' ? 'background.paper' : 'background.default',
                                    p: { xs: 3, md: 4 }, borderRadius: 3,
                                    cursor: 'pointer',
                                    transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '&:hover': {
                                        transform: 'translateY(-8px) scale(1.01)',
                                        boxShadow: mode === 'light' ? '0 20px 40px rgba(47, 62, 70, 0.16)' : '0 20px 40px rgba(0, 0, 0, 0.5)',
                                    },
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, }} >
                                    <Avatar sx={{ bgcolor: card.iconBg, color: card.iconColor, width: 48, height: 48, }} > {card.icon} </Avatar>

                                    <Chip
                                        label={t(card.badge)}
                                        size="small"
                                        sx={{ bgcolor: card.badgeBg, color: card.badgeColor, fontWeight: 600, }}
                                    />
                                </Box>

                                <Typography variant="h6" sx={{ color: card.accent, fontWeight: 700, mb: 1.5, fontSize: { xs: '.9rem', sm: '1.1rem', } }} >
                                    {t(card.title)} </Typography>

                                <Typography variant="body2" sx={{ color: "text.secondary", flexGrow: 1, mb: 3, fontSize: { xs: '.6rem', sm: '.9rem', } }} >
                                    {t(card.description)} </Typography>

                                <Button
                                    variant="outlined"
                                    endIcon={card.ctaIcon}
                                    sx={{
                                        alignSelf: 'flex-start', borderRadius: 50, borderColor: card.accent, color: card.accent, fontSize: { xs: '.6rem', sm: '.9rem', }, px: 3,
                                        '&:hover': { borderColor: card.accent, bgcolor: card.iconBg, },
                                    }}
                                >
                                    {t(card.cta)}
                                </Button>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box >
    );
}