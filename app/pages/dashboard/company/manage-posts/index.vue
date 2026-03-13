<script setup>
useHead({
    title: 'Manage Posts - Uhuy'
});

const route = useRoute();
const { showToast } = useToastState();

const cols = [
    {
        key: 'company',
        label: 'Company',
        sortable: true
    },
    {
        key: 'post_title',
        label: 'Post Title',
        sortable: true
    },
    {
        key: 'location',
        label: 'Location',
        sortable: true
    },
    {
        key: 'employment_type',
        label: 'Employment Type'
    },
    {
        key: 'level_type',
        label: 'Level Type'
    },
    {
        key: 'salary',
        label: 'Salary'
    },
    {
        key: 'total_applied',
        label: 'Total Applied'
    },
    {
        key: 'created_at',
        label: 'Created At'
    },
    {
        key: 'updated_at',
        label: 'Updated At'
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

const { data: posts, pending, error, refresh } = useFetchApi('/company/posts', {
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
watch(posts, (newPosts) => {
    if (newPosts?.data?.meta) {
        totalItems.value = newPosts.data.meta.total;
        // Opsional: Jika ingin itemsPerPage sinkron dengan API
        itemsPerPage.value = newPosts.data.meta.per_page; 
    }
}, { immediate: true });

// set search value agar useFetchApi watch perubahan
const searchTable = (val) => {
    search.value = val;
}

const deletePost = async (postId) => {
    loading.value = true;
    errorMessage.value = '';

    try {
        const response = await useApi(`/company/posts/${postId}`, {
            method: 'DELETE'
        });

        showToast('Success', response?.message || 'Post has been delete successfully', 'success', 3000);
        refresh();
    } catch (error) {
        console.error(error);
        errorMessage.value = error.data?.message || 'Whoops, something went wrong.';
    } finally {
        loading.value = false;
    }
}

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
                :items="posts?.data?.items || []"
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
                        <h3 class="mb-4 font-semibold text-lg">Manage Posts</h3>
                        <ButtonLink to="/dashboard/company/manage-posts/create">
                            <Icon name="tabler:plus" class="size-4!" />
                            Create post
                        </ButtonLink>
                    </div>
                </template>
    
                <template #item-company="{ item }">
                    <div class="flex gap-3 items-start">
                        <div class="rounded-lg bg-brand-100">
                            <img v-if="item.company?.profile?.photo" :src="item.company.profile.photo" class="size-10 object-cover rounded-lg" />
                            <div v-else class="size-10 flex items-center justify-center font-bold text-brand-600 text-lg">{{ item.company?.name.charAt(0) }}</div>
                        </div>
                        <div>
                            <div class="font-semibold text-base-900 dark:text-white whitespace-nowrap">{{ item.company?.name }}</div>
                            <div class="text-xs text-base-500 whitespace-nowrap">{{ item.company?.email }}</div>
                        </div>
                    </div>
                </template>
    
                <template #item-post_title="{ item }">
                    <span class="text-base-800 font-semibold whitespace-nowrap">{{ item.post_title }}</span>
                </template>
    
                <template #item-location="{ item }">
                    <span class="whitespace-nowrap">{{ item.location }}</span>
                </template>
    
                <template #item-employment_type="{ item }">
                    <span class="whitespace-nowrap">{{ item.employment_type }}</span>
                </template>
    
                <template #item-level_type="{ item }">
                    <span class="whitespace-nowrap">{{ item.level_type }}</span>
                </template>
    
                <template #item-salary="{ item }">
                    <div v-if="item.salary">
                        <span class="whitespace-nowrap">{{ item.salary }}</span>
                    </div>
                    <div v-else>
                        -
                    </div>
                </template>
    
                <template #item-total_applied="{ item }">
                    <div v-if="item.total_applied">
                        <span class="whitespace-nowrap">{{ item.total_applied }}</span>
                    </div>
                    <div v-else>
                        0
                    </div>
                </template>
    
                <template #item-created_at="{ item }">
                    <div class="whitespace-nowrap">{{ useDateTime(item.created_at) }}</div>
                    <div class="text-xs text-base-400 whitespace-nowrap">{{ useTimeDiffHuman(item.created_at) }}</div>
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
                        <NuxtLink :to="`/dashboard/company/manage-posts/${item.id}`" class="p-2 cursor-pointer hover:bg-base-100 rounded-lg transition-colors">
                            <Icon name="solar:pen-linear" size="16" />
                        </NuxtLink>
    
                        <AlertDialog title="Delete post?" action-text="Yes, Delete" @confirm="deletePost(`${item.id}`)">
                            <template #trigger>
                                <button class="p-2 cursor-pointer hover:bg-red-50 text-red-500 rounded-lg transition-colors">
                                    <Icon name="solar:trash-bin-minimalistic-outline" size="18" />
                                </button>
                            </template>
    
                            This action will permanently delete the <strong>{{ item.post_title }}</strong> data from the database.
                        </AlertDialog>
    
                    </div>
                </template>
            </Datatable>
        </ClientOnly>
    </div>
</template>
