<script setup>
import {
    RadioGroupIndicator,
    RadioGroupItem,
    RadioGroupRoot,
} from 'reka-ui'

const props = defineProps({
    modelValue: {
        type: [String, Number, Boolean],
        default: ''
    },
    options: {
        type: Array,
        required: true,
        // Format: [{ label: 'Full Time', value: 'full_time', description: 'Opsi deskripsi' }]
    },
    label: {
        type: String,
        default: ''
    },
    orientation: {
        type: String,
        default: 'horizontal' // 'vertical' atau 'horizontal'
    },
    error: {
        type: String,
        default: ''
    },
    disabled: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['update:modelValue', 'blur'])

const handleUpdate = (val) => {
    // Logic: Jika val adalah string "true" atau "false", kembalikan sebagai Boolean
    let finalValue = val;
    if (val === 'true') finalValue = true;
    if (val === 'false') finalValue = false;
    
    emit('update:modelValue', finalValue);
}
</script>

<template>
    <div class="flex flex-col gap-2 w-full font-sans">
        <label v-if="label" class="text-sm font-medium leading-none select-none text-base-700">
            {{ label }}
        </label>

        <RadioGroupRoot 
            :model-value="String(modelValue)"  
            @update:model-value="handleUpdate"
            @blur="emit('blur')"
            :disabled="disabled" 
            :orientation="orientation" 
            :class="[
                'flex gap-4',
                orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
            ]">
            <div v-for="option in options" :key="option.value" class="flex items-start gap-2 group">
                <RadioGroupItem :id="String(option.value)" :value="String(option.value)" :class="[
                    'size-4.5 shrink-0 cursor-pointer rounded-full border bg-white shadow-xs transition-all outline-hidden',
                    'focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                    // Error state
                    error ? 'border-red-500' : 'border-base-300 group-hover:border-brand-500 data-[state=checked]:border-brand-600'
                ]">
                    <RadioGroupIndicator
                        class="flex items-center justify-center w-full h-full relative after:content-[''] after:block after:size-2.5 after:rounded-full after:bg-brand-600" />
                </RadioGroupItem>

                <label :for="String(option.value)"
                    class="flex flex-col cursor-pointer select-none disabled:cursor-not-allowed">
                    <span class="text-sm font-medium text-base-700 group-hover:text-brand-700 transition-colors">
                        {{ option.label }}
                    </span>
                    <span v-if="option.description" class="text-xs text-base-400 font-normal">
                        {{ option.description }}
                    </span>
                </label>
            </div>
        </RadioGroupRoot>

        <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0">
            <span v-if="error" class="text-[0.82rem] text-red-500 mt-1">
                {{ error }}
            </span>
        </transition>
    </div>
</template>