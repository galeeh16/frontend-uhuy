export const useApi = (path, requestOptions = {}) => {
    const config = useRuntimeConfig();
    const { token, logout } = useAuth();
    const { showToast } = useToastState(); // Ambil fungsi showToast

    return $fetch(path, {
        baseURL: config.public.apiBase,
        ...requestOptions,
        headers: {
        'Accept': 'application/json',
        ...requestOptions?.headers,
        // Otomatis masukkan token jika user sudah login
        ...(token.value ? { Authorization: `Bearer ${token.value}` } : {})
        },
        onResponseError: function({ response }) {
            // Logika 401: Logout
            if (response.status === 401) {
                logout(); // Hapus state dan lempar ke login
            }

            // Logika apa aja selain 401
            else {
                showToast(response._data?.message || 'Server sedang bermasalah.');
            }
        }
    });
};