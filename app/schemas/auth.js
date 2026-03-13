import * as v from 'valibot';
import { validateEmailAsync } from './asyncAction';

export const LoginSchema = v.object({
    email: v.pipe(
        v.string(),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.')
    ),
    password: v.pipe(
        v.string(),
        v.nonEmpty('Please enter your password.'),
        v.minLength(8, 'Your password must have 8 characters or more.'),
        v.maxLength(30, 'Your password must have 8 characters or more.'),
    ),
    rememberMe: v.pipe(
        v.boolean(),
    )
});

export const RegisterSchema = v.pipeAsync(
    v.objectAsync({
        email: v.pipeAsync(
            v.string(),
            v.nonEmpty('Please enter your email.'),
            v.email('The email address is badly formatted.'),
            v.checkAsync(validateEmailAsync, 'This email is already taken.')
        ),
        name: v.pipe(
            v.string(),
            v.nonEmpty('Please enter your name.'),
            v.minLength(3, 'Your name must have 3 characters or more.'),
            v.maxLength(100, 'Your name maximal 100 characters.'),
        ),
        password: v.pipe(
            v.string(),
            v.nonEmpty('Please enter your password.'),
            v.minLength(8, 'Your password must have 8 characters or more.'),
            v.maxLength(30, 'Your password maximal 30 characters.'),
        ),
        passwordConfirmation: v.pipe(
            v.string(),
            v.nonEmpty('Please enter password confirmation.'),
            // v.same('password') // ?
        ),
        terms: v.pipe(
            v.boolean(),
            v.literal(true, 'Please accept terms.')
        )
    }),
    // Validasi passwordConfirmation harus sama dengan password
    v.forward(
        v.partialCheck(
            [['password'], ['passwordConfirmation']],
            (input) => input.password === input.passwordConfirmation,
        'The passwords do not match.'
        ),
        ['passwordConfirmation'] // Error akan muncul di field ini
    )
);

export const ForgotPassword = v.object({
    email: v.pipe(
        v.string(),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.')
    ),
});

export const ResetPassword = v.pipe(
    v.object({
        password: v.pipe(
            v.string(),
            v.nonEmpty('Please enter your password.'),
            v.minLength(8, 'Your password must have 8 characters or more.'),
            v.maxLength(30, 'Your password maximal 30 characters.'),
        ),
        passwordConfirmation: v.pipe(
            v.string(),
            v.nonEmpty('Please enter password confirmation.'),
            // v.same('password') // ?
            ),
    }),
    // 2. Gunakan v.forward untuk mengarahkan error ke input yang spesifik
    v.forward(
        // 3. Gunakan v.check untuk logika perbandingannya
        v.check(
            (input) => input.password === input.passwordConfirmation,
            'Password confirmation does not match.' // Pesan error jika tidak sama
        ),
        // 4. Arahkan pesan error di atas agar muncul di bawah input passwordConfirmation
        ['passwordConfirmation']
    )
);
