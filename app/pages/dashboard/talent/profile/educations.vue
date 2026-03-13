<script setup>
import { useForm } from 'vee-validate'
import { EducationsArraySchema } from '~/schemas/talent/profile';
import * as v from 'valibot';
import { toTypedSchema } from '@vee-validate/valibot';

useHead({
    title: 'Education Setting - Uhuy'
});

const { showToast } = useToastState();

const degreeOptions = [
    { label: 'SMA', value: 'SMA' },
    { label: 'SMK', value: 'SMK' },
    { label: 'S1', value: 'S1' },
    { label: 'S2', value: 'S2' },
    { label: 'S3', value: 'S3' },
];

const { data, pending, error, refresh } = await useFetchApi('/auth/profile/educations');

// Integrasi ke Vee-Validate untuk work educations
const { handleSubmit, errors, submitCount, setValues, values, resetForm } = useForm({
    validationSchema: toTypedSchema(
        v.object({
            // Kita tetap memberikan key 'educations' di level form agar
            // useFieldArray tahu field mana yang harus dikelola
            educations: EducationsArraySchema
        })
    ),
    initialValues: {
        educations: [],
    },
});

const { remove, push, fields } = useFieldArray('educations');

// Gunakan watch agar ketika data API sampai, form langsung terisi
watch(data, (newData) => {
    if (newData?.data) {
        const formatted = newData.data.map(item => ({
            degree: item.degree,
            institutionName: item.institution_name,
            fieldOfStudy: item.field_of_study,
            startAt: item.start_at,
            endAt: item.end_at,
            isTouched: false 
        }));

        // resetForm akan mengisi 'fields' di useFieldArray secara otomatis
        resetForm({
            values: {
                educations: formatted.length > 0 ? formatted : [{ degree: '', institutionName: '', fieldOfStudy: '', startAt: null, endAt: null, isTouched: false }]
            }
        });
    }
}, { immediate: true });

// Fungsi menambah form baru
const addEducation = () => {
    push({ degree: '', institutionName: '', fieldOfStudy: '', startAt: null, endAt: null, description: '', isTouched: false });
};

// Fungsi menghapus form berdasarkan index
const handleRemove = (idx) => {
    if (fields.value.length > 1) {
        remove(idx);
    }
};

const submitFormEducation = handleSubmit(async (values) => {
    // submit ke api
    try {
        const jsonFormatted = [];

        values.educations.map(item => {
            jsonFormatted.push({
                degree: item.degree,
                institution_name: item.institutionName,
                field_of_study: item.fieldOfStudy,
                start_at: item.startAt,
                end_at: item.endAt
            });
        });

        // mapping ulang agar sesuai api request
        const response = await useApi('/auth/profile/update-educations', {
            method: 'PUT',
            body: {
                educations: jsonFormatted,
                '_method': 'PUT'
            }
        });

        showToast('Success', response.message, 'success', 5000);
    } catch (error) {
        console.log(error);
    } finally {
    }
}, ({ errors }) => {
    // Jika submit gagal karena validasi, paksa semua baris menjadi 'touched' 
    // agar pesan error muncul semua
    const touchedEducations = values.educations.map(exp => ({
        ...exp,
        isTouched: true
    }));

    setValues({ educations: touchedEducations });
});
</script>

<template>
    <LayoutsSettingLayout>
        <h2 class="font-medium">Education Information</h2>
        <p class="text-base-500 text-sm font-light">Manage your education information</p>
            
        <form method="post" class="mt-8" @submit="submitFormEducation">
            <div 
                v-for="(field, index) in fields" 
                :key="index" 
                class="mb-8 p-4 border border-base-200 rounded-xl relative"
            >
                <div class="flex justify-between items-center mb-4">
                    <span class="text-sm font-semibold text-brand-700">Education #{{ index + 1 }}</span>
                    
                    <Button 
                        v-if="fields.length > 1"
                        type="button" 
                        variant="outline-danger"
                        @on-click="handleRemove(index)"
                        class="text-red-500 hover:text-red-700 text-sm"
                    >
                        <Icon name="solar:trash-bin-minimalistic-outline" class="size-4.5!" />
                        Remove
                    </Button>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                    <div class="col-span-full lg:col-span-1 space-y-5">
                        <!-- Degree -->
                        <div>
                            <FormSelect
                                v-model="field.value.degree"
                                :id="`degree-${index}`"
                                label="Degree"
                                :options="degreeOptions"
                                placeholder="Select degree"
                                :error="field.value.isTouched ? errors[`educations[${index}].degree`] : ''"
                            />
                        </div>

                        <!-- Insitution Name -->
                        <div>
                            <FormInput 
                                v-model="field.value.institutionName"
                                :id="`institutionName-${index}`"
                                type="text" 
                                label="Insitution Name"
                                placeholder="e.g. Stanford University / Highschool"
                                :error="field.value.isTouched ? errors[`educations[${index}].institutionName`] : ''"
                            />
                        </div>

                        <!-- Field of Study -->
                        <div>
                            <FormInput 
                                v-model="field.value.fieldOfStudy"
                                :id="`fieldOfStudy-${index}`"
                                type="text" 
                                label="Field of Study"
                                placeholder="e.g Informatics Engineering / IPA"
                                :error="field.value.isTouched ? errors[`educations[${index}].fieldOfStudy`] : ''"
                            />
                        </div>
                    </div>

                    <div class="col-span-full lg:col-span-1 space-y-5">
                        <!-- Start At -->
                        <div>
                            <FormInputDatePicker
                                v-model="field.value.startAt"
                                :id="`startAt-${index}`"
                                name="startAt"
                                label="Start at"
                                placeholder="e.g. 01-02-2003"
                                :error="field.value.isTouched ? errors[`educations[${index}].startAt`] : ''"
                            /> 
                        </div>

                        <!-- End At -->
                        <div>
                            <FormInputDatePicker
                                v-model="field.value.endAt"
                                :id="`endAt-${index}`"
                                name="endAt"
                                label="End at"
                                placeholder="e.g. 01-02-2005"
                                :error="field.value.isTouched ? errors[`educations[${index}].endAt`] : ''"
                                helperText="Leave blank if still active"
                            /> 
                        </div>
                    </div>
                </div>

            </div>

            <div class="flex gap-4">
                <Button type="button" @click="addEducation" variant="outline-primary" >
                    <Icon name="ph:plus" /> Add Education
                </Button>
                
                <Button type="submit">
                    Save All
                </Button>
            </div>
        </form>
    </LayoutsSettingLayout>
</template>