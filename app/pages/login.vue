<script setup>
import { toTypedSchema } from '@vee-validate/valibot';
import { useForm } from 'vee-validate';
import { LoginSchema } from '~/schemas/auth';

definePageMeta({
    layout: 'auth-split'
});
useHead({
    title: 'Login - Uhuy'
});

const { errors, defineField, handleSubmit } = useForm({
    validationSchema: toTypedSchema(LoginSchema),
    initialValues: {
        email: '',
        password: '',
        rememberMe: false
    }
});

// Definisikan Field (Menggunakan defineField agar sinkron dengan FormInput)
const [email, emailAttrs] = defineField('email');
const [password, passwordAttrs] = defineField('password');
const [rememberMe, rememberMeAttrs] = defineField('rememberMe');

const { setAuth, user, token } = useAuth(); // Ambil fungsi dari composable
const loading = ref(false);
const errorMessage = ref('');

const handleLogin = handleSubmit(async (values) => {
    loading.value = true;
    errorMessage.value = '';

    try {
        const response = await useApi('/auth/login', {
            method: 'POST',
            body: values
        });

        // Simpan ke state global dan cookie via useAuth
        // Pastikan response.user dan response.token sesuai dengan struktur API Anda
        setAuth(response.user, response.token);

        // console.log(token.value, user.value)

        // Redirect ke dashboard
        return navigateTo('/dashboard');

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

        <div class="mb-4 sm:mb-4 mt-10">
            <h1 class="mb-2 font-semibold text-base-800 text-2xl text-title-sm sm:text-title-md">
                Log in
            </h1>
            <p class="text-base-500">
                Log in kedalam aplikasi untuk memulai.
            </p>
        </div>
        <div>
            <!-- <div class="mb-5 h-11">
                <p v-if="errorMessage" class="p-3 text-sm text-red-600 bg-red-50 rounded-lg border border-red-100">
                    {{ errorMessage }}
                </p>
            </div> -->

            <form method="post" @submit="handleLogin">
                <div class="space-y-5">
                    <!-- Email -->
                    <div>
                        <FormInput
                            v-model="email"
                            v-bind="emailAttrs"
                            id="email"
                            name="email"
                            label="Email"
                            placeholder="email@example.com"
                            :error="errors.email"
                        /> 
                    </div>

                    <!-- Password -->
                    <div>
                        <div class="relative">
                            <FormInput 
                                v-model="password" 
                                v-bind="passwordAttrs"
                                type="password"
                                label="Password"
                                id="password"
                                name="password"
                                placeholder="Enter you password" 
                                autocomplete="off"
                                :error="errors.password"
                                viewable
                            />
                        </div>
                    </div>

                    <!-- Remember Me -->
                    <div class="flex items-center justify-between">
                        <FormCheckbox 
                            v-model="rememberMe" 
                            v-bind="rememberMeAttrs"
                            label="Remember Me"
                            :error="errors.rememberMe"
                        />

                        <NuxtLink to="/forgot-password" class="text-brand-600 hover:text-brand-700 text-sm font-medium hover:underline">Forgot password?</NuxtLink>
                    </div>

                    <!-- Button -->
                    <div>
                        <Button type="submit" class="w-full" :is-loading="loading">
                            Log In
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
