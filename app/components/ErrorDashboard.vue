<script setup>
defineProps({
    status: Number,
    message: String
});
</script>

<template>
    <div class="border border-red-500 p-6 rounded-xl bg-red-100 flex items-center gap-x-4">
        <Icon name="tabler:alert-circle" class="text-red-800 size-8!" />
        <div class="flex items-center gap-3">
            <div class="text-2xl font-semibold text-red-900"> {{ status }} </div> <span class="text-red-900">|</span> <span class="text-lg font-normal text-red-900">{{ message }}</span>
        </div>
    </div>
</template>
