import React from 'react'
import i18n from '../i18next'
import axoisInstance from '../api/axiosInstance';
import { useMutation, useQueryClient } from '@tanstack/react-query'
import Swal from 'sweetalert2';
import { useTranslation } from 'react-i18next';


export default function useResetPass() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  return useMutation({
    mutationFn: async ({ code, email, newPassword }) => {
      return await axoisInstance.patch('auth/Account/resetpassword', {
        code, email, newPassword,
      });
    }, onSuccess: (data, variables) => {
      Swal.fire({
        icon: 'success',
        title: t('The Password Reset Successfully'),
        text: t('Go To Login Page'),
        confirmButtonText: t('Okay')
      })
      queryClient.invalidateQueries(
        { queryKey: ['ResetPass', i18n.language, variables.email, variables.newPassword, variables.code] }

      )
    }
  });
};