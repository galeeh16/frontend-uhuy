<script setup>
useHead({
    title: 'Applied Posts - Uhuy'
});

const route = useRoute();

const cols = [
    {
        key: 'company_id',
        label: 'Company',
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
        label: 'Applied At'
    },
];

// const isLoading = ref(false);

const sortBy = ref(''); // default sort
const sortOrder = ref('desc');
const search = ref(''); // state untuk search
const currentPage = ref(1); // state untuk page
const totalItems = ref(0); // state untuk total item
const itemsPerPage = ref(5); // State untuk per page item

const { data: appliedPosts, pending, error } = useFetchApi('/talent/applied/posts', {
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
// itemsPerPage.value = appliedPosts.value?.meta?.per_page ?? 10;
// totalItems.value = appliedPosts.value?.meta?.total ?? 5;

// Hapus baris manual assignment yang lama, ganti dengan ini:
watch(appliedPosts, (newPosts) => {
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

onUnmounted(() => {
    // console.log('onbeforeunmount');
});
</script>

<template>
    <div v-if="error">
        <ErrorDashboard :status="error.statusCode" :message="error.statusMessage" />
    </div>
    <div>
        <ClientOnly>
            <Datatable 
                :columns="cols" 
                :items="appliedPosts?.data || []"
                :total-items="totalItems" 
                :loading="pending"
                v-model:items-per-page="itemsPerPage"
                v-model:current-page="currentPage"
                v-model:sort-by="sortBy"
                v-model:sort-order="sortOrder"
                :search-query="search"
                @on-search="searchTable"
            >
                <template #header>
                    <div class="px-6 py-4">
                        <h3 class="mb-4 font-semibold text-lg">Applied Posts</h3>
                    </div>
                </template>
    
                <template #item-company_id="{ item }">
                    <div class="flex gap-3 items-start">
                        <div class="rounded-lg bg-brand-100">
                            <img v-if="item.company?.profile?.photo" :src="item.company.profile.photo" class="size-10 object-cover rounded-lg" />
                            <div v-else class="size-10 flex items-center justify-center font-bold text-brand-600 text-lg">{{ item.company.name.charAt(0) }}</div>
                        </div>
                        <div>
                            <div class="font-semibold text-base-900 dark:text-white">{{ item.company?.name }}</div>
                            <div class="text-xs text-base-500 font-light">{{ item.company?.email }}</div>
                        </div>
                    </div>
                </template>
    
                <template #item-post_title="{ item }">
                    <span class="text-base-800">{{ item.post_title }}</span>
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
                    <div class="text-xs text-base-500 font-light">{{ useTimeDiffHuman(item.applied_at) }}</div>
                </template>
    
            </Datatable>
        </ClientOnly>
    </div>
</template>