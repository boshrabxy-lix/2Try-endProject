import { Box, Container, Paper, Typography, Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import WatchOutlinedIcon from '@mui/icons-material/WatchOutlined';
import CheckroomOutlinedIcon from '@mui/icons-material/CheckroomOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';

export default function ServiceLevelCommitments() {
    const { t } = useTranslation();
    const theme = useTheme();
    const mode = theme.palette.mode;

    const cards = [
        { key: 1, Icon: AccessTimeOutlinedIcon, title: t('General Inquiries') },
        { key: 2, Icon: WatchOutlinedIcon, title: t('Haute Horlogerie & Jewelry') },
        { key: 3, Icon: CheckroomOutlinedIcon, title: t('Bespoke Silk & Wardrobe') },
        { key: 4, Icon: VerifiedOutlinedIcon, title: t('Archival Restoration') },
    ];

    const allRows = [
        { cardKey: 1, label: t('Response'), value: t('Within 2 Hours') },
        { cardKey: 1, label: t('Coverage'), value: t('24/7 Multilingual') },
        { cardKey: 1, label: t('Host'), value: t('Senior Client Advisor') },

        { cardKey: 2, label: t('Response'), value: t('Instant VIP Routing') },
        { cardKey: 2, label: t('Coverage'), value: t('Geneva & Paris') },
        { cardKey: 2, label: t('Specialist'), value: t('Master Craftsman') },

        { cardKey: 3, label: t('Response'), value: t('Same Day Consult') },
        { cardKey: 3, label: t('Coverage'), value: t('Milan Flagship') },
        { cardKey: 3, label: t('Specialist'), value: t('Head Atelier Tailor') },

        { cardKey: 4, label: t('Response'), value: t('24h Appraisal') },
        { cardKey: 4, label: t('Coverage'), value: t('Swiss Vaults') },
        { cardKey: 4, label: t('Specialist'), value: t('Chief Conservator') },
    ];
    return (
        <Box component="section" sx={{ backgroundColor: 'background.default', py: { xs: 8, md: 12 } }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: { xs: 6, md: 7 } }}>
                    <Typography
                        sx={{
                            color: mode === 'light' ? 'primary.dark' : 'primary.main',
                            letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, fontSize: '0.75rem',
                        }}
                    >
                        {t('PRECISION & EXCELLENCE / معايير الخدمة الفاخرة')}
                    </Typography>
                    <Typography
                        component="h2"
                        sx={{
                            color: mode === 'light' ? 'primary.dark' : 'primary.main', fontWeight: 700,
                            fontSize: { xs: '2rem', md: '2.75rem' }, mb: 2,
                        }}
                    >
                        {t('Service Level Commitments')}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem' }}>
                        {t('Guaranteed response benchmarks and craftsmanship protocols for bespoke requests.')}
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {cards.map(({ key, Icon, title }) => {
                        const cardRows = allRows.filter((row) => row.cardKey === key);
                        return (
                            <Grid key={key} size={{ xs: 12, sm: 6, md: 3 }}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        width: '100%', borderRadius: 2, p: 3, height: '100%',
                                        bgcolor: mode === 'light' ? '#ffffff93' : '#2a292993',
                                        border: `1px solid ${theme.palette.divider}`,
                                        transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease, background-color 0.3s ease',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            borderColor: mode === 'light' ? 'primary.dark' : 'primary.main',
                                            bgcolor: mode === 'light' ? '#ffffff' : '#323131',
                                            boxShadow:
                                                mode === 'light'
                                                    ? '0 12px 28px rgba(16, 42, 46, 0.08)'
                                                    : '0 12px 28px rgba(0, 0, 0, 0.35)',
                                        },
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                                        <Icon sx={{ color: mode === 'light' ? 'primary.dark' : 'primary.main', fontSize: 22 }} />
                                        <Typography
                                            sx={{
                                                color: mode === 'light' ? 'primary.dark' : 'primary.main', fontWeight: 600, fontSize: '1rem',
                                            }}
                                        >
                                            {title}
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                                        {cardRows.map((row) => (
                                            <Box
                                                key={`${row.cardKey}-${row.label}`}
                                                sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}
                                            >
                                                <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                                                    {row.label}
                                                </Typography>
                                                <Typography
                                                    sx={{
                                                        color: mode === 'light' ? 'primary.dark' : 'primary.main',
                                                        fontWeight: 600, fontSize: '0.85rem', textAlign: 'right',
                                                    }}
                                                >
                                                    {row.value}
                                                </Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </Paper>
                            </Grid>
                        );
                    })}
                </Grid>
            </Container>
        </Box>
    );
}
