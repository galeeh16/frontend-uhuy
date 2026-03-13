<script setup>
// Layout ini bertindak sebagai shell untuk Landing Page
</script>

<template>
  <div class="min-h-screen bg-white pb-20 font-sans">
    <LandingNavbar />
    
    <slot />
  </div>

  <Footer />
</template>