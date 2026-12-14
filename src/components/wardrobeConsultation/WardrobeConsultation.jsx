import React from 'react';
import { Box, Container, Typography, Grid, Chip, Button, Divider, Stack, useTheme } from '@mui/material';
import StraightenOutlinedIcon from '@mui/icons-material/StraightenOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import VideoCameraFrontOutlinedIcon from '@mui/icons-material/VideoCameraFrontOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import AirplanemodeActiveOutlinedIcon from '@mui/icons-material/AirplanemodeActiveOutlined';
import { useTranslation } from 'react-i18next';

export default function WardrobeConsultation() {
    const { t } = useTranslation();
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;
    const gradientBackground = `linear-gradient(90deg, ${palette.secondary.main} 0%, #F1A9D6 100%)`;

    const consultationCards = [
        {
            id: 1,
            icon: <VideoCameraFrontOutlinedIcon fontSize="small" />,
            iconBg: mode === 'light' ? '#9fe0f69d' : '#123138',
            iconColor: mode === 'light' ? 'primary.dark' : 'primary.main',
            title: t('Private Video Salon'),
            badge: t('Live 1-on-1'),
            badgeColor: mode === 'light' ? 'primary.dark' : 'primary.main',
            subTitle: 'صالون افتراضي خاص',
            description: t('A private digital fitting session with our Senior Milanese Stylists to select silhouette tones, gala hemlines, and bespoke accessories tailored to your calendar.'),
            footerIcon: <AccessTimeOutlinedIcon sx={{ fontSize: 16 }} />,
            footerIconColor: mode === 'light' ? 'primary.dark' : 'primary.main',
            footerText: t('30 or 60 Min Sessions'),
        },
        {
            id: 2,
            icon: <StraightenOutlinedIcon fontSize="small" />,
            iconBg: mode === 'light' ? '#e5d0f6' : '#2A1B35',
            iconColor: mode === 'light' ? 'secondary.dark' : 'secondary.main',
            title: t('Bespoke Hem & Drape'),
            badge: t('Complimentary'),
            badgeColor: mode === 'light' ? 'secondary.dark' : 'secondary.main',
            subTitle: 'تعديل القياس والانسيابية',
            description: t('Submit your exact gala footwear height and body measurements for custom hem tapering, train length adjustment, and personalized collar modifications before dispatch.'),
            footerIcon: <VerifiedOutlinedIcon sx={{ fontSize: 16 }} />,
            footerIconColor: mode === 'light' ? 'secondary.dark' : 'secondary.main',
            footerText: t('Master Tailor Finished'),
        },
        {
            id: 3,
            icon: <HandshakeOutlinedIcon fontSize="small" />,
            iconBg: mode === 'light' ? '#9fe0f69d' : '#123138',
            iconColor: mode === 'light' ? 'primary.dark' : 'primary.main',
            title: t('White-Glove Fitting'),
            badge: t('Worldwide'),
            badgeColor: mode === 'light' ? 'primary.dark' : 'primary.main',
            subTitle: 'تجربة قياس منزلية فاخرة',
            description: t('Private courier delivery to your luxury residence or hotel suite with an optional fitting consultation and immediate atelier alterations return service.'),
            footerIcon: <AirplanemodeActiveOutlinedIcon sx={{ fontSize: 16 }} />,
            footerIconColor: mode === 'light' ? 'primary.dark' : 'primary.main',
            footerText: t('Express Diplomatic Courier'),
        },
    ];

    return (
        <Box component="section" sx={{ py: { xs: 6, md: 9 }, bgcolor: 'background.default', transition: 'background-color 0.3s ease', }} >
            <Container maxWidth="lg">
                <Box sx={{ mb: { xs: 3, md: 4 }, alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: { xs: 3, md: 4 } }} >
                    <Chip label={t('BESPOKE CLIENT PRIVILEGE')} size="small"
                        sx={{
                            mb: 2, fontWeight: 700, letterSpacing: 1, p: 2, color: mode === 'light' ? 'primary.dark' : 'primary.main',
                            bgcolor: mode === 'light' ? '#c5e8ef' : '#91bcc689', opacity: .7, fontSize: { xs: '10px', sm: '12px', md: '14px' },
                        }}
                    />
                    <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', }}>
                        <Box>
                            <Typography variant="h2" component="h1"
                                sx={{ fontSize: { xs: '18px', sm: '24px', md: '30px' }, lineHeight: 1.1, mb: 1.5, fontWeight: 500, }} >
                                {t('An Elevated Personal Wardrobe Consultation')}
                            </Typography>

                            <Typography variant="h3"
                                sx={{ fontSize: { xs: '12px', sm: '18px', md: '24px' }, lineHeight: 1.1, mb: 1.5, fontWeight: 700, color: 'secondary.dark' }} >
                                استشارة شخصية لتنسيق إطلالتك الفاخرة
                            </Typography>

                        </Box>
                        <Box>
                            <Typography
                                sx={{ fontSize: { xs: '10px', sm: '12px', md: '14px' }, maxWidth: { xs: '100%', md: 440 }, color: "text.secondary", lineHeight: 1.7, textAlign: { xs: 'right', md: 'left' } }} >
                                {t(
                                    'Connect directly with our Milanese style directorship. From initial drape matching to private residency delivery, indulge in seamless couture tailored exclusively to your engagements.'
                                )}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Grid container spacing={2} sx={{ mb: 4 }}>
                    {consultationCards.map((card) => (
                        <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={card.id}>
                            <Box sx={{
                                height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                                p: 3.5, borderRadius: 4, bgcolor: 'background.paper', boxShadow: 1,
                                transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: 4,
                                    borderColor: 'primary.dark',
                                },
                            }}
                            >
                                <Box sx={{
                                    width: 42, height: 42, borderRadius: 2.5, display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', bgcolor: card.iconBg, color: card.iconColor, mb: 2.5,
                                }}
                                >
                                    {card.icon}
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: "space-between", gap: 1 }} >
                                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.05rem', }} > {card.title} </Typography>
                                    <Typography variant="caption" sx={{ color: card.badgeColor, fontWeight: 600, whiteSpace: 'nowrap', }} > {card.badge} </Typography>
                                </Box>

                                <Typography variant="caption" display="block"
                                    sx={{ mt: 0.5, fontWeight: 500, mb: 2, color: mode === 'light' ? 'secondary.dark' : 'secondary.main', }} >
                                    {card.subTitle}
                                </Typography>

                                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65, mb: 3, }} > {card.description} </Typography>

                                <Box>
                                    <Divider sx={{ mb: 2 }} />
                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        sx={{ color: card.footerIconColor, alignItems: "center" }}
                                    >
                                        {card.footerIcon}
                                        <Typography variant="caption" sx={{ fontWeight: 600, }}> {card.footerText} </Typography>
                                    </Stack>
                                </Box>
                            </Box>
                        </Grid>
                    ))}
                </Grid>

                <Box
                    sx={{
                        p: { xs: 2.5, sm: 4 }, borderRadius: 4, backdropFilter: 'blur(8px)',
                        boxShadow: '0 20px 45px rgba(74, 21, 75, 0.12)', background: (theme.palette.mode === 'dark' ? (theme) => `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})` : `linear-gradient(135deg, color-mix(in srgb, ${theme.palette.primary.main} 20%, transparent), color-mix(in srgb, ${theme.palette.secondary.main} 20%, transparent))`),
                        display: 'flex', alignItems: { xs: 'flex-start', md: 'center' },
                        flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', gap: 2.5,
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Box
                            sx={{
                                width: 44, height: 44, borderRadius: '50%', bgcolor: 'secondary.dark', color: 'secondary.contrastText',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',flexShrink: 0,
                            }}
                        >
                            <SupportAgentOutlinedIcon fontSize="small" />
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', }}>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary' }} > {t('KASHOP Private Concierge Suite')} </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}> {t('Dedicated stylists available 24/7 in English, Arabic, and Italian')} </Typography>
                        </Box>
                    </Stack>

                    <Button
                        variant="contained"
                        startIcon={<CalendarMonthOutlinedIcon sx={{ flexShrink: 0 }}/>}
                        sx={{
                            background: gradientBackground, color: 'secondary.contrastText', fontWeight: 500, px:{ xs: 2, sm: 3 }, py: 1.5, borderRadius: 3,
                            textTransform: 'none', fontSize: '12px', boxShadow: 2,
                            '&:hover': {
                                boxShadow: 3,
                            },
                        }}
                    >
                        حجز موعد استشارة خاصة / Schedule Private Consultation
                    </Button>
                </Box>
            </Container>
        </Box >
    );
}
