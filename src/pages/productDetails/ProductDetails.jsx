import React, { useState } from 'react';
import { useNavigate, useParams, Link as RouterLink } from 'react-router-dom';
import useProdDetails from '../../hooks/useProdDetails';
import useAddToCart from '../../hooks/useAddToCart';
import Loader from '../../components/loader/Loader';
import ReviweItem from '../../components/reviweItem/ReviweItem';
import { useTranslation } from 'react-i18next';
import { Grid, Tab, Tabs, Chip, Rating, Box, Button, Container, Typography, Breadcrumbs, IconButton, Alert, Stack, useTheme, } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ProductTabs from './ProductTabs';
import MaterialAnatomySection from '../../components/materialAnatomySection/MaterialAnatomySection';
import UnboxingExperience from '../../components/unboxingExperience/UnboxingExperience';
import AtelierFitSilhouette from '../../components/atelierFitSilhouette/AtelierFitSilhouette';
import ArtisanalTraceabilitySection from '../../components/artisanalTraceabilitySection/ArtisanalTraceabilitySection';
import MilaneseAtelierSection from '../../components/milaneseAtelierSection/MilaneseAtelierSection';
import CompleteTheLook from '../../components/completeTheLook/CompleteTheLook';
import WardrobeConsultation from '../../components/wardrobeConsultation/WardrobeConsultation';

