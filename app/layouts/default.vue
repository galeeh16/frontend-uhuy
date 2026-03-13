<script setup>
import { DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogTitle } from 'reka-ui';

const isDesktopOpen = ref(true)
const isMobileOpen = ref(false)

const toggleIsDekstopOpen = () => {
    isDesktopOpen.value = !isDesktopOpen.value
}
</script>

<template>
    <div class="min-h-screen bg-zinc-100">
        <DialogRoot v-model:open="isMobileOpen">
            <DialogPortal>
                <DialogOverlay class="fixed inset-0 z-50 bg-base-900/50 backdrop-blur-sm" />
                <DialogContent
                    class="fixed inset-y-0 left-0 z-50 w-72 bg-white p-6 shadow-xl dark:bg-base-900 focus:outline-none">
                    <DialogTitle class="sr-only">Navigation Menu</DialogTitle>
                    <div class="flex flex-col h-full">
                        <Logo class="mb-8" />
                        <Sidebar @click="isMobileOpen = false" />
                    </div>
                </DialogContent>
            </DialogPortal>
        </DialogRoot>

        <aside :class="[
            'hidden lg:flex fixed inset-y-0 left-0 z-40 flex-col border-r border-base-100 bg-white transition-all duration-300 overflow-hidden',
            isDesktopOpen ? 'w-64' : 'w-17'
        ]">
            <div class="flex h-16 items-center px-4">
                <NuxtLink to="/">
                    <Logo :collapsed="!isDesktopOpen" />
                </NuxtLink>
            </div>

            <div class="flex-1 overflow-y-auto py-4">
                <Sidebar :collapsed="!isDesktopOpen" />
            </div>

            <!-- <button @click="toggleIsDekstopOpen"
                class="m-4 flex items-center justify-center rounded-lg p-2 hover:bg-base-100 dark:hover:bg-base-800 transition-colors">
                <Icon :name="isDesktopOpen ? 'ph:arrow-line-left' : 'ph:arrow-line-right'" size="20" />
            </button> -->
        </aside>

        <div :class="[
            'transition-all duration-300', 
            isDesktopOpen ? 'lg:pl-64' : 'lg:pl-17'
        ]">
      
            <Navbar @open-mobile-menu="isMobileOpen = true" @toggleSidebar="toggleIsDekstopOpen" />

            <main class="p-4 md:p-6">
                <slot />
            </main>
        </div>
    </div>
</template>