import { useQuery } from '@tanstack/react-query';
import React from 'react';
import i18n from '../i18next';
import axoisInstance from '../api/axiosInstance';

export default function useHome() {
    const HomeFunctions = async () => {
        const response = await axoisInstance.get(`/Home`);
        return response.data;
    }
    const query = useQuery({
        queryKey: ['Home',  i18n.language ],
        queryFn: HomeFunctions,
        staleTime: 1000 * 60 * 5,
    })
    return query;
}