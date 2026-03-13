<script setup>
import { toTypedSchema } from '@vee-validate/valibot';
import { useForm } from 'vee-validate';
import { ForgotPassword } from '~/schemas/auth';

definePageMeta({
    layout: 'auth-split'
});
useHead({
    title: 'Forgot Password - Uhuy'
});

const { showToast } = useToastState();

const { errors, defineField, handleSubmit } = useForm({
    validationSchema: toTypedSchema(ForgotPassword),
    initialValues: {
        email: '',
    }
});

// Definisikan Field (Menggunakan defineField agar sinkron dengan FormInput)
const [email, emailAttrs] = defineField('email');

const loading = ref(false);
const errorMessage = ref('');

const handleForm = handleSubmit(async (values) => {
    loading.value = true;
    errorMessage.value = '';

    try {
        const response = await useApi('/auth/forgot-password/send-reset-link', {
            method: 'POST',
            body: values
        });

        showToast('Success', response.message, 'success', 10000);

        // Simpan ke state global dan cookie via useAuth
        // Pastikan response.user dan response.token sesuai dengan struktur API Anda
        // setAuth(response.user, response.token);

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
        <div class="mb-10 lg:mb-14 flex flex-col space-y-6 text-base-500">
            <NuxtLink to="/">
                <Logo />
            </NuxtLink>

            <p>No worries, we will send you reset instructions.</p>
        </div>

        <form method="post" @submit="handleForm">
            <!-- Email -->
            <div class="space-y-6">
                <FormInput
                    v-model="email"
                    v-bind="emailAttrs"
                    id="email"
                    name="email"
                    label="Email"
                    placeholder="email@example.com"
                    :error="errors.email"
                /> 

                <!-- Button -->
                <div>
                    <Button type="submit" class="w-full" :loading="loading">
                        Send
                    </Button>
                </div>
            </div>

        </form>

        <div class="mt-10 flex justify-center">
            <ButtonLink variant="outline" to="/login">
                <Icon name="ph:arrow-left" class="size-4!" />
                Back to login
            </ButtonLink>
        </div>
    </div>
</template>