import { useState } from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { useTranslation } from 'react-i18next';

export default function WriteReviewModal({ open, onClose, productId, onSubmitReview, isSubmitting }) {
    const { t } = useTranslation();
    const [name, setName] = useState('');
    const [title, setTitle] = useState('');
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState('');

    const resetForm = () => { setName(''); setTitle(''); setRating(0); setReview(''); };
    const handleClose = () => {
        if (isSubmitting) return;
        resetForm();
        onClose();
    };

    const isValid = name.trim() !== '' && title.trim() !== '' && rating > 0 && review.trim() !== '';

    const handleSubmit = () => {
        if (!isValid || isSubmitting) return;
        onSubmitReview(
            { productId, userName: name, title, rating, comment: review },
            { onSuccess: () => { resetForm(); onClose(); } }
        );
    };

    return (
        <Modal open={open} onClose={handleClose} aria-labelledby="review-modal-title">
            <Box sx={{
                p: 4, width: 420, maxWidth: '92vw', position: 'absolute',
                top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                borderRadius: 3, boxShadow: 24, bgcolor: 'background.paper',
            }}>
                <IconButton onClick={handleClose} disabled={isSubmitting} size="small"
                    sx={{ position: 'absolute', top: 12, insetInlineEnd: 12, color: 'text.secondary' }}
                >
                    <CloseIcon fontSize="small" />
                </IconButton>

                <Typography id="review-modal-title" variant="h5" sx={{ fontWeight: 700, mb: 3, color: 'text.primary' }}> {t('Write a Review')} </Typography>

                <TextField
                    fullWidth
                    autoFocus
                    label={t('User Name')}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    sx={{ mb: 2.5 }}
                />

                <TextField
                    fullWidth
                    label={t('Review Title')}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    sx={{ mb: 2.5 }}
                />

                <Typography sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>{t('Rating')}</Typography>
                <Rating
                    value={rating}
                    onChange={(e, newValue) => setRating(newValue)}
                    icon={<StarIcon fontSize="inherit" sx={{ color: (theme) => theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark }} />}
                    emptyIcon={<StarBorderIcon fontSize="inherit" sx={{ color: 'text.secondary' }} />}
                    sx={{ mb: 2.5, fontSize: 34 }}
                />

                <TextField fullWidth placeholder={t('Your Review')} multiline
                    minRows={4} value={review} onChange={(e) => setReview(e.target.value)} sx={{ mb: 3 }} />

                <Button fullWidth variant="contained" disabled={!isValid || isSubmitting}
                    onClick={handleSubmit} sx={{ borderRadius: 5, py: 1.2, fontWeight: 700, letterSpacing: 1 }} >
                    {isSubmitting ? t('Submitting...') : t('Submit Review')}
                </Button>
            </Box>
        </Modal>
    );
}