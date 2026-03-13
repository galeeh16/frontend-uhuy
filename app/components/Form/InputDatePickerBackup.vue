<script setup>
import {
    DatePickerAnchor,
    DatePickerContent,
    DatePickerField,
    DatePickerGrid,
    DatePickerGridBody,
    DatePickerGridHead,
    DatePickerHeader,
    DatePickerHeading,
    DatePickerInput,
    DatePickerNext,
    DatePickerPrev,
    DatePickerRoot,
    DatePickerTrigger,
    DatePickerCell,
    DatePickerCellTrigger,
    DatePickerCalendar,
    PopoverPortal,
} from 'reka-ui'
import { CalendarDate, parseDate } from '@internationalized/date'

const props = defineProps({
    modelValue: {
        type: String,
        default: '' // Format yang diharapkan: YYYY-MM-DD
    },
    label: String,
    id: { type: String, required: true },
    placeholder: { type: String, default: 'Select a date' },
    error: String,
    disabled: Boolean,
    helperText: { type: String, default: '' },
    minDate: { type: String, default: undefined }, // Format YYYY-MM-DD
    maxDate: { type: String, default: undefined }, // Format YYYY-MM-DD
})

const emit = defineEmits(['update:modelValue', 'blur']);

// Konversi min/max string ke CalendarDate object
const minValue = computed(() => props.minDate ? parseDate(props.minDate) : undefined);
const maxValue = computed(() => props.maxDate ? parseDate(props.maxDate) : undefined);

/**
 * Mengonversi string dari Parent (Vee-Validate) ke objek CalendarDate Reka UI.
 * Menggunakan try-catch untuk mencegah crash jika format tanggal tidak valid.
 */
const dateValue = computed({
    get: () => {
        if (!props.modelValue) return undefined;
        try { return parseDate(props.modelValue); } catch (e) { return undefined; }
    },
    set: (val) => {
        emit('update:modelValue', val ? val.toString() : '');
    }
});

// Logic untuk Dropdown Tahun
const years = computed(() => {
    const currentYear = new Date().getFullYear();
    const startYear = 1930;
    const endYear = currentYear + 10;
    return Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i).reverse();
});

const months = [
    { value: 1, label: 'January' }, 
    { value: 2, label: 'February' }, 
    { value: 3, label: 'March' },
    { value: 4, label: 'April' }, 
    { value: 5, label: 'May' }, 
    { value: 6, label: 'June' },
    { value: 7, label: 'July' }, 
    { value: 8, label: 'August' }, 
    { value: 9, label: 'September' },
    { value: 10, label: 'October' }, 
    { value: 11, label: 'November' }, 
    { value: 12, label: 'December' }
];

</script>

