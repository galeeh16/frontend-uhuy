<script setup>
const props = defineProps({
    to: {
        type: String,
        default: 'button'
    },
    variant: {
        type: String,
        default: 'primary' // primary, outline, ghost, secondary, danger
    },
    size: {
        type: String,
        default: 'md' // sm, md, lg, icon
    },
    loading: Boolean,
    disabled: Boolean,
    leftIcon: String,
    rightIcon: String
});

// Pemetaan Style berdasarkan Varian
const variants = {
    primary: 'bg-brand-700 text-white shadow-sm hover:bg-brand-800 focus-visible:ring-brand-500',
    'outline-primary': 'bg-white border border-brand-700 text-brand-700 shadow-sm hover:bg-brand-50 focus-visible:ring-brand-500',
    secondary: 'bg-base-100 text-base-900 border border-base-200 hover:bg-base-200 dark:bg-base-800 dark:text-base-100 dark:border-base-700 dark:hover:bg-base-700',
    outline: 'border border-base-300 bg-transparent hover:bg-base-100 text-base-700 dark:border-base-700 dark:text-base-300 dark:hover:bg-base-800',
    ghost: 'text-base-700 dark:text-base-300 hover:bg-base-100 dark:hover:bg-base-800',
    danger: 'bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500'
};

// Pemetaan Style berdasarkan Ukuran
const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 px-4 py-2 text-sm',
    lg: 'h-11 px-8 text-base',
    icon: 'h-10 w-10'
};

// const emit = defineEmits(['onClick']);
</script>

<template>
    <NuxtLink
        :to="to"
        :disabled="disabled || loading" 
        :class="[
            // Base Styles
            'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-200',
            'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',

            // Dynamic Styles
            variants[variant],
            sizes[size]
        ]"
    >
        <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg"
            fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
            </path>
        </svg>

        <slot v-else />
    </NuxtLink>
</template>