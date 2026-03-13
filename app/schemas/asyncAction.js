import { debounce } from 'lodash-es';

// 1. Fungsi internal untuk hit API
const verifyEmail = async (value) => {
    if (!value) return true; // Biarkan validator sinkron yang menangani pesan "required"

    try {
        // Sesuaikan URL API dengan endpoint kamu
        const data = await useApi('/check-email', { 
            method: 'POST',
            body: { email: value } 
        });
        return data.available;
    } catch (err) {
        throw new Error('Gagal verifikasi email ke server');
    }
};

// 2. Buat versi debounced-nya
// Kita simpan di luar agar instance debounce tetap sama (tidak terbuat ulang tiap render)
export const debouncedEmailChecker = debounce(async (value, resolve) => {
    const result = await verifyEmail(value);
    resolve(result);
}, 500);

// 3. Fungsi utama yang akan dipakai di vee-validate
export const validateEmailAsync = (value) => {
    return new Promise((resolve) => {
        debouncedEmailChecker(value, resolve);
    });
};