<script setup>
import {
    PaginationList,
    PaginationListItem,
    PaginationNext,
    PaginationPrev,
    PaginationRoot,
    PaginationEllipsis
} from 'reka-ui';

// State untuk view mode
const viewMode = ref('grid'); // default ke grid
// State untuk halaman aktif
const currentPage = ref(1);
// State untuk per page item
const perPage = ref(9);

const formatType = (type) => type?.replaceAll('_', ' ').toUpperCase();

// Langsung panggil wrapper yang kita buat
const { data: jobs, pending, error } = await useFetchApi('/posts', {
    query: { 
        per_page: perPage,
        page: currentPage
    },
    // Opsional: Menjamin fetch ulang jika terjadi perubahan pada ref ini
    watch: [currentPage, perPage]
});

</script>

<template>
    <div class="min-h-screen bg-white p-6 md:p-12 lg:py-20">
        <div class="max-w-7xl mx-auto">

            <header class="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 class="text-4xl font-extrabold text-base-900 tracking-tight">Job Exploration</h1>
                    <p class="text-base-500 text-lg mt-2">Find your next career move today</p>
                </div>

                <div class="flex bg-base-100 p-1.5 rounded-xl w-fit">
                    <button 
                        @click="viewMode = 'grid'"
                        :class="viewMode === 'grid' ? 'bg-white shadow-sm text-brand-600' : 'text-base-500'"
                        class="p-2 cursor-pointer rounded-lg transition-all duration-300 flex items-center gap-2 text-sm font-bold"
                    >
                        <Icon name="pixel:grid" size="16" />
                    </button>
                    <button 
                        @click="viewMode = 'list'"
                        :class="viewMode === 'list' ? 'bg-white shadow-sm text-brand-600' : 'text-base-500'"
                        class="p-2 cursor-pointer rounded-lg transition-all duration-300 flex items-center gap-2 text-sm font-bold"
                    >
                        <Icon name="pixel:bullet-list" size="20" />
                    </button>
                </div>
            </header>

            <div v-if="pending" class="grid grid-cols-12 gap-8">
                <div v-for="i in 9" :key="i" class="col-span-12 md:col-span-4 h-74 bg-base-100 animate-pulse rounded-2xl"></div>
            </div>

            <div v-else-if="jobs?.data?.items">
                <TransitionGroup 
                    tag="div" 
                    name="list-animation"
                    :class="viewMode === 'grid' 
                        ? 'grid grid-cols-12 gap-8' 
                        : 'flex flex-col gap-4'"
                >
                    <div v-for="job in jobs.data.items" :key="job.id"
                        :class="viewMode === 'grid' 
                            ? 'col-span-12 md:col-span-6 lg:col-span-4' 
                            : 'w-full'"
                        class="group relative bg-white border border-base-300 rounded-3xl p-6 transition-all duration-500 hover:shadow-xl"
                    >
                        <div :class="viewMode === 'list' ? 'flex flex-col md:flex-row md:items-center gap-6' : ''">
                            
                            <div class="flex justify-between items-start" :class="viewMode === 'list' ? 'md:w-1/4' : 'mb-6'">
                                <div class="rounded-xl bg-brand-100">
                                    <img v-if="job.company.profile.photo" :src="job.company.profile.photo" class="size-14 object-cover rounded-xl" />
                                    <div v-else class="size-14 flex items-center justify-center font-bold text-brand-600 text-xl">{{ job.company.name.charAt(0) }}</div>
                                </div>
                                <span :class="viewMode === 'list' ? 'md:hidden' : ''" class="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-base-200 text-base-900">
                                    {{ job.level_type }}
                                </span>
                            </div>

                            <div :class="viewMode === 'list' ? 'grow' : ''">
                                <h3 class="text-xl font-bold text-base-900 leading-snug mb-1 group-hover:text-brand-700 transition-colors">
                                    {{ job.post_title }}
                                </h3>

                                <div :class="[
                                    'flex items-center mt-4 gap-5 mb-2',
                                    viewMode === 'grid' ? 'justify-between' : ''
                                ]">
                                    <div class="flex items-center gap-2">
                                        <Icon name="solar:buildings-2-linear" />
                                        <p class="text-base-800 font-medium">{{ job.company.name }}</p>
                                    </div>
                                    <span class="flex text-sm items-center gap-1.5 text-base-500 font-light">
                                        <Icon name="solar:clock-circle-outline" size="14" />
                                        {{ useTimeDiffHuman(job.created_at) }}
                                    </span>
                                </div>

                                <div class="flex items-center gap-4 text-sm text-base-600" :class="viewMode === 'list' ? '' : 'mb-6'">
                                    <span class="flex items-center gap-1">
                                        <Icon name="solar:map-point-outline" />
                                        {{ job.location }}
                                    </span>

                                    <span class="flex items-center gap-1">
                                        <span class="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                                        {{ formatType(job.employment_type) }}
                                    </span>

                                    <span v-if="viewMode === 'list'" class="hidden md:block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-base-100 text-base-600">
                                        {{ job.level_type }}
                                    </span>
                                </div>
                            </div>

                            <div :class="viewMode === 'list' ? 'md:w-1/4' : ''">
                                <NuxtLink :to="`/posts/${job.id}`"
                                    class="flex items-center justify-center text-sm w-full py-3 px-4 rounded-xl bg-base-100 border border-base-200 text-base-900 font-bold shadow-sm hover:bg-brand-700 hover:text-white transition-all duration-300">
                                    View Details
                                    <svg class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </NuxtLink>
                            </div>
                        </div>
                    </div>
                </TransitionGroup>

                <div class="mt-16 flex justify-center">
                    <PaginationRoot 
                        :total="jobs?.data?.meta?.total || 0" 
                        :items-per-page="jobs?.data?.meta?.per_page || 9" 
                        :sibling-count="1"
                        show-edges
                        v-model:page="currentPage"
                    >
                        <PaginationList v-slot="{ items }" class="flex items-center gap-2">
                            <PaginationPrev
                                class="cursor-pointer flex size-10 items-center justify-center rounded-lg border border-base-300 bg-white hover:bg-base-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                                <Icon name="solar:alt-arrow-left-outline" size="18" />
                            </PaginationPrev>

                            <template v-for="(page, index) in items">
                                <PaginationListItem 
                                    v-if="page.type === 'page'" 
                                    :key="index" 
                                    :value="page.value"
                                    class="cursor-pointer size-10 flex items-center justify-center rounded-lg border border-base-300 bg-white text-sm font-medium transition-all hover:border-brand-600 hover:text-brand-600 data-[selected]:bg-brand-600 data-[selected]:text-white data-[selected]:border-brand-600"
                                >
                                    {{ page.value }}
                                </PaginationListItem>
                                
                                <PaginationEllipsis
                                    v-else
                                    :key="page.type"
                                    :index="index"
                                    class="flex size-10 items-center justify-center text-sm text-base-400"
                                >
                                    &#8230;
                                </PaginationEllipsis>
                            </template>

                            <PaginationNext
                                class="cursor-pointer flex size-10 items-center justify-center rounded-lg border border-base-300 bg-white hover:bg-base-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                                <Icon name="solar:alt-arrow-right-outline" size="18" />
                            </PaginationNext>
                        </PaginationList>
                    </PaginationRoot>
                </div>
            </div>

            <div v-else>
                ga ada data
            </div>
        </div>
    </div>
</template>

<style scoped>
/* Transisi List */
.list-animation-move,
.list-animation-enter-active,
.list-animation-leave-active {
  transition: all 0.5s ease;
}

.list-animation-enter-from,
.list-animation-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

/* Memastikan elemen tidak "melompat" saat elemen lain dihapus/pindah */
.list-animation-leave-active {
  position: absolute;
}
</style>
