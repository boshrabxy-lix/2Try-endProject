import { Box, Container, Divider, Paper, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function LegacyOfLight() {
    const { t } = useTranslation();
    const imageURL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrSmdJzfsG-Ts4o1V58gFVn-2HKJzPCBHR46Jag6FSCONU3QW8Awlx1Rvh5DynRUW-E594GOpPYjIcag6OrlqHNx7W_I4iZaL3O887mnY5bsqd5l4MqV5Xg_NnEtWZWWsNp-Tv8Z8QNkccB0-BlmtRDLK4f8cpt_cyo2_4aTfH0zpQn5b3S2IsIvDaVp0-AyWd1dPMGFGCBskLuRq1UBNZ8xqll0UftvegvnZVR-sZqoSZB8BnvMq6cFf8xQkGlMD72HJszvHwtQ';
    const stats = [
        { value: '12+', label: 'Global Awards' },
        { value: '85%', label: 'Sustainable Origin' },
        { value: '24h', label: 'Bespoke Support' },
    ];

    return (
        <Box component="section" sx={{ backgroundColor: 'background.paper', py: { xs: 8, md: 12 } }}>
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 5, sm:7, md: 12 }}>
                    <Grid item size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={3}
                            sx={{
                                borderRadius: 4, overflow: 'hidden', aspectRatio: '4 / 5', maxWidth: { xs: 420, md: '100%' },
                                mx: { xs: 'auto', md: 0 },
                            }}
                        >
                            <Box
                                component="img"
                                src={imageURL}
                                alt={t('A Legacy of Light')}
                                sx={{
                                    width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                                    transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                                    '&:hover': {
                                        transform: 'scale(1.05)',
                                    },
                                }}
                            />
                        </Paper>
                    </Grid>

                    <Grid item size={{ xs: 12, md: 6 }} >
                        <Typography variant="h3" component="h2"
                            sx={{ color: 'primary.dark', fontWeight: 700, fontSize: { xs: '1.75rem', md: '2.25rem' }, mb: 3, }}
                        >
                            {t('A Legacy of Light')}
                        </Typography>

                        <Typography sx={{
                            color: 'text.secondary', fontSize: '1rem', lineHeight: 1.8, mb: { xs: 3, sm: 5, md: 8 },
                            width: '100%',
                        }}>
                            {t(
                                "KASHOP was born at the intersection of celestial inspiration and terrestrial craftsmanship. Founded by visionaries who believed that luxury shouldn't just be possessed, but experienced as an atmosphere. Our journey began in a small atelier under the northern lights, capturing the essence of luminosity in every stitch and silhouette."
                            )}
                        </Typography>

                        <Typography
                            variant="h4"
                            component="h3"
                            sx={{ color: 'primary.dark', fontWeight: 700, fontSize: { xs: '1.75rem', md: '2.25rem' }, mb: 3, }}
                        >
                            {t('Mission & Vision')}
                        </Typography>

                        <Typography sx={{ color: 'text.secondary', fontSize: '1rem', lineHeight: 1.8, mb: { xs: 3, sm: 5, md: 8 }, width: '100%', }}>
                            {t(
                                'We aim to curate a lifestyle that transcends the transient. By marrying sustainable technological innovation with artisanal heritage, we create pieces that act as heirlooms for the digital age. Our mission is to illuminate the everyday, transforming mundane moments into extraordinary memories through the lens of pure, unadulterated quality.'
                            )}
                        </Typography>

                        <Divider sx={{ my: 6 }} />

                        <Box sx={{ display: 'flex', gap: { xs: 3, sm: 6 } }}>
                            {stats.map((stat) => (
                                <Box key={stat.label}>
                                    <Typography sx={{ color: 'primary.dark', fontWeight: 600, fontSize: '1rem' }}> {stat.value} </Typography>
                                    <Typography sx={{ color: 'text.secondary', fontSize: '0.8rem' }}> {t(stat.label)} </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}