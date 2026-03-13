<script setup>
import {
    PaginationList,
    PaginationListItem,
    PaginationNext,
    PaginationPrev,
    PaginationRoot,
    PaginationEllipsis
} from 'reka-ui';
import { watchDebounced } from '@vueuse/core';

const props = defineProps({
    columns: {
        type: Array,
        required: true
    },
    items: {
        type: Array,
        required: true
    },
    loading: {
        type: Boolean,
        default: false
    },
    // Props tambahan untuk Pagination
    totalItems: {
        type: Number,
        default: 0
    },
    // items per page atau rows per page
    itemsPerPage: {
        type: Number,
        default: 10
    },
    // Prop baru untuk kustomisasi opsi dropdown
    perPageOptions: {
        type: Array,
        default: () => [5, 10, 15, 25, 50, 100]
    },
    currentPage: {
        type: Number,
        default: 1
    },
    sortBy: {
        type: String,
        default: ''
    },
    sortOrder: {
        type: String,
        default: 'desc'
    },
    searchQuery: {
        type: String,
        default: ''
    }
});

const emit = defineEmits([
    'update:currentPage', 
    'update:itemsPerPage', 
    'onSearch',
    'update:sortBy',
    'update:sortOrder'
]);

// Menghitung indeks data pertama yang ditampilkan
const from = computed(() => {
    if (props.totalItems === 0) return 0
    return (props.currentPage - 1) * props.itemsPerPage + 1
});

// Menghitung indeks data terakhir yang ditampilkan
const to = computed(() => {
    const end = props.currentPage * props.itemsPerPage
    return end > props.totalItems ? props.totalItems : end
});

// const search = ref('');
const search = ref(props.searchQuery); // Ambil nilai awal dari parent

// Pastikan jika parent mereset search (misal klik tombol clear), child ikut update
watch(() => props.searchQuery, (newVal) => {
    search.value = newVal;
});

// Mengirim event search ke parent setelah user berhenti mengetik selama 500ms
watchDebounced(search, (newValue) => {
    // console.log(newValue)
    emit('onSearch', newValue)
}, { debounce: 350 });

// Transformasi array angka ke format yang dibutuhkan FormSelect [{label, value}]
const perPageFormatted = computed(() => {
    return props.perPageOptions.map(num => ({
        label: `${num}`,
        value: num.toString()
    }))
});

// Handler saat per page berubah
const onPerPageChange = (val) => {
    emit('update:itemsPerPage', parseInt(val));
    emit('update:currentPage', 1); // Reset ke halaman 1 saat limit berubah
};

// Fungsi untuk menangani klik header
const handleSort = (col) => {
    if (!col.sortable) return;

    let newOrder = 'asc';
    
    if (props.sortBy === col.key) {
        // Jika kolom sama, toggle order. Jika sudah desc, bisa di-reset atau tetap desc.
        newOrder = props.sortOrder === 'asc' ? 'desc' : 'asc';
    }

    emit('update:sortBy', col.key);
    emit('update:sortOrder', newOrder);
    emit('update:currentPage', 1); // Reset ke halaman 1 saat sort berubah
};
</script>

