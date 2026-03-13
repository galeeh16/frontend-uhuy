<script setup>
import { VueDatePicker } from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';

const model = defineModel();

const props = defineProps({
    label: String,
    id: String,
    error: String,
    placeholder: {
        type: String,
        default: 'Select date'
    },
    helperText: {
        type: String,
        default: ''
    }
});

const emit = defineEmits(['blur']);

const internalValue = computed({
    get: () => props.modelValue || null,
    set: (val) => {
        if (!val) {
            emit('update:modelValue', '');
            return;
        }
        const date = new Date(val);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        emit('update:modelValue', `${year}-${month}-${day}`);
    }
});

</script>

<template>
    <div class="flex flex-col w-full font-sans gap-1.5">
        <label v-if="label" :for="id" 
            class="text-sm font-medium leading-none text-base-700">
            {{ label }}
        </label>

        <ClientOnly>
            <VueDatePicker
                v-model="model"
                model-type="yyyy-MM-dd"
                :uid="id"
                :placeholder="placeholder"
                :formats="{ preview: 'dd-MM-yyyy', input: 'dd-MM-yyyy' }" 
                :enable-time-picker="false"
                :max-date="new Date()"
                auto-apply
                @blur="emit('blur')"
                year-picker-grid
                :year-range="[1960, 2026]"
            >
                <template #dp-input="{ value, onInput, onEnter, onTab, onClear }">
                    <div class="relative">
                        <input
                            :id="id"
                            :value="value"
                            readonly
                            class="flex w-full h-10 rounded-lg border bg-white text-base-700 px-3 py-1 text-sm transition-all border-base-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 hover:border-brand-500 outline-none cursor-pointer shadow-xs"
                            :class="error ? 'border-red-500' : ''"
                            :placeholder="placeholder"
                        />
                        <div class="absolute right-3 top-1/2 -translate-y-1/2 text-base-400">
                            <Icon name="solar:calendar-linear" class="size-5" />
                        </div>
                    </div>
                </template>

                <template #clear-icon="{ clear }">
                    <button 
                        type="button" 
                        @click="clear"
                        class="absolute cursor-pointer right-9 top-1/2 -translate-y-1/2 text-base-400 hover:text-base-700 transition-colors"
                    >
                        <Icon name="solar:close-circle-linear" class="size-4.5" />
                    </button>
                </template>
            </VueDatePicker>
        </ClientOnly>

        <div v-if="helperText" class="text-[0.82rem] text-base-500 font-light">
            {{ helperText }}
        </div>

        <span v-if="error" class="text-[0.82rem] text-red-500">
            {{ error }}
        </span>
    </div>
</template>
