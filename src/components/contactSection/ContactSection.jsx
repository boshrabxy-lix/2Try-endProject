import React, { useState } from 'react';
import { Box, Grid, Paper, Typography, TextField, MenuItem, Button, Accordion, AccordionSummary, useTheme, AccordionDetails, IconButton, Stack, } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { useTranslation } from 'react-i18next';

export default function ContactSection() {
    const theme = useTheme();
    const mode = theme.palette.mode;
    const { t } = useTranslation();
    const [expanded, setExpanded] = useState(false);
    const ImageURL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpzH41o0FWUEIYtKZdQ95NQOOrLYr0Q_LkI1qPYJStnqv1erzuPeKPzda5NAP278dDBB5xSO8Plh0KLOuGYXcXF-PmZ5ynqL5IQDF3eAo0NdMakk1qDxDDacqlmrly47r50peFzGtckZV4hcJMwIdxxiEX-q8UJ9vcGxowa8hFZsuoilsWKLc_5HYACYCrO2TNEGTRBnxT-xVmqRxClGCSyPHHKgEesAoc2h5FJeQZMF0t3CJKE8NyRhLnsckyLeAySEQrolVHSA';

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        subject: 'Bespoke Inquiries',
        message: '',
    });

    const handleAccordionChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const inputStyles = {
        '& .MuiOutlinedInput-root': {
            borderRadius: '14px',
            bgcolor: 'background.paper',
            color: 'text.primary',
            fontSize: '0.95rem',
            '& fieldset': {
                borderColor: 'secondary.main',
                borderWidth: '1px',
            },
            '&:hover fieldset': {
                borderColor: 'secondary.main',
            },
            '&.Mui-focused fieldset': {
                borderColor: 'primary.dark',
                borderWidth: '1.5px',
            },
        },
        '& .MuiInputBase-input': {
            py: 1.5,
            px: 2,
        },
        '& .MuiInputBase-input::placeholder': {
            color: 'text.secondary',
            opacity: 1,
        },
    };

    const commonInquiries = [
        {
            id: 'panel1', question: t('Bespoke Lead Times'),
            answer: t('Custom creations typically require 4 to 8 weeks from final design approval to completion, depending on stone sourcing and craftsmanship complexity.'),
        },
        {
            id: 'panel2', question: t('International Shipping Luxe'),
            answer: t('We provide fully insured, complimentary white-glove courier delivery to over 40 countries worldwide with real-time concierge tracking.'),
        },
        {
            id: 'panel3', question: t('Our Sustainability Pledge'),
            answer: t('Every piece is crafted using 100% ethically sourced gemstones and recycled precious metals in accordance with international sustainability standards.'),
        },
    ];

    return (
        <Box sx={{ py: { xs: 4, md: 8 }, display: 'flex', alignItems: 'center' }}>
            <Box sx={{ width: '100%' }}>

                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Paper
                            elevation={0}
                            component="form"
                            sx={{
                                p: { xs: 3, sm: 4, md: 5 }, borderRadius: 5, bgcolor: mode === 'light' ? '#FFF' : '#000', height: '100%', display: 'flex',
                                flexDirection: 'column', justifyContent: 'center', border: '1px solid', borderColor: 'background.paper',
                            }}
                        >
                            <Typography variant="h4" sx={{
                                fontWeight: 600, color: mode === "light" ? "primary.dark" : "primary.main",
                                mb: 4, fontSize: { xs: '1.75rem', md: '2rem' },
                            }} > {t('Send a Request')} </Typography>

                            <Grid container spacing={2.5}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, mb: 1 }} > {t('Full Name')} </Typography>
                                    <TextField
                                        fullWidth
                                        name="fullName"
                                        value={formData.fullName}
                                        placeholder={t("e.g. Julian Vane")}
                                        variant="outlined"
                                        size="small"
                                        sx={inputStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, mb: 1 }} > {t('Email Address')} </Typography>
                                    <TextField
                                        fullWidth
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        placeholder="julian@luxury.com"
                                        variant="outlined"
                                        size="small"
                                        sx={inputStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, mb: 1 }} > {t('Subject')}
                                    </Typography>
                                    <TextField
                                        select
                                        fullWidth
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        variant="outlined"
                                        size="small"
                                        sx={inputStyles}
                                    >
                                        <MenuItem value="Bespoke Inquiries"> {t('Bespoke Inquiries')}</MenuItem>
                                        <MenuItem value="Private Appointment"> {t('Private Appointment')}</MenuItem>
                                        <MenuItem value="After-Sales Care"> {t('After-Sales Care')}</MenuItem>
                                        <MenuItem value="Press & Partnerships" > {t('Press & Partnerships')} </MenuItem>
                                    </TextField>
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, mb: 1 }} > {t('Message')} </Typography>
                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={5}
                                        name="message"
                                        value={formData.message}
                                        placeholder={t("How may we assist you today?")}
                                        variant="outlined"
                                        sx={inputStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }} sx={{ mt: 1 }}>
                                    <Button fullWidth variant="contained" disableElevation
                                        sx={{
                                            py: 1.8, borderRadius: 10, bgcolor: 'secondary.main', color: 'secondary.contrastText', fontWeight: 600,
                                            fontSize: '1rem', textTransform: 'none',
                                            '&:hover': {
                                                bgcolor: 'secondary.dark',
                                            },
                                        }}
                                    >
                                        {t('Dispatch Inquiry')}
                                    </Button>
                                </Grid>
                            </Grid>
                        </Paper>
                    </Grid>

                    <Grid size={{ xs: 12, md: 5 }}>
                        <Stack spacing={3} sx={{ height: '100%' }}>
                            <Paper elevation={0} sx={{ p: { xs: 3, sm: 4 }, borderRadius: 5, backgroundColor: 'background.default', border: '1px solid', borderColor: 'background.default', }} >
                                <Typography variant="h5" sx={{ fontWeight: 600, color: mode === "light" ? "primary.dark" : "primary.main", mb: 2.5 }} > {t('Common Inquiries')} </Typography>
                                <Box>
                                    {commonInquiries.map((item, index) => (
                                        <Accordion
                                            key={item.id}
                                            expanded={expanded === item.id}
                                            onChange={handleAccordionChange(item.id)}
                                            elevation={0}
                                            disableGutters
                                            sx={{
                                                bgcolor: 'transparent', borderColor: 'background.default',
                                                '&:before': { display: 'none' },
                                            }}
                                        >
                                            <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'primary.main' }} />} sx={{ px: 0, py: 1 }} >
                                                <Typography sx={{ color: 'text.primary', fontWeight: 500, fontSize: '0.95rem', }} >
                                                    {item.question}
                                                </Typography>
                                            </AccordionSummary>
                                            <AccordionDetails sx={{ px: 0, pt: 0, pb: 2 }}>
                                                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }} > {item.answer} </Typography>
                                            </AccordionDetails>
                                        </Accordion>
                                    ))}
                                </Box>
                            </Paper>

                            <Box
                                sx={{
                                    position: 'relative', borderRadius: 5, overflow: 'hidden', minHeight: 260, flexGrow: 1, display: 'flex',
                                    transition: 'transform 0.35s ease, box-shadow 0.35s ease', alignItems: 'flex-end', bgcolor: 'primary.dark', cursor: 'pointer',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0px 16px 36px rgba(0, 95, 115, 0.25)',
                                    },
                                    '&:hover .atelier-bg': {
                                        transform: 'scale(1.06)',
                                    },
                                    '&:hover .atelier-text': {
                                        transform: 'translateY(-4px)',
                                    },
                                }}
                            >
                                <Box
                                    className="atelier-bg"
                                    sx={{
                                        position: 'absolute', inset: 0, backgroundImage: `url("${ImageURL}")`,
                                        backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.7) saturate(0.85)',
                                        transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                                    }}
                                />

                                <Box
                                    sx={{
                                        position: 'absolute', pointerEvents: 'none', inset: 0,
                                        background: 'linear-gradient(to top, rgba(0, 96, 115, 0.4) 0%, rgba(0, 96, 115, 0.34) 55%, rgba(0, 96, 115, 0.63) 100%)',

                                    }}
                                />

                                <IconButton
                                    aria-label="locations"
                                    sx={{
                                        position: 'absolute', top: 16, right: 16, zIndex: 2,
                                        bgcolor: 'background.paper', color: 'primary.dark', transition: 'transform 0.25s ease, background-color 0.25s ease',
                                        '&:hover': {
                                            bgcolor: 'primary.main',
                                            color: 'primary.dark',
                                            transform: 'scale(1.08)',
                                        },
                                    }}
                                >
                                    <LocationOnOutlinedIcon fontSize="small" />
                                </IconButton>

                                <Box
                                    className="atelier-text"
                                    sx={{ position: 'relative', p: 3, zIndex: 2, transition: 'transform 0.35s ease', }}
                                >
                                    <Typography variant="h5" sx={{ color: 'primary.contrastText', fontWeight: 700, letterSpacing: '0.01em', mb: 0.5, }} >
                                        {t('Flagship Ateliers')}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'primary.contrastText', letterSpacing: '0.04em', fontWeight: 400, }} >
                                        {t('London • Paris • Milan • Tokyo')}
                                    </Typography>
                                </Box>

                            </Box>
                        </Stack>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
}