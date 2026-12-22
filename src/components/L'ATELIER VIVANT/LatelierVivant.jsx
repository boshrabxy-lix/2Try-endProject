import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material/styles';
import { Box, Container, Grid, Typography, Chip, Paper, Divider } from '@mui/material';
import WatchOutlinedIcon from '@mui/icons-material/WatchOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import TextureSharpIcon from '@mui/icons-material/TextureSharp';

export default function LatelierVivant() {
  const { t } = useTranslation();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const [selectedKey, setSelectedKey] = useState(null);

  const cards = [
    {
      key: 1,
      name: 'Elena Morandi',
      role: 'Master Horologist',
      badge: 'Haute Horlogerie · Geneva',
      quote: '“Time is not merely counted; it is sculpted into luminous reflections of celestial harmony.”',
      highlight: 'Over 22 years calibrating celestial moon-phase complications.',
      icon: <WatchOutlinedIcon sx={{ fontSize: { sx: '14px', md:'30px'}} }/>,
      accent: mode === 'light' ? '#0B5C7A' : '#64D2FF',
      badgeBg: mode === 'light' ? '#CFE8F4' : '#1B3A4B',
      borderColor: mode === 'light' ? 'rgba(11, 92, 122, 0.14)' : 'rgba(100, 210, 255, 0.18)',
      borderHover: mode === 'light' ? 'rgba(11, 92, 122, 0.35)' : 'rgba(100, 210, 255, 0.42)',
    },
    {
      key: 2,
      name: 'Kenzo Takahashi',
      role: 'Silk Weaver & Dyer',
      badge: 'Organic Mulberry Silk · Kyoto',
      quote: '“We weave with zero tension so the silk retains the memory of water and morning light.”',
      highlight: 'Pioneered the 40-Momme bio-mineral pigment infusion technique.',
      icon: <TextureSharpIcon sx={{ fontSize: { sx: '14px', md:'30px'}}} />,
      accent: mode === 'light' ? '#6D4C9E' : '#C4A7F5',
      badgeBg: mode === 'light' ? '#E3D9F5' : '#32264B',
      borderColor: mode === 'light' ? 'rgba(109, 76, 158, 0.16)' : 'rgba(196, 167, 245, 0.2)',
      borderHover: mode === 'light' ? 'rgba(109, 76, 158, 0.38)' : 'rgba(196, 167, 245, 0.45)',
    },
    {
      key: 3,
      name: 'Amira Al-Mansoor',
      role: 'Chief Perfumer',
      badge: 'Olfactive Sculpting · Grasse & Paris',
      quote: '“A fragrance is an invisible sanctuary that surrounds the wearer in serenity.”',
      highlight: 'Curator of rare iris pallida and distilled nocturnal botanicals.',
      icon: <SpaOutlinedIcon sx={{fontSize: { sx: '14px', md:'30px' } }} />,
      accent: mode === 'light' ? 'info.main' : 'info.main',
      badgeBg: mode === 'light' ? '#CFE8F4' : '#1B3A4B',
      borderColor: mode === 'light' ? 'rgba(11, 92, 122, 0.14)' : 'rgba(100, 210, 255, 0.18)',
      borderHover: mode === 'light' ? 'rgba(11, 92, 122, 0.35)' : 'rgba(100, 210, 255, 0.42)',
    },
  ];

  return (
    <Box component="section" sx={{ bgcolor: mode === 'light' ? '#FFFFFF' : 'background.paper', py: { xs: 7, sm: 9, md: 16 }, }} >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
          <Typography variant="overline"
            sx={{
              display: 'block', color: mode === 'light' ? 'primary.dark' : 'primary.main',
              fontWeight: 600, letterSpacing: '0.23em', mb: 1.5, fontSize: { xs: '0.7rem', sm: '0.8rem' },
            }}
          >
            {t("L'ATELIER VIVANT / مشاغل الإبداع الحي")}
          </Typography>

          <Typography variant="h3" component="h2"
            sx={{
              color: mode === 'light' ? '#0F172A' : 'text.primary',
              fontWeight: 700, letterSpacing: '-0.02em', fontSize: { xs: '1.6rem', sm: '2rem', md: '3.1rem' }, mb: 3,
            }}
          >
            {t('Guardians of Weightless Elegance')}
          </Typography>

          <Typography variant="body1"
            sx={{
              color: 'text.secondary', maxWidth: 740, mx: 'auto', lineHeight: 1.7, fontSize: { xs: '0.92rem', sm: '1.02rem' },
            }} >
            {t('Meet the visionary masters who transform raw silk, celestial metals, and precious essences into living poetry.')}
          </Typography>
        </Box>

        <Grid container spacing={3} alignItems="stretch">
          {cards.map((card) => {
            const isSelected = selectedKey === card.key;

            return (
              <Grid key={card.key} size={{ xs: 12, sm: 6, md: 4 }}>
                <Paper
                  elevation={0}
                  onClick={() => setSelectedKey(card.key)}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    bgcolor: mode === 'light' ? '#EBF5FA' : '#122631',
                    borderRadius: '24px',
                    border: '1px solid',
                    borderColor: isSelected ? card.borderHover : card.borderColor,
                    px: { xs: 3, md: 3.75 },
                    py: { xs: 3.5, md: 4 },
                    cursor: 'pointer',
                    boxShadow: mode === 'light'
                      ? '0 10px 28px rgba(15, 23, 42, 0.04)'
                      : '0 10px 28px rgba(0, 0, 0, 0.25)',
                    transition:
                      'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      borderColor: card.borderHover,
                      boxShadow: mode === 'light'
                        ? '0 20px 42px rgba(15, 23, 42, 0.1)'
                        : '0 20px 42px rgba(0, 0, 0, 0.45)',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, mb: 3.5, }} >
                    <Box sx={{ color: card.accent, display: 'flex', alignItems: 'center' }}> {card.icon} </Box>

                    <Chip
                      label={t(card.badge)}
                      size="small"
                      sx={{
                        bgcolor: card.badgeBg, color: card.accent, fontWeight: 600,
                        fontSize: '0.7rem', height: 28, px: 0.75, borderRadius: '999px',
                      }}
                    />
                  </Box>

                  <Typography variant="h6" sx={{ color: mode === 'light' ? '#0F172A' : 'text.primary', fontWeight: 700, fontSize: '1.2rem', mb: 0.5, }} >
                    {t(card.name)}
                  </Typography>

                  <Typography variant="body2" sx={{ color: card.accent, fontWeight: 500, fontSize: '0.8rem', mb: 2.5, }} >
                    {t(card.role)}
                  </Typography>

                  <Typography variant="body2"
                    sx={{
                      color: mode === 'light' ? '#475569' : 'text.secondary',
                      fontStyle: 'italic', lineHeight: 1.75, fontSize: '0.92rem', flexGrow: 1, mb: 3,
                    }} >
                    {t(card.quote)}
                  </Typography>

                  <Divider sx={{ borderColor: card.borderColor, mb: 2.25 }} />

                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                    <VerifiedOutlinedIcon sx={{ fontSize: 18, color: card.accent, mt: '2px', flexShrink: 0, }} />
                    <Typography variant="caption" sx={{ color: mode === 'light' ? '#334155' : 'text.secondary', lineHeight: 1.55, fontSize: '0.75rem', }} >
                      {t(card.highlight)}
                    </Typography>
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