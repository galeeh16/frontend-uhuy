<script setup>
import {
    TooltipArrow,
    TooltipContent,
    TooltipPortal,
    TooltipRoot,
    TooltipTrigger
} from 'reka-ui'

defineProps({
    content: String,
    open: Boolean, // Digunakan untuk kontrol manual (saat dicopy)
});
</script>

<template>
    <TooltipProvider>
        <TooltipRoot :open="open">
            <TooltipTrigger as-child>
                <slot />
            </TooltipTrigger>

            <TooltipPortal>
                <TooltipContent side="top" :side-offset="5"
                    class="z-50 overflow-hidden rounded-md bg-base-900 px-3 py-1.5 text-sm text-white animate-in fade-in zoom-in duration-200">
                    {{ content }}
                    <TooltipArrow class="fill-base-900" width="10" height="5" />
                </TooltipContent>
            </TooltipPortal>
        </TooltipRoot>
    </TooltipProvider>
</template>
