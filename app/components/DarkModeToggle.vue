<script setup>
import { useDark, useToggle } from '@vueuse/core';

const isDark = useDark({
  // Opsional: Memastikan class ditambahkan ke tag html
  selector: 'html',
  valueDark: 'dark',
  valueLight: '',
})
const toggleDark = useToggle(isDark)
</script>

<template>
    <ClientOnly>
        <button @click="toggleDark()" :class="[isDark ? 'text-white': 'text-black']">
            Is Dark: {{ isDark }}
        </button>
    </ClientOnly>
</template>