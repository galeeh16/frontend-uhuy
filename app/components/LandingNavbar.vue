<script setup>
const isScrolled = ref(false);
const sentinel = ref(null);
const { isAuthenticated, isUnverified } = useAuth();

// Data menu Anda
const navLinks = [{
        name: 'About Us',
        href: '#'
    },
    {
        name: 'Blogs',
        href: '#'
    },
    {
        name: 'Portfolio',
        href: '#',
        badge: 'New'
    },
    {
        name: 'Dashboard',
        href: '#'
    },
    {
        name: 'Pricing',
        href: '#'
    },
    {
        name: 'Contact',
        href: '#'
    },
];

onMounted(() => {
    // Menggunakan Intersection Observer API
    const observer = new IntersectionObserver((entries) => {
        // entry[0].isIntersecting akan bernilai false ketika sentinel keluar dari viewport
        isScrolled.value = !entries[0].isIntersecting
    }, {
        threshold: 0,
        rootMargin: '0px'
    })

    if (sentinel.value) {
        observer.observe(sentinel.value)
    }
});

const { showToast } = useToastState()

const resendEmail = async () => {
    try {
        const response = await useApi('/auth/email/verification-notification', {
            method: 'POST',
        });
        
        showToast('Success', 'Verify link sent. Please open your email', 'success', 5000);

    } catch (error) {
        console.error(error);
    }
}
</script>

<template>
    <div
        v-if="isAuthenticated && isUnverified"
        class="bg-brand-primary py-2.5 text-center text-sm text-white flex items-center justify-center gap-2 relative z-60">
        <span class="font-medium">Verify your email address.</span>
        <span @click="resendEmail" class="cursor-pointer bg-brand-accent hover:bg-brand-accent/80 text-brand-primary px-2 py-0.5 rounded-full text-[11px] font-brand-950 font-semibold">Resend Email</span>
    </div>

    <div ref="sentinel" class="w-full h-px invisible absolute top-11"></div>

    <nav
        :class="[
            'sticky top-0 z-50 w-full transition-all duration-300 ease-in-out',
            isScrolled ?
            'bg-white/70 backdrop-blur-md shadow-sm py-4 border-b border-base-100' :
            'py-4 bg-white'
        ]">
        <div class="container mx-auto px-4 flex items-center justify-between">

            <NuxtLink to="/">
                <Logo />
            </NuxtLink>

            <div class="hidden lg:flex items-center gap-8">
                <template v-for="link in navLinks" :key="link.name">
                    <a :href="link.href"
                        class="text-sm font-semibold text-gray-600 hover:text-brand-primary transition-colors flex items-center gap-1.5">
                        {{ link . name }}
                        <span v-if="link.badge"
                            class="bg-brand-accent/40 text-[10px] px-1.5 py-0.5 rounded text-brand-700 font-black uppercase">
                            {{ link . badge }}
                        </span>
                    </a>
                </template>
            </div>

            <div 
                v-if="isAuthenticated"
                class="flex items-center gap-3" 
            >
                <NuxtLink
                    to="/dashboard"
                    class="bg-brand-primary text-white px-4.5 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-800 transition-all shadow-md shadow-brand-primary/10">
                    Dashboard
                </NuxtLink>  
            </div>
            <div 
                v-else 
                class="flex items-center gap-3"
            >
                <NuxtLink
                    to="/login"
                    class="bg-brand-primary text-white px-4.5 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-800 transition-all shadow-md shadow-brand-primary/10">
                    Log In
                </NuxtLink>
                <NuxtLink
                    to="/register"
                    class="bg-white text-brand-700 border border-brand-700 px-4.5 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-100/70 transition-all shadow-md shadow-brand-primary/10">
                    Register
                </NuxtLink>
            </div>
        </div>
    </nav>
</template>
