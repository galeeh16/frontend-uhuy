import { useTimeAgo, useDateFormat } from '@vueuse/core';

export const useTimeDiffHuman = (dateString) => {
    return useTimeAgo(new Date(dateString));
}

export const useDateTime = (dateString) => {
    return useDateFormat(dateString, 'YYYY-MM-DD HH:mm:ss');
}

export const useBirthDate = (dateString) => {
    return useDateFormat(dateString, 'D MMMM YYYY');
}