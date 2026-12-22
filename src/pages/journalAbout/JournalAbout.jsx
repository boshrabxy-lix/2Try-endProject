import React from 'react'
import { useTranslation } from 'react-i18next';
import { Box, Button, Container, Typography, useTheme } from '@mui/material';
import LegacyOfLight from '../../components/legacyOfLight/LegacyOfLight';
import InnerCircle from '../../components/innerCircle/InnerCircle';
import LatelierVivant from '../../components/L\'ATELIER VIVANT/LatelierVivant';
import RecognitionSection from '../../components/recognitionSection/RecognitionSection';

export default function JournalAbout() {
  const { t } = useTranslation();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const gradientBackground = `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, #F1A9D6 100%)`;

  return (
    <>
      <Box component="section" sx={{ backgroundColor: 'background.default' }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 4 } }}>
          <Box
            sx={{
              minHeight: { xs: '50vh', md: '100vh' }, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', textAlign: 'center', py: { xs: 6, md: 10 },
            }}
          >
            <Typography
              sx={{
                color: mode === "light" ? "primary.dark" : "info.main", letterSpacing: '0.12em',
                textTransform: 'uppercase', fontWeight: 600, fontSize: '0.8rem', mb: 2,
              }}
            >
              {t('THE ART OF LIVING')}
            </Typography>

            <Typography variant="h2" component="h1" sx={{
              color: 'text.primary', fontWeight: 700, lineHeight: 1.15, maxWidth: '900px', mb: 4,
              fontSize: { xs: '1.9rem', sm: '2.3rem', md: '3rem' },
            }}
            >
              {t('Redefining Modern Luxury Through Visionary Craft.')}
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
              <Button
                variant="contained"
                sx={{
                  borderRadius: 999, px: 4, py: 1.25, textTransform: 'none', fontWeight: 500, background: gradientBackground,
                  '&:hover': {
                    background: gradientBackground,
                    transform: 'scale(1.05)',
                    boxShadow: '0 10px 24px rgba(160, 110, 200, 0.35)',
                  },
                }}
              >
                {t('Our Philosophy')}
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderRadius: 999, color: mode === "light" ? "primary.dark" : "info.main",
                  px: 4, border: '2px solid', borderColor: 'primary.main',
                  py: 1.25, textTransform: 'none', fontWeight: 600,
                  transition: 'background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',
                  '&:hover': {
                    backgroundColor: 'primary.main',
                    borderColor: 'primary.main', color: 'primary.dark'
                  },
                }}

              >
                {t('Watch Story')}
              </Button>
            </Box>
          </Box>
        </Container>
        <LegacyOfLight />
        <LatelierVivant />
        <RecognitionSection />

        <InnerCircle />
      </Box>
    </>
  )
}


