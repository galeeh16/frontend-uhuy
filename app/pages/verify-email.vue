<script setup>
import { useIntervalFn } from '@vueuse/core';

definePageMeta({
    layout: 'blank'
});

useHead({
    title: 'Verify Email - Uhuy'
});

// Deklarasikan variabel yang dibutuhkan
const isReady = ref(false);
const route = useRoute();
const { token, setAuth } = useAuth();

// Ambil URL verifikasi dari query params
const verifyUrl = computed(() => route.query.verify_url);

// Tambahkan state untuk angka hitung mundur
const countdown = ref(3);

// Siapkan interval function dari VueUse
const { pause, resume } = useIntervalFn(() => {
    countdown.value--;
    
    // Jika hitungan mencapai 0, hentikan interval dan redirect
    if (countdown.value <= 0) {
        pause(); 
        navigateTo('/login?verified=true');
    }
}, 1000, { immediate: false }); // immediate: false agar tidak langsung berjalan

// Pastikan state diubah menjadi true saat sudah di browser (client-side)
onMounted(async () => {
    isReady.value = true

    if (verifyUrl.value) {
        await handleVerification()
    }
});

const { data, error, status, execute } = useFetch(() => verifyUrl.value, {
    immediate: false,
    server: false,
    headers: {
        'Accept': 'application/json',
        // Hanya kirim header Authorization jika token benar-benar ada
        ...(token.value ? { 'Authorization': `Bearer ${token.value}` } : {})
    }
});

async function handleVerification() {
    try {
        await execute();

        // Jika sukses, kamu bisa redirect otomatis setelah beberapa detik
        if (!error.value) {
            // Skenario A: User memverifikasi di browser yang sama saat login
            if (token.value) {
                try {
                    const response = await $fetch(`${config.public.apiBase}/auth/me`, {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/json',
                            'Authorization': `Bearer ${token.value}`,
                        }
                    });
                    setAuth(response.data, token.value);
                } catch (err) {
                    console.error('Gagal update profile', err);
                }
            } 
            
            // Apapun skenarionya, jalankan hitung mundur untuk redirect
            resume(); 
        }
    } catch (err) {
        console.error('Verification failed:', err);
    }
}
</script>

<template>
    <div class="flex flex-col items-center justify-center min-h-screen p-4">
        <div v-if="isReady">
            <div v-if="status === 'pending'" class="text-center">
                <p>Sedang memproses verifikasi email Anda...</p>
            </div>

            <div v-else-if="error" class="text-center">
                <h1 class="text-red-500 font-bold text-xl">Verifikasi Gagal</h1>
                <p class="text-gray-600">{{ error.data?.message || 'Terjadi kesalahan saat memproses link.' }}</p>
            </div>

            <div v-else class="text-center">
                <h1 class="text-green-600 font-bold text-xl">Email Berhasil Diverifikasi!</h1>
                <p class="text-gray-600">Anda akan diarahkan ke halaman login dalam {{ countdown }} detik...</p>
            </div>
        </div>

        <div v-else>
            <p>Menyiapkan halaman...</p>
        </div>
    </div>
</template>