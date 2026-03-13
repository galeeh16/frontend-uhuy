<script setup>
import { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent } from 'reka-ui'

defineProps({
    collapsed: Boolean
});

const { user } = useAuth();

const menuItemsCompany = [
    { route: '/dashboard', label: 'Home', icon: 'solar:widget-2-outline' },
    { route: '/dashboard/company/manage-posts', label: 'Manage Posts', icon: 'hugeicons:job-search' },
    { route: '/dashboard/company/manage-candidates', label: 'Manage Candidates', icon: 'hugeicons:job-search' },
    // { 
    //     label: 'Posts', 
    //     icon: 'hugeicons:job-search',
    //     children: [
    //         { route: '/products', label: 'Products' },
    //         { route: '/categories', label: 'Categories' },
    //     ]
    // },
];

const menuItemsCandidate = [
    { route: '/dashboard', label: 'Home', icon: 'solar:widget-2-outline' },
    { route: '/dashboard/talent/applied-posts', label: 'Applied Posts', icon: 'hugeicons:job-search' },
];

const menuItems = computed(() => {
    if (user.value && user.value.role === 'TALENT') {
        return menuItemsCandidate;
    }
    return menuItemsCompany;
});
</script>

<template>
    <nav class="space-y-1 px-3 py-4">
        <template v-for="item in menuItems" :key="item.label">
            
            <NuxtLink v-if="!item.children" :to="item.route"
                class="group flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-700 transition-colors hover:bg-zinc-100"
                active-class="bg-brand-600! text-white!">
                <Icon :name="item.icon" size="20" class="shrink-0" />
                <span v-show="!collapsed" class="text-sm">{{ item.label }}</span>
            </NuxtLink>

            <CollapsibleRoot v-else v-slot="{ open }" class="w-full">
                <CollapsibleTrigger 
                    :disabled="collapsed"
                    class="group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-zinc-700 transition-colors hover:bg-zinc-100 cursor-pointer"
                >
                    <Icon :name="item.icon" size="20" class="shrink-0" />
                    <div v-show="!collapsed" class="flex flex-1 items-center justify-between overflow-hidden">
                        <span class="text-sm">{{ item.label }}</span>
                        <Icon 
                            name="solar:alt-arrow-down-linear" 
                            size="14" 
                            class="transition-transform duration-300" 
                            :class="{ 'rotate-180': open }" 
                        />
                    </div>
                </CollapsibleTrigger>

                <CollapsibleContent class="overflow-hidden data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp">
                    <div v-show="!collapsed" class="mt-1 ml-4 border-l border-zinc-200 pl-4">
                        <NuxtLink v-for="child in item.children" :key="child.label" :to="child.route"
                            class="block rounded-lg px-3 py-2 text-sm text-zinc-700 transition-colors hover:text-brand-600"
                            active-class="text-brand-600!!">
                            {{ child.label }}
                        </NuxtLink>
                    </div>
                </CollapsibleContent>
            </CollapsibleRoot>

        </template>
    </nav>
</template>
