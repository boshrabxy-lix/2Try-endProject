import React, { useEffect, useMemo, useState } from 'react'
import useProducts from '../../hooks/useProducts'
import { Box, Container, InputBase, Typography, Select, MenuItem, Alert, Pagination, Stack, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import Loader from '../../components/loader/Loader';
import Product from '../../ui/product/ProductUi';
import FilterSlide from '../../components/filterSlide/FilterSlide';
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import DoNotDisturbAltIcon from '@mui/icons-material/DoNotDisturbAlt';
import useHome from '../../hooks/useHome';


function sortProduct(products, sortBy, order) {
  return [...products].sort((a, b) => {
    let result;
    if (sortBy === "price") result = a.price - b.price;
    else if (sortBy === "rating") result = a.rate - b.rate;
    else result = a.name.localeCompare(b.name);
    return order === "asc" ? result : -result;
  });
}

export default function ProductsPage() {
  const { t } = useTranslation();
  const { data, isLoading, error, isError } = useProducts(300);
  const [currentCategory, setCurrentCategory] = useState({ id: 'all' });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('popularity');
  const { data: Home, isLoading: isHomeLoading } = useHome();
  console.log(Home);
  const [applied, setApplied] = useState({
    min: -Infinity, max: Infinity, sortBy: "price",
    order: "asc",
  });
  const [page, setPage] = useState(1);
  const itemsPerPage = 16;

  const SORT_OPTIONS = {
    popularity: { label: 'Popularity', sortBy: 'rating', order: 'desc' },
    priceAsc: { label: 'Price: Low to High', sortBy: 'price', order: 'asc' },
    priceDesc: { label: 'Price: High to Low', sortBy: 'price', order: 'desc' },
    ratingDesc: { label: 'Rating: High to Low', sortBy: 'rating', order: 'desc' },
    ratingAsc: { label: 'Rating: Low to High', sortBy: 'rating', order: 'asc' },
    nameAsc: { label: 'Name: A to Z', sortBy: 'name', order: 'asc' },
    nameDesc: { label: 'Name: Z to A', sortBy: 'name', order: 'desc' },
  };

  const handleApplyFilter = (newFilter) => {
    setApplied(newFilter);
    if (newFilter.sortBy === 'price') {
      setSortOption(newFilter.order === 'asc' ? 'priceAsc' : 'priceDesc');
    } else if (newFilter.sortBy === 'rating') {
      setSortOption(newFilter.order === 'asc' ? 'ratingAsc' : 'ratingDesc');
    } else if (newFilter.sortBy === 'name') {
      setSortOption(newFilter.order === 'asc' ? 'nameAsc' : 'nameDesc');
    }
  };

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const sections = Home?.response?.categorySections || [];
    const allProducts = data?.response?.data || [];

    let sourceProducts = [];
    if (currentCategory.id === 'all') {
      sourceProducts = allProducts.length > 0
        ? allProducts
        : sections.flatMap((sec) => sec.products || sec.items || []);

    } else {
      sourceProducts = allProducts.filter((product) => {
        const productCategoryId = product.categoryId ?? product.category?.id ?? product.category_id;
        const productCategoryName = (
          product.categoryName ?? product.category?.name ?? product.category ?? ''
        ).toString().toLowerCase();
        const matchesPrice = product.price >= applied.min && product.price <= applied.max;
        return (
          productCategoryId === currentCategory.id ||
          (currentCategory.name && productCategoryName === currentCategory.name.toLowerCase())
        );
      });
      console.log('allProducts total:', allProducts.length, 'matched for this category:', sourceProducts.length);

      if (sourceProducts.length === 0) {
        const matchedSection = sections.find(
          (sec) => sec.id === currentCategory.id || sec.categoryId === currentCategory.id ||
            sec.name?.toLowerCase() === currentCategory.name?.toLowerCase() ||
            sec.categoryName?.toLowerCase() === currentCategory.name?.toLowerCase())
        sourceProducts = matchedSection?.products || matchedSection?.items || [];
      }
    }

    const inRange = sourceProducts.filter((product) => {
      const matchesPrice = product.price >= applied.min && product.price <= applied.max;
      const matchesQuery = !normalizedSearch || product.name.toLowerCase().includes(normalizedSearch);
      return matchesPrice && matchesQuery;
    });

    const { sortBy, order } = SORT_OPTIONS[sortOption];
    return sortProduct(inRange, sortBy, order);
  }, [data, Home, currentCategory, applied, searchTerm, sortOption]);

  useEffect(() => {
    setPage(1);
  }, [currentCategory, applied, searchTerm, sortOption]);

  const pageCount = Math.ceil(visibleProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return visibleProducts.slice(start, start + itemsPerPage);
  }, [visibleProducts, page]);

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading || isHomeLoading) return <Loader />
  if (isError) return <Alert variant="outlined" severity="error">{error?.message || t('Something went wrong')}</Alert>


  return (
    <>
      <Box className="productsSection" sx={{ py: 2, backgroundColor: 'background.paper' }}>
        <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }} >
          <Typography component={'h2'} variant='h2' sx={{ mb: 3 }}> {t('Products')}</Typography>

          <Grid container spacing={3}>
            <Grid item size={{ xs: 12, sm: 4, lg: 3 }}>
              <FilterSlide
                categories={Home?.response?.categories || []}
                currentCategory={currentCategory}
                onCategoryChange={setCurrentCategory}
                onApply={handleApplyFilter}

              />
            </Grid>

            <Grid item size={{ xs: 12, sm: 8, lg: 9 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3, }} >
                <Box
                  sx={{
                    display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#e8f4fd', border: '1px solid #c3ddef', borderRadius: '999px', px: 3, height: 50,
                    flex: '1 1 260px', maxWidth: 380, boxSizing: 'border-box', transition: 'border-color .2s, box-shadow .2s',
                    '&:focus-within': {
                      boxShadow: '0 0 0 3px rgba(159, 205, 240, 0.35)', borderColor: 'info.main',
                    },
                  }}
                >
                  <SearchIcon sx={{ color: 'text.secondary', fontSize: 22 }} />
                  <InputBase
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={t('Search for luxury essentials...')}
                    sx={{ flex: 1, color: '#1f2937', fontSize: '0.9rem', '& input::placeholder': { color: 'info.main', opacity: 1 } }}
                  />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography component="label" htmlFor="sort-select" sx={{ fontSize: 13, letterSpacing: '0.08em', color: 'text.primary', whiteSpace: 'nowrap' }} >
                    {t('Sort By')}:
                  </Typography>
                  <Select
                    id="sort-select"
                    size="small"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    IconComponent={KeyboardArrowDownIcon}
                    MenuProps={{
                      PaperProps: {
                        sx: { mt: 0.5, borderRadius: '10px', bgcolor: 'background.default', color: 'text.primary' },
                      },
                    }}
                    sx={{
                      minWidth: 200, height: 44, borderRadius: '12px', fontSize: 14, bgcolor: 'background.default', color: 'text.primary',
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent' },
                      '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'info.main' },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'info.main', borderWidth: 1 },
                      '& .MuiSelect-icon': { color: 'text.secondary' },
                    }}
                  >
                    {Object.entries(SORT_OPTIONS).map(([key, opt]) => (
                      <MenuItem key={key} value={key} sx={{ fontSize: 14 }}>
                        {t(opt.label)}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
              </Box>
              <Grid container spacing={2}>
                {paginatedProducts.length === 0 ? (
                  <Typography variant='h6' className="no-results" color="error" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DoNotDisturbAltIcon fontSize='small' />
                    {t('No products match these filters.')}
                  </Typography>
                ) : (
                  paginatedProducts.map((product) => (
                    <Grid item size={{ xs: 6, sm: 6, md: 3 }} key={product.id}>
                      <Product product={product} />
                    </Grid>
                  ))
                )}
              </Grid>

              {paginatedProducts.length > 0 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                  <Pagination
                    count={pageCount}
                    page={page}
                    onChange={(event, value) => {
                      setPage(value);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    shape="circular"
                    sx={{
                      '& .MuiPaginationItem-root': {
                        color: 'text.primary',
                        border: '1px solid',
                        borderColor: 'divider',
                        mx: 0.5,
                      },
                      '& .MuiPaginationItem-root.Mui-selected': {
                        bgcolor: '#0f5e6e',
                        color: '#fff',
                        borderColor: '#0f5e6e',
                        '&:hover': {
                          bgcolor: '#0b4754',
                        },
                      },
                    }}
                  />
                </Box>
              )}
            </Grid>
          </Grid>
        </Container >
      </Box>
    </>
  )
}