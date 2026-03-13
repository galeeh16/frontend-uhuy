<script setup>
defineProps({
    label: String,
    content: String
});
</script>

<template>
    <div class="mb-4">
        <div class="text-base-500 text-sm">{{ label }}</div>
        <div class="text-sm">{{ content }}</div>
    </div>
</template>
