import * as v from 'valibot';

export const ProfileSchema = v.object({
    name: v.pipe(
        v.string(),
        v.nonEmpty('Please enter name.')
    ),
    location: v.pipe(
        v.string(),
        v.nonEmpty('Please enter location.')
    ),
    fullAddress: v.pipe(
        v.string(), 
        v.nonEmpty('Please enter full address.')
    ),
    aboutMe: v.pipe(
        v.string(), 
        v.nonEmpty('Please enter about me.') 
    ),
    phone: v.pipe(
        v.string(), 
        v.nonEmpty('Please enter phone number.') 
    ),
    birthDate: v.pipe(
        v.string(), 
        v.nonEmpty('Please enter phone number.'),
        // Menggunakan regex untuk memastikan format YYYY-MM-DD
        v.regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format, use YYYY-MM-DD format.'),
    ),
    experienceYear: v.pipe(
        v.union([v.string(), v.number()]),
        v.nonEmpty('Please enter experience year.') ,
        v.transform((val) => Number(val)), // konversi jadi number
        v.integer('Experience year must be an integer'), 
        v.minValue(0, 'Experience year at least 0'),
        v.maxValue(100, 'Experience year maximal less than 100')
    ),
    availabilityForWork: v.pipe(
        v.boolean(),
    )
});

// Skema untuk satu item pengalaman kerja
export const WorkExperienceItemSchema = v.object({
    company: v.pipe(
        v.string(), 
        v.minLength(1, 'Company name is required')
    ),
    position: v.pipe(
        v.string(), 
        v.minLength(1, 'Position is required')
    ),
    startAt: v.pipe(
        v.nullable(v.string()),
        v.check((val) => val !== null && val !== '', 'Tanggal mulai wajib diisi')
    ),
    // Optional / Nullable fields
    endAt: v.optional(v.nullable(v.string())),
    description: v.optional(
        v.pipe(v.string(), v.maxLength(500, 'Max 500 characters'))
    ),
});

// Skema untuk array of objects (tanpa key 'experiences' di dalamnya)
export const WorkExperienceArraySchema = v.array(WorkExperienceItemSchema);

export const EducationSchema = v.object({
    degree: v.pipe(
        v.string(), 
        v.minLength(1, 'Degree is required')
    ),
    institutionName: v.pipe(
        v.string(), 
        v.minLength(1, 'Institution is required'),
        v.maxLength(255, 'Institution max 255 characters')
    ),
    fieldOfStudy: v.pipe(
        v.string(), 
        v.minLength(1, 'Field of study is required')
    ),
    startAt: v.pipe(
        v.nullable(v.string()),
        v.check((val) => val !== null && val !== '', 'Tanggal mulai wajib diisi')
    ),
    // Optional / Nullable fields
    endAt: v.optional(v.nullable(v.string())),
});

// Skema untuk array of objects (tanpa key 'educations' di dalamnya)
export const EducationsArraySchema = v.array(EducationSchema);