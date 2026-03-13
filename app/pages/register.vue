<script setup>
import { toTypedSchema } from '@vee-validate/valibot';
import { useForm } from 'vee-validate';
import { RegisterSchema } from '~/schemas/auth';

definePageMeta({
    layout: 'auth-split'
});
useHead({
    title: 'Register - Uhuy'
});

const loading = ref(false);

const { defineField, errors, handleSubmit, handleReset } = useForm({
    validationSchema: toTypedSchema(RegisterSchema),
    initialValues: {
        email: '',
        name: '',
        password: '',
        passwordConfirmation: '',
        terms: false
    }
});

const [email, emailAttrs] = defineField('email');
const [name, nameAttrs] = defineField('name');
const [password, passwordAttrs] = defineField('password');
const [passwordConfirmation, passwordConfirmationAttrs] = defineField('passwordConfirmation');
const [terms, termsAttrs] = defineField('terms');

const handleRegister = handleSubmit(async (inputValues) => {
    handleReset()
});
</script>


<template>
    <div>
        <NuxtLink to="/">
            <Logo />
        </NuxtLink>

        <div class="mb-4 sm:mb-4 mt-10">
            <h1 class="mb-2 font-semibold text-base-800 text-2xl text-title-sm sm:text-title-md">
                Register
            </h1>
        </div>
        <div>
            <form method="post" @submit="handleRegister">
                <div class="space-y-5">
                    <!-- Email -->
                    <div>
                        <FormInput
                            v-model="email"
                            v-bind="emailAttrs"
                            id="email"
                            name="email"
                            label="Email"
                            placeholder="Enter email address"
                            :error="errors.email"
                        /> 
                    </div>

                    <!-- Name -->
                    <div>
                        <FormInput
                            v-model="name"
                            v-bind="nameAttrs"
                            id="name"
                            name="name"
                            label="Full Name"
                            placeholder="Enter full name"
                            :error="errors.name"
                        /> 
                    </div>

                    <!-- Password -->
                    <div>
                        <div class="relative">
                            <FormInput 
                                v-model="password" 
                                v-bind="passwordAttrs"
                                label="Password"
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter password" 
                                autocomplete="off"
                                :error="errors.password"
                                :viewable="true"
                            />
                        </div>
                    </div>

                    <!-- Password Confirmation -->
                    <div>
                        <div class="relative">
                            <FormInput 
                                v-model="passwordConfirmation" 
                                v-bind="passwordConfirmationAttrs"
                                label="Password Confirmation"
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter password confirmation" 
                                autocomplete="off"
                                :error="errors.passwordConfirmation"
                                :viewable="true"
                            />
                        </div>
                    </div>

                    <!-- Accept Terms -->
                    <div class="flex items-center justify-between">
                        <FormCheckbox 
                            v-model="terms" 
                            v-bind="termsAttrs"
                            label="Accept Terms"
                            :error="errors.terms"
                        />
                    </div>

                    <!-- Button -->
                    <div>
                        <Button type="submit" class="w-full" :is-loading="loading">
                            Sign up
                        </Button>
                    </div>
                </div>
            </form>
            
            <div class="mt-5">
                <p class="text-sm text-center text-base-700 sm:text-start">
                    Already have account?
                    <NuxtLink to="/login" class="text-brand-600 font-medium hover:text-brand-600 hover:underline">Sign in</NuxtLink>
                </p>
            </div>
        </div>
    </div>
</template>