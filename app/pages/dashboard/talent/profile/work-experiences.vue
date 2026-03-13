<script setup>
import { useForm } from 'vee-validate';
import { WorkExperienceArraySchema } from '~/schemas/talent/profile';
import * as v from 'valibot';
import { toTypedSchema } from '@vee-validate/valibot';

useHead({
    title: 'Work Experience Setting - Uhuy'
});

const { showToast } = useToastState();

const { data, pending, error, refresh } = await useFetchApi('/auth/profile/work-experiences');

// Integrasi ke Vee-Validate untuk work experiences
const { handleSubmit: handleSubmitWorkExperience, errors: errorsWorkExperience, submitCount, setValues, values, resetForm } = useForm({
    validationSchema: toTypedSchema(
        v.object({
            // Kita tetap memberikan key 'experiences' di level form agar
            // useFieldArray tahu field mana yang harus dikelola
            experiences: WorkExperienceArraySchema
        })
    ),
    initialValues: {
        // experiences: [
        //     { company: '', position: '', startAt: null, endAt: null, description: '', isTouched: false }
        // ],
        experiences: [] // Mulai dengan kosong dulu
    },
});

const { remove, push, fields } = useFieldArray('experiences');

// Fungsi menambah form baru
const addExperience = () => {
    push({ company: '', position: '', startAt: null, endAt: null, description: '', isTouched: false });
};

// Gunakan watch agar ketika data API sampai, form langsung terisi
watch(data, (newData) => {
    if (newData?.data) {
        const formatted = newData.data.map(item => ({
            company: item.company_name,
            position: item.position,
            startAt: item.start_at,
            endAt: item.end_at,
            description: item.description || '',
            isTouched: false 
        }));

        // resetForm akan mengisi 'fields' di useFieldArray secara otomatis
        resetForm({
            values: {
                experiences: formatted.length > 0 ? formatted : [{ company: '', position: '', startAt: null, endAt: null, description: '', isTouched: false }]
            }
        });
    }
}, { immediate: true });

// Fungsi menghapus form berdasarkan index
const handleRemove = (idx) => {
    if (fields.value.length > 1) {
        remove(idx);
    }
};

const submitFormWorkExperience = handleSubmitWorkExperience(async (values) => {
    // console.log('data valid', values);

    // submit ke api
    try {
        const jsonFormatted = [];

        values.experiences.map(item => {
            jsonFormatted.push({
                company: item.company,
                position: item.position,
                start_at: item.startAt,
                end_at: item.endAt,
                description: item.description
            });
        });

        // mapping ulang agar sesuai api request
        const response = await useApi('/auth/profile/update-work-experiences', {
            method: 'PUT',
            body: {
                experiences: jsonFormatted,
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
    const touchedExperiences = values.experiences.map(exp => ({
        ...exp,
        isTouched: true
    }));

    setValues({ experiences: touchedExperiences });
});
</script>

<template>
    <LayoutsSettingLayout>
        <h2 class="font-medium">Work Experiences Information</h2>
        <p class="text-base-500 text-sm font-light">Manage your experiences information</p>

        <form method="post" @submit="submitFormWorkExperience" class="mt-8">
            <div 
                v-for="(field, index) in fields" 
                :key="index" 
                class="mb-8 p-4 border border-base-200 rounded-xl relative"
            >
                <div class="flex justify-between items-center mb-4">
                    <span class="text-sm font-semibold text-brand-700">Experience #{{ index + 1 }}</span>
                    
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

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                    <!-- Company -->
                    <div>
                        <FormInput 
                            v-model="field.value.company"
                            :id="`company-${index}`"
                            type="text" 
                            label="Company"
                            placeholder="e.g. Google"
                            :error="field.value.isTouched ? errorsWorkExperience[`experiences[${index}].company`] : ''"
                        />
                    </div>

                    <!-- Position -->
                    <div>
                        <FormInput 
                            v-model="field.value.position"
                            :id="`position-${index}`"
                            type="text" 
                            label="Position"
                            placeholder="e.g. Senior Developer"
                            :error="field.value.isTouched ? errorsWorkExperience[`experiences[${index}].position`]: ''"
                        />
                    </div>

                    <!-- Start At -->
                    <div>
                        <FormInputDatePicker
                            v-model="field.value.startAt"
                            :id="`startAt-${index}`"
                            name="startAt"
                            label="Start at"
                            placeholder="e.g. 01-02-2003"
                            :error="field.value.isTouched ? errorsWorkExperience[`experiences[${index}].startAt`]: ''"
                        /> 
                    </div>

                    <!-- End At -->
                    <div>
                        <FormInputDatePicker
                            v-model="field.value.endAt"
                            :id="`endAt-${index}`"
                            name="endAt"
                            label="End at"
                            placeholder="e.g. 01-02-2004"
                            :error="field.value.isTouched ? errorsWorkExperience[`experiences[${index}].endAt`]: ''"
                            helperText="Leave blank if still working"
                        /> 
                    </div>

                    <!-- Description -->
                    <div>
                        <FormTextarea 
                            v-model="field.value.description"
                            :id="`description-${index}`"
                            label="Description"
                            rows="3"
                            placeholder="Describe your job"
                            :error="field.value.isTouched ? errorsWorkExperience[`experiences[${index}].description`]: ''"
                        ></FormTextarea>
                    </div>
                </div>
            </div>

            <div class="flex gap-4">
                <Button type="button" variant="outline-primary" @click="addExperience">
                    <Icon name="ph:plus" /> Add Experience
                </Button>
                
                <Button type="submit">
                    Save All
                </Button>
            </div>
        </form>
    </LayoutsSettingLayout>
</template>