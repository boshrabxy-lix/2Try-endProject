import React, { useState } from 'react';
import { Box, Stack, Button, List, Alert, Paper, Divider, TextField, FormControl, Select, MenuItem, Typography, ListItemButton, ListItemText, Link, Grid, useTheme } from "@mui/material";
import useCategories from '../../hooks/useCategories';
import Loader from '../loader/Loader';
import { useTranslation } from 'react-i18next';
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export default function FilterSlide({ categories = [], isLoading, error, isError, currentCategory, onCategoryChange, onApply }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("price");
  const [order, setOrder] = useState("asc");
  const gradientBackground = `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, #F1A9D6 100%)`;

  const toggle = (list, setList, value) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const totalCount = categories.reduce((sum, c) => sum + Number(c.productsCount ?? c.count ?? 0), 0);
  const handleApply = () => {
    const newFilter = {
      min: minPrice !== "" ? parseFloat(minPrice) : -Infinity,
      max: maxPrice !== "" ? parseFloat(maxPrice) : Infinity,
      sortBy, order,
    };
    onApply(newFilter);
  };
  const Colors = [
    { id: 'black', color: '#101B26' },
    { id: 'white', color: '#FFFFFF' },
    { id: 'pink', color: '#EBB0F5' },
    { id: 'blue', color: '#86E1FF' },
    { id: 'sage', color: '#A8BCB5' },
  ];
  const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
  const FILTER_PANEL_BG = '#b3d9e736';
  const FILTER_FIELD_BORDER = '#b7dbe4b0';

  const labelStyle = {
    fontSize: '11px',
    fontWeight: 600,
    color: 'primary.dark',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    mb: 1,
  };

  const inputStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '10px',
      bgcolor: FILTER_PANEL_BG,
      color: 'text.primary',
      fontSize: '14px',
      py: .8,
      '& fieldset': { borderColor: FILTER_FIELD_BORDER, borderWidth: '1.5px' },
      '&:hover fieldset': { borderColor: 'info.main' },
      '&.Mui-focused fieldset': { borderColor: 'primary.dark' },
    },
    '& input::placeholder': { color: 'text.secondary', opacity: 0.7 },
  };

  const selectStyle = {
    borderRadius: '10px',
    bgcolor: FILTER_PANEL_BG,
    color: 'text.primary',
    fontSize: '14px',
    py: .5,
    '& .MuiOutlinedInput-notchedOutline': { borderColor: FILTER_FIELD_BORDER, borderWidth: '1.5px' },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'info.main' },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'primary.dark' },
    '& .MuiSelect-icon': { color: 'text.primary' },
  };
  if (isLoading) return <Loader />
  if (isError) return <Alert variant="outlined" severity="error">{error?.message || t('Something went wrong')}</Alert>

  return (
    <>
      <Box>
        <Typography component="h2" sx={{ fontSize: 20, fontWeight: 500, color: 'text.primary', mb: 3 }}> {t('Refine')} </Typography>
        <Paper elevation={0} sx={{ bgcolor: 'background.paper', borderRadius: '16px', py: 2.5, mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Typography sx={{ fontWeight: 600, fontSize: '22px', color: 'primary.dark' }}> {t('Filters')} </Typography>
            <Divider sx={{ flex: 1, borderColor: 'background.default', borderBottomWidth: 2 }} />
          </Box>
          <Stack spacing={2.5}>
            <Stack direction="row" spacing={2}>
              <TextField
                type="number"
                placeholder={t('Min Price')}
                size="small"
                fullWidth
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                sx={inputStyle}
              />
              <TextField
                type="number"
                placeholder={t('Max Price')}
                size="small"
                fullWidth
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                sx={inputStyle}
              />
            </Stack>

            <FormControl fullWidth size="small">
              <Typography sx={labelStyle}>{t('Sort By')}</Typography>
              <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} IconComponent={KeyboardArrowDownIcon} sx={selectStyle} >
                <MenuItem value="price">{t('Price')}</MenuItem>
                <MenuItem value="name">{t('Name')}</MenuItem>
                <MenuItem value="rating">{t('Rate')}</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <Typography sx={labelStyle}>{t('Order')}</Typography>
              <Select value={order} onChange={(e) => setOrder(e.target.value)} IconComponent={KeyboardArrowDownIcon} sx={selectStyle} >
                <MenuItem value="asc">{t('Ascending')}</MenuItem>
                <MenuItem value="desc">{t('Descending')}</MenuItem>
              </Select>
            </FormControl>

            <Button
              fullWidth
              onClick={handleApply}
              variant="contained"
              disableElevation
              sx={{
                mt: 1, py: 1.4, borderRadius: '12px', fontWeight: 600, fontSize: '13px', background: gradientBackground,
                letterSpacing: '0.14em', color: 'primary.contrastText', transition: 'opacity 0.2s', '&:hover': { opacity: 0.9 },
              }}
            >
              {t('APPLY FILTER')}
            </Button>
          </Stack>
        </Paper>


        <Box sx={{ mb: 4 }}>
          <Typography sx={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'text.secondary', mb: 1.5, }}>{t('Category')}</Typography>
          <List disablePadding >
            <ListItemButton
              selected={currentCategory.id === 'all'}
              onClick={() => onCategoryChange({ id: 'all' })}
              sx={{
                borderRadius: '8px', py: 0.75, px: 1, mb: 0.25, justifyContent: 'space-between', color: 'text.primary',
                '& .item-name': { fontSize: 13 }, '&:hover': { bgcolor: (t) => `${t.palette.primary.main}1F` }, '&.Mui-selected': {
                  bgcolor: (t) => `${t.palette.primary.main}33`,
                  color: 'primary.dark',
                  '& .item-name': { fontWeight: 600 },
                  '&:hover': { bgcolor: (t) => `${t.palette.primary.main}4D` },
                },
              }}
            >
              <Typography className="item-name" component="span">{t('All Categories')}</Typography>
              {categories.length > 0 && (
                <Box component="span" sx={{ minWidth: 22, height: 20, px: '6px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '999px', bgcolor: 'background.default', color: 'text.secondary', fontSize: 10, fontWeight: 500, }}>
                  {totalCount}
                </Box>
              )}
            </ListItemButton>

            {categories.map((cat) => {
              const isItemActive = cat.id === currentCategory.id;
              const count = cat.count ?? cat.productsCount;
              return (
                <ListItemButton key={cat.id} selected={isItemActive} onClick={() => onCategoryChange(isItemActive ? { id: 'all' } : cat)}
                  sx={{
                    borderRadius: '8px', py: 0.75, px: 1, mb: 0.25, justifyContent: 'space-between', color: 'text.primary', '& .item-name': { fontSize: 13 },
                    '&:hover': { bgcolor: (t) => `${t.palette.primary.main}1F` },
                    '&.Mui-selected': {
                      bgcolor: (t) => `${t.palette.primary.main}33`,
                      color: 'primary.dark',
                      '& .item-name': { fontWeight: 600 },
                      '&:hover': { bgcolor: (t) => `${t.palette.primary.main}4D` },
                    },
                  }} >
                  <Typography className="item-name" component="span">{cat.name}</Typography>
                  {count !== undefined && <Box component="span"
                    sx={{ minWidth: 22, height: 20, px: '6px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '999px', bgcolor: 'background.default', color: 'text.secondary', fontSize: 10, fontWeight: 500, }}>{count}</Box>}
                </ListItemButton>
              );
            })}
          </List>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography sx={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'text.secondary', mb: 1.5, }}>{t('Palette')}</Typography>
          <Stack direction="row" spacing={1.5}>
            {Colors.map(({ id, color }) => {
              const selected = colors.includes(id);
              return (
                <Box key={id} role="button" tabIndex={0} aria-label={id}
                  aria-pressed={selected} onClick={() => toggle(colors, setColors, id)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggle(colors, setColors, id)}
                  sx={{
                    width: 28, height: 28, borderRadius: '50%', bgcolor: color, border: '1px solid', outlineOffset: 2,
                    outline: '2px solid', cursor: 'pointer', outlineColor: selected ? 'primary.dark' : 'transparent',
                    transition: 'outline-color .15s, transform .15s', '&:hover': { transform: 'scale(1.08)' }, borderColor: id === 'white' ? 'info.main' : 'transparent',
                  }}
                />
              );
            })}
          </Stack>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography sx={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'text.secondary', mb: 1.5, }}>{t('Size')}</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
            {SIZES.map((size) => {
              const selected = sizes.includes(size);
              return (
                <Button key={size} disableElevation onClick={() => toggle(sizes, setSizes, size)}
                  sx={{
                    color: selected ? 'primary.dark' : 'text.primary', minWidth: 0, height: 32, borderRadius: '6px', fontSize: 12, fontWeight: 500,
                    bgcolor: selected ? (t) => `${t.palette.primary.main}33` : 'transparent', border: '1px solid',
                    borderColor: selected ? 'primary.main' : 'info.main',
                    '&:hover': { bgcolor: (t) => `${t.palette.primary.main}26`, borderColor: 'primary.main' },
                  }}
                >
                  {size}
                </Button>
              );
            })}
          </Box>
        </Box>
      </Box>
    </>
  )
}