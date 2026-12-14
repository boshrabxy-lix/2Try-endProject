import React from 'react';
import { Box, Container, Typography, Grid, Chip, Divider, useTheme, } from '@mui/material';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import FormatQuoteOutlinedIcon from '@mui/icons-material/FormatQuoteOutlined';
import { useTranslation } from 'react-i18next';


export default function MilaneseAtelierSection() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { palette } = theme;
  const mode = palette.mode;
  const imageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiQVhHyHMWu5iiqB13OWQScW7Gq5QjLjKv9KrSxvOzhty18bKebzqM07yfsUe-oRHM3LoJbOnTFelksIZ-ceOoz9wtcq-ZtLRGMarTKvmxcvpYhfTIpZDwnJgsWCloyqHLqZsR5z6S1JED53ODpCB4VsbWJ41Ryyh7zlq2e3cMsRb31SK_DazQUuntQimq8dWPXtQy0v8ASqc0e1_qu1InixDGnVDUtBrLtRmr_T-9-1pgDQE7RGeb6gfH4Zj7reNOzmpdxhzwBQ';
  const STATS = [
    {
      id: 1, value: t('36+ Hrs'), label: t('Dedicated Handcraft'), subLabel: t('ساعة من الحرفية الدقيقة'),
      accentColor: mode === 'light' ? palette.primary.dark : palette.primary.main,
      cardBg: mode === 'light' ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.03)',
    },
    {
      id: 2, value: t('0.08mm'), label: t('Micro-Stitch Precision'), subLabel: t('دقة الغرز الحريرية'),
      accentColor: mode === 'light' ? palette.secondary.dark : palette.secondary.main,
      cardBg: mode === 'light' ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.03)',
    },
    {
      id: 3, value: '100%', label: t('Traceable Heritage'), subLabel: t('تتبع كامل للمصدر'),
      accentColor: mode === 'light' ? palette.primary.dark : palette.primary.main,
      cardBg: mode === 'light' ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.03)',
    },
  ];

  return (
    <Box component="section" sx={{ py: { xs: 4, md: 8 }, bgcolor: 'background.default', }} >
      <Container maxWidth="lg">
        <Box
          sx={{
            borderRadius: { xs: 4, md: 6 }, p: { xs: 3, sm: 5, md: 6 },
            background: mode === 'light' ? 'linear-gradient(180deg, #FFFFFF 30%, #c7e1f490 100%)' : 'linear-gradient(180deg, #16181D 0%, #0f0f0f 100%)',
            boxShadow: mode === 'light' ? '0 20px 50px rgba(47, 62, 70, 0.08)' : '0 20px 50px rgba(0, 0, 0, 0.45)',
            border: '1px solid',
            borderColor: mode === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.08)',
          }}
        >
          <Chip
            label={t('HAUTE JOAILLERIE & ATELIER HERITAGE')}
            size="small"
            sx={{
              mb: 2.5, px: 1.2, height: 28, fontWeight: 600, fontSize: '10px', letterSpacing: '0.08em',
              bgcolor: mode === 'light' ? 'rgba(208, 169, 254, 0.25)' : 'rgba(208, 169, 254, 0.15)',
              color: mode === 'light' ? palette.secondary.dark : palette.secondary.main,
            }}
          />

          <Grid container spacing={{ xs: 2.4, md: 5 }} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h3" component="h2"
                sx={{ fontWeight: 500, fontSize: { xs: '1.2rem', sm: '1.6rem', md: '1.8rem' }, lineHeight: 1.2, color: 'text.primary', mb: 1.5, }} >
                {t('Crafted by Milanese Masters, Stitch by Stitch')}
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 2.5, fontSize: { xs: '0.95rem', md: '1.05rem' }, color: mode === 'light' ? palette.primary.dark : palette.primary.main, }} >
               {t('حياكة يدوية متقنة بأنامل خبراء ميلانو')}
              </Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: { xs: '10px', md: '14px' }, lineHeight: 1.75, mb: 3.5, }} >
                {t('Behind each creation lies an uncompromising commitment to timeless haute couture. Over 36 hours of delicate manual finishing breathe life into every drape. Our Milanese artisans calibrate silk tension thread by thread, sealing each line with invisible French seams that mimic the organic flow of liquid light.')}
              </Typography>

              <Grid container spacing={1.5} sx={{ mb: 3.5 }}>
                {STATS.map((stat) => (
                  <Grid key={stat.id} size={{ xs: 12, sm: 4 }}>
                    <Box
                      sx={{
                        p: 1.75, display: 'flex', flexDirection: 'column', height: '100%', borderRadius: 3,
                        textAlign: 'center', bgcolor: stat.cardBg, border: '1px solid',
                        borderColor: mode === 'light' ? 'rgba(47, 62, 70, 0.08)' : 'rgba(255, 255, 255, 0.07)',
                        boxShadow: mode === 'light' ? '0 6px 18px rgba(47, 62, 70, 0.04)' : '0 6px 18px rgba(0, 0, 0, 0.25)',
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem', color: stat.accentColor, mb: 0.4, }} >
                        {stat.value}
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '10px', color: 'text.primary', lineHeight: 1.3, mb: 0.3, }} >
                        {stat.label}
                      </Typography>
                      <Typography variant="caption" sx={{ fontSize: '11px', color: 'text.secondary', lineHeight: 1.2, }} >
                        {stat.subLabel}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Divider sx={{ mb: 2.5, borderColor: mode === 'light' ? 'rgba(47, 62, 70, 0.08)' : 'rgba(255, 255, 255, 0.08)', }} />

              <Box sx={{ display: 'flex', gap: 2.2, alignItems: 'flex-start' }}>
                <FormatQuoteOutlinedIcon sx={{ color: mode === 'light' ? palette.info.dark : palette.info.main, fontSize: 24, mt: 0.2, flexShrink: 0, }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '12px', lineHeight: 1.65, mb: 1.5, }} >
                    {t('"Silk is not merely fabric; it is an atmosphere that envelopes the wearer in weightless grace and quiet authority."')}
                  </Typography>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, }} >
                    <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '10px', color: 'text.primary', }} >
                      {t('Gianluca Rossi — Master Couturier, Milan')}
                    </Typography>

                    <Typography variant="caption" sx={{ fontWeight: 600, fontStyle: 'italic', fontSize: '10px', color: mode === 'light' ? palette.primary.dark : palette.primary.main, }} >
                      {t('Atelier KASHOP')}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: 'relative', width: '100%', aspectRatio: { xs: '4 / 3', md: '16 / 12' }, borderRadius: 4, mt: { xs: 3 }, boxShadow: mode === 'light' ? '0 18px 40px rgba(47, 62, 70, 0.14)' : '0 18px 40px rgba(0, 0, 0, 0.5)',
                  '&:hover .atelier-img': {
                    transform: 'scale(1.07)',
                  },
                }}
              >
                <Box
                  component="img"
                  src={imageUrl}
                  alt={t('Milanese artisan hand-stitching silk in the atelier')}
                  className="atelier-img"
                  sx={{
                    width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: 4,
                    transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)', willChange: 'transform',
                  }}
                />

                <Box sx={{
                  position: 'absolute', left: 16, right: 16, bottom: 16,
                  display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between',
                  gap: 1, px: 2.5, py: 2, WebkitBackdropFilter: 'blur(12px)',
                  borderRadius: 4, backgroundColor: 'rgba(235, 242, 247, 0.55)', backdropFilter: 'blur(12px)',
                }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <VerifiedOutlinedIcon sx={{ fontSize: 14, color: 'primary.dark', }} />
                    <Typography variant="caption" sx={{ fontWeight: 300, fontSize: 12, color: '#000', }} >
                      {t('Milano Atelier Certified Finish')}
                    </Typography>
                  </Box>

                  <Box sx={{ alignItems: 'center', display: 'flex', }} >
                    <Typography variant="caption" sx={{ fontWeight: 300, fontSize: 10, color: 'secondary.dark', }} > {t('HAND-NUMBERED PIECE')} </Typography>
                  </Box>
                </Box>

              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}