<template>
    <div class="flex flex-col gap-1.5 w-full font-sans">
        <label v-if="label" :for="id" class="text-sm font-medium text-base-700 select-none">
            {{ label }}
        </label>

        <DatePickerRoot 
            v-model="dateValue" 
            :id="id" 
            :disabled="disabled" 
            @blur="emit('blur')"
            :minValue="minValue"
            :maxValue="maxValue"
            locale="en-GB"
            :preventDeselect="true"
        >
            <DatePickerAnchor class="relative">
                <div class="relative">
                    <DatePickerField v-slot="{ segments }"
                        class="flex items-center w-full h-10 rounded-lg border bg-white text-base-700 px-3 py-1 text-sm shadow-xs transition-all outline-hidden border-base-300 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500"
                        :class="error ? 'border-red-500 focus-within:ring-red-500' : ''"
                    >
                        <template v-for="item in segments" :key="item.type">
                           <span 
                                v-if="item.type === 'literal'" 
                                class="text-base-400 px-0.5"
                            >
                                -
                            </span>
                            
                            <DatePickerInput 
                                v-else
                                :part="item.type"
                                class="rounded-sm px-0.5 focus:bg-brand-100 focus:text-brand-700 outline-hidden data-placeholder:text-base-400"
                                :class="dateValue ? '' : 'text-base-400'"
                            >
                                {{ (item.type === 'day' || item.type === 'month') && item.value.length < 2 
                                    ? '0' + item.value 
                                    : item.value 
                                }}
                            </DatePickerInput>
                        </template>

                        <DatePickerTrigger
                            class="absolute right-3 top-1/2 -translate-y-1/2 text-base-400 hover:text-base-600 cursor-pointer transition-colors"
                        >
                            <Icon name="solar:calendar-linear" class="size-5" />
                        </DatePickerTrigger>
                    </DatePickerField>
                </div>
            </DatePickerAnchor>

            <PopoverPortal>
                <DatePickerContent 
                    :side-offset="6"
                    align="start"
                    class="z-100 bg-white border text-sm border-base-200 rounded-xl shadow-xl p-4 transition-all data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
                >
                    <DatePickerCalendar v-slot="{ weekDays, grid }">
                        <DatePickerHeader class="flex items-center justify-between pb-4">
                            <DatePickerPrev class="p-2 rounded-lg hover:bg-base-100 transition-colors cursor-pointer disabled:opacity-30">
                                <Icon name="solar:alt-arrow-left-linear" class="size-4" />
                            </DatePickerPrev>

                            <DatePickerHeading class="text-sm font-bold text-base-800" />

                             <!-- <div class="flex items-center gap-1">
                                <select 
                                    :value="month" 
                                    @change="(e) => setMonth(Number(e.target.value))"
                                    class="text-sm font-bold bg-transparent hover:bg-base-100 p-1 rounded-md cursor-pointer outline-hidden"
                                >
                                    <option v-for="m in months" :key="m.value" :value="m.value">{{ m.label }}</option>
                                </select>

                                <select 
                                    :value="date?.year || new Date().getFullYear()" 
                                    @change="(e) => setYear(Number(e.target.value))"
                                    class="text-sm font-bold bg-transparent hover:bg-base-100 p-1 rounded-md cursor-pointer outline-hidden"
                                >
                                    <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
                                </select>
                            </div> -->

                            <DatePickerNext class="p-2 rounded-lg hover:bg-base-100 transition-colors cursor-pointer disabled:opacity-30">
                                <Icon name="solar:alt-arrow-right-linear" class="size-4" />
                            </DatePickerNext>
                        </DatePickerHeader>

                        <div class="flex flex-col gap-4">
                            <DatePickerGrid 
                                v-for="month in grid" 
                                :key="month.value.toString()" 
                                class="border-collapse"
                            >
                                <DatePickerGridHead>
                                    <div class="flex pb-2">
                                        <th v-for="day in weekDays" :key="day"
                                            class="w-9 text-[11px] font-bold text-base-400 uppercase tracking-wider text-center"
                                        >
                                            {{ day }}
                                        </th>
                                    </div>
                                </DatePickerGridHead>
                                
                                <DatePickerGridBody>
                                    <div v-for="(weekDates, index) in month.rows" :key="index" class="flex w-full">
                                        <DatePickerCell 
                                            v-for="weekDate in weekDates" 
                                            :key="weekDate.toString()" 
                                            :date="weekDate"
                                            class="p-0"
                                        >
                                            <DatePickerCellTrigger 
                                                :day="weekDate" 
                                                :month="month.value"
                                                class="size-9 flex items-center justify-center rounded-lg text-sm transition-all hover:bg-brand-50 hover:text-brand-600 cursor-pointer data-selected:bg-brand-600 data-selected:text-white data-outside-month:text-base-300 data-disabled:opacity-30 data-disabled:cursor-not-allowed"
                                            >
                                                {{ weekDate.day }}
                                            </DatePickerCellTrigger>
                                        </DatePickerCell>
                                    </div>
                                </DatePickerGridBody>
                            </DatePickerGrid>
                        </div>
                    </DatePickerCalendar>
                </DatePickerContent>
            </PopoverPortal>
        </DatePickerRoot>

        <div v-if="helperText" class="text-[0.82rem] text-base-400">
            {{ helperText }}
        </div>

        <transition 
            enter-active-class="transition duration-200 ease-out" 
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
        >
            <span v-if="error" class="text-[0.82rem] text-red-500 mt-1">
                {{ error }}
            </span>
        </transition>
    </div>
</template>

<style scoped>
/* Menghapus icon kalender bawaan browser agar tidak double */
input::-webkit-inner-spin-button,
input::-webkit-calendar-picker-indicator {
    display: none;
    -webkit-appearance: none;
}
</style>