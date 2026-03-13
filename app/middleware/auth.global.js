// middleware/auth.global.js
export default defineNuxtRouteMiddleware((to, from) => {
    const { token } = useAuth();
    const router = useRouter();

    // 1. Tentukan halaman publik
    const publicPages = ['/login', '/register', '/forgot-password', '/reset-password'];
    const isPublicPage = publicPages.includes(to.path) || to.path === '/';

    // 2. CEK VALIDITAS RUTE: Jika rute TIDAK ditemukan (404)
    // Biarkan Nuxt menangani rute ini (jangan di-redirect)
    if (!to.matched.length || (to.name && !router.hasRoute(to.name))) {
        return; 
    }

    // 3. PROTEKSI: Jika user BELUM login dan akses halaman privat
    if (!token.value && !isPublicPage) {
        return navigateTo('/login');
    }

    // 4. PENGALIHAN: Jika user SUDAH login akses halaman login/register
    if (token.value && publicPages.includes(to.path)) {
        return navigateTo('/dashboard');
    }
});