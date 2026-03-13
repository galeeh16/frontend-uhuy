<script setup>
// 1. Import utility dari VueUse (opsional, untuk sinkronisasi model yang lebih clean)
import { useVModel } from '@vueuse/core'

// Disable inheritAttrs agar class/style tidak bocor ke wrapper div
defineOptions({ inheritAttrs: false });   
    
// Mengambil props secara langsung tanpa interface
const props = defineProps({
    modelValue: [String, Number],
    label: String,
    id: {
        type: String,
        default: () => useId() // Menggunakan useId bawaan Vue 3.5+
    },
    error: String,
    placeholder: String,
    type: {
        type: String,
        default: 'text'
    }, // Bisa: 'text', 'password', 'currency'
    disabled: Boolean,
    viewable: {
        type: Boolean,
        default: false,
    },
    helperText: {
        type: String,
        default: ''
    }
});

const emit = defineEmits(['update:modelValue']);
const model = useVModel(props, 'modelValue', emit);

// State sederhana hanya untuk status mata
const isPasswordVisible = ref(false);

// SOLUSI ERROR: Pindahkan formatter ke dalam fungsi atau gunakan reactive const
const getFormatter = () => new Intl.NumberFormat('id-ID');

const formatDisplay = (val) => {
    // Jika bukan currency atau nilai kosong, kembalikan apa adanya
    if (props.type !== 'currency' || val === '' || val === null || val === undefined) {
        return val;
    }
    
    // Pastikan kita bekerja dengan string angka murni
    const number = String(val).replace(/\D/g, '');
    if (!number) return '';

    return getFormatter().format(number);
};

const handleInput = (e) => {
    const target = e.target;
    let rawValue = target.value;

    if (props.type === 'currency') {
        // 1. Ambil angka murni saja
        const cleanNumber = rawValue.replace(/\D/g, '');
        
        // 2. Update modelValue (angka murni) ke Parent
        model.value = cleanNumber; 
        
        // 3. Paksa tampilan input mengikuti format ribuan
        // Kita gunakan nextTick atau set langsung untuk sinkronisasi
        target.value = formatDisplay(cleanNumber);
    } else {
        model.value = rawValue;
    }
};

// Logic Type untuk Password Toggle
const currentType = computed(() => {
    if (props.type === 'currency') return 'text'; // Currency harus text agar bisa muncul titik
    if (props.viewable && props.type === 'password') {
        return isPasswordVisible.value ? 'text' : 'password';
    }
    return props.type;
});

const togglePassword = () => {
    isPasswordVisible.value = !isPasswordVisible.value;
};

</script>

<template>
    <div class="flex flex-col gap-1.5 w-full font-sans">
        <label v-if="label" :for="id"
            class="text-sm font-medium leading-none select-none text-base-700">
            {{ label }}
        </label>

        <div class="relative">
            <input 
                :id="id" 
                :value="formatDisplay(model)" 
                @input="handleInput"
                :type="currentType"
                :placeholder="placeholder" 
                :disabled="disabled" 
                :class="[
                    // Base: Reset & Sizing
                    'flex w-full h-10 rounded-lg border bg-transparent px-3 py-1 text-sm transition-all shadow-xs',
                    'file:border-0 file:bg-transparent file:text-sm file:font-medium',

                    // Tailwind 4 Colors & States
                    'border-base-300 text-base-700',
                    'placeholder:text-base-400 focus-visible:outline-hidden',
                    'focus-visible:ring-1',

                    // Disabled State
                    'disabled:cursor-not-allowed disabled:opacity-50',

                    // Conditional Error Styling
                    error ? 'border-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-brand-500 focus-visible:border-brand-500! hover:border-brand-500'
                ]" 
            />

            <div class="absolute bottom-1 right-3 flex items-center justify-center">
                <button 
                    v-if="viewable && type === 'password'" 
                    type="button"
                    @click="togglePassword"
                    class="text-base-400 hover:text-base-600 transition-colors cursor-pointer focus:outline-hidden"
                    tabindex="-1"
                >
                    <Icon :name="isPasswordVisible ? 'ph:eye-light' : 'ph:eye-slash'" class="w-5! h-5! text-base-400! cursor-pointer"/>
                </button>

                <slot v-else name="icon-right" />
            </div>
        </div>

        <div v-if="helperText" class="text-[0.82rem] text-base-500 font-light">
            {{ helperText }}
        </div>

        <transition 
            enter-active-class="transition duration-200 ease-out" 
            enter-from-class="opacity-0 -tranbase-y-1"
            enter-to-class="opacity-100 tranbase-y-0"
        >
            <span v-if="error" class="text-[0.82rem] text-red-500">
                {{ error }}
            </span>
        </transition>
    </div>
</template>