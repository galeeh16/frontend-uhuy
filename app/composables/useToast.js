// State global sederhana
const toasts = ref([])

export const useToasts = () => {
    const add = ({ title, description, variant = 'success' }) => {
        const id = Date.now()
        toasts.value.push({ id, title, description, variant, open: true })

        // Opsional: Hapus dari array setelah 5 detik agar state tidak penuh
        setTimeout(() => {
            remove(id)
        }, 5000)
    }

    const remove = (id) => {
        toasts.value = toasts.value.filter(t => t.id !== id)
    }

    return {
        list: toasts,
        add,
        remove
    }
}
