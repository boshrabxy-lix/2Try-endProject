import React, { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, Button } from '@mui/material';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined';
import { useTranslation } from 'react-i18next';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import { useNavigate } from 'react-router-dom';



export default function BespokeConciergeHeritag() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const CARDS = [
    {
      id: 1, icon: <CheckroomIcon sx={{ fontSize: 18 }} />, bg: '#86e1ff7f',
      color: 'primary.dark', title: t('Private Atelier Appointments'), subtitleAr: 'مواعيد الأتيليه الخاصة',
      description: t('One-on-one couture fittings with master patternmakers at our confidential Milan, Paris, and Dubai salons or inside your private residence.'),
      cta: t('Book Appointment'),
    },
    {
      id: 2, icon: <FlightTakeoffIcon sx={{ fontSize: 18 }} />, bg: '#d1a9fe80',
      color: 'secondary.dark', title: t('Diplomatic White-Glove Delivery'), subtitleAr: 'التوصيل الدبلوماسي الخاص',
      description: t('Secured, climate-controlled archival delivery accompanied by a dedicated courier service across 48 global metropolitan capitals within 24 hours.'),
      cta: t('Inquire Logistics'),
    },
    {
      id: 3, icon: <VerifiedUserOutlinedIcon sx={{ fontSize: 18 }} />, bg: '#86c1fc84',
      color: 'info.dark', title: t('Archival Care & Restoration'), subtitleAr: 'العناية والترميم الأرشيفي',
      description: t('Complimentary lifetime craftsmanship warranty, silk re-tensioning, specialized leather nourishment, and heirloom archival box preservation.'),
      cta: t('Explore Warranty'),
    },
  ];

  return (
    <Box component="section"
      sx={{
        py: { xs: 8, md: 12 }, background: (theme) => theme.palette.mode === 'light'
          ? `
                        radial-gradient(circle at 15% 10%,  rgba(134, 225, 255, 0.35) 0%, rgba(134, 225, 255, 0) 40%),
                        radial-gradient(circle at 85% 15%,  rgba(208, 169, 254, 0.30) 0%, rgba(208, 169, 254, 0) 42%),
                        radial-gradient(circle at 50% 100%, rgba(134, 193, 252, 0.25) 0%, rgba(134, 193, 252, 0) 45%),
                        linear-gradient(180deg, #F6FAFE 0%, #FAFCFF 60%, #FDFEFF 100%)
                      `
          : theme.palette.background.default,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mx: 'auto', mb: { xs: 6, md: 8 } }}>
          <Typography dir="rtl" variant="caption"
            sx={{ display: 'block', mb: 2, color: 'primary.dark', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase' }}
          >
            {`${t('Maison Privileges')} / خدمات الدار والكونسيرج`}
          </Typography>

          <Typography component="h2" variant="h3" sx={{ fontWeight: 700, fontSize: { xs: 24, sm: 32, md: 38 }, lineHeight: 1.2, mb: 2 }}
          > {t('Bespoke Concierge & Heritage Care')} </Typography>

          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 640, mx: 'auto' }}>
            {t('Immerse yourself in discreet, unhurried luxury crafted around your lifestyle. Every garment and horological heirloom receives unparalleled attention.')}
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 3, md: 4 }} sx={{ mb: { xs: 6, md: 8 } }}>
          {CARDS.map((card) => (
            <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={card.id}>
              <Box sx={{
                height: '100%', px: 4, py: 5, borderRadius: 5, backgroundColor: 'background.paper',
                boxShadow: '0 20px 45px rgba(0, 96, 115, 0.17)', display: 'flex', flexDirection: 'column', gap: 1.25,
              }}>
                <Box sx={{
                  width: 48, height: 48, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: card.bg,
                  color: card.color, mb: 0.5,
                }}>
                  {card.icon}
                </Box>

                <Typography variant="h5" sx={{ fontWeight: 600 }}> {card.title} </Typography>
                <Typography variant="body2" sx={{ color: 'primary.dark', fontWeight: 600, }}> {card.subtitleAr} </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', flexGrow: 1 }}> {card.description} </Typography>

                <Button endIcon={<ArrowForwardIcon sx={{ fontSize: 10 }} />}
                  sx={{
                    alignSelf: 'flex-start', px: 0, minWidth: 0, fontWeight: 600, textTransform: 'none', fontSize: 12,
                    '&:hover': { backgroundColor: 'transparent', textDecoration: 'underline' }, color: 'primary.dark'
                  }}
                >
                  {card.cta}
                </Button>
              </Box>
            </Grid>
          ))}
        </Grid>


        <Box
          sx={(theme) => ({
            borderRadius: 6,
            p: { xs: 4, md: 6 },
            display: 'flex',
            justifyContent: 'space-between',
            gap: 4,
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            boxShadow: '0 20px 45px rgba(74, 21, 75, 0.12)',
            background: (theme.palette.mode === 'dark' ? (theme) => `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})` : `linear-gradient(135deg, color-mix(in srgb, ${theme.palette.primary.main} 20%, transparent), color-mix(in srgb, ${theme.palette.secondary.main} 20%, transparent))`),
            backdropFilter: 'blur(8px)',
          })}
        >
          <Box sx={{ maxWidth: 520 }}>
            <Typography variant="caption" sx={{
              display: 'flex', alignItems: 'center', gap: 0.75, mb: 1,
              color: 'primary.dark', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase',
            }}
            >
              <DiamondOutlinedIcon sx={{ fontSize: 14 }} /> {`${t('Le Cercle Privé')} / دعوة خاصة`} </Typography>

            <Typography component="h3" variant="h5"
              sx={{ fontWeight: 700, fontSize: { xs: 20, md: 24 }, mb: 1 }}
            > {t('Join Le Cercle Privé for Invitation-Only Previews')} </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {t('Receive confidential seasonal catalogues and private salon reservations ahead of worldwide release.')}
            </Typography>
          </Box>

          <Box sx={{
            width: { xs: '100%', md: 'auto' }, display: 'flex', flexDirection: { xs: 'column', sm: 'row' },
            gap: 1, backgroundColor: 'background.paper', borderRadius: 8, p: 1,
          }}>
            
            <TextField
              variant="standard"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('Enter your VIP access email')}
              InputProps={{ disableUnderline: true }}
              sx={{ px: 2, flex: 1, minWidth: { sm: 320 } }}
            />
            <Button
              variant="contained"
              disableElevation
              disabled={!isEmailValid}
              onClick={() => navigate('auth/register')}
              sx={{
                textTransform: 'none', fontSize: 10,
                backgroundColor: 'secondary.main', color: 'secondary.contrastText', borderRadius: 8,
                px: 3, whiteSpace: 'nowrap', '&:hover': { backgroundColor: 'secondary.dark' },
                '&.Mui-disabled': {backgroundColor: 'secondary.main', color: 'secondary.contrastText' },
              }}
            >
              {t('Request Entry')}
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}