import React from 'react'
import { Box, Typography, useTheme } from '@mui/material';
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import useProfil from '../../hooks/useProfil';
import LoyaltyIcon from '@mui/icons-material/Loyalty';
import Loader from '../../components/loader/Loader';
import { useTranslation } from 'react-i18next';

export default function ProfileDetails() {
  const { t } = useTranslation();
  const { data, isError, isLoading, error } = useProfil();
  console.log(data);
  const theme = useTheme();
  const { palette } = theme;
  const mode = palette.mode;
  if (isLoading) return <Loader />

  let total = 0;
  if (data?.orders) {
    for (let i = 0; i < data.orders.length; i++) {
      total += data.orders[i].amountPaid;
    }
  }
  if (isError) return <Alert variant="outlined" severity="error">{error?.message || t('Something went wrong')}</Alert>

  return (
    <>
      <Box sx={{ py: 3 }} className='ProfileDetails'>
        <Typography sx={{ fontSize: 28, fontWeight: 700, }}> {t('Account Overview')} </Typography>
        <Typography sx={{ fontSize: 14, color: 'text.secondary', mb: 3 }}>
          {t('Your KASHOP membership summary and recent activity')}
        </Typography>

        <Box sx={{ display: "flex", gap: 2.5, flexWrap: "wrap" }}>
          <Box sx={{ minWidth: 240, bgcolor: 'background.paper', borderRadius: "14px", p: 2.5, display: "flex", alignItems: "center", gap: 2, boxShadow: 1, }} >
            <Box sx={{ flexShrink: 0, width: 44, height: 44, borderRadius: "10px", bgcolor: 'info.main', display: "flex", alignItems: "center", justifyContent: "center", }} >
              <LocalShippingOutlinedIcon sx={{ color: "info.dark", fontSize: 22 }} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 13, mb: 0.5, color: "text.secondary" }}>
                {t('Active Orders')}
              </Typography>
              <Typography sx={{ fontSize: 22, fontWeight: 700, color: mode === 'light' ? palette.info.dark: palette.info.main, }}>
                {data.orders.length} {t('Orders')}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ minWidth: 240, bgcolor: 'background.paper', borderRadius: "14px", p: 2.5, display: "flex", alignItems: "center", gap: 2, boxShadow: 1, }} >
            <Box sx={{ flexShrink: 0, width: 44, height: 44, borderRadius: "10px", bgcolor: 'primary.main', display: "flex", alignItems: "center", justifyContent: "center", }} >
              <CreditCardOutlinedIcon sx={{ color: "primary.dark", fontSize: 22 }} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 13, mb: 0.5, color: "text.secondary" }}>
                {t('Total Spent')}
              </Typography>
              <Typography sx={{ fontSize: 22, fontWeight: 700, color: mode === 'light' ? palette.primary.dark : palette.primary.main, }}>
                {total.toFixed(2)}$
              </Typography>
            </Box>
          </Box>

          <Box sx={{ minWidth: 240, bgcolor: 'background.paper', borderRadius: "14px", p: 2.5, display: "flex", alignItems: "center", gap: 2, boxShadow: 1, }} >
            <Box sx={{ flexShrink: 0, width: 44, height: 44, borderRadius: "10px", bgcolor: "secondary.main", display: "flex", alignItems: "center", justifyContent: "center", }} >
              <LoyaltyIcon sx={{ color: "secondary.dark", fontSize: 22 }} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 13, mb: 0.5, color: "text.secondary" }}>
                {t('Store Credits')}
              </Typography>
              <Typography sx={{ fontSize: 22, fontWeight: 700, color: mode === 'light' ? palette.secondary.dark : palette.secondary.main,}}>
                {t('170 pts')}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}