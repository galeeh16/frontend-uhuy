<script setup>
useHead({
    title: 'Manage Candidates - Uhuy'
});

const route = useRoute();

const cols = [
    {
        key: 'candidate',
        label: 'Candidate',
        sortable: true
    },
    {
        key: 'post_title',
        label: 'Post Title',
        sortable: true
    },
    {
        key: 'status',
        label: 'Status',
        sortable: true
    },
    {
        key: 'applied_at',
        label: 'Applied At',
        sortable: true
    },
    {
        key: 'updated_at',
        label: 'Updated At',
        sortable: true
    },
    {
        key: 'actions',
        label: 'Actions'
    }, // Kolom aksi
];

const loading = ref(true);
const errorMessage = ref('');

const sortBy = ref(''); // default sort
const sortOrder = ref('desc');
const search = ref(''); // state untuk search
const currentPage = ref(1); // state untuk page
const totalItems = ref(0); // state untuk total item
const itemsPerPage = ref(5); // State untuk per page item

const { data: candidates, pending, error, refresh } = useFetchApi('/company/candidates', {
    query: { 
        per_page: itemsPerPage,
        page: currentPage,
        search: search,
        sort_by: sortBy,
        sortOrder: sortOrder
    },
    // Setiap kali page berubah, anda boleh panggil API semula
    watch: [
        currentPage, 
        itemsPerPage,
        search,
        sortBy,
        sortOrder
    ],
    lazy: true,
    immediate: true,
});

// Hapus baris manual assignment yang lama, ganti dengan ini:
watch(candidates, (newPosts) => {
    if (newPosts?.meta) {
        totalItems.value = newPosts.meta.total;
        // Opsional: Jika ingin itemsPerPage sinkron dengan API
        itemsPerPage.value = newPosts.meta.per_page; 
    }
}, { immediate: true });

// set search value agar useFetchApi watch perubahan
const searchTable = (val) => {
    search.value = val;
}

const optionsStatus = [
    { label: 'PENDING', value: 'PENDING' },
    { label: 'ON REVIEW', value: 'ON_REVIEW' },
    { label: 'ACCEPTED', value: 'ACCEPTED' },
    { label: 'REJECTED', value: 'REJECTED' },
];

const { defineField, errors, handleSubmit, resetForm } = useForm({
    // validationSchema: toTypedSchema(CreatePostSchema),
    initialValues: {
        status: '',
    },
    validateOnModelUpdate: false,
});

const [status, statusAttrs] = defineField('status', {
    // JANGAN validasi ulang hanya karena nilainya berubah (saat reset)
    validateOnModelUpdate: false, 
    // Validasi HANYA saat user memilih sesuatu atau meninggalkan field
    validateOnChange: true,
    validateOnBlur: true,
});

</script>

<template>
    <div v-if="error">
        <ErrorDashboard :status="error.statusCode" :message="error.statusMessage" />
    </div>
    <div v-else-if="pending">
        Memuat halaman...
    </div>
    <div v-else>
        <ClientOnly>
            <Datatable 
                :key="route.fullPath"
                :columns="cols" 
                :items="candidates?.data || []"
                :total-items="totalItems" 
                :loading="pending"
                v-model:items-per-page="itemsPerPage"
                v-model:current-page="currentPage"
                v-model:sort-by="sortBy"
                v-model:sort-order="sortOrder"
                @search="searchTable"
            >
                <template #header>
                    <div class="px-6 py-4 flex justify-between">
                        <h3 class="mb-4 font-semibold text-lg">Manage Candidates</h3>
                    </div>
                </template>
    
                <template #item-candidate="{ item }">
                    <div class="flex gap-3 items-start">
                        <div class="rounded-lg bg-brand-100">
                            <img v-if="item.candidate_photo" :src="item.candidate_photo" class="size-10 object-cover rounded-lg" />
                            <div v-else class="size-10 flex items-center justify-center font-bold text-brand-600 text-lg">{{ item.candidate_name.charAt(0) }}</div>
                        </div>
                        <div>
                            <div class="font-semibold text-base-900 dark:text-white whitespace-nowrap">{{ item.candidate_name }}</div>
                            <div class="text-xs text-base-500 whitespace-nowrap">{{ item.candidate_email }}</div>
                        </div>
                    </div>
                </template>
    
                <template #item-post_title="{ item }">
                    <span class="whitespace-nowrap text-base-900 font-semibold">{{ item.post_title }}</span>
                </template>
    
                <template #item-status="{ item }">
                    <div v-if="item.status === 'PENDING'"
                        class="font-medium bg-base-50 border border-base-200 text-base-800 inline-flex items-center justify-center rounded-full text-xs uppercase py-0.75 px-3"
                    >
                        {{ item.status }}
                    </div>
                    <div v-else-if="item.status === 'ON_REVIEW'"
                        class="font-medium bg-amber-100 border border-amber-200 text-amber-800 inline-flex items-center justify-center rounded-full text-xs uppercase py-0.75 px-3"
                    >
                        {{ item.status }}
                    </div>
                    <div v-else-if="item.status === 'ACCEPTED'"
                        class="font-medium bg-green-100 border border-green-200 text-green-800 inline-flex items-center justify-center rounded-full text-xs uppercase py-0.75 px-3"
                    >
                        {{ item.status }}
                    </div>
                    <div v-else
                        class="font-medium bg-red-100 border border-red-200 text-red-800 inline-flex items-center justify-center rounded-full text-xs uppercase py-0.75 px-3"
                    >
                        {{ item.status }}
                    </div>
                </template>
    
                <template #item-applied_at="{ item }">
                    <div>{{ useDateTime(item.applied_at) }}</div>
                    <div class="text-xs text-base-400">{{ useTimeDiffHuman(item.applied_at) }}</div>
                </template>
    
                <template #item-updated_at="{ item }">
                    <div v-if="item.updated_at">
                        <div class="whitespace-nowrap">{{ useDateTime(item.updated_at) }}</div>
                        <div class="text-xs text-base-400 whitespace-nowrap">{{ useTimeDiffHuman(item.updated_at) }}</div>
                    </div>
                    <div v-else>
                        -
                    </div>
                </template>
    
                <template #item-actions="{ item }">
                    <div class="flex justify-start gap-2">
                        <ButtonLink 
                            :to="`/dashboard/company/manage-candidates/${item.id}`" 
                            variant="outline-primary"
                            size="sm"
                        >
                            <Icon name="ph:eye-light" size="16" />
                            Review
                        </ButtonLink>
                    </div>
                </template>
    
            </Datatable>
        </ClientOnly>
    </div>
</template>
