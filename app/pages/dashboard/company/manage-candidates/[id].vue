<script setup>
useHead({
    title: 'Review Candidate - Uhuy'
});

const route = useRoute();
const postApplyId = route.params.id;

const { data: postApply, pending, error, refresh } = useFetchApi(`/company/candidates/${postApplyId}`, {
    key: `post-${postApplyId}`,
});

</script>

<template>
    <div class="w-full overflow-hidden rounded-2xl shadow-xs bg-white p-6">
        <div v-if="pending">
            Loading...
        </div>
        <div v-else-if="error">
            <ErrorDashboard :status="error.status" :message="error.statusMessage" />
        </div>
        <div v-else>
            <h3 class="mb-4 font-semibold text-lg">Personal Information</h3>

            <div class="grid grid-cols-12 gap-4 lg:gap-6">
                <div class="col-span-2">
                    <img v-if="postApply.data.user?.user_profile?.photo" :src="postApply.data.user.user_profile.photo" class="w-full h-auto object-cover rounded-xl" />
                    <img v-else src="/images/no-img.png" class="w-full h-auto object-cover rounded-xl" />
                </div>
                <div class="col-span-10">
                    <div class="grid grid-cols-2 gap-4 lg:gap-6">
                        <div class="col-span-2 lg:col-span-1">
                            <CandidateInformation label="Name" :content="postApply.data.user?.name" />
                            <CandidateInformation label="Birth Date" :content="useBirthDate(postApply.data.user?.user_profile?.birth_date)" />
                            <CandidateInformation label="Experience" :content="`${postApply.data.user?.user_profile?.experience_year} Year`" />
                            <CandidateInformation label="Phone" :content="postApply.data.user?.user_profile?.phone" />
                        </div>
                        <div class="col-span-2 lg:col-span-1">
                            <CandidateInformation label="Location" :content="postApply.data.user?.user_profile?.location" />
                            <CandidateInformation label="Full Address" :content="postApply.data.user?.user_profile?.full_address" />
                            <CandidateInformation label="About Me" :content="postApply.data.user?.user_profile?.about_me" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
