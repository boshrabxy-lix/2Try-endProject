import React from 'react';
import { Box, Paper, Stack, TextField, Typography, Divider } from '@mui/material';
import useProfil from '../../hooks/useProfil';
import { useTranslation } from 'react-i18next';

export default function PUserInfo() {
    const { t } = useTranslation();
    const { data } = useProfil();
  const inputStyles = { '& .MuiOutlinedInput-root': { borderRadius: 2, backgroundColor: 'background.paper', }, };
 
  const fields = [
        { key: 'fullName', label: t('Full Name'), type: 'text', value: data?.fullName },
        { key: 'email', label:  t('User Email'), type: 'email', value: data?.email },
        { key: 'phoneNumber', label:  t('Phone Number'), type: 'text', value: data?.phoneNumber },
    ];
    return (
     <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3.5 }, border: '1px solid', borderColor: 'divider', borderRadius: 3, bgcolor: 'background.paper', }} >
            <Box sx={{ mb: 3.5 }}>
               <Typography variant="h4" sx={{fontWeight: 700 }}> {t('User Information')} </Typography>
               <Typography variant="body2" sx={{ mt: 0.5, color: "text.secondary" }}> {t('Customize your personal KASHOP profile')} </Typography>
            </Box>

            <Stack spacing={3} divider={<Divider />}>
                {fields.map(({ key, label, type, value }) => (
                    <Box key={key}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                         <Typography variant="caption" sx={{ whiteSpace: 'nowrap', color: "info.main" }} >
                                {t(label)}
                            </Typography>
                            <Box sx={{ flexGrow: 1, borderBottom: '1px solid', borderColor: 'divider' }} />
                        </Box>
                        <TextField
                          fullWidth disabled name={key}
                           type={type} value={value} sx={inputStyles}
                        />
                    </Box>
                ))}
            </Stack>
        </Paper>
    );
}