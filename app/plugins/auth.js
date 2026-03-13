export default defineNuxtPlugin(async (nuxtApp) => {
    const { user, token, logout } = useAuth();
    const runtimeConfig = useRuntimeConfig();
    const baseUrl = runtimeConfig.public.apiBase;

    // console.log('trigger plugins auth.js');

    // Jika ada token di cookie tapi state user masih kosong (saat refresh)
    if (token.value && !user.value) {
        try {
            // Ambil data profil terbaru dari backend
            const response = await $fetch(`${baseUrl}/auth/me`, {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${token.value}`
                }
            });

            // console.log(response)

            // Update state user secara global
            user.value = response.data;
        } catch (error) {
            if (error.response) {
                // Ambil status code dari error fetch
                const statusCode = error.response?.status || error.statusCode;

                console.error("Auth initialization error:", {
                    status: statusCode,
                    message: error?.message
                });

                // HANYA logout jika statusnya 401 (Token tidak valid/expired)
                if (statusCode === 401) {
                    console.warn('status codenya 401. panggil logout()');
                    logout();
                } else {
                    // Jika error 500 atau koneksi (0), jangan logout agar user
                    // tidak kehilangan session saat server hanya down sementara.
                    console.warn("Server error or network issue, session preserved.");
                }
            } else { // handle jika api mati / gadapet balikan
                throw createError({
                    statusCode: 500,
                    statusText: 'No response from server.',
                    message: 'No response from server.',
                    fatal: true // Wajib true agar merender error.vue
                })
            }
        }
    }
});