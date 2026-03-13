<script setup>
import { toTypedSchema } from '@vee-validate/valibot';
import { useForm } from 'vee-validate';
import { CreatePostSchema } from '~/schemas/company/posts';
import { onMounted } from 'vue';

useHead({
    title: 'Edit posts - Uhuy'
});

const { showToast } = useToastState();
const route = useRoute();
const id = route.params.id;

const optionsEmploymentType = [
    { label: 'Work From Home', value: 'work_from_home' },
    { label: 'Full Time', value: 'full_time' },
    { label: 'Remote', value: 'remote' },
    { label: 'Contract', value: 'contract' },
];

const optionsLevelType = [
    { label: 'Junior', value: 'junior' },
    { label: 'Middle', value: 'middle' },
    { label: 'Senior', value: 'senior' },
    { label: 'Head', value: 'head' },
];

const loading = ref(false);
const errorMessage = ref('');

const { defineField, errors, handleSubmit, resetForm } = useForm({
    validationSchema: toTypedSchema(CreatePostSchema),
    initialValues: {
        postTitle: '',
        location: '',
        overview: '',
        responsibilities: '',
        requirements: '',
        skills: '',
        experienceYear: '',
        employmentType: '',
        levelType: '',
        salary: '',
    },
    validateOnModelUpdate: false,
});

const [postTitle, postTitleAttrs] = defineField('postTitle');
const [location, locationAttrs] = defineField('location');
const [overview, overviewAttrs] = defineField('overview', {
    validateOnBlur: true,
    validateOnInput: false, 
});
const [responsibilities, responsibilitiesAttrs] = defineField('responsibilities');
const [requirements, requirementsAttrs] = defineField('requirements');
const [skills, skillsAttrs] = defineField('skills');
const [experienceYear, experienceYearAttrs] = defineField('experienceYear');
const [employmentType, employmentTypeAttrs] = defineField('employmentType', {
    // JANGAN validasi ulang hanya karena nilainya berubah (saat reset)
    validateOnModelUpdate: false, 
    // Validasi HANYA saat user memilih sesuatu atau meninggalkan field
    validateOnChange: true,
    validateOnBlur: true,
});
const [levelType, levelTypeAttrs] = defineField('levelType', {
    // JANGAN validasi ulang hanya karena nilainya berubah (saat reset)
    validateOnModelUpdate: false, 
    // Validasi HANYA saat user memilih sesuatu atau meninggalkan field
    validateOnChange: true,
    validateOnBlur: true,
});
const [salary, salaryAttrs] = defineField('salary');

const { data: post, pending, error, refresh } = await useFetchApi(`/company/posts/${id}`, {
    key: `post-${id}`,
    lazy: false
});

onMounted(() => {
    if (post.value?.data) {
        const data = post.value.data;

        // resetForm tidak hanya mengosongkan, tapi bisa mengisi nilai baru 
        // tanpa memicu pesan error validasi di awal
        resetForm({
            values: {
                postTitle: data.post_title || '',
                location: data.location || '',
                overview: data.overview || '',
                responsibilities: data.responsibilities || '',
                requirements: data.requirements || '',
                skills: data.skills || '',
                experienceYear: data.experience_year.toString() || '',
                employmentType: data.employment_type || '',
                levelType: data.level_type || '',
                salary: data.salary.toString() || '',
            }
        });
    }
});

const handleUpdatePost = handleSubmit(async (inputValues) => {
    loading.value = true;
    errorMessage.value = '';

    // process data
    try {
        const response = await useApi(`/company/posts/${id}`, {
            method: 'PUT',
            body: {
                post_title: inputValues.postTitle,
                location: inputValues.location,
                overview: inputValues.overview,
                responsibilities: inputValues.responsibilities,
                requirements: inputValues.requirements,
                skills: inputValues.skills,
                experience_year: inputValues.experienceYear,
                employment_type: inputValues.employmentType,
                level_type: inputValues.levelType,
                salary: inputValues.salary
            }
        });

        showToast(response.message, '', 'success');
    } catch (error) {
        console.error(error);
        errorMessage.value = error.data?.message || 'Whoops, something went wrong.';
    } finally {
        loading.value = false;
    }
});
</script>

