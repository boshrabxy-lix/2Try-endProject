import { useMutation, useQueryClient } from '@tanstack/react-query'
import authAxiosInstance from './../api/authAxiosInstance'
import Swal from 'sweetalert2';
import { useTranslation } from 'react-i18next';

export default function useAddToCart() {
  const queryClient = useQueryClient();
const {t}= useTranslation();

  return useMutation({
    mutationFn: async (values) => {
      return await authAxiosInstance.post('/Carts', {
        ProductId: values.productId,
        Count: values.count
      });
    }, onSuccess: () => {
      Swal.fire({
        icon: 'success',
        title: t('The Products Added To Cart Successfully'),
        text: t('Added Successfully'),
        confirmButtonText: t('Okay')
      })

      queryClient.invalidateQueries(
        { queryKey: ['carts'] }
      )
    }
  });
}