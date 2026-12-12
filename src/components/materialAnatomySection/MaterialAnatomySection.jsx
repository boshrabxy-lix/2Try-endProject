import { Box, useTheme, Chip, Grid, Stack, Typography } from '@mui/material';
import WavesOutlinedIcon from '@mui/icons-material/WavesOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined';
import { useTranslation } from 'react-i18next';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';

export default function MaterialAnatomySection() {
    const { t } = useTranslation();
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;
    const SilkImageURL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBodH_Vvi2IKfJNn8riry09KPfoXpxmeYegYPYobUSHsSs5UHMfwGJ0EId_QPcvVC3TOi2aRmhzwUHnqZyZ_qP9asOlA1hp2d4jE1MzDJvCDv1h2ac08pJWrnO9iCjeoE7GuO27-gJmY1Z9PVnYTZ2Pwr1XDjV4xI85-6PfC2NhAia5w0B-hmeZeGJgtA67httHxNFzukeivw_OpdYZlAmUI27FhemagSY72uvX6dmiPXnuSuqA0iU';

    const features = [
        {
            Icon: EnergySavingsLeafOutlinedIcon,
            title: t('Grade 6A Mulberry Raw Fibers'),
            description: t('Unrivaled breathability,continuous long-filament fibers, natural thermal regulation, and a hypoallergenic molecular structure gentle on delicate skin.'),
        },
        {
            Icon: WavesOutlinedIcon, title: t('Artisanal 40-Momme Weaving Density'),
            description: t('Substantially heavier than standard commercial silks, delivering a sumptuous, liquid drape, subtle pearlescent luster, and generation-spanning durability.'),
        },
        {
            Icon: SpaOutlinedIcon, title: t('The Care Ritual'),
            description: t('Specialized dry clean or delicate cold hand wash with mild silk elixir. Steam gently on lowest setting to rejuvenate its signature liquid shimmer.'),
        },
    ];
    return (
        <Box component="section" sx={{ py: { xs: 6, md: 12 }, px: { xs: 2, md: 6 }, backgroundColor: 'background.default' }} >
            <Box sx={{ mb: { xs: 3, md: 4 }, alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: { xs: 3, md: 4 } }} >
                <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', }}>
                    <Box>
                        <Chip label={t('Material Anatomy')}
                            sx={{
                                mb: 2, fontWeight: 700, letterSpacing: 1, p: 2, color: mode === 'light' ? 'primary.dark' : 'primary.main',
                                bgcolor: mode === 'light' ? '#c5e8ef' : '#91bcc689', opacity: .7
                            }}
                        />
                        <Typography variant="h3" component="h1"
                            sx={{ fontSize: { xs: '1.2rem', sm: '1.8rem', md: '2rem' }, lineHeight: 1.1, mb: 1.5, fontWeight: 700, color: 'text.primary' }} >
                            {t('The Essence of Mulberry Silk')}
                        </Typography>
                    </Box>
                    <Box>
                        <Typography sx={{ maxWidth: { xs: '100%', md: 440 }, color: "text.secondary", fontSize: '0.95rem', lineHeight: 1.7, textAlign: { xs: 'right', md: 'left' } }} >
                            {t('Sourced from serene organic mulberry groves, every fiber is selected for luminous reflectivity, softness, and skin-adaptive natural biocompatibility.')}
                        </Typography>
                    </Box>
                </Box>
            </Box>

            <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch">
                <Grid item size={{ xs: 12, md: 6 }}>
                    <Box sx={{ position: 'relative', height: { xs: 320, md: '100%' }, minHeight: 320, borderRadius: 4, overflow: 'hidden', }} >
                        <Box component="img" src={SilkImageURL} alt={t('Mulberry silk fabric')}
                            sx={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
                        />
                        <Box
                            sx={{
                                position: 'absolute', left: 16, right: 16, bottom: 16, display: 'flex', flexWrap: 'wrap',
                                alignItems: 'center', justifyContent: 'space-between', gap: 1, px: 2.5, py: 1.5, WebkitBackdropFilter: 'blur(12px)',
                                borderRadius: 4, backgroundColor: 'rgba(235, 242, 247, 0.55)', backdropFilter: 'blur(12px)',
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <DiamondOutlinedIcon fontSize="xsmall" sx={{ color: 'primary.dark' }} />
                                <Typography variant="body2" sx={{ fontWeight: 600 }} > {t('100% Pure Organic Mulberry Silk')} </Typography>
                            </Box>

                            <Box sx={{
                                px: 2, py: 0.75, borderRadius: 10, alignItems: 'center',
                                backgroundColor: (theme.palette.mode === 'dark' ? ' #ffffff82' : 'background.paper'), color: 'primary.dark', display: 'flex',
                            }}
                            >
                                <Typography variant="body2" sx={{ fontWeight: 400, fontSize: '10px' }}> {t('Certified Bio-Grade')} </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Grid>

                <Grid item size={{ xs: 12, md: 6 }}>
                    {features.map((feature) => {
                        const { Icon, description, title } = feature;
                        return (
                            <Grid item key={feature.title} sx={{ mb: 3 }}>
                                <Box sx={{ display: 'flex', gap: 3, p: 3, height: '100%', borderRadius: 3, backgroundColor: 'background.paper', }} >
                                    <Box
                                        sx={{
                                            width: 48, height: 48, borderRadius: 3, display: 'flex', alignItems: 'center',
                                            justifyContent: 'center', bgcolor: mode === 'light' ? '#c5e8ef9f' : '#535556ae', opacity: .7, color: mode === 'light' ? 'primary.dark' : 'primary.main',
                                        }}
                                    >
                                        <Icon fontSize="small" />
                                    </Box>

                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary', mb: 1.2, fontSize: { xs: '10px', md: '18px' }, }} > {title} </Typography>
                                        <Typography variant="body1" sx={{ fontSize: { xs: '8px', md: '12px' }, color: 'text.secondary', fontWeight: 400, lineHeight: 1.8, maxWidth: '355px', }}> {description} </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        );
                    })}
                </Grid>
            </Grid >
        </Box >
    );
}