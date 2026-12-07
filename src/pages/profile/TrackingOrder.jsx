import React from 'react';
import { Box, Card, CardContent, Chip, Divider, LinearProgress, Stack, Typography, } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { useTranslation } from 'react-i18next';


export default function TrackingOrder() {
  const { t } = useTranslation();
  const orderId = '#ORD-771042';
  const progress = 55;
  const remainingLabel = 'Estimated 4 Days Remaining';

  const steps = [
    { status: t('completed'), title: t('warehouse Processed'), subtitle: t('milanItaly Oct 29 09:14'),},
    { status: t('active'), title: t('en Route To New York'), subtitle: t('international Hub Current Status'),},
    { status: t('pending'), title: t('local Delivery'), subtitle: t('expected Nov 02 2026'),},
  ];
  return (
    <Card elevation={0} sx={{ width: '100%', mx: 'auto', borderRadius: 6, bgcolor: 'background.default', p: { xs: 2, sm: 3 }, }} >
      <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}
          sx={{ mb: 3, display: 'flex', justifyContent: "space-between", alignItems: { xs: 'flex-start', sm: 'center' } }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
              {t('Track Shipping')}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {t('Real-time logistics for your active KASHOP deliveries')}
            </Typography>
          </Box>

          <Chip label={orderId} color="info" size="small" sx={{ fontWeight: 600 }} />
        </Stack>

        <Card elevation={0} sx={{ bgcolor: 'background.paper', borderRadius: 3, p: { xs: 2, sm: 3 }, }} >
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2.5 }}> {t('Live Tracking')} </Typography>
          <Stack>
            {steps.map((step, idx) => {
              const isLast = idx === steps.length - 1;

              return (
                <Box key={step.title} sx={{ display: 'flex', gap: 2 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    {step.status === 'completed' && (
                      <Box sx={{
                        width: 32, height: 32, flexShrink: 0, borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'primary.dark', color: 'primary.contrastText',
                      }}
                      >
                        <CheckIcon sx={{ fontSize: 18 }} />
                      </Box>
                    )}

                    {step.status === 'active' && (
                      <Box sx={{
                        width: 32, height: 32, flexShrink: 0, borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid', borderColor: 'info.main',
                      }}
                      >
                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: 'info.main', }} /> </Box>
                    )}

                    {step.status === 'pending' && (
                      <Box sx={{
                        width: 32, height: 32,
                        flexShrink: 0, borderRadius: '50%', border: '2px solid', borderColor: 'text.secondary',
                      }} />
                    )}

                    {!isLast && (
                      <Box sx={{ flexGrow: 1, minHeight: 28, my: 0.5, borderLeft: '2px dashed', borderColor: 'divider', }} />
                    )}
                  </Box>

                  <Box sx={{ pb: isLast ? 0 : 3 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: step.status === 'pending' ? 'text.secondary' : 'text.primary', }} >
                      {step.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}> {step.subtitle} </Typography>
                  </Box>
                </Box>
              );
            })}
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}> {t('Delivery Progress')} </Typography>
          <LinearProgress variant="determinate" value={progress}
            sx={{
              height: 8, borderRadius: 5, bgcolor: 'background.default',
              '& .MuiLinearProgress-bar': {
                borderRadius: 5,
                background: (theme) =>
                  `linear-gradient(90deg, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
              },
            }}
          />

          <Typography variant="caption" sx={{ display: 'block', textAlign: 'right', mt: 1, color: 'text.secondary' }} >
            {t(remainingLabel)}
          </Typography>
        </Card>
      </CardContent>
    </Card>
  );
}