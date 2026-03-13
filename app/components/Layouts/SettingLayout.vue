<script setup>
import {
    TabsRoot,
    TabsList,
    TabsTrigger
} from 'reka-ui';

const route = useRoute();

const items = [
    {
        title: 'Profile',
        value: 'profile',
        href: '/dashboard/talent/profile'
    },
    {
        title: 'Work Experiences',
        value: 'work_experiences',
        href: '/dashboard/talent/profile/work-experiences'
    },
    {
        title: 'Educations',
        value: 'educations',
        href: '/dashboard/talent/profile/educations'
    },
    {
        title: 'Appearance',
        value: 'appearance',
        href: '/dashboard/talent/profile/appearance'
    }
];

// Mencari value berdasarkan URL saat ini agar tab otomatis aktif
const activeTab = computed(() => {
    const active = items.find(item => item.href === route.path);
    return active ? active.value : 'profile';
});
</script>

<template>
    <TabsRoot 
        :model-value="activeTab"
        default-value="work_experiences" 
        class="w-full">
        <TabsList class="flex border-b border-base-200 mb-4">
            <NuxtLink 
                v-for="item in items"
                :key="item.value"
                :to="item.href"
                v-slot="{ navigate, href }"
            >
                <TabsTrigger 
                    @click="navigate"
                    :value="item.value"
                    class="px-4 py-2 cursor-pointer text-sm font-medium text-base-600 data-[state=active]:border-b-2 data-[state=active]:border-brand-600 data-[state=active]:text-brand-600">
                    {{ item.title }}
                </TabsTrigger>
            </NuxtLink>
        </TabsList>

        <div
            class="bg-white rounded-xl shadow-xs p-6"
        >
            <slot />
        </div>
    </TabsRoot>
</template>
