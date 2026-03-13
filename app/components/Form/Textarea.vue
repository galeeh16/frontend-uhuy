<script setup>
import { useVModel } from '@vueuse/core'

defineOptions({ inheritAttrs: false });

const props = defineProps({
    modelValue: [String, Number],
    label: String,
    id: {
        type: String,
        default: () => useId()
    },
    error: String,
    placeholder: String,
    rows: {
        type: [String, Number],
        default: 3
    },
    disabled: Boolean,
    helperText: {
        type: String,
        default: ''
    }
});

const emit = defineEmits(['update:modelValue']);
const model = useVModel(props, 'modelValue', emit);
</script>

<template>
    <div class="flex flex-col gap-1.5 w-full font-sans text-left">
        <label v-if="label" :for="id" class="text-sm font-medium leading-none select-none text-base-700">
            {{ label }}
        </label>

        <div class="relative">
            <textarea 
                :id="id" 
                v-model="model" 
                :placeholder="placeholder" 
                :disabled="disabled" 
                :rows="rows"
                v-bind="$attrs" 
                :class="[
                    // Base styling dari Input.vue
                    'flex w-full min-h-20 rounded-lg border bg-transparent px-3 py-2 text-sm transition-all shadow-xs',
                    'resize-y', // Memungkinkan user resize vertikal saja agar layout tidak hancur

                    // Colors & States (Tailwind 4 / Standard)
                    'border-base-300 text-base-700 dark:text-base-300',
                    'placeholder:text-base-400 focus-visible:outline-hidden',
                    'focus-visible:ring-1 focus-visible:ring-brand-500 focus-visible:border-brand-500! hover:border-brand-500',

                    // Disabled State
                    'disabled:cursor-not-allowed disabled:opacity-50',

                    // Error State
                    error ? 'border-red-500 focus-visible:ring-red-500' : ''
                ]"></textarea>

            <div class="absolute top-2 right-3">
                <slot name="icon-right" />
            </div>
        </div>

        <div v-if="helperText" class="text-[0.82rem] text-base-400 mt-1.5">
            {{ helperText }}
        </div>

        <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0">
            <span v-if="error" class="text-[0.82rem] text-red-500">
                {{ error }}
            </span>
        </transition>
    </div>
</template>