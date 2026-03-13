export const useFetchApi = (path, options = {}) => {
    const config = useRuntimeConfig();
    const { token, logout } = useAuth();

    return useFetch(path, {
        // 1. Ambil base URL dari config
        baseURL: config.public.apiBase,

        // 2. Gabungkan options (method, body, query, dll)
        ...options,

        // 3. Interceptor Request: Pasang Token
        onRequest({ options: reqOptions }) {
            // Gunakan Headers instance agar lebih konsisten
            const headers = new Headers(reqOptions.headers);

            headers.set('Accept', 'application/json');
            
            if (token.value) {
                headers.set('Authorization', `Bearer ${token.value}`);
            }

            // Timpa kembali headers-nya
            reqOptions.headers = Object.fromEntries(headers.entries());
        },

        // 4. Interceptor Response: Handle Error 401
        onResponseError({ response }) {
            if (response.status === 401) {
                logout(); // Hapus state & redirect ke login

                // Melempar error agar proses fetch berhenti
                throw createError({
                    status: 401,
                    message: 'Sesi anda telah berakhir',
                });
            } else if (response.status >= 500) {
                throw createError({
                    status: response.status || 500,
                    // message: response.message || 'Internal Server Error',
                    message: 'Internal Server Error',
                });
            }
        }
    });
};