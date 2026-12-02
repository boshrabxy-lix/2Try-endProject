import React from 'react'
import { Box, Container, Typography, Button, Stack, useTheme } from '@mui/material';
import AppleIcon from '@mui/icons-material/Apple';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { useTranslation } from 'react-i18next';


export default function Seamlessaccess() {
    const { t } = useTranslation();
    const theme = useTheme();

      const gradientBackground = `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, #F1A9D6 100%)`;
    return (
        <>
            <Box component="section" sx={{ bgcolor: 'background.paper', py: { xs: 6, md: 14 },
            background: (theme) =>
                theme.palette.mode === 'light'
                    ? `
                    radial-gradient(circle at 45% 8%,  rgba(134, 225, 255, 0.40) 0%, rgba(134, 225, 255, 0) 38%),
                    radial-gradient(circle at 55% 85%, rgba(200, 190, 255, 0.35) 0%, rgba(200, 190, 255, 0) 45%),
                    radial-gradient(circle at 8% 90%,  rgba(220, 235, 255, 0.70) 0%, rgba(220, 235, 255, 0) 40%),
                    linear-gradient(180deg, #F3F9FF 0%, #F8FAFF 55%, #FBFCFF 100%)
                  `
                    : `
                  'background.default'
                  `,
      }} >
                <Container maxWidth="lg">
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'center', gap: { xs: 5, md: 8 }, }} >
                        <Box sx={{ display: 'flex', justifyContent: 'center', }} >
                            <Box
                                component="img"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmyUVNlu7RtUhcd6sWe6vo7OLt9Y7zOMYbYftxRBNSN5Yk5fqL4I2-aydNRnK1cQ6a-ayun-ljkAeDl9xF_IbazNO1RUEocUeGxkNZEAvseOk1ehOnzcZi6zrgchfOHVMhCBWdawf1glQFkCRYzGAa9VEbWmAlNvfQQdixAkrPJf8fuE9JAxahjIANyfA3i3NCR0i_bxRZ0Br-oVgjbdfqhcvanbovJKa2nglYuAix_kvHNHJcbVc3-_MZCs08Wq52XE2u2WuLqA"
                                alt="Lumina Eyewear"
                                sx={{
                                    width: '70%',
                                    aspectRatio: '1 / 1',
                                    objectFit: 'cover',
                                    borderRadius: 5,
                                    boxShadow: 6,
                                    bgcolor: 'background.default',
                                }}
                            />
                        </Box>
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: { AR: 'left' } }} >
                            <Typography variant="overline" sx={{ color: 'primary.dark', letterSpacing: 2.5, fontWeight: 600, mb: 1.5, }} > {t('SEAMLESS ACCESS')} </Typography>

                            <Typography variant="h3" component="h2" sx={{ color: 'text.primary', fontWeight: 700, fontSize: { xs: '2rem', sm: '2.5rem', md: '2.75rem' }, lineHeight: 1.2, mb: 2.5, }} >
                                {t('Luxury in the Palm of Your Hand')}
                            </Typography>

                            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 4, maxWidth: 460, }} >
                                {t('Experience the world of KASHOP on the go. Exclusive drops, personalized styling, and instant concierge access, all within our bespoke mobile application.')}
                            </Typography>

                            <Stack spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                                <Button variant="contained" startIcon={<AppleIcon />}
                                    sx={{
                                          background: gradientBackground, borderRadius: '9999px', px: 4, py: 1.5, textTransform: 'none', fontWeight: 600, fontSize: '0.95rem',
                                        boxShadow: 'none', justifyContent: 'flex-start', minWidth: 250,
                                        '&:hover': {
                                            bgcolor: 'secondary.dark',
                                            boxShadow: 'none',
                                        },
                                    }}
                                >
                                    {t('Download on App Store')}
                                </Button>

                                <Button variant="contained" startIcon={<PlayArrowIcon />}
                                    sx={{
                                        background: gradientBackground,
                                        borderRadius: '9999px', px: 4, py: 1.5, textTransform: 'none', fontWeight: 600, fontSize: '0.95rem',
                                        boxShadow: 'none', justifyContent: 'flex-start', minWidth: 250, 
                                        '&:hover': {
                                            background: 'secondary.dark', boxShadow: 'none',
                                        },
                                    }}
                                >
                                    {t('Get it on Google Play')}
                                </Button>
                            </Stack>
                        </Box>
                    </Box>
                </Container>
            </Box>
        </>
    )
}
