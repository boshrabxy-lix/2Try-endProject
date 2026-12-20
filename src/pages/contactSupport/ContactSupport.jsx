import React from 'react'
import { Box, Container, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import ContactSection from '../../components/contactSection/ContactSection';
import GlobalBoutiques from '../../components/globalBoutiques/GlobalBoutiques';
import ConfidentialAtelierPortal from '../../components/confidentialAtelierPortal/ConfidentialAtelierPortal';
import DirectLinesSection from '../../components/directLinesSection/DirectLinesSection';
import ServiceLevelCommitments from '../../components/serviceLevelCommitments/ServiceLevelCommitments';

export default function ContactSupport() {
  const { t } = useTranslation();
  const theme = useTheme();
  const mode = theme.palette.mode;
  return (
    <>
      <Box component="section" sx={{ backgroundColor: "background.paper", }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 4 } }}>
          <Box >
            <Box sx={{
              minHeight: { xs: '50vh', md: '60vh' }, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', textAlign: 'center', py: { xs: 6, md: 10 },
            }}
            >
              <Typography variant='h2' component="h1" sx={{
                color: mode === "light" ? "primary.dark" : "primary.main", fontWeight: 700,
                fontSize: { xs: '1.9rem', sm: '2.3rem', md: '3.5rem' }, lineHeight: 1.15, mb: 2,
              }}
              >
                {t('Concierge & Support')}
              </Typography>

              <Typography variant='caption' sx={{ color: 'text.secondary', fontSize: { xs: '0.9rem', sm: '1rem', md: '1.15rem' }, lineHeight: 1.6, maxWidth: '750px', }} >
                {t('Our dedicated team is here to ensure your experience with KASHOP remains as seamless as our products.')}
              </Typography>
            </Box>
          </Box>

          <ContactSection />
        </Container>

        <GlobalBoutiques />
        <DirectLinesSection />
        <ServiceLevelCommitments />
        <ConfidentialAtelierPortal />

      </Box>
    </>
  )
}