<script setup>
import { useClipboard, useBrowserLocation } from '@vueuse/core';

definePageMeta({
    layout: 'landing'
});

const route = useRoute();
const id = route.params.id;

const { data: post, pending, error } = await useFetchApi(`/posts/${id}`, {
    key: `post-${id}`,
    lazy: false
});

// SEO Meta dinamis berdasarkan data post
useSeoMeta({
    title: () => post.value?.data.post_title + ' - Uhuy' || 'Loading Job...',
    description: () => post.value?.data.post_title || 'Detail lowongan kerja'
});

const formatType = (type) => type?.replaceAll('_', ' ').toUpperCase();

// Mendapatkan lokasi browser secara reaktif
const location = useBrowserLocation();
const { showToast } = useToastState()

// Inisialisasi clipboard dengan sumber URL yang dinamis
const { copy, copied, isSupported } = useClipboard({ 
  source: () => location.value.href 
});

const copyUrl = () => {
  if (isSupported.value) {
    copy()
  }
}

const handleApplyJob = async (postId) => {
   try {
        const response = await useApi(`/talent/posts/${postId}/apply`, {
            method: 'POST',
        });
        
        showToast(response.message, '', 'success');
    } catch (err) {

    }
}
</script>

<template>
    <div class="container mx-auto px-4">
        <div v-if="pending">
            masih load 
        </div>

        <div v-else-if="error">
            <div class="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mt-10">
                <p>{{ error.status }}</p>
                <p class="font-bold">{{ error.message }}</p>
            </div>
        </div>

        <div v-else>
            <div class="h-120 overflow-hidden rounded-2xl">
                <img src="/images/background-post.jpeg" :alt="`Background ${post.data.post_title}`" class="w-full h-120 object-cover rounded-2xl bg-center bg-no-repeat border border-base-50">
            </div>

            <div class="mt-10">
                <h1 class="text-4xl font-bold">{{ post.data.post_title }}</h1>

                <div class="grid grid-cols-12 gap-6 lg:gap-8 mt-10">
                    <div class="col-span-8">
                        <div class="flex justify-between items-center gap-4">
                            <h4 class="text-lg">
                                by 
                                <NuxtLink :to="`/companies/${id}`" class="font-semibold text-brand-700 hover:underline">
                                    {{ post.data.company.name }}
                                </NuxtLink>
                                at
                                {{ useTimeDiffHuman(post.data.created_at) }}
                            </h4>

                            <div class="flex items-center gap-2">
                                <Tooltip content="Copied!" :open="copied">
                                    <Button 
                                        @on-click="copyUrl"
                                        class="rounded-full! px-5! py-1!" size="lg" variant="outline-primary">
                                        Copy URL
                                        <Icon name="solar:share-outline" size="12!" />
                                    </Button>
                                </Tooltip>

                                <Button 
                                    @on-click="handleApplyJob(`${post.data.id}`)"
                                    class="rounded-full! px-5!" size="lg"
                                >
                                    Apply Now
                                </Button>
                            </div>
                        </div>

                        <div class="mt-8">
                            <h4 class="font-semibold text-lg">Overview</h4>
                            <div class="font-normal text-base-600 leading-6 mt-2" v-html="post.data.overview"></div>

                            <h4 class="font-semibold text-lg mt-10">Responsibilities</h4>
                            <div class="font-normal text-base-600 leading-6 mt-2 list" v-html="post.data.responsibilities"></div>

                            <h4 class="font-semibold text-lg mt-10">Requirements</h4>
                            <div class="font-normal text-base-600 leading-6 mt-2 list" v-html="post.data.requirements"></div>

                            <h4 class="font-semibold text-lg mt-10">Skills</h4>
                            <div class="font-normal text-base-600 leading-6 mt-2 list" v-html="post.data.skills"></div>
                        </div>
                    </div>

                    <div class="col-span-4 space-y-8">
                        <div class="w-full bg-base-100 rounded-2xl p-6 space-y-4">
                            <div class="space-y-0.5">
                                <div class="text-base-500 text-sm">Experience</div>
                                <div>Min {{ post.data.experience_year }} Year</div>
                            </div>

                            <div class="space-y-0.5">
                                <div class="text-base-500 text-sm">Employment Type</div>
                                <div>{{ formatType(post.data.employment_type) }}</div>
                            </div>

                            <div class="space-y-0.5">
                                <div class="text-base-500 text-sm">Level Type</div>
                                <div>{{ formatType(post.data.level_type) }}</div>
                            </div>
                        </div>

                        <div class="w-full bg-base-100 rounded-2xl p-6 space-y-4">
                            <div class="flex gap-4">
                                <div>
                                    <div class="rounded-xl bg-brand-100">
                                        <img v-if="post.data.company.profile.photo" :src="post.data.company.profile.photo" class="size-14 object-cover rounded-xl" />
                                        <div v-else class="size-14 flex items-center justify-center font-bold text-brand-700 text-xl">{{ post.data.company.name.charAt(0) }}</div>
                                    </div>
                                </div>
                                <div>
                                    <div class="text-lg font-semibold">{{ post.data.company.name }}</div>
                                    <NuxtLink :to="`/companies/${post.data.company.id}`" class="text-brand-700 text-sm hover:underline">
                                        View Profile
                                    </NuxtLink>
                                </div>
                            </div>

                            <div class="space-y-0.5">
                                <div class="text-base-500 text-sm">Location</div>
                                <div>{{ post.data.company.profile.location }}</div>
                            </div>

                            <div class="space-y-0.5">
                                <div class="text-base-500 text-sm">Address</div>
                                <div>{{ post.data.company.profile.address }}</div>
                            </div>

                            <div class="space-y-0.5">
                                <div class="text-base-500 text-sm">Company Size</div>
                                <div>{{ useFormatRibuan(post.data.company.profile.company_size) }} employees</div>
                            </div>

                            <div class="space-y-0.5">
                                <div class="text-base-500 text-sm">Founded in</div>
                                <div>{{ post.data.company.profile.founded_in }}</div>
                            </div>

                            <div class="space-y-0.5">
                                <div class="text-base-500 text-sm">Website</div>
                                <div>
                                    <span v-if="post.data.company.profile.website_url">{{ post.data.company.profile.website_url }}</span>
                                    <span v-else>-</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
</template>

<style>
.list > ul {
    list-style-type: disc !important;
    margin-left: 1.7rem;
}
.list > ul > li {
    line-height: 32px;
}
</style>