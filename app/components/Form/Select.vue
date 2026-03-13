<script setup>
import {
    SelectContent,
    SelectItem,
    SelectItemIndicator,
    SelectItemText,
    SelectPortal,
    SelectRoot,
    SelectScrollDownButton,
    SelectScrollUpButton,
    SelectTrigger,
    SelectValue,
    SelectViewport
} from 'reka-ui';

// Menggunakan objek JS biasa untuk props
const props = defineProps({
    modelValue: {
        type: [String, Number],
        default: ''
    },
    options: {
        type: Array,
        required: true,
        // Format: [{ label: 'Teks', value: 'nilai', disabled: false }]
    },
    placeholder: {
        type: String,
        default: 'Select an option...'
    },
    label: {
        type: String,
        default: ''
    },
    error: { 
        type: String, 
        default: '' 
    }
});

const emit = defineEmits(['update:modelValue', 'blur']);

// State untuk kontrol rotasi
const isOpen = ref(false);

// Helper untuk menangani perubahan status open/close
const handleOpenChange = (open) => {
    isOpen.value = open;

    // Jika 'open' bernilai false, artinya dropdown ditutup.
    // Kita anggap ini sebagai momen 'blur' untuk validasi.
    if (!open) {
        emit('blur');
    }
}

const selectedOption = computed(() => {
    return props.options.find(opt => String(opt.value) === String(props.modelValue));
});
</script>

<template>
    <div class="flex flex-col gap-1.5 w-full">
        <label v-if="label" class="text-sm font-medium leading-none text-base-700">
            {{ label }}
        </label>

        <SelectRoot 
            :model-value="modelValue" 
            @update:model-value="(val) => emit('update:modelValue', val)"
            @update:open="handleOpenChange"
        >
            <SelectTrigger
                class="inline-flex h-10 cursor-pointer items-center justify-between rounded-lg border border-base-300 bg-white px-3 py-2 text-sm shadow-xs ring-offset-white transition-all focus:outline-hidden data-[state=open]:ring-1 data-[state=open]:ring-brand-500 data-[state=open]:border-brand-500 hover:border-brand-500 disabled:cursor-not-allowed disabled:opacity-50"
                :class="[
                    error ? 'border-red-500 focus:border-red-500' : 'border-base-300 ',
                    !modelValue ? 'text-base-400' : 'text-base-700'
                ]"   
            >
                <div class="flex items-center gap-2 truncate">
                    <Icon 
                        v-if="selectedOption?.icon"
                        :name="selectedOption.icon"
                        class="size-4.5! shrink-0"
                    />
                    <SelectValue :placeholder="placeholder" />
                </div>

                <!-- <SelectValue :placeholder="placeholder"/> -->
                <Icon 
                    name="solar:alt-arrow-down-linear" 
                    class="size-5! shrink-0 transition-transform duration-200"
                    :class="[
                        isOpen ? '-rotate-180' : 'rotate-0',
                        !modelValue ? 'text-base-400' : 'text-base-700'
                    ]"
                />
            </SelectTrigger>

            <SelectPortal>
                <SelectContent
                    class="relative z-100 max-h-96 overflow-hidden rounded-lg border border-base-200 bg-white text-base-950 shadow-lg"
                    :style="{
                        width: 'var(--reka-select-trigger-width)',
                    }"
                    position="popper" 
                    :side-offset="5"
                >
                    <SelectViewport class="p-1.5">
                        <SelectItem 
                            v-for="item in options" 
                            :key="item.value" 
                            :value="item.value"
                            class="relative cursor-pointer flex items-center justify-between gap-2 py-2 pl-2 pr-2 select-none rounded-md text-sm outline-hidden focus:bg-brand-100/70 focus:text-brand-700 data-disabled:pointer-events-none data-disabled:opacity-40 data-[state=checked]:bg-brand-100/70 data-[state=checked]:text-brand-700"
                        >  
                            <div class="flex items-center gap-2">
                                <Icon v-if="item.icon" :name="item.icon" class="size-4.5! shrink-0" />
                                <SelectItemText>{{ item.label }}</SelectItemText>
                            </div>

                            <!-- <SelectItemText>{{ item.label }}</SelectItemText> -->
                            <SelectItemIndicator class="inline-flex self-center">
                                <Icon name="material-symbols:check-rounded" class="size-4.5! text-brand-700" />
                            </SelectItemIndicator>
                        </SelectItem>
                    </SelectViewport>
                </SelectContent>
            </SelectPortal>
        </SelectRoot>

        <span v-if="error" class="text-[0.82rem] text-red-500">
            {{ error }}
        </span>
    </div>
</template>
