export const useAuth = () => {
    const user = useState('auth_user', () => null);
    const token = useCookie('auth_token', {
        maxAge: 60 * 60 * 24 * 7, // 7 hari
        sameSite: 'lax',
        path: '/',
        // httpOnly: true
    });

    // Helper untuk mengecek apakah user sudah login
    const isAuthenticated = computed(() => !!token.value);

    // Mengecek status verifikasi email
    const isUnverified = computed(() => {
        return user.value && user.value.email_verified_at === null;
    });

    const setAuth = (userData, userToken) => {
        user.value = userData;
        token.value = userToken;
    };

    const logout = () => {
        user.value = null;
        token.value = null;
        
        // Menghapus state agar benar-benar bersih
        clearError(); 
        return navigateTo('/login');
    };

    return { 
        user, 
        token, 
        isAuthenticated,
        isUnverified,
        setAuth, 
        logout
    };
};