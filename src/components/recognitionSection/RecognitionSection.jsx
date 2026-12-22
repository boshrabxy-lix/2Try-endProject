import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Container, Grid, Typography, Paper, Divider, useTheme } from '@mui/material';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import MilitaryTechOutlinedIcon from '@mui/icons-material/MilitaryTechOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import StarsOutlinedIcon from '@mui/icons-material/StarsOutlined';

export default function RecognitionSection() {
  const { t } = useTranslation();
  const theme = useTheme();
  const mode = theme.palette.mode;

  const awards = [
    {
      key: 1,
      title: 'Prix Versailles 2024',
      category: 'Architecture & Interiors',
      detail: 'Best Commercial Architecture - Milan Flagship',
      icon: <StarsOutlinedIcon sx={{ fontSize: { xs: 20, sm: 24, md: 30 } }} />,
      accent: mode === 'light' ? 'primary.dark' : 'primary.main',
      borderColor: mode === 'light' ? 'rgba(11, 92, 122, 0.12)' : 'rgba(100, 210, 255, 0.16)',
    },
    {
      key: 2,
      title: "Grand Prix d'Horlogerie de Genève",
      category: "Men's Complication Finalist",
      detail: 'Solaris Celestial Timepiece',
      icon: <MilitaryTechOutlinedIcon sx={{ fontSize: { xs: 20, sm: 24, md: 30 } }} />,
      accent: mode === 'light' ? '#6D4C9E' : '#C4A7F5',
      borderColor: mode === 'light' ? 'rgba(109, 76, 158, 0.14)' : 'rgba(196, 167, 245, 0.18)',
    },
    {
      key: 3,
      title: 'Positive Luxury Butterfly Mark',
      category: 'ESG & Circularity',
      detail: 'Certified Highest Tier for Sustainable Craft',
      icon: <SpaOutlinedIcon sx={{ fontSize: { xs: 20, sm: 24, md: 30 } }} />,
      accent: mode === 'light' ? 'primary.dark' : 'primary.main',
      borderColor: mode === 'light' ? 'rgba(11, 92, 122, 0.12)' : 'rgba(100, 210, 255, 0.16)',
    },
    {
      key: 4,
      title: "Compasso d'Oro Nominee",
      category: 'Industrial & Fashion Design',
      detail: 'Aether Silk Fluid Trench Silhouette',
      icon: <WorkspacePremiumOutlinedIcon sx={{ fontSize: { xs: 20, sm: 24, md: 30 } }} />,
      accent: mode === 'light' ? 'primary.dark' : 'primary.main',
      borderColor: mode === 'light' ? 'rgba(11, 92, 122, 0.12)' : 'rgba(100, 210, 255, 0.16)',
    },
  ];

  return (
    <Box component="section" sx={{ bgcolor: mode === 'light' ? '#FFFFFF' : '#0B141A', py: { xs: 7, sm: 9, md: 14 }, }} >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
          <Typography
            variant="overline"
            sx={{
              display: 'block', color: mode === 'light' ? '#0B5C7A' : '#64D2FF',
              fontWeight: 600, letterSpacing: '0.2em', mb: 1, fontSize: { xs: '0.68rem', sm: '0.78rem' },
            }}
          >
            {t('RECOGNITION & PATRONAGE / الاحتفاء العالمي')}
          </Typography>

          <Typography variant="h2" component="h2"
            sx={{
              fontWeight: 600, letterSpacing: '-0.02em', mb: 2.5, mx: 'auto',
              lineHeight: 1.4, maxWidth: 780, fontSize: { xs: '1.85rem', sm: '2.5rem', md: '3rem' },
            }}
          >
            {t('Curatorial Distinctions & Design Accolades')}
          </Typography>

          <Typography variant="body1"
            sx={{
              color: mode === 'light' ? '#475569' : '#94A3B8',
              maxWidth: 680, mx: 'auto', lineHeight: 1.7, fontSize: { xs: '0.9rem', sm: '1rem' },
            }} >
            {t('Honored by global institutions for sustainable innovation, architectural beauty, and horological precision.')}
          </Typography>
        </Box>

        <Grid container spacing={2.5} alignItems="stretch">
          {awards.map((item) => {
            return (
              <Grid key={item.key} size={{ xs: 12, sm: 6, md: 3 }}>
                <Paper
                  elevation={0}
                  sx={{
                    height: '100%', display: 'flex', flexDirection: 'column', bgcolor: mode === 'light' ? '#F2F7FA' : '#122631', backgroundImage: 'none', borderRadius: '22px',
                    border: '1px solid', borderColor: item.borderColor, px: { xs: 2.75, md: 3.25 }, py: { xs: 3, md: 3.75 }, cursor: 'pointer',
                    boxShadow: mode === 'light' ? '0 6px 20px rgba(15, 23, 42, 0.03)' : '0 8px 24px rgba(0, 0, 0, 0.25)',
                    transition:
                      'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow:
                        mode === 'light'
                          ? '0 18px 36px rgba(15, 23, 42, 0.09)'
                          : '0 18px 36px rgba(0, 0, 0, 0.45)',
                    },
                  }}
                >
                  <Box sx={{ color: item.accent, display: 'flex', alignItems: 'center', mb: 3, fontSize: { xs: 20, sm: 24, md: '30px ' } }}>
                    {item.icon}
                  </Box>

                  <Typography variant="h6" component="h3"
                    sx={{
                      color: mode === 'light' ? '#0F172A' : '#F1F5F9', fontWeight: 600, lineHeight: 1.28,
                      fontSize: { xs: '1.1rem', md: '1.22rem' }, mb: 1.25,
                    }} >
                    {t(item.title)}
                  </Typography>

                  <Typography variant="body2" sx={{ color: item.accent, fontWeight: 400, fontSize: '0.72rem', lineHeight: 1.4, mb: 2, }} >
                    {t(item.category)}
                  </Typography>

                  <Divider sx={{ borderColor: item.borderColor, mb: 2.25, mt: 'auto' }} />

                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, fontSize: '0.86rem', }} >
                    {t(item.detail)}
                  </Typography>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}