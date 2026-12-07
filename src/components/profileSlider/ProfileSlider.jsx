import React, { useState } from 'react'
import { Box, Link, Typography, Avatar, Badge, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Divider, } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import EditIcon from "@mui/icons-material/Edit";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import useProfil from '../../hooks/useProfil';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/useAuthStore';
import { Link as RouterLink } from "react-router-dom";
import Loader from '../loader/Loader';
import { useTranslation } from 'react-i18next';
import DashboardIcon from '@mui/icons-material/Dashboard';


export default function ProfileSlider() {
    const { data: user, isError, isLoading, error } = useProfil();
    console.log(user);
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [activeIndex, setActiveIndex] = useState(0);

    const logout = useAuthStore((state) => state.logout);
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    if (isLoading) return <Loader />
    if (isError) return <Box color={'red'}>{error.message}</Box>

    const navItems = [
        { label: t('Overview'), icon: <DashboardIcon />, to: "" },
        { label: t('Profile Details'), icon: <PersonOutlineOutlinedIcon />, to: "UserInfo" },
        { label: t('Order History'), icon: <HistoryOutlinedIcon />, to: "orders" },
        { label: t('Track Shipping'), icon: <LocalShippingOutlinedIcon />, to: "tracking" },
        { label: t('Wishlist'), icon: <FavoriteBorderOutlinedIcon />, to: "wishlist" },
        { label: t('Account Settings'), icon: <SettingsOutlinedIcon />, to: "settings" },
    ];

    return (
        <Box className="ProfileSlider" sx={{ bgcolor: "background.paper", borderRadius: 4, p: 2.5, boxShadow: 1, }} >
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", pb: 4 }}>
                <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    badgeContent={
                        <IconButton
                            size="small" sx={{ bgcolor: "primary.dark", width: 26, height: 26, "&:hover": { bgcolor: "primary.dark" }, }}
                        >
                            <EditIcon sx={{ fontSize: 13, color: "primary.contrastText" }} />
                        </IconButton>
                    }
                >
                    <Avatar
                        src={user.avatarUrl || ""}
                        alt={user.fullName}
                        sx={{ width: 84, height: 84, bgcolor: "primary.main", color: "primary.dark" }}
                    />
                </Badge>

                <Typography sx={{ color: "primary.dark", fontWeight: 700, fontSize: 18, mt: 1.5 }}>
                    {user.fullName}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: 13, mt: 0.5 }}>
                    {user.email}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
                    {user.phoneNumber}
                </Typography>
            </Box>

            <Divider sx={{ mb: 1.5 }} />

            <List sx={{ py: 2 }}>
                {navItems.map((item, index) => (
                    <Link key={item.label} component={RouterLink} to={item.to} underline="none">
                        <ListItemButton
                            selected={activeIndex === index}
                            onClick={() => setActiveIndex(index)}
                            sx={{
                                borderRadius: 2.5,
                                mb: 0.75,
                                py: 1.2,
                                color: "text.secondary",
                                "&.Mui-selected": {
                                    bgcolor: "secondary.main",
                                    color: "secondary.contrastText",
                                    "& .MuiListItemIcon-root": { color: "secondary.contrastText" },
                                    "&:hover": { bgcolor: "secondary.main" },
                                },
                                "&:hover": {
                                    bgcolor: activeIndex === index ? "secondary.main" : "action.hover",
                                },
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.label}
                                primaryTypographyProps={{ fontWeight: 600, fontSize: 14.5 }}
                            />
                        </ListItemButton>
                    </Link>
                ))}
            </List>

            <Divider sx={{ my: 1 }} />

            <ListItemButton
                onClick={handleLogout}
                sx={{
                    borderRadius: 2.5,
                    color: "error.main",
                    py: 1.2,
                    "&:hover": { bgcolor: "action.hover" },
                }}
            >
                <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
                    <LogoutOutlinedIcon />
                </ListItemIcon>
                <ListItemText
                    primary={t('Sign Out')}
                    primaryTypographyProps={{ fontWeight: 600, fontSize: 14.5 }}
                />
            </ListItemButton>
        </Box>
    )
}