import React from "react";
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, IconButton, Grid } from "@mui/material";
import useProfil from "../../hooks/useProfil";
import Loader from '../../components/loader/Loader';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useTranslation } from "react-i18next";

export default function ProfileOrders() {
  const { t } = useTranslation();

  const { data, isError, isLoading, error } = useProfil();

  const STATUS_STYLES = {
    Active: { bg: "#c360c56e", color: "#c360c5", labless: 'Pending' },
    2: { bg: "#962d3996", color: "#c81a3a", labless: 'Canceled' },
    3: { bg: "#3b82f62e", color: "#7dd3fc", labless: 'Approved' },
    4: { bg: "#ace45129", color: "#bdac14", labless: 'Shipped' },
    5: { bg: "#226bc529", color: "#4ade80", labless: 'Delivered' },
  };

  const paymentState = {
    unpaid: { labels: 'Cash' },
    "paid": { labels: 'Visa' },
  }

  if (isLoading) return <Loader />
  if (isError) return <Alert variant="outlined" severity="error">{error?.message || t('Something went wrong')}</Alert>
 
  return (
    <Grid size={{ sm: 12 }}>
      <Box sx={{ py: 3 }}>
        <Typography sx={{ fontSize: 28, fontWeight: 700, color: 'text.primary' }}> {t('Order History')} </Typography>
        <Typography sx={{ fontSize: 14, color: 'text.secondary', mb: 3 }}> {t('Manage and track your recent acquisitions')} </Typography>


        <Box sx={(theme) => ({ bgcolor: (theme.palette.mode === 'dark' ? 'Background.paper' : '#fff'), borderRadius: "16px", boxShadow: 1, overflow: "hidden" })}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    bgcolor: "background.paper", "& th": {
                      fontSize: 13, fontWeight: 700,
                      letterSpacing: "0.06em", textTransform: "uppercase", border: 0,
                    },
                  }}
                >
                  <TableCell>{t('Order ID')}</TableCell>
                  <TableCell>{t('Date')}</TableCell>
                  <TableCell>{t('paymentStatus')}</TableCell>
                  <TableCell align="right">{t('Amount')}</TableCell>
                  <TableCell>{t('Status')}</TableCell>
                  <TableCell />
                </TableRow>
              </TableHead>

              <TableBody>
                {data.orders.map((order) => (
                  <TableRow key={order.id} hover sx={{ cursor: "pointer" }}>
                    <TableCell sx={{ fontWeight: 600 }}>
                      <Typography color="primary"> #ORD-{order.id} </Typography>
                    </TableCell>

                    <TableCell sx={{ fontWeight: 600 }}>{order.orderDate}</TableCell>
                    <TableCell align="center">
                      <Typography color="primary"> {paymentState[order.paymentStatus]?.labels} </Typography>
                    </TableCell>

                    <TableCell align="center" sx={{ fontWeight: 600 }}>
                      <Typography color="primary">
                        {order.amountPaid}.00$
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={STATUS_STYLES[order.status]?.labless}
                        size="small"
                        sx={{ bgcolor: STATUS_STYLES[order.status]?.bg, color: STATUS_STYLES[order.status]?.color, fontWeight: 600, fontSize: 12, }} />
                    </TableCell>

                    <TableCell align="right">
                      <IconButton size="small" sx={{ color: "text.secondary" }}>
                        <ChevronRightIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>
    </Grid>
  );
}