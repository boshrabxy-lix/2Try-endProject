import { useMutation, useQueryClient } from '@tanstack/react-query';
import authAxiosInstance from './../api/authAxiosInstance';
import Swal from 'sweetalert2';

export default function useClearCart() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (cartItemId) => authAxiosInstance.delete(`/Carts/clear`),
        onSuccess: () => {
            queryClient.invalidateQueries(
                { queryKey: ['carts'] },
                 Swal.fire({
                    title: t('Cart Cleared Successfully'),
                    text: t('Cart Cleared Successfully'),
                    icon: 'success',
                    showCancelButton: true,
                    confirmButtonText: t('Okay')
                })
            )
        }
    })
}