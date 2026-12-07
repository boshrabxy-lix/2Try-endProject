import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Container, Grid, Card, CardContent, Typography, Button, Stack, } from '@mui/material';
import { useTheme } from "@mui/material/styles";

export default function Wishlist() {
  const { t } = useTranslation();
  const theme = useTheme();
  const gradientBackground = `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, #F1A9D6 100%)`;

  const items = [
    { id: 1, label: t('Limited Edition'), name: t('Aether Silk Scarf'), price: 390 },
    { id: 2, label: t('Signature Collection'), name:  t('Solstice Cashmere Coat'), price: 2400 },
  ]
  return (
    <Box component="section" sx={{ bgcolor: 'background.default', minHeight: '100%', py: { xs: 4, md: 6 }, }} >
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }} > {t('Wishlist')} </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }} > {t('Curated pieces saved for your collection')}</Typography>
        {items.length === 0 ? (
          <Typography sx={{ color: 'text.secondary' }}>
            {t('Nothing saved yet — explore the collection and tap the heart on anything you love.')}
          </Typography>
        ) : (

          <Grid container spacing={3}>
            {items.map((item) => (
              <Grid item size={{ xs: 12, sm: 6 }} key={item.id}>
                <Card elevation={1} sx={{ bgcolor: 'background.paper', borderRadius: 3, height: '100%', }} item={item}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="caption" sx={{ display: 'block', fontWeight: 600, color: 'primary.dark', opacity: '50%', mb: 0.5, }} >
                      {item.label}
                    </Typography>

                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary', mb: 2 }} > {item.name} </Typography>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: "center" }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.dark' }} > {item.price}.00$ </Typography>
                      <Button sx={{
                        background: gradientBackground, color: 'secondary.contrastText', borderRadius: 999, px: 2.5,
                        fontWeight: 600, textTransform: 'none', '&:hover': { background: 'secondary.dark' },
                      }} >
                        {t('Add to Bag')}
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  )
}