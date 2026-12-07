import React from "react";
import { Outlet } from 'react-router-dom';
import useProfil from '../../hooks/useProfil';
import { Box, Container, Grid,Alert } from "@mui/material";
import ProfileSlider from "../../components/profileSlider/ProfileSlider";
import Loader from "../../components/loader/Loader";

export default function Profile() {
    const { data: user ,isLoading,isError} = useProfil();
    console.log(user);
    if (isLoading) return <Loader />
    if (isError) return <Alert variant="outlined" severity="error">{error?.message || t('Something went wrong')}</Alert>

    return (
        <>
            <Container maxWidth="lg" sx={{ my: 3, py: 3 }}>
                <Grid container spacing={2}>
                    <Grid item size={{ xs: 12, md: 4 }} sx={{ p: 2, display: "flex", flexDirection: "column", gap: 3, borderRadius: 3, }}>
                        <ProfileSlider />
                    </Grid>
                    <Grid item size={{ xs: 12, md: 8 }}>
                        <Box>
                            <Outlet />
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </>
    )
}
