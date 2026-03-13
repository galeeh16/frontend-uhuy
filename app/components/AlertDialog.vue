<script setup>
    import {
        AlertDialogAction,
        AlertDialogCancel,
        AlertDialogContent,
        AlertDialogDescription,
        AlertDialogOverlay,
        AlertDialogPortal,
        AlertDialogRoot,
        AlertDialogTitle,
        AlertDialogTrigger,
    } from 'reka-ui';

    // Definisi props standar JS
    defineProps({
        title: String,
        cancelText: {
            type: String,
            default: 'Cancel'
        },
        actionText: {
            type: String,
            default: 'Continue'
        },
        actionClass: {
            type: String,
            default: 'bg-red-600 hover:bg-red-700'
        }
    });

    const emit = defineEmits(['confirm']);
</script>

<template>
    <AlertDialogRoot>
        <AlertDialogTrigger :as-child="true">
            <slot name="trigger" />
        </AlertDialogTrigger>
        <AlertDialogPortal>
            <AlertDialogOverlay class="bg-base-700/70 dark:bg-black data-[state=open]:animate-overlayShow fixed inset-0 z-55" />
            <AlertDialogContent
                class="z-100 text-sm data-[state=open]:animate-contentShow fixed top-[40%] left-[50%] max-h-[85vh] w-[90vw] max-w-125 translate-x-[-50%] translate-y-[-50%] rounded-xl bg-white p-5 shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none ">
                <AlertDialogTitle class="text-base-800 m-0 text-[17px] font-semibold">
                    {{ title || '' }}
                </AlertDialogTitle>
                <AlertDialogDescription class="text-base-700 mt-4 mb-5 text-sm leading-normal">
                    <!-- Description -->
                    <slot></slot>
                </AlertDialogDescription>
                <div class="flex justify-end gap-2.5">
                    <AlertDialogCancel
                        class="inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-all duration-200 bg-red-100 text-red-700 hover:bg-red-200 focus-visible:ring-red-500 h-10 px-4 py-1.5 text-sm cursor-pointer">
                        {{ cancelText || 'Batal' }}
                    </AlertDialogCancel>
                    <AlertDialogAction
                        class="inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-all duration-200 bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500 h-10 px-4 py-1.5 text-sm cursor-pointer"
                        @click="emit('confirm')">
                        {{ actionText || 'Lanjutkan' }}
                    </AlertDialogAction>
                </div>
            </AlertDialogContent>
        </AlertDialogPortal>
    </AlertDialogRoot>
</template>
