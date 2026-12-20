import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Container, Grid, Stack, Typography, TextField, InputAdornment, IconButton, Paper, useTheme } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import MyLocationRoundedIcon from '@mui/icons-material/MyLocationRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';


export default function GlobalBoutiques() {
    const { t } = useTranslation();
    const theme = useTheme();
    const mode = theme.palette.mode;
    const [query, setQuery] = useState('');
    const imageURL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDl2FcszMuwbjytifUvpP5ueca0uMYslwh7k4ujy-zLAyTlKCONE6Wf1n1vY3HCouWLz1kU2B6o31Hyn2Nya_lnAN-3dZ8OFZr2huHt6Npgy6l5IHDSAJ8nBR9JFKviSW8NSRQvfJ5MiUBlYhAxa5cO1sW4ca5MM9H8-GbCprCqedb-xQTdcPvEhJ-JTn7VNuOmf8oJ9dYQk4jWimtJo05Mq40LC92JshFew52sgvzXPQNez-oqQCjHKtfcwVljMZMD_1YYobPDbA';
    const boutiques = [
        {
            id: '1', name: t('Milan Flagship'), address: t('Via Montenapoleone, 27, 20121 Milano MI, Italy'),
            status: 'open', statusLabel: t('Open until 20:00'), lat: 45.4685, lng: 9.1945,
        },
        {
            id: '2', name: t('Paris Atelier'), address: t('22 Avenue Montaigne, 75008 Paris, France'),
            status: 'scheduled', statusLabel: t('Opens 10:00 tomorrow'), lat: 48.8656, lng: 2.3034,
        },
        {
            id: '3', name: t('Tokyo Ginza'), address: t('5-chōme-4-1 Ginza, Chuo City, Tokyo 104-0061, Japan'),
            status: 'closingSoon', statusLabel: t('Closing Soon'), lat: 35.6716, lng: 139.7644,
        },
    ];
    const [selectedId, setSelectedId] = useState(boutiques[0]?.id ?? null);


    return (
        <Box component="section" sx={{ bgcolor: 'background.default', py: { xs: 6, md: 10 } }}>
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 6 }}>
                    <Grid item size={{ xs: 12, md: 4 }}>
                        <Stack spacing={3}>
                            <Box >
                                <Typography variant="overline" sx={{ color: mode === "light" ? "primary.dark" : "info.main", fontWeight: 600, letterSpacing: 2 }} >
                                    {t('Our Presence')}
                                </Typography>

                                <Typography
                                    variant="h3"
                                    sx={{ fontWeight: 600, color: mode === "light" ? "primary.dark" : "info.main", fontSize: { xs: '1.5rem', md: '2.5rem' }, mb: 2, }}
                                >
                                    {t('Global Boutiques')}
                                </Typography>
                            </Box>

                            <Stack spacing={2} sx={{ maxHeight: { xs: 'none', md: 480 }, overflowY: { xs: 'visible', md: 'auto' }, pr: { md: 1 }, }} >
                                {boutiques.map((b) => {
                                    const isOpen = b.status === 'open';
                                    const isSelected = b.id === selectedId;
                                    return (
                                        <Paper
                                            key={b.id}
                                            onClick={() => setSelectedId(b.id)}
                                            elevation={0}
                                            sx={{
                                                p: 3, cursor: 'pointer', borderRadius: 3, borderInlineStart: '4px solid',
                                                bgcolor: isSelected ? 'background.paper' : 'background.default',
                                                borderColor: isSelected ? 'primary.dark' : 'transparent',
                                                transition: 'background-color 0.2s ease, border-color 0.2s ease',
                                                '&:hover': {
                                                    bgcolor: 'background.paper',
                                                },
                                            }}
                                        >
                                            <Stack spacing={1}>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 500, color:  mode === "light" ? "primary.dark" : "info.main"}}>
                                                    {b.name}
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                                    {b.address}
                                                </Typography>
                                                <Stack direction="row" spacing={0.75} alignItems="center" sx={{ pt: 0.5 }}>
                                                    <AccessTimeRoundedIcon
                                                        sx={{ fontSize: 16, color: isOpen && 'primary.main', }}
                                                    />
                                                    <Typography
                                                        variant="caption"
                                                        sx={{
                                                            fontWeight: isOpen ? 700 : 500,
                                                            color: isOpen && 'primary.main',
                                                        }}
                                                    >
                                                        {b.statusLabel}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </Paper>
                                    );
                                })}
                            </Stack>
                        </Stack>
                    </Grid>

                    <Grid item size={{ xs: 12, md: 8 }}>
                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                                alignSelf: 'start', justifySelf: { xs: 'stretch', sm: 'end' }, m: 4, zIndex: 2,
                                width: { xs: 'auto', sm: 'fit-content' },
                            }}
                        >
                            <IconButton
                                sx={{
                                    flexShrink: 0,
                                    bgcolor: 'background.paper',
                                    '&:hover': { bgcolor: 'background.paper' },
                                }}
                                aria-label={t('Use my location')}
                            >
                                <MyLocationRoundedIcon sx={{ color: mode === "light" ? "primary.dark" : "info.main"}} />
                            </IconButton>
                            <TextField
                                size="small"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={t('Find a city…')}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchRoundedIcon
                                                    sx={{ fontSize: 18, color: 'text.secondary' }}
                                                />
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                                sx={{
                                    flexGrow: { xs: 1, sm: 0 },
                                    width: { sm: 220 },
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: 'background.paper',
                                        borderRadius: 5,
                                        '& fieldset': { border: 'none' },
                                    },
                                }}
                            />
                        </Stack>
                        <Box
                            component="img"
                            src={imageURL}
                            alt={t('Map of boutique locations')}
                            sx={{
                                display: 'block',
                                width: '100%',
                                height: { xs: 320, sm: 420, md: '75%' },
                                objectFit: 'cover',
                                borderRadius: 3,
                                boxShadow: '0 20px 45px rgba(5, 6, 6, 0.17)',
                            }}
                        />
                    </Grid>
                </Grid>
            </Container>
        </Box >
    );
}