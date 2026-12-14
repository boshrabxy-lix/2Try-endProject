import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Container, Stack, Typography, Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';

export default function CoutureEditorial() {
    const { t } = useTranslation();
    const theme = useTheme();
    const imageSrc = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5YRDN04xsktCSpR6NQcmtXWZjhpTp8ArwjV9ufKv-0pXiWMYGsJtWE-MiBci7zMcrmEPVSpLSJOz0YPXWnYK_twljOeCe2n6CgT8sAdH2syKuXCvPk9cte9LRCK7nj1RBrdulkPtKXPRqV3IeK9yMFdW_zrHVNBOdFj_gdxGDcEVF-v2NtNuT0r-pjJG-P2oYeuzO8FMKpQi4CHs9znlqKvnvQiC257ny_rmRu1HoATuZbG0KOTk';
    const imageAlt = 'Haute couture campaign';
    const gradientBackground = `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, #F1A9D6 100%)`;

    const badges = [
        { Icon: AccountBalanceOutlinedIcon, label: t('Venice Biennale Exhibition') },
        { Icon: AutorenewOutlinedIcon, label: t('Zero-Waste Silks') },
        { Icon: CheckCircleOutlinedIcon, label: t('Limited 100 Atelier Pieces') },
    ];

    return (
        <Box component="section" sx={{ background: `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`, pt: { xs: 6, md: 10 }, pb: { xs: 8, md: 12 }, }} >
            <Container maxWidth="lg">
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Box sx={{ width: 32, height: '2px', bgcolor: "primary.dark" }} />
                    <Box sx={{ color: "primary.dark", gap: 1, display: 'flex', alignItems: "center", }} >
                        <Typography component="caption" dir="rtl" sx={{ fontSize: { xs: '10px', md: '16px' }, }} > {t('ربيع وصيف 2025')} </Typography>
                        <Typography component="body2" sx={{ fontSize: { xs: '10px', md: '16px' }, }}> {t('HAUTE COUTURE EDITORIAL')} </Typography>
                    </Box>
                </Stack>

                <Box sx={{ mb: { xs: 4, md: 6 }, alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: { xs: 3, md: 4 } }} >
                    <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', }}>
                        <Box>
                            <Typography variant="h3" component="h1"
                                sx={{ fontWeight: 800, fontSize: { xs: '2rem', sm: '2.6rem', md: '3rem' }, lineHeight: 1.1, mb: 1.5, }} >
                                {t('Poetry in Pure Form')}
                            </Typography>
                            <Typography sx={{ fontWeight: 500, fontSize: { xs: '1.1rem', md: '1.35rem' }, }} > {t('سحر البساطة والأناقة الخالدة')} </Typography>
                        </Box>

                        <Box >
                            <Typography sx={{ maxWidth: { xs: '100%', md: 340 }, color: "text.secondary", fontSize: '0.95rem', lineHeight: 1.7, textAlign: 'right', alignItems: 'flex-start' }} >
                                {t('Where ethereal couture encounters minimalist architecture. Discover an evocative interplay of quiet luxury, serene lilac drapery, and pristine reflection.')}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ position: 'relative', borderRadius: { xs: 3, md: 4 }, boxShadow: '0 20px 60px rgba(17, 38, 46, 0.18)', }} >
                    <Box component="img" src={imageSrc} alt={imageAlt} sx={{ width: '100%', display: 'block', aspectRatio: { xs: '3 / 4', sm: '16 / 9', md: '21 / 9' }, objectFit: 'cover', }} />

                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, gap: 1.5, alignItems: { xs: 'stretch', md: 'center' }, p: { xs: 1.5, md: 3 }, justifyContent: "space-between" }}
                    >
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} >
                            {badges.map(({ Icon, label }) => (
                                <Stack key={label} direction={{ xs: 'column', sm: 'row' }} spacing={0.75}
                                    sx={{ px: { xs: .8, md: 1.5 }, py: 0.75, border: '.2px solid #ffffff40', borderRadius: 10, alignItems: "center", bgcolor: 'rgba(15, 23, 27, 0.45)', backdropFilter: 'blur(6px)', display: { xs: 'none', sm: 'flex' } }}
                                >
                                    <Icon sx={{ color: '#fff', fontSize: { xs: '9px', md: '16px' } }} />
                                    <Typography sx={{ color: '#fff', fontSize: { xs: '9px', sm: '12px', sx: '16px' }, fontWeight: 500, }}> {label} </Typography>
                                </Stack>
                            ))}
                        </Stack>

                        <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap">
                            <Button endIcon={<ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} />}
                                sx={{
                                    px: 2.5, py: 1, borderRadius: 10, fontWeight: 700,
                                    fontSize: { xs: '9px', md: '16px' }, textTransform: 'none', whiteSpace: 'nowrap', background: gradientBackground, color: '#fff',
                                }}
                            >
                                {t('Explore Campaign Looks')}
                            </Button>

                            <Stack direction="row" spacing={1} component="Link"
                                sx={{ px: 1.5, py: 0.5, borderRadius: 10, border: '.2px solid #ffffff93', color: '#fff', textDecoration: 'none', bgcolor: 'rgba(15, 23, 27, 0.35)', backdropFilter: 'blur(6px)', alignItems: "center" }} >
                                <Box sx={{
                                    width: 28, height: 28, borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                }} >
                                    <PlayArrowRoundedIcon sx={{ fontSize: { xs: '9px', md: '16px' } }} />
                                </Box>
                                <Typography sx={{ fontSize: { xs: '9px', md: '16px' }, fontWeight: 500, whiteSpace: 'nowrap' }}> وثائقي / Watch Film </Typography>
                            </Stack>
                        </Stack>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
}