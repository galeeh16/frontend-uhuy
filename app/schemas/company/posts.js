import * as v from 'valibot';

export const CreatePostSchema = v.object({
    postTitle: v.pipe(
        v.string(),
        v.nonEmpty('Please enter post title.')
    ),
    location: v.pipe(
        v.string(),
        v.nonEmpty('Please enter location.')
    ),
    overview: v.pipe(
        v.string(),
        v.transform((input) => {
            // Jika input hanya berisi tag kosong, ubah jadi string kosong
            const stripped = input.replace(/<[^>]*>/g, '').trim();
            return stripped === '' ? '' : input;
        }),
        v.nonEmpty('Please enter overview') // Validator utama
    ),
    responsibilities: v.pipe(
        v.string(),
        v.transform((input) => {
            // Jika input hanya berisi tag kosong, ubah jadi string kosong
            const stripped = input.replace(/<[^>]*>/g, '').trim();
            return stripped === '' ? '' : input;
        }),
        v.nonEmpty('Please enter responsibilities') // Validator utama
    ),
    requirements: v.pipe(
        v.string(),
        v.transform((input) => {
            // Jika input hanya berisi tag kosong, ubah jadi string kosong
            const stripped = input.replace(/<[^>]*>/g, '').trim();
            return stripped === '' ? '' : input;
        }),
        v.nonEmpty('Please enter requirements') // Validator utama
    ),
    skills: v.pipe(
        v.string(),
        v.transform((input) => {
            // Jika input hanya berisi tag kosong, ubah jadi string kosong
            const stripped = input.replace(/<[^>]*>/g, '').trim();
            return stripped === '' ? '' : input;
        }),
        v.nonEmpty('Please enter skills') // Validator utama
    ),
    experienceYear: v.pipe(
        // Terima string atau number
        v.union([v.string(), v.number()]),
        v.nonEmpty('Please enter experience year.'),
        // Ubah string menjadi number
        v.transform((input) => Number(input)),
        // Validasi angka
        v.number('Must be a valid number.'),
        v.minValue(0, 'Experience year cannot be less than 0.')
    ),
    employmentType: v.pipe(
        v.string(),
        v.nonEmpty('Please enter employment type.')
    ),
    levelType: v.pipe(
        v.string(),
        v.nonEmpty('Please enter level type.')
    ),
    salary: v.pipe(
        // Terima string atau number
        v.union([v.string(), v.number()]),
        v.nonEmpty('Please enter salary.'),
        // Ubah string menjadi number
        v.transform((input) => Number(input)),
        // Validasi angka
        v.number('Must be a valid number.'),
        v.minValue(0, 'Salary year cannot be less than 0.')
    ),
});