import React from 'react';
import { Box, Stack, Grid, Typography, Chip, Table, TableHead, TableBody, TableRow, TableCell, Button, Link, useTheme, Container, } from '@mui/material';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';
import ContentCutOutlinedIcon from '@mui/icons-material/ContentCutOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import StraightenOutlinedIcon from '@mui/icons-material/StraightenOutlined';
import { useTranslation } from 'react-i18next';

export default function AtelierFitSilhouette() {
    const theme = useTheme();
    const { palette } = theme;
    const mode = palette.mode;
    const { t } = useTranslation();

    const sizeRows = [
        { size: 'XS (34)', bust: '80 - 84', waist: '62 - 66', hip: '88 - 92', length: '148', selected: false },
        { size: 'S (36)', bust: '84 - 88', waist: '66 - 70', hip: '92 - 96', length: '150', selected: true },
        { size: 'M (38)', bust: '88 - 92', waist: '70 - 74', hip: '96 - 100', length: '152', selected: false },
        { size: 'L (40)', bust: '92 - 96', waist: '74 - 78', hip: '100 - 104', length: '154', selected: false },
        { size: 'XL (42)', bust: '96 - 100', waist: '78 - 82', hip: '104 - 108', length: '156', selected: false },
    ];

    const tableHeaders = ['SIZE', 'BUST (CM)', 'WAIST (CM)', 'HIP (CM)', 'LENGTH (CM)',];
    const consultationFeatures = [
        { icon: VideocamOutlinedIcon, text: '30-minute private video fit appointment via Lumina Concierge', },
        { icon: ContentCutOutlinedIcon, text: 'Made-to-measure neckline & train length customization', },
    ];

    return (
        <Box component="section" sx={{ py: { xs: 6, md: 10 }, backgroundColor: 'background.default' }}>
            <Container maxWidth="lg">

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: { xs: 4, md: 6 }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'flex-end' } }} >
                    <Box>
                        <Chip label={t('ATELIER FIT & SILHOUETTE')} size="small" sx={{
                            bgcolor: mode === 'light' ? '#d1f0f7a0' : '#123138', color: 'primary.dark', fontWeight: 700, letterSpacing: 1.2, fontSize: '0.7rem', borderRadius: 1.5, mb: 1.5, py: 1.2
                        }}
                        />
                        <Typography variant="h4" sx={{ fontWeight: 500, color: 'text.primary' }}> {t('Bespoke Fit Consultation & Matrix')} </Typography>
                    </Box>

                    <Stack direction="row" spacing={1} alignItems="center">
                        <StraightenOutlinedIcon fontSize="xsmall" sx={{ color: 'primary.dark' }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                            {t('Model is 178 cm / 5\'10" wearing Size S')}
                        </Typography>
                    </Stack>
                </Stack>

                <Grid container spacing={4} alignItems="stretch">
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Box sx={{ height: '100%', backgroundColor: 'background.paper', borderRadius: 4, p: { xs: 3, md: 4 }, boxShadow: theme.shadows[2], display: 'flex', flexDirection: 'column', }} >
                            <Box sx={{ display: 'flex', gap: 2, mb: .5, alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: "space-between", flexDirection: { xs: 'column', sm: 'row' } }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                    {t('Precision Silhouette Matrix')}
                                </Typography>

                                <Box sx={{ display: 'flex', alignItems: "center", backgroundColor: 'background.default', borderRadius: 999, p: 0.5, }} >
                                    <Box sx={{ backgroundColor: 'primary.dark', color: 'primary.contrastText', fontWeight: 700, fontSize: '0.75rem', px: 2, py: 0.6, borderRadius: 999, }} > {t('CM')} </Box>
                                    <Box sx={{ color: 'primary.dark', fontWeight: 700, fontSize: '0.75rem', px: 2, py: 0.6, }} > {t('INCHES')} </Box>
                                </Box>
                            </Box>

                            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 3 }}> {t('All measurements calibrated for 40-momme organic silk drape')} </Typography>
                            <Box sx={{ overflowX: 'auto', flex: 1 }}>
                                <Table size="small" sx={{ minWidth: 480 }}>
                                    <TableHead>
                                        <TableRow>
                                            {tableHeaders.map((header) => (
                                                <TableCell
                                                    key={header}
                                                    sx={{ fontWeight: 700, fontSize: '0.75rem', color: 'text.secondary', border: 0, }}
                                                >
                                                    {t(header)}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {sizeRows.map((row) => (
                                            <TableRow
                                                key={row.size}
                                                sx={{
                                                    backgroundColor: row.selected ? 'background.default' : 'transparent',
                                                    '& td': { py: 1.75, borderBottom: `1px solid ${theme.palette.divider}`, },
                                                    '&:last-child td': { borderBottom: 0, },
                                                }}
                                            >
                                                <TableCell sx={{ fontWeight: 400, color: 'primary.dark' }}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Box variant='caption'>{row.size}</Box>
                                                        {row.selected && (
                                                            <Chip label={t('Selected')} size="xsmall"
                                                                sx={{ backgroundColor: 'primary.dark', color: 'primary.contrastText', fontWeight: 300, fontSize: '0.5rem', height: 22, }}
                                                            />
                                                        )}
                                                    </Stack>
                                                </TableCell>
                                                <TableCell sx={{ color: 'text.primary', fontWeight: 400 }}> {row.bust} </TableCell>
                                                <TableCell sx={{ color: 'text.primary', fontWeight: 400 }}> {row.waist} </TableCell>
                                                <TableCell sx={{ color: 'text.primary', fontWeight: 400 }}> {row.hip} </TableCell>
                                                <TableCell sx={{ color: 'text.primary', fontWeight: 400 }}> {row.length} </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </Box>

                            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, borderTop: `1px solid ${theme.palette.divider}`, justifyContent: "space-between", pt: 2, alignItems: { xs: 'flex-start', sm: 'center' }, mt: 3 }} >
                                <Box sx={{ display: 'flex', alignItems: "center", justifyContent: 'space-between', gap: 1 }}>
                                    <CheckCircleOutlineOutlinedIcon fontSize="xsmall" sx={{ color: 'primary.dark' }} />
                                    <Typography variant='caption' sx={{ color: 'text.secondary' }}> {t('Complimentary bespoke hem adjustment included on all orders')} </Typography>
                                </Box>
                                <Typography variant='caption' sx={{ fontWeight: 500, color: 'primary.dark' }} > {t('Download PDF Guide')} </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 5 }}>
                        <Box sx={{
                            background: mode === 'light'
                                ? 'linear-gradient(180deg, #faf7fe 0%, #f6effd 55%, #f5eafb 100%)'
                                : 'linear-gradient(180deg, #1f1a29 0%, #261d30 55%, #2b1e33 100%)',
                            p: { xs: 3, md: 4 }, boxShadow: theme.shadows[2], display: 'flex', flexDirection: 'column', borderRadius: 4, height: '100%',
                        }} >
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', mb: 2.5 }}>
                                <Chip label={t('Private Client Suite')} size="small"
                                    sx={{ backgroundColor: 'secondary.light', color: 'secondary.dark', fontWeight: 700, borderRadius: 999, px: 0.5, fontSize: '0.72rem' }} />
                                <AutoAwesomeOutlinedIcon fontSize="small" sx={{ color: 'secondary.dark' }} />
                            </Box>

                            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', mb: 1.5 }} > {t('Virtual Atelier Tailor & Styling Session')} </Typography>

                            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 3 }} >
                                {t('Unsure of your preferred silhouette or gala proportion? Reserve a 1-on-1 virtual styling consultation with our Senior Milanese Ateliers for exact bespoke drape recommendations.')}
                            </Typography>

                            <Stack spacing={1.75} sx={{ backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.05)', borderRadius: 3, p: 2.5, mb: 3, }} >
                                {consultationFeatures.map((feature, index) => {
                                    const IconComponent = feature.icon;
                                    return (
                                        <Stack key={index} direction="row" spacing={1.5} alignItems="center">
                                            <IconComponent fontSize="xsmall" sx={{ color: 'secondary.dark' }} />
                                            <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 300, }}> {t(feature.text)} </Typography>
                                        </Stack>
                                    );
                                })}
                            </Stack>
                            <Button fullWidth startIcon={<CalendarMonthOutlinedIcon />}
                                sx={{
                                    mt: 'auto', py: 1.5, borderRadius: 3, fontWeight: 500, fontSize: '0.875rem', textTransform: 'none', color: '#ffffff',
                                    background: 'linear-gradient(90deg, #c9a7eb 0%, #e5b8f4 100%)', boxShadow: 'none',
                                    '&:hover': {
                                        background: 'linear-gradient(90deg, #bc94e4 0%, #dca6ef 100%)', boxShadow: 'none',
                                    },
                                }}
                            >
                                {t('Book Virtual Styling Consultation')}
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}