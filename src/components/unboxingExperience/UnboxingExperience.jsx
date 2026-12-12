import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography, Stack, Container, useTheme } from '@mui/material';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';

export default function UnboxingExperience() {
    const { t } = useTranslation();
    const imageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCs3LBD4slDj2lBxfx_3PRw8sLAh3X7d0Z_y7JO06voK1dPkCRdo0tPFHBIYi2eouqTY3Ne3oCg9YCicd5oYuUNCmDVlJdapBXwt9C1SMx04crmb8UdZUGLrRuTCD3lOECJF7dO-CyUH1-2i_KWPTLiI8ehN9nTekpBc-wj2uzorzRBGk-P1fKBgRQrQrKI7H0jCFIBzm7HnATnyXgqOiQV2vV0pf7hAtRrMKMrD70ecoe1AdWex98';
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;
    const features = [
        {
            icon: <Inventory2OutlinedIcon fontSize="small" />,
            title: t('The KASHOP Keepsake Box'),
            desc: t('FSC-certified recycled archival paper with embossed rose-gold foil, hand-tied with pastel lilac silk ribbon.'),
        },
        {
            icon: <WorkspacePremiumOutlinedIcon fontSize="small" />,
            title: t('White-Glove Delivery Experience'),
            desc: t('Includes personalized hand-calligraphed note card, protective linen travel dustbag, and numbered certificate of authenticity.'),
        },
        {
            icon: <CardGiftcardOutlinedIcon fontSize="small" />,
            title: t('Complimentary Monogramming'),
            desc: t('Custom embroidered initial detailing on inner ribbon available at complimentary request upon checkout.'),
        },
    ];
    return (
        <Box component="section" sx={{ bgcolor: 'background.default', }} >
            <Container maxWidth="lg">
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, py: { xs: 4, md: 8 }, px: { xs: 3, md: 6 }, borderRadius: 5, alignItems: 'center', gap: { xs: 2, md: 5 }, bgcolor: 'background.paper' }} >
                    <Box sx={{ flex: 1, width: '100%' }}>
                        <Box sx={{ display: 'inline-block', bgcolor: mode === 'light' ? '#ce9bce6e' : '#d8a4e889', px: 2, py: 0.5, borderRadius: 5, mb: 2.5 }}>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: 'secondary.dark', }}> {t('Unboxing Experience')} </Typography>
                        </Box>

                        <Typography variant="h2" sx={{ color: 'text.primary', fontWeight: 700, mb: 2.5, fontSize: { xs: '1rem', sm: '1.6rem', md: '1.8rem' }, lineHeight: 1.25, }} >
                            {t('Signature Bespoke Packaging & Ritual')}
                        </Typography>

                        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.85, maxWidth: 480 }} >
                            {t('Every KASHOP garment arrives as an heirloom event. Prepared meticulously by hand in our ateliers, our unboxing ritual honours both the garment and its collector.')}
                        </Typography>

                        <Stack spacing={3}>
                            {features.map((feature, index) => (
                                <Stack key={index} direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
                                    <Box sx={{ color: mode === 'light' ? 'secondary.dark' : 'secondary.main', display: 'flex', flexShrink: 0, mt: 0.3, }} > {feature.icon} </Box>
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ color: 'text.primary', fontWeight: 700, mb: 0.3 }} > {feature.title} </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }} > {feature.desc} </Typography>
                                    </Box>
                                </Stack>
                            ))}
                        </Stack>
                    </Box>

                    <Box sx={{ flex: 1, width: '100%' }}>
                        <Box sx={{ position: 'relative', width: '100%', aspectRatio: { xs: '4 / 3', md: '16 / 12' }, borderRadius: 4, overflow: 'hidden', boxShadow: '0 20px 45px rgba(24, 28, 29, 0.18)', }} >
                            <Box
                                component="img"
                                src={imageUrl}
                                alt={t('KASOP keepsake box on silk fabric')}
                                sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', }}
                            />

                            <Box
                                sx={{
                                    position: 'absolute', left: 16, right: 16, bottom: 16, display: 'flex', flexWrap: 'wrap',
                                    alignItems: 'center', justifyContent: 'space-between', gap: 1, px: 2.5, py: 1.5, WebkitBackdropFilter: 'blur(12px)',
                                    borderRadius: 4, backgroundColor: 'rgba(235, 242, 247, 0.55)', backdropFilter: 'blur(12px)',
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <SpaOutlinedIcon sx={{ fontSize: 16, color: mode === 'light' ? 'secondary.dark' : 'secondary.main' }} />
                                    <Typography variant="caption" sx={{ color: mode === 'light' ? '#fff' : '#000', fontWeight: 600 }}> {t('100% Biodegradable & Plastic-Free')} </Typography>
                                </Box>

                                <Box sx={{ px: 2, py: 0.75, borderRadius: 10, alignItems: 'center', backgroundColor: (mode === 'dark' ? ' #ffffff82' : 'background.paper'), color: 'primary.dark', display: 'flex', }} >
                                    <Typography variant="caption" sx={{ color: mode === 'light' ? 'secondary.dark' : 'secondary.main', fontWeight: 700 }}> {t('Atelier Finished')} </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}