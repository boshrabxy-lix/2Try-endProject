import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Container, Stack, Typography, Button, Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import TravelExploreOutlinedIcon from '@mui/icons-material/TravelExploreOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import StoreOutlinedIcon from '@mui/icons-material/StoreOutlined';
import WatchOutlinedIcon from '@mui/icons-material/WatchOutlined';
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import LocalGasStationOutlinedIcon from '@mui/icons-material/LocalGasStationOutlined';

export default function ArchitecturalSanctuaries() {
    const { t } = useTranslation();
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;

    const imageSrc = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0RQ5zwPMCE0HDHMz2ux5RLJWB0Mwvjih3TaXoSplHSexsrGpgIGGtO_Bbm2OiECn4-zmhd073WxOgjbT0M2qRU_I6GNJb_PJYJfUXeL6OBcXtS0hcn2pOVSbBV7aqCkoeg2tlVvpCiLS8fjWMnxWgkHrE1S3ecIgufuLGwpybG_YPiFadQnqW5-FHa4VJ9z0JOL7JYSyvXpPI46skPsVGYy_OwGluhxWcM74IVc_Ba8tvxUGbPM8';
    const imageAlt = t('KASHOP architectural sanctuary interior');
    const gradientBackground = `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, #F1A9D6 100%)`;

    const heroBadges = [
        { Icon: ViewInArIcon, label: t('360° Atelier Tour Available') },
        { Icon: LocalGasStationOutlinedIcon, label: t('Private Salon Appointments') },
        { Icon: WaterDropOutlinedIcon, label: t('Curated Sensory Bar') },
    ];

    const sanctuaries = [
        {
            Icon: StoreOutlinedIcon,
            title: t('Milan Flagship'),
            subtitle: t('Via Montenapoleone'),
            description: t('Alabaster curved water channel & haute couture private fitting salon.'),
            iconColor: theme.palette.mode === 'light' ? theme.palette.primary.dark : theme.palette.primary.main,
            iconBg: 'rgba(134, 225, 255, 0.18)',
        },
        {
            Icon: WatchOutlinedIcon,
            title: t('Paris Sanctuary'),
            subtitle: t('Place Vendôme'),
            description: t('Private horology vaults, bespoke perfume bar & celestial courtyard.'),
            iconColor: theme.palette.mode === 'light' ? theme.palette.secondary.dark : theme.palette.secondary.main,
            iconBg: 'rgba(208, 169, 254, 0.22)',
        },
        {
            Icon: SpaOutlinedIcon,
            title: t('Kyoto Pavillion'),
            subtitle: t('Gion Heritage'),
            description: t('Zen rock garden, botanical indigo-dye lab & bespoke tea sanctuary.'),
            iconColor: theme.palette.mode === 'light' ? theme.palette.primary.dark : theme.palette.primary.main,
            iconBg: 'rgba(134, 225, 255, 0.18)',
        },
    ];

    return (
        <Box component="section"
            sx={{
                py: { xs: 8, md: 12 }, background: (theme) => theme.palette.mode === 'light'
                    ? `
                               radial-gradient(circle at 15% 10%,  rgba(134, 225, 255, 0.35) 0%, rgba(134, 225, 255, 0) 40%),
                               radial-gradient(circle at 85% 15%,  rgba(208, 169, 254, 0.30) 0%, rgba(208, 169, 254, 0) 42%),
                               radial-gradient(circle at 50% 100%, rgba(134, 193, 252, 0.25) 0%, rgba(134, 193, 252, 0) 45%),
                               linear-gradient(180deg, #F6FAFE 0%, #FAFCFF 60%, #FDFEFF 100%)
                             `
                    : theme.palette.background.default,
            }}
        >
            <Container maxWidth="lg">
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Box sx={{ width: 32, height: '2px', bgcolor: "primary.dark" }} />
                    <Box sx={{ color: "primary.dark", gap: 1, display: 'flex', alignItems: "center", }} >
                        <Typography component="caption" sx={{ fontSize: { xs: '10px', md: '16px' }, }} >وجهات KASHOP المعمارية </Typography>
                        <Typography component="body2" sx={{ fontSize: { xs: '10px', md: '16px' }, }}> {t('/ ARCHITECTURAL SANCTUARIES')} </Typography>
                    </Box>
                </Stack>

                <Box sx={{ mb: { xs: 4, md: 6 }, alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: { xs: 3, md: 4 } }} >
                    <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', }}>
                        <Box>
                            <Typography variant="h3" component="h1"
                                sx={{ fontWeight: 800, fontSize: { xs: '2rem', sm: '2.2rem', md: '2.4rem' }, lineHeight: 1.1, mb: 1.5, }} >
                                {t('Experience KASHOP in Living Form')}
                            </Typography>
                            <Typography sx={{ fontWeight: 500, fontSize: { xs: '1.1rem', md: '1.35rem' }, }}>عوالم تلهم الحواس </Typography>
                        </Box>

                        <Box >
                            <Typography sx={{ maxWidth: { xs: '100%', md: 340 }, color: "text.secondary", fontSize: '0.95rem', lineHeight: 1.7, textAlign: { xs: 'left', md: 'right' } }} >
                                {t('Step into our serene architectural flagships across Milan, Paris, and Kyoto, or embark on a bespoke live virtual concierge tour guided by our senior curators.')}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ position: 'relative', borderRadius: { xs: 3, md: 4 }, overflow: 'hidden', boxShadow: '0 20px 60px rgba(17, 38, 46, 0.18)', }} >
                    <Box component="img" src={imageSrc} alt={imageAlt} sx={{ width: '100%', display: 'block', aspectRatio: { xs: '3 / 4', sm: '16 / 9', md: '21 / 9' }, objectFit: 'cover', }} />

                    <Stack direction="row" spacing={0.75} alignItems="center"
                        sx={{
                            position: 'absolute', top: { xs: 16, md: 24 }, left: { xs: 12, md: 24 }, borderRadius: 10,
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.08) 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.38)',
                            backdropFilter: 'blur(10px) saturate(150%)',
                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)', py: 1.5, px: 2,
                        }} >
                        <PlaceOutlinedIcon sx={{ fontSize: { xs: '9px', md: '18px' }, color: 'primary.main' }} />
                        <Typography sx={{ fontSize: { xs: '9px', md: '13px' }, fontWeight: 500, whiteSpace: 'nowrap', color: '#fff' }}> {t('Galleria Vittorio Emanuele II, Milan')} </Typography>
                    </Stack>

                    <Box sx={{ display: 'flex', position: 'absolute', left: 0, right: 0, bottom: 0, gap: 2, rowGap: 1.5, flexWrap: 'wrap', alignItems: 'center', p: { xs: 1.5, md: 3 }, justifyContent: "space-between" }} >
                        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1, flexWrap: "wrap" }} >
                            {heroBadges.map(({ Icon, label }) => (
                                <Box key={label}
                                    sx={{ display: 'flex', gap: 1.5, px: { xs: .8, md: 1.5 }, py: 0.75, borderRadius: 10, alignItems: "center", bgcolor: 'rgba(15, 23, 27, 0.45)', backdropFilter: 'blur(6px)', color: '#fff', maxWidth: { xs: 130, md: 170 }, }}
                                >
                                    <Icon sx={{ color: 'primary.main', fontSize: { xs: '9px', md: '12px' }, flexShrink: 0, }} />
                                    <Typography sx={{ fontSize: { xs: '9px', md: '12px' }, fontWeight: 500, lineHeight: 1.4 }}> {label} </Typography>
                                </Box>
                            ))}
                        </Box>

                        <Stack direction={{ xs: 'column', sm: 'row' }}  alignItems="center" useFlexGap flexWrap="wrap" sx={{ rowGap: 1, gap: 1.5,  }}>
                            <Button startIcon={<CalendarMonthOutlinedIcon sx={{ fontSize: { xs: '9px', md: '14px' }, ml: .5 }} />}
                                sx={{
                                    px: { xs: 1, md: 2.2 }, py: 1.5, borderRadius: 10, fontWeight: 700,
                                    fontSize: { xs: '9px', md: '12px' }, textTransform: 'none', whiteSpace: 'nowrap', background: gradientBackground, color: '#fff',
                                }}
                            >
                                Book In-Person Visit / حجز زيارة خاصة
                            </Button>

                            <Button startIcon={<TravelExploreOutlinedIcon sx={{ fontSize: { xs: '9px', md: '14px' }, ml: .5 }} />}
                                sx={{
                                    px: { xs: 1, md: 2.2 }, py: 1.5, borderRadius: 10, color: '#fff', textTransform: 'none',
                                    fontSize: { xs: '9px', md: '12px' }, fontWeight: 500, whiteSpace: 'nowrap',
                                    bgcolor: 'rgba(15, 23, 27, 0.35)', backdropFilter: 'blur(6px)',
                                }}
                            >
                                Explore 3D Virtual Sanctuary / الجولة الافتراضية
                            </Button>
                        </Stack>
                    </Box>
                </Box>

                <Grid container spacing={3} sx={{ mt: { xs: 3, md: 7 } }}>
                    {sanctuaries.map(({ Icon, title, subtitle, description, iconColor, iconBg }) => (
                        <Grid item key={title} size={{ xs: 12, sm: 6, md: 4 }}>
                            <Stack spacing={1.25} sx={{ height: '100%', p: 3, borderRadius: 5, bgcolor: (theme.palette.mode === 'dark' ? (theme) => '#0000009c' : "#fff"), boxShadow: '0 20px 45px rgba(24, 28, 29, 0.08)', }}>
                                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', }}>
                                    <Box sx={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: iconBg, color: iconColor, flexShrink: 0, }}>
                                        <Icon sx={{ fontSize: 16 }} />
                                    </Box>
                                    <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>{title}</Typography>
                                </Stack>
                                <Typography sx={{ color: iconColor, fontWeight: 600, fontSize: '12px' }}>{subtitle}</Typography>
                                <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', lineHeight: 1.6 }}>{description}</Typography>
                            </Stack>
                        </Grid>
                    ))}
                </Grid>
            </Container >
        </Box >
    );
}
