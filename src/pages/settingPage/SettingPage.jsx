import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import Swal from 'sweetalert2';
import ChangeEmail from './ChangeEmail';
import ChangePass from './ChangePass';
import { useTranslation } from 'react-i18next';

export default function SettingPage() {
  const { t } = useTranslation();

  const notify = (message, severity = 'success') => {
    Swal.fire({
      title: severity === t('success') ? t('Success!') : t('Error!'),
      text: message,
      icon: severity === t('success') ? t('success') : t('error'),
      confirmButtonText: t('Okay'),
    });
  };

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
      <Box sx={{ justifyContent: 'flex-end', mb: 3 }}>
        <Typography variant="h4" sx={{ color: "primary.dark", mb: 1, fontWeight: 700 }}> {t('Account Settings')} </Typography>
        <Typography variant="body1" sx={{ color: "text.secondary", mb: 4, fontWeight: 500 }}>
          {t('Update your personal information and password.')}
        </Typography>
      </Box>

      <Grid item size={{ xs: 12 }} sx={{ alignItems: 'start' }}>
        <ChangePass onNotify={notify} />
      </Grid>

      <Grid item size={{ md: 12 }} sx={{ alignItems: 'start', mt: 4 }}>
        <ChangeEmail onNotify={notify} />
      </Grid>
    </Box>
  );
}