export default function ProductDetails() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { id } = useParams();
  const navigate = useNavigate();
  const { mutate: addToCart, isPending: addToCartPending } = useAddToCart();
  const { data, isError, isLoading, error } = useProdDetails(id);
  console.log('ProductDetails data:', data);

  const [open, setOpen] = useState(false);
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('XS');
  const [liked, setLiked] = useState(false);

  const handleOpen = () => setOpen(true);
  const COLORS = ['#E3F2FD', '#EBD3F8', '#F3EDD7'];
  const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
  const gradientBackground = `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, #F1A9D6 100%)`;

  if (isLoading) return <Loader />;
  if (isError) return <Alert severity="error">{error?.message || String(error)}</Alert>;

  const product = data.response;
  const images = [product.image, ...(product.subImages || [])].filter(Boolean);
  const mainImage = images[selectedImg] || product.image;

  const handleShare = () => {
    if (navigator.share) navigator.share({ title: product.name, url: window.location.href });
    else navigator.clipboard?.writeText(window.location.href);
  };

  return (
    <Box component="section" sx={{ py: 5, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 4, '& .MuiBreadcrumbs-li, & a': { fontSize: 13, letterSpacing: 0.5, color: 'text.secondary', textDecoration: 'none' } }} >
          <RouterLink to="/">{t('Home')}</RouterLink>
          <RouterLink to="/products">{t('Boutique')}</RouterLink>
          <RouterLink to="/collections">{t('Collections')}</RouterLink>
          <Typography sx={{ fontSize: 13, fontWeight: 700, }}>
            {product.name}
          </Typography>
        </Breadcrumbs>

        <Grid container spacing={{ xs: 3, md: 5 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column-reverse', sm: 'row' } }}>
              <Stack direction={{ xs: 'row', sm: 'column' }} spacing={2} sx={{ flexShrink: 0 }}>
                {images.slice(0, 4).map((img, i) => (
                  <Box
                    key={`${img}-${i}`}
                    onClick={() => setSelectedImg(i)}
                    sx={{
                      width: 76, height: 90, borderRadius: '12px', overflow: 'hidden', cursor: 'pointer', border: '2px solid',
                      borderColor: i === selectedImg
                        ? (theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark') : 'transparent',
                      boxShadow: i === selectedImg ? 3 : 0, transition: 'all .25s',
                    }}
                  >
                    <Box component="img" src={img} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Box>
                ))}
              </Stack>

              <Box sx={{
                position: 'relative', flex: 1, bgcolor: '#fff', borderRadius: '32px',
                minHeight: { xs: 360, md: 660 }, display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 10px 40px rgba(0,95,115,0.08)', overflow: 'hidden',
              }}
              >
                <Stack spacing={1.5} sx={{ position: 'absolute', top: 24, insetInlineEnd: 24, zIndex: 1 }}>
                  <IconButton
                    onClick={() => setLiked((p) => !p)}
                    sx={{ bgcolor: '#fff', color: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark', '&:hover': { bgcolor: '#fff' } }}
                  >
                    {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                  <IconButton
                    onClick={handleShare}
                    sx={{ bgcolor: '#fff', color: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark', '&:hover': { bgcolor: '#fff' } }}
                  >
                    <ShareIcon />
                  </IconButton>
                </Stack>
                <Box component="img" src={mainImage} alt={product.name} sx={{ width: '100%', maxHeight: 620, objectFit: 'contain' }} />
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Chip label={t('Limited Edition')} size="small"
              sx={{
                color: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark',
                fontWeight: 600, letterSpacing: 0.5, mb: 1.5, px: 1, bgcolor: 'rgba(134,225,255,0.25)',
              }}
            />

            <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: '2rem', md: '2.4rem' }, fontWeight: 500 }}> {product.name} </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <Rating value={product.rate} precision={0.5} readOnly size="small" sx={{ color: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark' }} />
              <Typography variant="body2" color="text.primary">
                ({product.reviews?.length || 0} {t('Customer Reviews')})
              </Typography>
            </Box>

            <Typography variant="h4" sx={{ color: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark', mb: 3, fontWeight: 700 }} >
              ${Number(product.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Typography>

            <Typography variant="body1" sx={{
              color: 'text.secondary', lineHeight: 1.9, mb: 4, fontSize: 14, display: '-webkit-box', WebkitLineClamp: 4,
              WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>
              {product.description} </Typography>

            <Typography sx={{ fontSize: 13, fontWeight: 500, letterSpacing: 1.5, mb: 1.5 }}> {t('SELECT COLOR')} </Typography>
            <Stack direction="row" spacing={1.5} sx={{ mb: 4 }}>
              {COLORS.map((c, i) => (
                <Box key={c} onClick={() => setSelectedColor(i)}
                  sx={{
                    width: 40, height: 40, borderRadius: '50%', p: '4px', cursor: 'pointer', bgcolor: '#ffffff7a', border: '1.5px solid',
                    borderColor: i === selectedColor
                      ? (theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark')
                      : 'rgba(148,163,184,0.4)', boxShadow: i === selectedColor ? 2 : 0, transition: 'all .2s',
                  }}
                >
                  <Box sx={{ width: '100%', height: '100%', borderRadius: '50%', bgcolor: c }} />
                </Box>
              ))}
            </Stack>

            <Typography sx={{ fontSize: 13, fontWeight: 500, letterSpacing: 1.5, mb: 1.5 }}> {t('SIZE GUIDE')} </Typography>
            <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ mb: 4 }}>
              {SIZES.map((s) => {
                const active = s === selectedSize;
                return (
                  <Box key={s} onClick={() => setSelectedSize(s)}
                    sx={{
                      minWidth: 62, height: 40, px: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 14,
                      borderRadius: '12px', bgcolor: active ? 'rgba(134,225,255,0.3)' : '#ffffff4f', transition: 'all .2s',
                      color: active ? (theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark') : 'text.primary',
                      border: '1px solid', borderColor: active ? (theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark') : 'rgba(148,163,184,0.5)',
                    }}
                  >
                    {s}
                  </Box>
                );
              })}
            </Stack>

            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Button fullWidth size="large" disabled={addToCartPending} onClick={() => addToCart({ productId: product.id, count: 1 })}
                startIcon={<ShoppingCartOutlinedIcon />}
                sx={{
                  py: 2, borderRadius: '16px', color: '#fff', fontWeight: 600, letterSpacing: 1.5, gap: 0.5,
                  background: gradientBackground, boxShadow: '0 10px 25px rgba(208,169,254,0.45)',
                  '&:hover': { background: gradientBackground },
                  '&.Mui-disabled': { color: 'rgba(255,255,255,0.7)', opacity: 0.8 },
                }}
              >
                {t('Add To Cart').toUpperCase()}
              </Button>

              <IconButton onClick={() => { addToCart({ productId: product.id, count: 1 }); navigate('/Cart/checkout'); }}
                sx={{
                  width: 62, height: 62, borderRadius: '16px',
                  color: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark',
                  bgcolor: '#ffffff7a', border: `1.5px solid${theme.palette.primary.main}`,
                  '&:hover': { bgcolor: '#86e1ff33' },
                }}
                aria-label={t('Buy Now')}
              >
                <BoltOutlinedIcon />
              </IconButton>
            </Box>

            <Grid container spacing={2}>
              {[
                { icon: <LocalShippingOutlinedIcon />, label: t('Global Express Shipping') },
                { icon: <VerifiedOutlinedIcon />, label: t('Bespoke Fitting Available') },
              ].map((f) => (
                <Grid key={f.label} size={{ xs: 12, sm: 6 }}>
                  <Box
                    sx={{
                      display: 'flex', alignItems: 'center', gap: 1.5, p: 2, bgcolor: '#ffffff7a', borderRadius: '12px',
                      color: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.dark',
                    }}
                  >
                    {f.icon}
                    <Typography sx={{ fontSize: 12, fontWeight: 600, color: 'text.primary' }}>{f.label}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        <ProductTabs product={product} onWriteReview={handleOpen} />
        <MaterialAnatomySection />
        <UnboxingExperience />
        <AtelierFitSilhouette />
        <ArtisanalTraceabilitySection />
        <MilaneseAtelierSection />
        <WardrobeConsultation />
        <CompleteTheLook />

      </Container>
    </Box>
  );
}