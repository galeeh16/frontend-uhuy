export const useToastState = () => {
    // State utama berupa array untuk menampung banyak toast sekaligus
    const toasts = useState('global-toasts', () => []);

    const showToast = (title, message, type = 'error', duration = 3000) => {
        const id = Date.now(); // ID unik untuk identitas
        
        const newToast = {
            id,
            title,
            message,
            type,
            duration
        };

        // Tambahkan ke array
        toasts.value.push(newToast);

        // Otomatis hapus setelah durasi (untuk sinkronisasi state Nuxt)
        setTimeout(() => {
            removeToast(id);
        }, duration + 500); // Beri buffer sedikit untuk animasi out
    };

    const removeToast = (id) => {
        toasts.value = toasts.value.filter(t => t.id !== id);
    };

    return {
        toasts,
        showToast,
        removeToast
    };
};