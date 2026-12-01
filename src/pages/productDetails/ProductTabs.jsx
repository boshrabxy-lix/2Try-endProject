import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tabs, Tab, Typography, Button, Chip, Grid, Rating, Divider, LinearProgress } from '@mui/material';
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import useAddReview from '../../hooks/useAddReview';
import WriteReviewModal from '../../components/writePreviewModal/WritePreviewModal';

export default function ProductTabs({ product }) {
    const { t, i18n } = useTranslation();
    const [activeTab, setActiveTab] = useState(0);
    const [reviewOpen, setReviewOpen] = useState(false);
    const { mutate: addReview, isPending: isAddingReview } = useAddReview();

    const reviews = product.reviews ?? [];
    const reviewsCount = reviews.length;
    const avgRating = reviewsCount ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviewsCount).toFixed(1) : '0.0';
    const breakdown = product.ratingBreakdown ?? [
        { label: 'Drape & Fit', value: 5.0 },
        { label: 'Silk Quality & Sheen', value: 4.9 },
        { label: 'Atelier Packaging', value: 5.0 },
    ];
    const FEATURES = [
        { icon: DiamondOutlinedIcon, title: 'Featherlight 40-Momme Silk', desc: 'Double-faced natural charmeuse weave offering an opulent, liquid-mercury sheen and skin biocompatibility.' },
        { icon: AutoAwesomeOutlinedIcon, title: 'Sculpted Bias Silhouette', desc: 'Masterfully cut on the 45-degree grain to hug the natural contours effortlessly without restriction.' },
        { icon: HandymanOutlinedIcon, title: '0.08mm French Micro-Stitch', desc: 'Hand-rolled seams calibrated by Milanese master tailors, completely invisible and anti-friction.' },
        { icon: TaskAltOutlinedIcon, title: 'Complimentary Atelier Fitting', desc: 'Personalized hem length, neckline adjustment, and silk ribbon monogramming included with every creation.' },
    ];

    const PILLARS = [
        { icon: EnergySavingsLeafOutlinedIcon, tone: 'primary', title: '100% Organic Peace Silk', desc: 'Zero-cruelty harvesting allowing silkworms to emerge naturally before spinning. Certified pure organic mulberry groves cultivated free of synthetic pesticides.', tag: 'Zero-Cruelty Sericulture' },
        { icon: WaterDropOutlinedIcon, tone: 'secondary', title: 'Lake Como Hydro Mills', desc: 'Woven in historical Lombardy mills hydro-powered by glacial alpine water. Operates on 100% renewable electricity with fully closed-loop circular water recycling.', tag: 'Net-Zero Hydro Weaving' },
        { icon: AllInclusiveIcon, tone: 'primary', title: 'Lifetime Archival Warranty', desc: 'Every garment is backed by complimentary annual biological steam refresh, seam restoration, and permanent NFC blockchain-verified authenticity provenance.', tag: 'Lifetime Preservation' },
    ];

    const EXTRAS = [
        { icon: GroupsOutlinedIcon, tone: 'secondary', title: 'Ethical Artisan Welfare & Living Wage', desc: 'Milanese master tailors and embroiderers receive over 140% of the regional fair living wage, full healthcare, and continuous apprenticeship funding.' },
        { icon: LockOutlinedIcon, tone: 'primary', title: 'Encrypted Digital NFC Passport', desc: 'A micro-chip embedded inside the inner hem unlocks verifiable proof of provenance, harvest date, master artisan signatures, and repair histories.' },
    ];

    return (
        <>
            <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', my: 5 }}>
                <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} variant="scrollable"
                    scrollButtons="auto" TabIndicatorProps={{
                        sx: { height: 3, borderRadius: 2, bgcolor: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark, },
                    }}
                    sx={{
                        minHeight: 48,
                        '& .MuiTab-root': {
                            textTransform: 'none', fontWeight: 500, fontSize: 18, color: 'text.primary', px: 0, mr: 5, pb: 2, minWidth: 'auto', minHeight: 48,
                            '&.Mui-selected, &:hover': {
                                color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                            },
                        },
                    }}
                >
                    <Tab
                        label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                <Typography variant='span'>{t('Description')}</Typography>
                                <Chip label="الوصف التحريري" size="small"
                                    sx={{
                                        height: 22, fontSize: 11, fontWeight: 600, bgcolor: (theme) => `${theme.palette.primary.main}50`,
                                        color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                    }}
                                />
                            </Box>
                        }
                    />
                    <Tab
                        label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                <Typography variant='span'>{`${t('Reviews')} (${reviewsCount})`}</Typography>
                                <Chip label="تقييمات العملاء" size="small"
                                    sx={{
                                        height: 22, fontSize: 11, fontWeight: 600, bgcolor: (theme) => `${theme.palette.secondary.main}50`,
                                        color: (theme) => theme.palette.mode === 'dark' ? theme.palette.secondary.main : theme.palette.secondary.dark,
                                    }}
                                />
                            </Box>
                        }
                    />
                    <Tab
                        label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                <Typography variant='span'>{t('Sustainability & Provenance')}</Typography>
                                <Chip label="الاستدامة والمصدر الأخلاقي" size="small"
                                    sx={{
                                        height: 22, fontSize: 11, fontWeight: 600, bgcolor: (theme) => `${theme.palette.primary.main}50`,
                                        color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                    }}
                                />
                            </Box>
                        }
                    />
                </Tabs>
            </Box>

            {activeTab === 0 && (
                <Grid container spacing={6} alignItems="flex-start">
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                            <Chip label={t('Artisanal Mastery')} size="small"
                                sx={{
                                    height: 24, fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', bgcolor: (theme) => `${theme.palette.primary.main}50`,
                                    color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                }}
                            />
                            <Typography sx={{ fontStyle: 'italic', fontSize: 12, color: 'text.secondary' }}> {t('Haute Joaillerie Edition')} </Typography>
                        </Box>

                        <Typography component="h2" sx={{ fontWeight: 500, fontSize: { xs: 24, md: 28 }, color: 'text.primary', mb: 2.2, lineHeight: 1.3 }}> {t('Sensorial Liquid Drape & Fluid Elegance')} </Typography>

                        <Typography sx={{ color: 'text.secondary', lineHeight: 1.9, fontSize: 14, mb: 4 }}> {product.description} </Typography>

                        <Grid container spacing={2}>
                            {FEATURES.map(({ icon: Icon, title, desc }) => (
                                <Grid key={title} size={{ xs: 12, sm: 6 }}>
                                    <Box sx={{ bgcolor: 'background.paper', borderRadius: '16px', p: 2.5, height: '100%', boxShadow: '0 4px 20px #0f3c5a14' }}>
                                        <Box
                                            sx={{
                                                display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.25,
                                                color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                            }}
                                        >
                                            <Icon sx={{ fontSize: 18 }} />
                                            <Typography sx={{ fontWeight: 700, fontSize: 13, color: 'text.primary' }}>{t(title)}</Typography>
                                        </Box>
                                        <Typography sx={{ fontSize: 11.5, color: 'text.secondary', lineHeight: 1.8 }}>{t(desc)}</Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 15px 35px #00000059' }}>
                            <Box component="img" src={product.image} alt="" sx={{ width: '100%', aspectRatio: '1 / 1.5', objectFit: 'cover', display: 'block' }} />
                            <Box sx={{
                                position: 'absolute', left: 20, right: 20, bottom: 20, px: 2.5, py: 1.75, borderRadius: '12px',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1,
                                bgcolor: '#ffffff18', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.27)',
                            }}>
                                <Typography sx={{ fontSize: 11, fontWeight: 700, color: 'primary.contrastText' }}>
                                    {t('Milano Atelier Hand-Sewn Certificate')}
                                </Typography>
                                <Typography sx={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1, color: 'primary.dark' }}>
                                    {t('NUMBERED SERIES #042')}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            )}

            {activeTab === 1 && (
                <Grid container spacing={5} sx={{ py: 2 }}>
                  
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Box sx={{ bgcolor: 'background.paper', borderRadius: '28px', p: 4, boxShadow: '0 4px 20px #0f3c5a14' }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography
                                    sx={{
                                        fontSize: 64, fontWeight: 700, lineHeight: 1.1,
                                        color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                    }}
                                >
                                    {avgRating}
                                </Typography>
                                <Rating
                                    value={Number(avgRating)}
                                    precision={0.1}
                                    readOnly
                                    sx={{
                                        my: 1.5, gap: 0.5,
                                        color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                    }}
                                />
                                <Typography sx={{ fontSize: 11.5, color: 'text.secondary', mb: 3.5 }}>
                                    {t('Based on')} {reviewsCount} {t('Verified Client Purchases')}
                                </Typography>
                            </Box>

                            {breakdown.map(({ label, value }) => (
                                <Box key={label} sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                                        <Typography sx={{ fontSize: 11.5, color: 'text.primary' }}>{t(label)}</Typography>
                                        <Typography
                                            sx={{
                                                fontSize: 11.5, fontWeight: 700,
                                                color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                            }}
                                        >
                                            {value.toFixed(1)} / 5.0
                                        </Typography>
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={(value / 5) * 100}
                                        sx={{
                                            height: 3, borderRadius: 2, bgcolor: 'divider',
                                            '& .MuiLinearProgress-bar': {
                                                borderRadius: 2,
                                                bgcolor: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                            },
                                        }}
                                    />
                                </Box>
                            ))}

                            <Button
                                onClick={() => setReviewOpen(true)}
                                fullWidth
                                variant="outlined"
                                sx={{
                                    mt: 3, py: 1.75, borderRadius: '16px', fontWeight: 700, textTransform: 'none',
                                    borderColor: 'primary.main', borderWidth: 2,
                                    color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                    '&:hover': { borderWidth: 2, borderColor: 'primary.main', bgcolor: 'background.default' },
                                }}
                            >
                                {t('Write a Review')}
                            </Button>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 8 }}>
                        {reviews.map((review, index) => {
                            const rawDate = review.createdAt ?? review.date;
                            const parsedDate = new Date(rawDate);
                            const isValidDate = !Number.isNaN(parsedDate.getTime());
                            const dateText = isValidDate
                                ? parsedDate.toLocaleDateString(i18n.language, { year: 'numeric', month: 'long', day: 'numeric' })
                                : rawDate;

                            return (
                                <Box
                                    key={review.id ?? index}
                                    sx={{ bgcolor: 'background.paper', borderRadius: '28px', p: { xs: 3, md: 4 }, mb: 3, boxShadow: '0 4px 20px #0f3c5a14' }}
                                >
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                            <Typography sx={{ fontWeight: 700, fontSize: 15, color: 'text.primary' }}>
                                                {review.userName ?? review.name}
                                            </Typography>
                                            {(review.verified ?? true) && (
                                                <Chip
                                                    label={t('Verified Collector')}
                                                    size="small"
                                                    sx={{
                                                        height: 20, fontSize: 10, fontWeight: 700,
                                                        bgcolor: (theme) => `${theme.palette.primary.main}50`,
                                                        color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                                    }}
                                                />
                                            )}
                                        </Box>
                                        <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>
                                            {dateText}{review.location ? ` • ${review.location}` : ''}
                                        </Typography>
                                    </Box>

                                    <Rating
                                        value={review.rating}
                                        readOnly
                                        size="small"
                                        sx={{
                                            mb: 1.5, gap: 0.5,
                                            color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                                        }}
                                    />

                                    {review.title && (
                                        <Typography sx={{ fontWeight: 700, fontSize: 14, color: 'text.primary', mb: 0.5 }}>
                                            {review.title}
                                        </Typography>
                                    )}

                                    <Typography sx={{ fontSize: 13, color: 'text.secondary', lineHeight: 1.9 }}>
                                        “{review.comment}”
                                    </Typography>

                                    {review.tags?.length > 0 && (
                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2.5 }}>
                                            {review.tags.map((tag, i) => {
                                                const tone = i % 2 === 0 ? 'primary' : 'secondary';
                                                return (
                                                    <Chip
                                                        key={tag}
                                                        label={tag}
                                                        size="small"
                                                        sx={{
                                                            height: 26, fontSize: 11, fontWeight: 500,
                                                            bgcolor: (theme) => `${theme.palette[tone].main}50`,
                                                            color: (theme) => theme.palette.mode === 'dark' ? theme.palette[tone].main : theme.palette[tone].dark,
                                                        }}
                                                    />
                                                );
                                            })}
                                        </Box>
                                    )}
                                </Box>
                            );
                        })}
                    </Grid>
                </Grid>
            )}

            {activeTab === 2 && (
                <Box sx={{ bgcolor: 'background.paper', borderRadius: '32px', p: { xs: 3, md: 6 }, boxShadow: '0 4px 20px #0f3c5a14' }}>
                    <Chip label={t('Conscious Haute Couture')} size="small"
                        sx={{
                            height: 24, fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', bgcolor: (theme) => `${theme.palette.primary.main}50`,
                            color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
                        }}
                    />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mt: 3 }}>
                        <Box>
                            <Typography component="h2" sx={{ fontWeight: 500, fontSize: { xs: 24, md: 30 }, color: 'text.primary' }}> {t('Sustainability & Ethical Provenance')} </Typography>
                            <Typography
                                sx={{ fontSize: 12, mt: 0.5, color: (theme) => theme.palette.mode === 'dark' ? theme.palette.secondary.main : theme.palette.secondary.dark, }}
                            >
                                الاستدامة والالتزام الأخلاقي بصناعة الحرير الفاخر
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark, }} >
                            <VerifiedOutlinedIcon sx={{ fontSize: 14 }} />
                            <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>{t('100% GOTS & Cruelty-Free Certified')}</Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 4 }} />

                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        {PILLARS.map(({ icon: Icon, tone, title, desc, tag }) => (
                            <Grid key={title} size={{ xs: 12, md: 4 }}>
                                <Box sx={{ bgcolor: 'background.default', borderRadius: '20px', p: 3.5, height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <Box sx={{
                                        width: 48, height: 48, flexShrink: 0, borderRadius: '14px', display: 'grid', placeItems: 'center', bgcolor: (theme) => `${theme.palette[tone].main}50`,
                                        color: (theme) => theme.palette.mode === 'dark' ? theme.palette[tone].main : theme.palette[tone].dark,
                                    }}>
                                        <Icon sx={{ fontSize: 22 }} />
                                    </Box>
                                    <Typography sx={{ fontWeight: 700, fontSize: 15, color: 'text.primary', mt: 3, mb: 1.5 }}>{t(title)}</Typography>
                                    <Typography sx={{ fontSize: 12, color: 'text.secondary', lineHeight: 1.9, flexGrow: 1 }}>{t(desc)}</Typography>
                                    <Divider sx={{ my: 2.5 }} />
                                    <Box
                                        sx={{
                                            display: 'flex', alignItems: 'center', gap: 0.75,
                                            color: (theme) => theme.palette.mode === 'dark' ? theme.palette[tone].main : theme.palette[tone].dark,
                                        }}
                                    >
                                        <CheckCircleOutlineIcon sx={{ fontSize: 15 }} />
                                        <Typography sx={{ fontSize: 11.5, fontWeight: 700 }}>{t(tag)}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>

                    <Grid container spacing={3}>
                        {EXTRAS.map(({ icon: Icon, tone, title, desc }) => (
                            <Grid key={title} size={{ xs: 12, md: 6 }}>
                                <Box sx={{ display: 'flex', gap: 2.5, p: 3, borderRadius: '16px', border: '1px solid', borderColor: 'divider', height: '100%' }}>
                                    <Box sx={{
                                        bgcolor: (theme) => `${theme.palette[tone].main}50`, width: 52, height: 52, flexShrink: 0, borderRadius: '14px', display: 'grid', placeItems: 'center',
                                        color: (theme) => theme.palette.mode === 'dark' ? theme.palette[tone].main : theme.palette[tone].dark,
                                    }}>
                                        <Icon sx={{ fontSize: 23 }} />
                                    </Box>
                                    <Box>
                                        <Typography sx={{ fontWeight: 700, fontSize: 14, color: 'text.primary', mb: 0.75 }}>{t(title)}</Typography>
                                        <Typography sx={{ fontSize: 12, color: 'text.secondary', lineHeight: 1.8 }}>{t(desc)}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}

            <WriteReviewModal open={reviewOpen} onClose={() => setReviewOpen(false)}
                productId={product.id} onSubmitReview={addReview} isSubmitting={isAddingReview} />
        </>
    );
}