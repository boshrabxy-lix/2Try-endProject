import React from 'react';
import { Box, Container, Typography, Avatar, useTheme, Rating } from '@mui/material';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { useTranslation } from 'react-i18next';

export default function LuminaExperience() {
    const theme = useTheme();
    const { t } = useTranslation();

    const testimonials = [
        {
            id: 1, rating: 5, name: 'Elena V.', role: t('Creative Director'),
            quote: t("The attention to detail in the Aether Silk Trench is unparalleled. It feels like wearing a piece of art."),
        },
        {
            id: 2, rating: 5, name: 'Julian R.', role: t('Architect'),
            quote: t("KASHOP doesn't just sell products; they curate a lifestyle of serenity and absolute luxury."),
        },
        {
            id: 3, rating: 5, name: 'Marcus T.', role: t('Entrepreneur'),
            quote: t("The bespoke tailoring service is a game-changer. My suit fits like a second skin. Truly exceptional."),
        },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default', py: { xs: 6, md: 10 } }}>
            <Container maxWidth="lg">
                <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', mb: { xs: 4, md: 6 } }}>
                    <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 700, mb: 1.5, fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' }, alignItems: 'center' }} >
                        {t('The KASHOP Experience')}
                    </Typography>

                    <Typography variant="body1" sx={{ color: 'text.secondary', mb: { xs: 4, md: 6 }, alignItems: 'center', }} >
                        {t('Voices of the discerning collective.')}
                    </Typography>
                </Box>
                <Box sx={{
                    display: 'grid', gap: { xs: 3, md: 4 },
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)',
                    },
                }}
                >
                    {testimonials.map((item, index) => (
                        <Box key={item.id} sx={{ bgcolor: '#ffffff69', border: '1px solid #d0c0e0', borderRadius: 6, p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', height: '100%', }} >
                            <Rating
                                readOnly value={item.rating} icon={<StarBorderIcon sx={{ fontSize: 20 }} />}
                                sx={{ mb: 2, color: theme.palette.primary.dark, '& .MuiRating-iconEmpty': {}, }}
                            />

                            <Typography variant="body1" sx={{ color: 'text.primary', flexGrow: 1, mb: 3, lineHeight: 1.7, fontStyle: 'italic', }} >
                                {t(`testimonials.items.${index}.quote`, item.quote)}
                            </Typography>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ width: 48, height: 48, }} />
                                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 700 }} >
                                        {t(`testimonials.items.${index}.name`, item.name)}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                        {t(`testimonials.items.${index}.role`, item.role)}
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}