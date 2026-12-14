import React from 'react';
import { Box, Container, Typography, Grid, Chip } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function CompleteTheLook() {
    const { t } = useTranslation();

    const products = {
        featured: {
            id: 1, title: t('Midnight Silver Heels'), price: '$890.00',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIhTgrGxbiRVhBVm75-tE73AgSjBbUwZ9v7ySb8yAJi8EYb1wlrf5QmYhfVuLVKv9hw5WszvWzTxEZ0iqnRgDvkeYCTqNidI57VW9bNmMWqyI755cuwPiQbiYMgyyYLxOcNK9W8_32fwFozpuiZc-qLwn-0Dlw5S7_sCA4gTRbqX175iFryEIuFoI-X8LyV_aJwTYqiQf7FdSz3KsdIahn6qRkOWh5A35Hf9WpGJNViqqVXE2bI9ibTiwH2Dt1Ie7mahMSEqHiSw',
        },
        secondary: [
            {
                id: 2, category: t('CLUTCH'), price: '$1,200', isNew: false,
                image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQ1pvEQHawFgEc0H0im-tRoUPRw-fei6ITArXCDXk3W7BtasopozjB_a6a5RJ7V2bQuHe3X9NB4106Q16GLA7CGaB9elwO5zlrPb8xO5g3ejC4cr2XwTwjzlFebnjK_mNC-O1shbuHZtUMRNkYVK5lUUHszaZIuUM6s2MEiVcT4lxDfNmhm3kXzKoj8lVMNWCLmp8wR1HlBgNAgv_xAhFwlXbUXNnCg2nA8aoHbAVjD2wFp_s6p4k1hA0OD99b1Qm2radTFVcysg',
            },
            {
                id: 3, category: t('EARRINGS'), price: '$2,100', isNew: true,
                image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQ_u3YGtFyHyLx5W1VslZAxCaOaTRY-hGZBecVZiEY-Adr-Y6b67rW1PB5FOlC81UzhBZmDRgmJ0ArI2wUchkjM2Dk969ralAXS2SllIz4zaRw8gCpvg87QKuH-RwzhUaAHGaHd94GM-caHED_wv6-dYe-h0RimlAjIeQmYq-lwdV-H8vGToHFNlQtY_tobW3efcAlu_2AJAwVsoYY1Tb1Wf2hhjGFkf1pehoWq66N_Xguk0Mc3dZfto3MTZQ2sesYCoza38Vblw',
            },
        ],
    };

    return (
        <Box component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default', transition: 'background-color 0.3s ease', }} >
            <Container maxWidth="lg">
                <Typography variant="h4" sx={{ fontWeight: 600, mb: 4, }} > {t('Complete The Look')} </Typography>
                <Grid container spacing={3} alignItems="flex-start">
                    <Grid item size={{ xs: 12, md: 6 }}>
                        <Box
                            sx={{
                                position: 'relative', height: '100%', borderRadius: 4, overflow: 'hidden', bgcolor: 'background.paper', boxShadow: 2,
                                '&:hover .product-img': {
                                    transform: 'scale(1.03)',
                                },
                                '&:hover .hover-info': {
                                    opacity: 1,
                                    transform: 'translateY(0)',
                                },
                            }}
                        >
                            <Box
                                component="img"
                                className="product-img"
                                src={products.featured.image}
                                alt={products.featured.title}
                                sx={{ width: '100%', height: '100%', objectFit: 'cover', aspectRatio: { xs: '4 / 3', md: '16 / 12' }, transition: 'transform 0.4s ease', }}
                            />
                            <Box
                                className="hover-info"
                                sx={(theme) => ({
                                    position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                                    background: `linear-gradient(to top, ${theme.palette.common.black} 0%, transparent 55%)`,
                                    p: 3.5, opacity: 0, transform: 'translateY(8px)', transition: 'all 0.35s ease',
                                })}
                            >
                                <Typography variant="subtitle1" sx={{ color: '#FFF', lineHeight: 1.3, }} > {products.featured.title} </Typography>
                                <Typography variant="body2" sx={{ color: '#FFF', mt: 0.5, }} > {products.featured.price} </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item size={{ xs: 12, md: 6 }}>
                        <Grid container spacing={3}>
                            {products.secondary.map((item) => (
                                <Grid item size={{ xs: 6, md: 6 }} key={item.id}>
                                    <Box
                                        sx={{
                                            position: 'relative', width: '100%', aspectRatio: { xs: '1 / 1' }, borderRadius: 4,
                                            overflow: 'hidden', bgcolor: 'background.paper', boxShadow: 2,
                                            '&:hover .product-img': {
                                                transform: 'scale(1.05)',
                                            },
                                            '&:hover .glass-card': {
                                                opacity: 1,
                                                transform: 'translateY(0)',
                                            },
                                        }}
                                    >

                                        {item.isNew && (
                                            <Chip
                                                label={t('NEW')}
                                                size="small"
                                                sx={{
                                                    position: 'absolute', top: 14, insetInlineEnd: 14, zIndex: 2, letterSpacing: '0.05em',
                                                    bgcolor: 'primary.dark', color: 'primary.contrastText', fontWeight: 700, fontSize: '0.65rem', height: 22,
                                                }}
                                            />
                                        )}

                                        <Box
                                            component="img"
                                            className="product-img"
                                            src={item.image}
                                            alt={item.category}
                                            sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', }}
                                        />

                                        <Box
                                            className="glass-card"
                                            sx={{
                                                position: 'absolute', bottom: 14, left: 14, right: 14, p: 2, borderRadius: 2.5, borderRadius: 4,
                                                backgroundColor: 'rgba(235, 242, 247, 0.55)', backdropFilter: 'blur(12px)', color: '#000',
                                                opacity: 0, transform: 'translateY(10px)', transition: 'all 0.3s ease',
                                            }}
                                        >
                                            <Typography variant="caption" sx={{ color: 'primary.dark', fontWeight: 700, }} >
                                                {item.category}
                                            </Typography>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mt: 0.25, }} >
                                                {item.price}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                </Grid>
            </Container>
        </Box >
    );
}