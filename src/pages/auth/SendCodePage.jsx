import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Container, InputAdornment, Link, Stack, useTheme } from '@mui/material';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { Link as RouterLink, useNavigate, } from 'react-router-dom';
import Loader from '../../components/loader/Loader';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import { SendCodeSchema } from '../../validation/SendCodeSchema';
import { useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useEmailStore from '../../store/useEmailStore';
import AuthNavbar from '../../components/authNavbar/AuthNavbar';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';

export default function SendCodePage() {
    const queryClient = useQueryClient();
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;
    const { t } = useTranslation();

    const [serverErrors, setServerErrors] = useState([]);
    const navigate = useNavigate();
    const setStoredEmail = useEmailStore((state) => state.setEmail);

    const pillInputSx = {
        "& .MuiInputBase-root": {
            backgroundColor: mode === 'light' ? "#E7F6FF" : '#40515c',
            borderRadius: "12px",
            color: 'text.primary',
            "& fieldset": { border: "none" },
            "&.Mui-focused fieldset": { border: "1px solid", borderColor: "primary.main" },
        },
        "& .MuiFormHelperText-root": {
            backgroundColor: 'transparent',
            marginLeft: 0,
            marginRight: 0,
        },
    };

    const { register, handleSubmit, formState: { errors, isSubmitting }, } = useForm({
        resolver: yupResolver(SendCodeSchema), mode: 'onBlur',
        defaultValues: { email: '', },
    });

    const sendcodeForm = async (formData) => {
        setServerErrors([]);
        try {
            const payload = { email: formData.email.trim() };
            const response = await axios.post(
                `${import.meta.env.VITE_BURL}/auth/Account/SendCode`,
                payload,
                { headers: { 'Content-Type': 'application/json' } }
            );

            setStoredEmail(payload.email);

            await Swal.fire({
                icon: 'success',
                title: t('Code sent Successfully'),
                text: t('Check Your Email'),
                confirmButtonText: t('Okay'),
            });

            await queryClient.invalidateQueries({
                queryKey: ['sendCode', payload.email]
            });
            console.log('response', response);
            navigate('/auth/Account/resetpassword');
        } catch (err) {
            const apiErrors = err?.response?.data?.errors;
            const fallbackMessage = err?.response?.data?.message || t('Something went wrong');

            if (apiErrors) {
                const formattedErrors = Array.isArray(apiErrors)
                    ? apiErrors
                    : Object.values(apiErrors).flat();
                setServerErrors(formattedErrors);
            } else {
                setServerErrors([fallbackMessage]);
            }
            console.error(err);
        }
    };
    return (
        <Box component="section" sx={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: "background.default" }} >
            <AuthNavbar />
            <Container maxWidth="sm" >
                <Box
                    sx={{
                        p: { xs: 3, sm: 5 }, boxShadow: '0 20px 50px rgba(47, 62, 70, 0.08)', borderRadius: 4,
                        backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.88)' : theme.palette.background.paper,
                        backdropFilter: 'blur(12px)',
                        border: '1px solid', borderColor: (theme) => theme.palette.mode === 'light' ? 'rgba(208, 169, 254, 0.28)' : 'rgba(255, 255, 255, 0.08)',
                    }}
                >
                    <Box sx={{ mb: 3.5, display: 'flex', gap: 1.5, textAlign: "center", alignItems: "center", flexDirection: 'column' }} >
                        <Box
                            sx={{
                                width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center',
                                justifyContent: 'center', backgroundColor: 'rgba(134, 225, 255, 0.22)', color: mode == 'light' ? 'primary.dark' : 'primary.main',
                            }}
                        >
                            <AutoAwesomeIcon fontSize="small" />

                        </Box>
                        <Typography variant="caption" sx={{ letterSpacing: 2, fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase', mb: 1 }} >
                            MAISON KASHOP • ميزون KASHOP
                        </Typography>

                        <Box>
                            <Typography variant="h4" component="h1" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }} > Forgot Password </Typography>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: mode === 'light' ? 'secondary.dark' : 'secondary.main' }} > استعادة كلمة المرور</Typography>
                        </Box>

                        <Box>
                            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 420, lineHeight: 1.6, mb: 1 }} >
                                'Enter your registered email address or VIP client ID to receive private account recovery credentials.'
                            </Typography>

                            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 400, lineHeight: 1.6 }} >
                                '.أدخل بريدك الإلكتروني المسجل أو معرّف العميل لتلقي رابط استعادة الحساب السري.'
                            </Typography>
                        </Box>
                    </Box>

                    <Box component="form" onSubmit={handleSubmit(sendcodeForm)}>
                        <Box sx={{ mb: 1, display: 'flex', gap: 1.5, alignItems: "center", justifyContent: 'space-between', flexShrink: 0 }} >
                            <Typography variant="caption"
                                sx={{ fontWeight: 600, fontSize: '12px', letterSpacing: 1.2, color: 'text.secondary', textTransform: 'uppercase', }}
                            >
                                EMAIL ADDRESS
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }} >
                                البريد الإلكتروني
                            </Typography>
                        </Box>

                        <TextField
                            {...register('email')}
                            fullWidth
                            type="email"
                            placeholder="name@domain.com"
                            variant="outlined"
                            error={Boolean(errors.email)}
                            helperText={errors.email?.message}
                            disabled={isSubmitting}
                            sx={pillInputSx}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <AlternateEmailIcon sx={{ color: 'text.primary', fontSize: 20 }} />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <VerifiedUserOutlinedIcon sx={{ color: 'text.secondary', fontSize: 18 }} />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        {serverErrors.length > 0 && (
                            <Box sx={{ mb: 2.5, p: 1.5, borderRadius: 2, backgroundColor: 'rgba(211, 47, 47, 0.08)', border: '1px solid rgba(211, 47, 47, 0.3)', }} >
                                {serverErrors.map((msg, idx) => (
                                    <Typography key={idx} variant="body2" color="error" sx={{ fontSize: '0.85rem' }} > • {msg} </Typography>
                                ))}
                            </Box>
                        )}

                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            disabled={isSubmitting}
                            endIcon={
                                !isSubmitting && (
                                    <ArrowForwardIcon className="arrow-icon" sx={{ transition: 'transform 0.3s ease' }} />
                                )
                            }
                            sx={{
                                height: 48, minHeight: 48, overflow: 'hidden', borderRadius: 999, fontWeight: 700,
                                py: 1.5, boxShadow: '0 10px 24px rgba(134, 225, 255, 0.35)',
                                letterSpacing: 1, textTransform: 'uppercase', mt: 3.5, color: 'secondary.dark',
                                backgroundSize: '200% 100%', backgroundPosition: '0% 0%',
                                backgroundImage: (theme) =>
                                    `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, ${theme.palette.primary.main} 50%, ${theme.palette.secondary.main} 100%)`,

                                transition: 'background-position 0.6s ease, box-shadow 0.3s ease, transform 0.2s ease',
                                '& > *': {
                                    transform: 'scale(0.8)',
                                    transformOrigin: 'center center',
                                },
                                '&:hover': {
                                    backgroundPosition: '100% 0%',
                                    boxShadow: '0 14px 32px rgba(208, 169, 254, 0.45)',

                                    '& .arrow-icon': {
                                        transform: 'translateX(5px)',
                                    },
                                    '&.Mui-disabled': {
                                        opacity: 0.85,
                                        color: 'secondary.dark',
                                        backgroundImage: (theme) =>
                                            `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, ${theme.palette.primary.main} 50%, ${theme.palette.secondary.main} 100%)`,
                                    },
                                },

                            }}
                        >
                            {isSubmitting ? (<Loader />) : (`SEND RECOVERY CODE • إرسال رمز الاستعادة`)}
                        </Button>
                    </Box>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}
                        sx={{ mt: 4, pt: 2.5, justifyContent: "space-between", alignItems: "center" }}
                    >
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '12px' }}>
                            {t('Remember password?')}{' '}
                            / {t('تتذكر كلمة المرور؟')}{' '}
                            <Link
                                component={RouterLink}
                                to="/auth"
                                underline="always"
                                sx={{
                                    fontWeight: 500, color: mode === 'light' ? 'primary.dark' : 'primary.main',
                                    '&:hover': {
                                        color: mode === 'light' ? 'secondary.dark' : 'secondary.main'
                                    },
                                }}
                            >
                                {t('Sign In')}
                            </Link>
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: "center", justifyContent: 'center', gap: 1, alignSelf: 'center' }}>
                            <Typography variant="body2" sx={{
                                color: mode === 'light' ? 'secondary.dark' : 'secondary.main', fontSize: '12px', '&:hover': {
                                    color: mode === 'light' ? 'primary.dark' : 'primary.main',
                                },
                            }}>
                                <SupportAgentOutlinedIcon sx={{
                                    fontSize: '14px', color: mode === 'light' ? 'secondary.dark' : 'secondary.main',
                                    '&:hover': {
                                        color: mode === 'light' ? 'primary.dark' : 'primary.main',
                                    },
                                }} />
                                Client Concierge / العناية بالعملاء
                            </Typography>
                        </Box>
                    </Stack>

                    <Stack direction="row" spacing={0.75} sx={{ mt: 5, justifyContent: "center", alignItems: "center" }} >
                        <LockOutlinedIcon sx={{ fontSize: 13, color: mode == 'light' ? 'primary.dark' : 'primary.main' }} />

                        <Typography variant="body2" sx={{ fontSize: '10px', letterSpacing: 1.1, color: 'text.secondary', }} >
                            256-BIT ENCRYPTED ATELIER VAULT PROTECTION • حماية مصرفية مشفرة
                        </Typography>
                    </Stack>
                </Box>

                <Box component="footer" sx={{ m: 2, display: 'flex', justifyContent: 'space-around' }} >
                    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: '10px' }}> © KASHOP MAISON. ALL RIGHTS RESERVED. </Typography>
                    <Stack direction="row" spacing={3}>
                        <Link
                            component={RouterLink}
                            variant="caption"
                            underline="none"
                            sx={{ fontSize: '10px', color: 'text.primary' }}
                        >
                            PRIVACY CONCIERGE
                        </Link>
                        <Link
                            component={RouterLink}
                            underline="none"
                            variant="caption"
                            sx={{ fontSize: '10px', color: 'text.primary' }}
                        >
                            CLIENT CARE
                        </Link>
                    </Stack>
                </Box>

            </Container >
        </Box >
    );
}