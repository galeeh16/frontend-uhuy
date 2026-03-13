<script setup>
// Disable inheritAttrs agar event tidak duplikat di root div
defineOptions({ inheritAttrs: false });

const props = defineProps({
    label: String,
    id: {
        type: String,
        default: () => useId()
    },
    disabled: Boolean,
    required: Boolean,
    error: String
});

// Menggunakan defineModel untuk sinkronisasi v-model (boolean)
const modelValue = defineModel({ default: false });
</script>

<template>
    <div class="flex flex-col gap-1.5 font-sans">
        <label :for="id" class="group flex flex-row gap-2.5 items-start leading-none cursor-pointer select-none"
            :class="{ 'opacity-50 cursor-not-allowed': disabled }">
            <CheckboxRoot 
                :id="id" 
                v-model="modelValue" 
                :disabled="disabled" 
                :required="required" 
                v-bind="$attrs" 
                :class="[
                    error ? 'border-red-500 focus-visible:ring-red-500' : '',
                    'flex h-5 w-5 shrink-0 appearance-none items-center justify-center rounded-md border transition-all duration-200 outline-none',
                    'bg-white dark:bg-base-950',
                    'border-base-300 dark:border-base-800',
                    'hover:border-brand-500! dark:hover:border-brand-400!',
                    'focus-visible:ring-2 focus-visible:ring-brand-500/20 focus-visible:border-brand-500!',
                    'data-[state=checked]:bg-brand-600 data-[state=checked]:border-brand-600',
                ]">
                <CheckboxIndicator class="flex items-center justify-center text-white">
                    <Icon name="radix-icons:check" class="h-4 w-4 stroke-[3px]" />
                </CheckboxIndicator>
            </CheckboxRoot>

            <div class="flex flex-col gap-0.5 leading-none">
                <span v-if="label" class="text-sm font-medium text-base-700 dark:text-base-200">
                    {{ label }}
                </span>
                <slot />
            </div>
        </label>

        <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0">
            <span v-if="error" class="text-[0.8rem] text-red-500">
                {{ error }}
            </span>
        </transition>
    </div>
</template>