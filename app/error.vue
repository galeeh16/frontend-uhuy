<script setup>
// Props 'error' otomatis dikirim oleh Nuxt ke file ini
const error = useError();

const handleError = () => clearError({ redirect: '/' });
</script>

<template>
    <div class="min-h-screen flex flex-col items-center justify-center bg-base-50 p-6 text-center">
        <h1 class="text-9xl font-black text-brand-600 mb-4">{{ error.statusCode }}</h1>
        <p class="text-2xl font-bold text-base-900 mb-2">Oops! Terjadi kesalahan.</p>
        <p class="text-base-500 mb-8">{{ error.message || error.statusText }}</p>
        
        <button 
            @click="handleError"
            class="cursor-pointer px-8 py-3 bg-brand-700 text-white rounded-xl font-bold shadow-lg hover:bg-brand-800 transition-all"
        >
            Kembali ke Beranda
        </button>
    </div>
</template>