<template>
    <div class="mb-6">
        <ButtonLink to="/dashboard/company/manage-posts">
            <Icon name="tabler:arrow-narrow-left" class="size-5!" />
            <span>Back to manage posts</span>
        </ButtonLink>
    </div>

    <div class="grid grid-cols-12 bg-white rounded-xl shadow-xs p-6">
        <div class="col-span-12 lg:col-span-6">
            <h1 class="font-semibold text-lg lg:text-xl">Update post</h1>

            <!-- Form -->
            <form method="post" @submit="handleUpdatePost" class="mt-6 lg:mt-8">
                <div class="space-y-5">

                    <!-- Post title -->
                    <div>
                        <FormInput
                            v-model="postTitle"
                            v-bind="postTitleAttrs"
                            id="postTitle"
                            name="postTitle"
                            label="Post Title"
                            placeholder="Enter post title"
                            :error="errors.postTitle"
                        /> 
                    </div>

                    <!-- Location -->
                    <div>
                        <FormInput
                            v-model="location"
                            v-bind="locationAttrs"
                            id="location"
                            name="location"
                            label="Location"
                            placeholder="Enter location"
                            :error="errors.location"
                        /> 
                    </div>

                    <!-- Overview -->
                    <div>
                        <FormEditor 
                            v-model="overview" 
                            id="overview"
                            name="overview"
                            label="Overview"
                            placeholder="Enter overview"
                            :error="errors.overview"
                        />
                    </div>

                    <!-- Responsibilities -->
                    <div>
                        <FormEditor 
                            v-model="responsibilities" 
                            id="responsibilities"
                            name="responsibilities"
                            label="Responsibilities"
                            placeholder="Enter responsibilities"
                            :error="errors.responsibilities"
                        />
                    </div>

                    <!-- Requirements -->
                    <div>
                        <FormEditor 
                            v-model="requirements" 
                            id="requirements"
                            name="requirements"
                            label="Requirements"
                            placeholder="Enter requirements"
                            :error="errors.requirements"
                        />
                    </div>

                    <!-- Skills -->
                    <div>
                        <FormEditor 
                            v-model="skills" 
                            id="skills"
                            name="skills"
                            label="Skills"
                            placeholder="Enter skills"
                            :error="errors.skills"
                        />
                    </div>

                    <!-- Experience Year -->
                    <div>
                        <FormInput
                            v-model="experienceYear"
                            v-bind="experienceYearAttrs"
                            id="experienceYear"
                            name="experienceYear"
                            label="Experience Year"
                            placeholder="Enter experience year"
                            :error="errors.experienceYear"
                        /> 
                    </div>

                    <!-- Employment Type -->
                    <div>
                        <FormSelect
                            v-model="employmentType"
                            v-bind="employmentTypeAttrs"
                            :options="optionsEmploymentType"
                            id="employmentType"
                            name="employmentType"
                            label="Employment Type"
                            placeholder="Select employment type"
                            :error="errors.employmentType"
                        />
                    </div>

                    <!-- Level Type -->
                    <div>
                        <FormSelect
                            v-model="levelType"
                            v-bind="levelTypeAttrs"
                            :options="optionsLevelType"
                            id="levelType"
                            name="levelType"
                            label="Level Type"
                            placeholder="Enter level type"
                            :error="errors.levelType"
                        /> 
                    </div>

                    <!-- Salary -->
                    <div>
                        <FormInput
                            v-model="salary"
                            v-bind="salaryAttrs"
                            id="salary"
                            type="currency"
                            name="salary"
                            label="Salary"
                            placeholder="Enter salary"
                            :error="errors.salary"
                        /> 
                    </div>

                    <!-- Button -->
                    <div>
                        <Button type="submit" class="w-full" :is-loading="loading">
                            Create
                        </Button>
                    </div>

                </div>
            </form>
        </div>
    </div>
</template>
