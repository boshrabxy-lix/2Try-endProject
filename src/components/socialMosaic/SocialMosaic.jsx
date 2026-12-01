import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function SocialMosaic() {
    const { t } = useTranslation();

    const mosaicImages = [
        {
            id: 1,   alt: t('Editorial fashion look 1'),
            src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ0ZPSUlZFAZQAs92emwzmn-Q9f4-YNoyUM_BVzUKgyPYGZQg05JMYe4p319GSPPtSueI_-_pUvWRsocyO81VxMq0DOy7Rj0nz9lYftORg9ygRPG99CwmAtmPI-P-4DQKMEMZlQwlW0JMja8qAP4IJukx6JOkNrF4bM57GnwcadMLTHZkxQsf4xOsNN5QtvK9msUB_qXFfbhFxhpIrEH8LmUQQnJs6V9EJOOz8yiZcXwGeYSMjAw1LPHDVqBZUONHKB3-DJ-lD7g',
        },
        {
            id: 2,  alt: t('Editorial fashion look 2'),
            src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUYyCUJyNTctq0IMX23yxpjl2syUW8T1NVjoI_ObSZ0vsdfEjEw7Tce95wQfpBLYJcDCjqT1vODPXwXkuTbdNRXNMWSzFs2GBnUBfU2PKznUp7Kz0ysKZbrWsiAOve8LwuaHNkUbPLKeR1gefUAmDFyS63ZZtzpimdL7j-d-dWF9n3NrLDHVWaUmOlRdZmCVJ659E54JbUypZvMUcIijndLH459n2Fsc2zUFmQMi6A9aCPd2XrwTqMsTl7nh8N66I-LT9Kv8x3TA',
        },
        {
            id: 3,  alt: t('Luxury purple handbag'),
            src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYBS9Lxr3mgPQEX172PDDXhTuVoKi18mwU3m1wWX9hYKvHg-AnLnJRTK52e6da7ekykuNKZZnrgC6eh8mh31UUTkk0nAC9jOniEC7ZKryZDeeLvV6Py01PZHDPg4H-jK6jlX5U8YdRnTzxCplIGKIpzj_8oGfes-1uwXOY4XqdVheafX2istAsSw2jPh44iVtR0LNZzFiAF1rPHt-aPCgZORVN-2M-BzyTxKCaqCyMctKD8LvhTACUqdZwpRVTZyLVxsj1hOG25w',
        },
        {
            id: 4,  alt: t('Abstract 3D sculpture'),
            src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7KxgnXh0rfInZquyWwwRf_ayBPSjSOBqdmDFzjMadlZOxxJ29RYzXKm3pR_2C5c3dKTtkBcXAGaR7-NgoA9aIoAgdGCk8w8Zwp_1HU9ns1OTr99-NTyQxxyJ19N_NFj_FxNEk5l6G4lPeUgluVhvil6fZYsLnfq_XCDMxSVDupLcTTVZGPpRmjWEM5ezwTC6Y5X7dJyMbB6Ay4WgNXDhh38hA15Va6HdsWLMpxPM6VFGZcATvB-d1KlZCYHDNMj42XZdwb4-M_g',
        },
    ];

    return (
        <>
            <Box component="section" sx={{ bgcolor: 'background.paper', py: { xs: 6, md: 10 }, }} >
                <Container maxWidth="lg">
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2, mb: { xs: 4, md: 5 }, }} >
                        <Box>
                            <Typography variant="h4" component="h2" sx={{ color: 'text.primary', fontWeight: 500, fontSize: { xs: '1.75rem', md: '2.125rem' }, mb: 0.5, }} > {t('Social Mosaic')} </Typography>
                            <Typography variant="body1" sx={{ color: 'text.secondary', }} > {t('KASHOP in the wild.')} </Typography>
                        </Box>

                        <Button variant="outlined" sx={{
                            borderRadius: '9999px', borderColor: 'primary.dark', color: 'primary.dark', textTransform: 'none',
                            px: 3.5, py: 1, fontWeight: 500, fontSize: '0.95rem', '&:hover': { borderColor: 'primary.dark', bgcolor: 'background.default', },
                        }} >
                            {t('Follow Our Journey')}
                        </Button>
                    </Box>

                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)', }, gap: 2.5, }} >
                        {mosaicImages.map((item) => (
                            <Box key={item.id} sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', aspectRatio: '1 / 1', bgcolor: 'background.default', }} >
                                <Box component="img" src={item.src} alt={item.alt}
                                    sx={{
                                        width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                                        transition: 'transform 0.35s ease',
                                        '&:hover': {
                                            transform: 'scale(1.04)',
                                        },
                                    }}
                                />
                            </Box>
                        ))}
                    </Box>
                </Container>
            </Box>
            );
        </>

    )
}
