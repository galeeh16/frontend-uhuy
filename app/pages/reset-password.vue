<script setup>
import { toTypedSchema } from '@vee-validate/valibot';
import { useForm } from 'vee-validate';
import { ResetPassword } from '~/schemas/auth';

definePageMeta({
    layout: 'auth-split'
});

useHead({
    title: 'Reset Password - Uhuy'
});

// 1. Inisialisasi useRoute untuk membaca URL
const route = useRoute();
const tokenFromUrl = route.query.token;
const emailFromUrl = route.query.email;

const loading = ref(false);
const errorMessage = ref('');
const isInvalidLink = ref(false);

// 2. Validasi dini jika token atau email tidak ada di URL
onMounted(() => {
    if (!tokenFromUrl || !emailFromUrl) {
        isInvalidLink.value = true;
        errorMessage.value = 'Link reset password tidak valid atau tidak lengkap.';
    }
});

const { errors, defineField, handleSubmit } = useForm({
    validationSchema: toTypedSchema(ResetPassword),
    initialValues: {
        email: '',
        password: '',
        rememberMe: false
    }
});

// Definisikan Field (Menggunakan defineField agar sinkron dengan FormInput)
const [password, passwordAttrs] = defineField('password');
const [passwordConfirmation, passwordConfirmationAttrs] = defineField('passwordConfirmation');

const { setAuth, user, token } = useAuth(); // Ambil fungsi dari composable
const { showToast } = useToastState();

const handleResetPassword = handleSubmit(async (values) => {
    // Cegah submit jika link tidak valid
    if (isInvalidLink.value) return;

    loading.value = true;
    errorMessage.value = '';

    console.log('token', tokenFromUrl);
    console.log('email', emailFromUrl);

    const payload = {
        token: tokenFromUrl,
        email: emailFromUrl,
        password: values.password,
        password_confirmation: values.passwordConfirmation 
    };

    try {
        const response = await useApi('/auth/forgot-password/reset-password', {
            method: 'POST',
            body: payload
        });

        // Simpan ke state global dan cookie via useAuth
        // Pastikan response.user dan response.token sesuai dengan struktur API Anda
        // setAuth(response.user, response.token);

       showToast('Success', response.message, 'success', 10000);

        // Redirect ke dashboard
        // return navigateTo('/dashboard');

    } catch (err) {
        errorMessage.value = err.data?.message || 'Email atau password salah.';
    } finally {
        loading.value = false;
    }
});

</script>

<template>
    <div>
        <NuxtLink to="/">
            <Logo />
        </NuxtLink>

        <div class="mb-4 sm:mb-4 mt-10 lg:mb-10">
            <p class="text-base-500">Reset password with new password.</p>
        </div>
        <div>

            <form method="post" @submit="handleResetPassword">
                <div class="space-y-5">
                    <!-- New Password -->
                    <div>
                        <div class="relative">
                            <FormInput 
                                v-model="password" 
                                v-bind="passwordAttrs"
                                label="New Password"
                                id="password"
                                name="password"
                                placeholder="Enter password" 
                                autocomplete="off"
                                :error="errors.password"
                            />
                        </div>
                    </div>

                   <!-- Password Confirmation -->
                    <div>
                        <div class="relative">
                            <FormInput 
                                v-model="passwordConfirmation" 
                                v-bind="passwordConfirmationAttrs"
                                label="Confirm New Password"
                                id="passwordConfirmation"
                                name="passwordConfirmation"
                                placeholder="Confirm password" 
                                autocomplete="off"
                                :error="errors.passwordConfirmation"
                            />
                        </div>
                    </div>

                    <!-- Button -->
                    <div>
                        <Button type="submit" class="w-full" :loading="loading">
                            Reset Password
                        </Button>
                    </div>
                </div>
            </form>
            
            <div class="mt-5">
                <p class="text-sm text-center text-base-700 sm:text-start">
                    Do not have an account?
                    <NuxtLink to="/register" class="text-brand-600 font-medium hover:text-brand-600 hover:underline">Create akun</NuxtLink>
                </p>
            </div>
        </div>
    </div>
</template>
