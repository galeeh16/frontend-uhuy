<script setup>
import { useEditor, EditorContent } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
// Import Reka UI untuk Toolbar yang accessible
import { ToolbarRoot, ToolbarToggleGroup, ToolbarToggleItem } from 'reka-ui';

const props = defineProps({
    modelValue: {
        type: String,
        default: ''
    },
    label: {
        type: String,
        default: ''
    },
    id: {
        type: String,
        required: true
    },
    placeholder: {
        type: String,
        default: 'Write something...'
    },
    error: {
        type: String,
        default: ''
    },
});

const emit = defineEmits(['update:modelValue', 'blur', 'input']);

// 1. Tambahkan flag internal
const isProgrammaticUpdate = ref(false);

const editor = useEditor({
    content: props.modelValue,
    extensions: [
        StarterKit,
        Placeholder.configure({
            placeholder: props.placeholder,
        }),
    ],
    // Styling area ketik agar mendukung Tailwind Typography (prose)
    editorProps: {
        attributes: {
            id: props.id,
            class: 'prose prose-sm text-sm max-w-none focus:outline-none min-h-[150px] p-4 bg-white',
        },
    },
    onUpdate: ({ editor }) => {
        // JANGAN emit jika perubahan dilakukan via setContent (reset)
        if (isProgrammaticUpdate.value) return;

        const html = editor.getHTML();

        // Cek apakah editor benar-benar punya konten teks atau gambar/media
        // editor.isEmpty akan true jika hanya ada tag paragraf kosong
        const isActuallyEmpty = editor.isEmpty || editor.getText().trim().length === 0;

        // Jika kosong, kirim string kosong '', jika ada isinya kirim HTML-nya
        const valueToSend = isActuallyEmpty ? '' : html;

        emit('update:modelValue', valueToSend);
        // Kirim HTML ke Vee-Validate via v-model
        emit('input', valueToSend); // Penting untuk Vee-Validate defineField

    },
    onBlur: () => {
        // Trigger validasi vee-validate saat user meninggalkan editor
        emit('blur');
    },
});

// Sinkronisasi jika nilai di-reset oleh handleReset() dari parent
watch(() => props.modelValue, (value) => {
    if (editor.value && editor.value.getHTML() !== value) {
        // 2. Set flag ke true sebelum update konten
        isProgrammaticUpdate.value = true;
        editor.value.commands.setContent(value, false);
        
        // 3. Kembalikan ke false setelah microtask selesai
        nextTick(() => {
            isProgrammaticUpdate.value = false;
        });
    }
});

// Membersihkan instance editor saat komponen dihancurkan
onBeforeUnmount(() => {
    editor.value?.destroy()
});
</script>

<template>
    <div class="space-y-1.5">
        <label v-if="label" :for="id" class="text-sm font-medium leading-none text-base-700">
            {{ label }}
        </label>

        <div class="border rounded-lg overflow-hidden transition-colors"
            :class="error ? 'border-red-500' : 'border-base-300 focus-within:border-brand-600'"
        >
            <ToolbarRoot class="flex w-full min-w-max p-1 bg-base-100 border-b border-base-200">
                <ToolbarToggleGroup type="multiple" class="flex gap-0.5">

                    <ToolbarToggleItem @click="editor.chain().focus().toggleBold().run()"
                        :class="{ 'bg-base-200 text-base-900': editor?.isActive('bold') }"
                        class="p-2 rounded cursor-pointer hover:bg-base-200 text-base-600 transition flex items-center justify-center"
                        value="bold">
                        <Icon name="tabler:bold" class="w-4 h-4 text-base-900" />
                    </ToolbarToggleItem>

                    <ToolbarToggleItem @click="editor.chain().focus().toggleItalic().run()"
                        :class="{ 'bg-base-200 text-base-900': editor?.isActive('italic') }"
                        class="p-2 rounded cursor-pointer hover:bg-base-200 text-base-600 transition flex items-center justify-center"
                        value="italic">
                        <Icon name="tabler:italic" class="w-4 h-4 text-base-900" />
                    </ToolbarToggleItem>

                    <div class="w-px h-6 bg-base-300 mx-1 self-center" />

                    <ToolbarToggleItem @click="editor.chain().focus().toggleBulletList().run()"
                        :class="{ 'bg-base-200 text-base-900': editor?.isActive('bulletList') }"
                        class="p-2 rounded cursor-pointer hover:bg-base-200 text-base-600 transition flex items-center justify-center"
                        value="bullet">
                        <Icon name="tabler:list" class="w-4 h-4 text-base-900" />
                    </ToolbarToggleItem>

                </ToolbarToggleGroup>
            </ToolbarRoot>

            <ClientOnly>
                <EditorContent :editor="editor" />
            </ClientOnly>
        </div>

        <p v-if="error" class="text-[0.82rem] text-red-500 mt-1">
            {{ error }}
        </p>
    </div>
</template>

<style>
    /* Styling Placeholder Tiptap */
    .tiptap p.is-editor-empty:first-child::before {
        color: #adb5bd;
        content: attr(data-placeholder);
        float: left;
        height: 0;
        pointer-events: none;
        font-size: 0.875rem;
    }

    /* Base list styling agar muncul di editor */
    .tiptap ul {
        list-style-type: disc;
        padding-left: 1.25rem;
    }

    .tiptap ol {
        list-style-type: decimal;
        padding-left: 1.25rem;
    }
</style>
