<script setup>
    definePageMeta({
        layout: 'landing',
    });

    useHead({
        title: 'Home - Uhuy'
    });

    const techLogos = [{
            name: 'laravel',
            icon: 'logos:laravel'
        },
        {
            name: 'vue',
            icon: 'logos:vue'
        },
        {
            name: 'typescript',
            icon: 'logos:typescript-icon'
        },
        {
            name: 'nuxt',
            icon: 'logos:nuxt-icon'
        },
        {
            name: 'tailwindcss',
            icon: 'logos:tailwindcss-icon'
        },
        {
            name: 'sass',
            icon: 'logos:sass'
        },
    ];


</script>

<template>
    <div class="bg-brand-50 pt-16 max-h-160 overflow-hidden">
        <main class="container mx-auto px-4 grid grid-cols-12 gap-6">
            <section class="col-span-12 lg:col-span-5 flex flex-col justify-center py-10">
                <h1 class="text-5xl font-bold text-zinc-900">
                    Find the perfect <span class="text-brand-700">job</span> for you
                </h1>

                <div class="mt-8 flex items-center gap-4">
                    <div class="flex -space-x-3">
                        <div v-for="i in 3" :key="i"
                            class="w-10 h-10 rounded-full border-2 border-white bg-zinc-200 overflow-hidden">
                            <img :src="`https://i.pravatar.cc/100?img=${i+15}`" alt="avatar" />
                        </div>
                    </div>
                    <p class="text-sm text-zinc-500 font-medium">
                        <span class="text-zinc-900 font-bold">1.000+</span> developers & agencies using our portal
                        job
                    </p>
                </div>

                <div class="mt-10 flex gap-3">
                    <div v-for="tech in techLogos" :key="tech.name"
                        class="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center p-3 border border-zinc-100">
                        <Icon :name="tech.icon" class="w-full h-full" />
                    </div>
                </div>

                <button
                    class="mt-10 cursor-pointer w-fit bg-brand-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-primary/20 hover:-translate-y-1 duration-300 transition-transform">
                    Find a job
                </button>
            </section>

            <section class="col-span-12 lg:col-span-7 grid grid-cols-2 gap-6">
                <div class="relative group overflow-hidden rounded-4xl bg-black h-125 col-span-1 row-span-2">
                    <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80"
                        class="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" />
                    <div
                        class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end">
                        <h3 class="text-white font-medium mb-4">A laptop on a desk with minimal desk</h3>
                        <button
                            class="bg-brand-accent text-brand-primary w-fit px-6 py-2 rounded-lg font-bold text-sm">Shop
                            Now</button>
                    </div>
                </div>

                <div class="bg-brand-accent rounded-4xl p-8 flex flex-col justify-between relative overflow-hidden">
                    <div class="flex justify-between items-start">
                        <h3 class="font-bold text-xl leading-tight text-brand-primary">Revenue<br />Growth</h3>
                        <div class="bg-brand-primary text-brand-accent p-2 rounded-lg">
                            <Icon name="ph:chart-line-up-bold" size="24" />
                        </div>
                    </div>
                    <div>
                        <div class="text-5xl font-black text-brand-primary tracking-tighter">+24%</div>
                        <p class="text-brand-primary/60 text-sm mt-1">Compared to Last Month</p>
                    </div>
                </div>

                <div class="bg-white rounded-4xl p-8 shadow-sm border border-zinc-100 col-span-1 row-span-2">
                    <h3 class="font-bold text-xl text-zinc-800 mb-6">Customer Segmentation</h3>
                    <div class="relative flex justify-center py-6">
                        <div
                            class="w-40 h-40 rounded-full border-16 border-brand-primary flex flex-col items-center justify-center">
                            <span class="text-xs text-zinc-400 uppercase">Total</span>
                            <span class="text-2xl font-black">3,420</span>
                        </div>
                    </div>
                    <div class="mt-8 space-y-4">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2">
                                <div class="w-1 h-4 bg-brand-primary rounded-full"></div>
                                <span class="text-sm font-medium text-zinc-600">Small Business</span>
                            </div>
                            <span class="font-bold">2,310</span>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-4xl p-8 shadow-sm border border-zinc-100">
                    <div class="flex justify-between items-start mb-4">
                        <h3 class="font-bold text-zinc-600">Total Orders</h3>
                        <div
                            class="w-10 h-10 bg-base-50 rounded-full flex items-center justify-center border border-base-100">
                            <Icon name="ph:shopping-bag-light" class="text-brand-primary" size="22" />
                        </div>
                    </div>
                    <div class="text-4xl font-black text-zinc-900">1920</div>
                    <div class="mt-2 flex items-center gap-2">
                        <span class="text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full">+6.1%
                            ↗</span>
                    </div>
                </div>
            </section>
        </main>
    </div>

    <HomeListJob />
</template>