<template>
    <div class="w-full overflow-hidden rounded-2xl shadow-xs bg-white">

        <slot name="header"></slot>

        <div class="flex items-center justify-between mb-4 px-6">

            <div class="relative w-full max-w-60 flex items-center gap-2">
                <span class="text-sm">Show</span>
                <div class="relative w-full max-w-20 flex items-center">
                    <FormSelect
                        :model-value="itemsPerPage.toString()"
                        :options="perPageFormatted"
                        @update:model-value="onPerPageChange"
                        placeholder="Items per page"
                    />
                </div>
                <span class="text-sm">entries</span>
            </div>
            
            <div class="relative w-full max-w-xs">
                <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-base-400">
                    <Icon name="solar:magnifer-linear" size="16" />
                </span>
                <input
                    v-model="search"
                    type="text"
                    placeholder="Search..."
                    class="w-full rounded-lg border border-base-200 bg-white py-2 pl-10 pr-2 text-sm outline-none hover:border-brand-500 focus:border-brand-500 focus:ring focus:ring-brand-500 transition-all shadow-2xs"
                />
                <button 
                    v-if="search" 
                    @click="search = ''" 
                    class="absolute inset-y-0 right-0 flex items-center pr-3 text-base-400 hover:text-base-600 cursor-pointer"
                >
                    <Icon name="ph:x-circle-fill" size="16" />
                </button>
            </div>
        </div>

        <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
                <thead class="bg-base-200 text-base-800 uppercase text-[11px] font-bold tracking-wider">
                    <tr>
                        <th 
                            v-for="col in columns" 
                            :key="col.key" 
                            class="px-6 py-4 whitespace-nowrap"
                            :class="[col.sortable ? 'cursor-pointer select-none transition-colors' : '']"
                            @click="handleSort(col)"
                        >
                            <div class="flex items-center gap-2">
                                {{ col.label }}
                                
                                <template v-if="col.sortable">
                                    <span v-if="sortBy !== col.key">
                                        <Icon    
                                            name="tabler:arrows-down-up" 
                                            size="14" 
                                            class="text-base-500" 
                                        />
                                    </span>
                                    <span v-else-if="sortOrder === 'asc'" >
                                        <Icon 
                                            name="tabler:arrow-narrow-up" 
                                            size="16" 
                                            class="text-base-700" 
                                        />
                                    </span>
                                    <span v-else>
                                        <Icon   
                                            name="tabler:arrow-narrow-down" 
                                            size="16" 
                                            class="text-base-700" 
                                        />
                                    </span>
                                </template>
                            </div>
                        </th>
                    </tr>
                </thead>

                <tbody class="divide-y divide-base-100">
                    <tr v-if="loading">
                        <td :colspan="columns.length" class="px-6 py-20 text-center">
                            <Icon name="svg-spinners:ring-resize" size="24" class="text-brand-600" />
                        </td>
                    </tr>

                    <tr v-else-if="items.length === 0">
                        <td :colspan="columns.length" class="px-6 py-10 text-center text-base-400">
                            No data available.
                        </td>
                    </tr>

                    <tr v-else v-for="(item, index) in items" :key="index"
                        class="hover:bg-base-50/50 transition-colors align-top">
                        <td v-for="col in columns" :key="col.key"
                            class="px-6 py-4 text-base-700">
                            <!-- {{ `item-${col.key}` }} -->
                            <slot :name="`item-${col.key}`" :item="item">
                                {{ item[col . key] }}
                            </slot>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="flex items-center justify-between border-t border-base-100 px-6 py-4 text-base-700">
            <p class="text-sm">
                Showing {{ from }} to {{ to }} from {{ totalItems }} entries
            </p>

            <PaginationRoot 
                :total="totalItems" 
                :items-per-page="itemsPerPage" 
                :sibling-count="1"
                show-edges
                :page="currentPage" 
                @update:page="(val) => emit('update:currentPage', val)"
            >
                <PaginationList v-slot="{ items }" class="flex items-center gap-1">
                    <PaginationPrev
                        class="cursor-pointer flex size-9 items-center justify-center rounded-lg border border-base-200 hover:bg-base-50 disabled:opacity-50 disabled:cursor-default transition-colors">
                        <Icon name="solar:alt-arrow-left-outline" size="16" />
                    </PaginationPrev>

                    <template v-for="(page, index) in items">
                        <PaginationListItem v-if="page.type === 'page'" :key="index" :value="page.value"
                            class="cursor-pointer size-9 rounded-lg border border-base-200 text-sm font-medium transition-all data-[selected]:bg-brand-600 data-[selected]:text-white data-[selected]:border-brand-600 hover:bg-base-50">
                            {{ page.value }}
                        </PaginationListItem>
  
                        <PaginationEllipsis
                            v-else
                            :key="page.type"
                            :index="index"
                            class="flex size-9 items-center justify-center text-sm text-base-400"
                            >
                            &#8230;
                        </PaginationEllipsis>
                    </template>

                    <PaginationNext
                        class="cursor-pointer flex size-9 items-center justify-center rounded-lg border border-base-200 hover:bg-base-50 disabled:opacity-50 disabled:cursor-default transition-colors">
                        <Icon name="solar:alt-arrow-right-outline" size="16" />
                    </PaginationNext>
                </PaginationList>
            </PaginationRoot>
        </div>

    </div>
</template>
