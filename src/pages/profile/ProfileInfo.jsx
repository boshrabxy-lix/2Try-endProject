import ProfileDetails from './ProfileDetails'
import React from 'react'
import useProducts from '../../hooks/useProducts'
import Loader from '../../components/loader/Loader';
import { Box, Grid, Typography } from '@mui/material';
import Product from '../../ui/product/ProductUi';
import { useTranslation } from 'react-i18next';

export default function ProfileInfo() {
    const { t } = useTranslation();
    const { data, isError, isLoading, error } = useProducts(2);

    if (isLoading) return <Loader />
    if (isError) return <Alert variant="outlined" severity="error">{error?.message || t('Something went wrong')}</Alert>

    return (
        <Box>
            <ProfileDetails />
            <Box sx={{ py: 3 }}>
                <Typography component={'h2'} variant='h4' gutterBottom sx={{ color: "primary", fontSize: 38, fontWeight: 700, mt: 3 }}>{t('Picked For You')}</Typography>
                <Grid container spacing={1}>
                    {data.response.data.map(product =>
                        <Grid item size={{ xs: 12, sm: 4 }} key={product.id} >
                            <Product product={product} />
                        </Grid>
                    )}
                </Grid>
            </Box>
        </Box>
    )
}
