<script setup>
import {
    TabsRoot,
    TabsList,
    TabsTrigger,
    TabsContent
} from 'reka-ui';

useHead({
    title: 'Home - My App'
});

const cols = [{
        key: 'name',
        label: 'User',
        sortable: true
    },
    {
        key: 'role',
        label: 'Role'
    },
    {
        key: 'status',
        label: 'Status'
    },
    {
        key: 'actions',
        label: 'Actions'
    }, // Kolom aksi
];

const users = ref([
    {
        name: 'Alex Doe',
        email: 'alex@example.com',
        role: 'Admin',
        status: 'active'
    },
    {
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'Editor',
        status: 'pending'
    },
]);

const isLoading = ref(false);

const currentPage = ref(1);
const totalItems = ref(96); // Contoh data dari API
const itemsPerPage = 10;

// Setiap kali page berubah, anda boleh panggil API semula
watch(currentPage, (newPage) => {
    console.log('Fetching data for page:', newPage)
    // fetchUsers(newPage)
});
</script>

<template>
    <div class="space-y-6">
        <div>
            <h1 class="text-3xl font-bold tracking-tight text-base-900 dark:text-base-100">Welcome Back, Alex</h1>
            <p class="text-base-500">Here's what's happening with your store today.</p>
        </div>

        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div v-for="i in 4" :key="i"
                class="rounded-xl bg-white shadow-xs p-6 dark:border-base-800 dark:bg-base-900">
                <div class="flex items-center justify-between">
                    <p class="text-sm font-medium text-base-500">Total Revenue</p>
                    <Icon name="solar:dollar-linear" class="text-base-400 size-6!" />
                </div>
                <div class="mt-2 flex items-baseline gap-2">
                    <h3 class="text-2xl font-bold">$45,231</h3>
                    <span class="text-xs font-medium text-emerald-500">+12.5%</span>
                </div>
            </div>
        </div>

        <div class="p-5 bg-white shadow-xs rounded-xl">
            <h3 class="mb-4 font-semibold text-lg">Modal</h3>

            <div class="flex gap-3">
                <Dialog title="Title dialog">
                    <template #trigger>
                        <Button>
                            Modal Medium (default)
                        </Button>
                    </template>
                </Dialog>

                <Dialog title="Title dialog" size="lg">
                    <template #trigger>
                        <Button>
                            Modal Large
                        </Button>
                    </template>
                </Dialog>

                <Dialog title="Title dialog" size="xl">
                    <template #trigger>
                        <Button>
                            Modal XL
                        </Button>
                    </template>
                </Dialog>

                <Dialog title="Title dialog" size="xxl">
                    <template #trigger>
                        <Button>
                            Modal XXL
                        </Button>
                    </template>
                </Dialog>
            </div>
        </div>

        <div class="p-5 bg-white shadow-xs rounded-xl">
            <h3 class="mb-4 font-semibold text-lg">Alert Dialog</h3>

            <AlertDialog title="Hapus Akun dsadsa" action-text="Ya, Hapus" @confirm="console.log('hapus id', 1)">
                <template #trigger>
                    <Button>
                        Alert Dialog
                    </Button>
                </template>

                Tindakan ini akan menghapus data <strong>dsadsasda</strong> secara permanen dari database.
            </AlertDialog>
        </div>

        <div class="p-5 bg-white shadow-xs rounded-xl">
            <h3 class="mb-4 font-semibold text-lg">Toast</h3>

            <BaseToast title="Upgrade available" content="We've just released Radix 3.0!">
                <button @click="handleUpgrade">
                    Upgrade
                </button>
            </BaseToast>
        </div>

        <ClientOnly>
            <Datatable 
                :columns="cols" 
                :items="users"
                :total-items="totalItems" 
                :items-per-page="itemsPerPage"
                :loading="isLoading"
                v-model:current-page="currentPage"
            >
                <template #header>
                    <div class="px-6 py-4">
                        <h3 class="mb-4 font-semibold text-lg">Datatable</h3>
                    </div>
                </template>

                <template #actions>
                    SINI ACTIONS
                </template>

                <template #item-name="{ item }">
                    <div class="flex flex-col">
                        <span class="font-semibold text-base-900 dark:text-white">{{ item . name }}</span>
                        <span class="text-xs text-base-500">{{ item . email }}</span>
                    </div>
                </template>

                <template #item-status="{ item }">
                    <span
                        :class="[
                            'px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider',
                            item.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        ]">
                        {{ item . status }}
                    </span>
                </template>

                <template #item-actions="{ item }">
                    <div class="flex justify-start gap-2">
                        <button class="p-2 hover:bg-base-100 rounded-lg transition-colors">
                            <Icon name="ph:pencil-line" size="18" />
                        </button>
                        <button class="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors">
                            <Icon name="ph:trash" size="18" />
                        </button>
                    </div>
                </template>

            </Datatable>
        </ClientOnly>

        <TabsRoot default-value="overview" class="w-full">
            <TabsList class="flex border-b border-base-200 dark:border-base-800 mb-4">
                <TabsTrigger value="overview"
                    class="px-4 py-2 text-sm font-medium text-base-500 data-[state=active]:border-b-2 data-[state=active]:border-brand-600 data-[state=active]:text-brand-600">
                    Overview
                </TabsTrigger>
                <TabsTrigger value="reports"
                    class="px-4 py-2 text-sm font-medium text-base-500 data-[state=active]:border-b-2 data-[state=active]:border-brand-600 data-[state=active]:text-brand-600">
                    Reports
                </TabsTrigger>
            </TabsList>

            <TabsContent value="overview"
                class="bg-white rounded-xl border border-dashed border-base-300 p-12 text-center dark:border-base-700 dark:bg-base-900">
                <Icon name="ph:chart-bar-duotone" size="48" class="mx-auto text-base-300" />
                <p class="mt-2 text-base-500 font-medium">No data available for the selected period.</p>
            </TabsContent>

            <TabsContent value="reports"
                class="bg-white rounded-xl border border-dashed border-base-300 p-12 text-center dark:border-base-700 dark:bg-base-900">
                <Icon name="tabler:viewfinder" size="48" class="mx-auto text-base-300" />
                <p class="mt-2 text-base-500 font-medium">Tab Report</p>
            </TabsContent>
        </TabsRoot>
    </div>
</template>
