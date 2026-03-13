<script setup>
import { toTypedSchema } from '@vee-validate/valibot';
import { useForm } from 'vee-validate';
import { ProfileSchema } from '~/schemas/talent/profile';

useHead({
    title: 'Profile Setting - Uhuy'
});

const { user } = useAuth();
const { showToast } = useToastState();

const loading = ref(false);
const errorMessage = ref('');

const optionsAvailabilityForWork = [
    { label: 'Yes', value: true },
    { label: 'No', value: false },
];

const { defineField, errors, handleSubmit, resetForm, values: valuesPersonalInformation } = useForm({
    validationSchema: toTypedSchema(ProfileSchema),
    initialValues: {
        name: '',
        location: '',
        fullAddress: '',
        aboutMe: '',
        phone: '',
        photo: '',
        cv: '',
        portfolio: '',
        birthDate: '',
        experienceYear: '',
        availabilityForWork: ''
    },
    validateOnModelUpdate: false,
});

const [name, nameAttrs] = defineField('name');
const [location, locationAttrs] = defineField('location');
const [fullAddress, fullAddressAttrs] = defineField('fullAddress');
const [aboutMe, aboutMeAttrs] = defineField('aboutMe');
const [phone, phoneAttrs] = defineField('phone');
const [photo, photoAttrs] = defineField('photo');
const [cv, cvAttrs] = defineField('cv');
const [portfolio, portfolioAttrs] = defineField('portfolio');
const [birthDate, birthDateAttrs] = defineField('birthDate');
const [experienceYear, experienceYearAttrs] = defineField('experienceYear');
const [availabilityForWork, availabilityForWorkAttrs] = defineField('availabilityForWork');

const submitPersonalInformation = handleSubmit(async (values) => {
    loading.value = true;
    errorMessage.value = '';

    try {
        const formData = new FormData();

        formData.append('location', values.location);
        formData.append('full_address', values.fullAddress);
        formData.append('about_me', values.aboutMe);
        formData.append('phone', values.phone);
        formData.append('birth_date', values.birthDate);
        formData.append('experience_year', values.experienceYear);
        formData.append('availability_for_work', +values.availabilityForWork ?? '0');

        // Trik khusus: Gunakan POST tapi spoof ke PUT
        formData.append('_method', 'PUT');

        const response = await useApi('/auth/profile/update', {
            method: 'POST', // Secara network adalah POST
            body: formData,
            // headers tidak perlu Content-Type, fetch akan mengaturnya otomatis untuk FormData
        });

        showToast('Success', 'Profile updated successfully!', 'success', 5000);
    } catch (error) {
        // errorMessage.value = ;
        console.log(error);
    } finally {
        loading.value = false;
    }
});

onMounted(() => {
    if (user.value) {
        const data = user.value;

        // resetForm tidak hanya mengosongkan, tapi bisa mengisi nilai baru 
        // tanpa memicu pesan error validasi di awal
        resetForm({
            values: {
                name: data.name,
                location: data.user_profile?.location ?? '',
                fullAddress: data.user_profile?.full_address ?? '',
                aboutMe: data.user_profile?.about_me ?? '',
                phone: data.user_profile?.phone ?? '',
                photo: data.user_profile?.photo ?? '',
                cv: data.user_profile?.cv ?? '',
                portfolio: data.user_profile?.portfolio ?? '',
                birthDate: data.user_profile?.birth_date ?? '',
                experienceYear: data.user_profile?.experience_year ?? '',
                availabilityForWork: data.user_profile?.availability_for_work || false,
            }
        });
    }
});

</script>

<template>
    <LayoutsSettingLayout>
        <h2 class="font-medium">Profile Information</h2>
        <p class="text-base-500 text-sm font-light">Manage your profile information</p>

        <form method="post" @submit="submitPersonalInformation" class="mt-8">
            <div class="grid grid-cols-12 gap-6">
                <div class="col-span-12 lg:col-span-6 space-y-6">

                    <!-- Name -->
                    <div>
                        <FormInput
                            v-model="name"
                            v-bind="nameAttrs"
                            id="name"
                            name="name"
                            label="Name"
                            placeholder="Enter name"
                            :error="errors.name"
                        /> 
                    </div>

                    <!-- Location -->
                    <div>
                        <FormInput
                            v-model="location"
                            v-bind="locationAttrs"
                            id="location"
                            name="location"
                            label="Location City"
                            placeholder="Enter location"
                            :error="errors.location"
                        /> 
                    </div>

                    <!-- Full Address -->
                    <div>
                        <FormInput
                            v-model="fullAddress"
                            v-bind="fullAddressAttrs"
                            id="fullAddress"
                            name="fullAddress"
                            label="Full Address"
                            placeholder="Enter full address"
                            :error="errors.fullAddress"
                        /> 
                    </div>

                    <!-- About me -->
                    <div>
                        <FormInput
                            v-model="aboutMe"
                            v-bind="aboutMeAttrs"
                            id="aboutMe"
                            name="aboutMe"
                            label="About me"
                            placeholder="Enter about me"
                            :error="errors.aboutMe"
                        /> 
                    </div>

                    <!-- Phone -->
                    <div>
                        <FormInput
                            v-model="phone"
                            v-bind="phoneAttrs"
                            id="phone"
                            name="phone"
                            label="Phone"
                            placeholder="Enter Phone"
                            :error="errors.phone"
                        /> 
                    </div>
                </div>

                <div class="col-span-12 lg:col-span-6 space-y-6">
                    <!-- Birth Date -->
                    <div>
                        <FormInputDatePicker
                            v-model="birthDate"
                            id="birthDate"
                            name="birthDate"
                            label="Birth Date"
                            placeholder="Enter birth date"
                            :error="errors.birthDate"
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

                    <!-- Availability For Work -->
                    <div>
                        <FormInputRadio
                            v-model="availabilityForWork"
                            v-bind="availabilityForWorkAttrs"
                            :options="optionsAvailabilityForWork"
                            orientation="horizontal"
                            id="availabilityForWork"
                            name="availabilityForWork"
                            label="Availability For Work"
                            placeholder="Enter availability for work"
                            :error="errors.availabilityForWork"
                        /> 
                    </div>
                </div>

            </div>

            <div class="mt-6">
                <Button type="submit">Save</Button>
            </div>
        </form>
    </LayoutsSettingLayout>
</template>
