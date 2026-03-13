import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['reka-ui/nuxt', '@nuxt/icon', '@vee-validate/nuxt'],
    css: ['./assets/css/tailwind.css'],
    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
    build: {
        transpile: ['@vuepic/vue-datepicker']
    },
    app: {
        head: {
            script: [
                {
                innerHTML: `
                    (function() {
                    const theme = localStorage.getItem('vueuse-color-scheme') || 'auto';
                    const isDark = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                    if (isDark) document.documentElement.classList.add('dark');
                    })()
                `,
                type: 'text/javascript',
                },
            ],
        }
    },
    runtimeConfig: {
        public: {
            apiBase: process.env.NUXT_PUBLIC_API_BASE
        }
    }
})