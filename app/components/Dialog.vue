<script setup>
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogOverlay,
    DialogPortal,
    DialogRoot,
    DialogTitle,
    DialogTrigger,
} from 'reka-ui';

// Definisi props standar JS
defineProps({
    title: String,
    description: String,
    size: {
        default: 'md'
    }
});

const sizes = {
    'md': 'max-w-[600px]',
    'lg': 'max-w-[800px]',
    'xl': 'max-w-[1000px]',
    'xxl': 'max-w-90%',
}

</script>

<template>
    <DialogRoot>
        <DialogTrigger :as-child="true">
            <slot name="trigger" />
        </DialogTrigger>
        <DialogPortal>
            <DialogOverlay class="bg-base-700/70 data-[state=open]:animate-overlayShow fixed inset-0 z-55" />
            <DialogContent
                :class="[
                    'data-[state=open]:animate-contentShow fixed top-[25%] left-[50%] max-h-[85vh] w-[90vw] translate-x-[-50%] translate-y-[-50%] rounded-xl bg-white p-5 shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none z-100',
                    sizes[size]
                ]"
            >
                
                <DialogTitle class="text-base-800 m-0 text-lg font-semibold">
                    {{ title || '' }}
                </DialogTitle>

                <DialogDescription></DialogDescription>

                <div>
                    <slot name="content" />
                </div>

                <DialogClose
                    class="text-base-600 cursor-pointer outline-none hover:bg-green4 hover:border hover:border-base-300 absolute top-2.5 right-2.5 inline-flex h-6.25 w-6.25 appearance-none items-center justify-center rounded-full"
                    aria-label="Close">
                    <Icon name="lucide:x" />
                </DialogClose>
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>