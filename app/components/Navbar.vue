<script setup>
import {
    DropdownMenuRoot,
    DropdownMenuTrigger,
    DropdownMenuPortal,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator
} from 'reka-ui';

// Mendefinisikan event untuk membuka sidebar di mobile
const emit = defineEmits(['open-mobile-menu', 'toggleSidebar']);

const { logout, user } = useAuth();

</script>

<template>
    <header
        class="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-base-100 bg-white shadow-2xs px-4 md:pr-6 md:pl-4 backdrop-blur-md">

        <!-- <button @click="emit('open-mobile-menu')"
            class="lg:hidden p-2 hover:bg-base-100 rounded-lg">
            <Icon name="ph:list" size="24" />
        </button> -->

        <button 
            type="button"
            class="lg:hidden cursor-pointer rounded-full p-1.75 flex items-center justify-center hover:bg-brand-100/70 hover:text-brand-700"
            @click="emit('open-mobile-menu')"
        >
            <Icon name="solar:sidebar-minimalistic-outline" class="size-6!" />
        </button>

        <button 
            type="button"
            class="cursor-pointer rounded-full p-1.75 hidden lg:flex items-center justify-center hover:bg-brand-100/70 hover:text-brand-700"
            @click="emit('toggleSidebar')"
        >
            <Icon name="solar:sidebar-minimalistic-outline" class="size-6!" />
        </button>

        <div class="flex items-center gap-2 md:gap-4 ml-auto">

            <!-- <DarkModeToggle /> -->

            <!-- <div class="h-6 w-px bg-base-200 dark:bg-base-800 mx-1" /> -->

            <DropdownMenuRoot>
                <DropdownMenuTrigger class="flex items-center gap-3 pl-1 outline-none cursor-pointer group">
                    <div class="hidden md:block text-right">
                        <p class="text-sm font-semibold leading-none transition-colors">{{ user?.name }}</p>
                        <p class="text-[13px] text-base-500 mt-1 font-light">{{ user?.email }}</p>
                    </div>
                    <div
                        class="h-9 w-9 rounded-full bg-brand-500 overflow-hidden">
                        <div class="w-full h-full bg-linear-to-tr from-brand-600 to-brand-400 flex items-center justify-center text-white font-medium">
                            <img v-if="user?.profile?.photo" :src="user?.profile?.photo" class="size-14 object-cover rounded-xl" />
                            <div v-else class="size-14 flex items-center justify-center font-bold text-white text-xl">{{ user?.name.charAt(0) }}</div>
                        </div>
                    </div>
                </DropdownMenuTrigger>

                <DropdownMenuPortal>
                    <DropdownMenuContent 
                        :side-offset="8" 
                        align="end"
                        class="z-50 min-w-50 rounded-xl border border-base-100 bg-white p-1.5 shadow-lg outline-none data-[state=open]:animate-dropdown-show will-change-[opacity,transform]"
                    >
                        <DropdownMenuItem
                            @select="navigateTo('/dashboard/talent/profile')"
                            class="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-light outline-none hover:bg-base-100">
                            <Icon name="solar:user-linear" size="18" />
                            <span>Profile</span>
                        </DropdownMenuItem>

                        <!-- <DropdownMenuItem
                            class="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-light outline-none hover:bg-base-100">
                            <Icon name="solar:settings-outline" size="18" />
                            <span>Settings</span>
                        </DropdownMenuItem> -->

                        <DropdownMenuSeparator class="my-1 h-px bg-base-100" />

                        <DropdownMenuItem @select="logout"
                            class="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-light text-red-600 outline-none hover:bg-red-50">
                            <Icon name="solar:logout-2-outline" size="18" class="rotate-180" />
                            <span>Log Out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenuPortal>
            </DropdownMenuRoot>
        </div>
    </header>
</template>
