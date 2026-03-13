<script setup>
import {
    ToastProvider,
    ToastRoot,
    ToastTitle,
    ToastDescription,
    ToastViewport
} from 'reka-ui';

const { toasts, removeToast } = useToastState();

const getStyles = (type) => {
    if (type === 'success') {
        return {
            root: 'bg-white border-green-100 border-l-4 border-l-green-500',
            title: 'text-green-700',
            description: 'text-green-600'
        }
    }
    return {
        root: 'bg-white border-red-100 border-l-4 border-l-red-500',
        title: 'text-red-700',
        description: 'text-red-600'
    }
};
</script>

<template>
    <ToastProvider swipe-direction="right">
        
        <ToastRoot 
            v-for="toast in toasts" 
            :key="toast.id"
            :duration="toast.duration"
            @update:open="(val) => { if (!val) removeToast(toast.id) }"
            class="group relative flex flex-col gap-1 w-full max-w-sm p-4 rounded-xl shadow-lg border pointer-events-auto overflow-hidden transition-all data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=move]:translate-x-[var(--reka-toast-swipe-move-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-[transform_200ms_ease-out] data-[swipe=end]:animate-out data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-right-full"
            :class="getStyles(toast.type).root"
        >
            <div class="flex items-start gap-3">
                <Icon 
                    :name="toast.type === 'success' ? 'solar:check-circle-bold' : 'solar:danger-bold'" 
                    class="size-5 shrink-0"
                    :class="toast.type === 'success' ? 'text-emerald-500' : 'text-red-500'"
                />
                
                <div class="flex flex-col gap-1">
                    <ToastTitle :class="['font-bold text-sm leading-none', getStyles(toast.type).title]">
                        {{ toast.title }}
                    </ToastTitle>
                    <ToastDescription :class="['text-xs leading-relaxed', getStyles(toast.type).description]">
                        {{ toast.message }}
                    </ToastDescription>
                </div>
            </div>

            <button 
                @click="removeToast(toast.id)"
                class="absolute top-2 right-2 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-base-100"
            >
                <Icon name="ph:x" class="size-3.5 text-base-400" />
            </button>
        </ToastRoot>

        <ToastViewport
            class="fixed bottom-0 right-0 z-[101] flex flex-col p-6 gap-3 w-full max-w-[420px] m-0 list-none outline-none" 
        />
    </ToastProvider>
</template>