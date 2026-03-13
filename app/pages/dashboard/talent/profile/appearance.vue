<script setup>
import { useColorMode } from '@vueuse/core'

useHead({
    title: 'Appearance Setting - Uhuy'
});

const tabs = [
    { value: 'light', icon: 'solar:monitor-outline', label: 'Light' },
    { value: 'dark', icon: 'solar:moon-outline', label: 'Dark' },
    { value: 'system', icon: 'solar:monitor-outline', label: 'System' },
];

// useColorMode akan mengelola state tema dan menyimpannya di localStorage otomatis
// Nilai default-nya adalah 'auto' (System)
const mode = useColorMode({
  emitAuto: true, // Agar kita bisa membedakan antara 'auto' dan nilai aslinya
});

// Kita aliaskan ke 'appearance' agar sesuai dengan template kamu
const appearance = mode;

const langOptions = [
    { label: 'Indonesia', icon: 'twemoji:flag-indonesia', value: 'id' },
    { label: 'English', icon: 'twemoji:flag-england', value: 'en' },
];

const lang = ref('');
</script>

<template>
    <LayoutsSettingLayout>
        <h2 class="font-medium">Setting Appearance</h2>
        <p class="text-base-500 text-sm font-light">Update your account's appearance settings</p>

        <div class="grid grid-cols-12 mt-8">
            <div class="col-span-full md:col-span-6 lg:col-span-3 space-y-6">
                <ClientOnly>
                    <label class="text-sm font-medium leading-none text-base-700 inline-flex mb-1.5">
                        Choose Theme
                    </label>

                    <div
                        class="inline-flex gap-1 rounded-lg bg-base-100 p-1 dark:bg-base-800"
                    >
                        <button
                            type="button"
                            v-for="{ value, icon, label } in tabs"
                            :key="value"
                            @click="appearance = value"
                            :class="[
                                'flex items-center rounded-md px-3.5 py-1.5 transition-colors',
                                appearance === value
                                    ? 'bg-white shadow-xs dark:bg-base-700 dark:text-base-100'
                                    : 'text-base-500 hover:bg-base-200/70 hover:text-black dark:text-base-400 dark:hover:bg-base-700/60',
                            ]"
                        >
                            <Icon :name="icon" />
                            <span class="ml-1.5 text-sm">{{ label }}</span>
                        </button>
                    </div>

                    <!-- Languages -->
                    <div class="">
                        <FormSelect
                            v-model="lang"
                            :options="langOptions"
                            label="Choose Language"
                        >
    
                        </FormSelect>
                    </div>
                </ClientOnly>
            </div>
        </div>

        

    </LayoutsSettingLayout>
</template>