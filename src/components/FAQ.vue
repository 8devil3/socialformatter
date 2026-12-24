<template>
    <section class="mt-14">
        <h2 class="mb-5 text-2xl font-extrabold text-base-content">Frequently asked questions</h2>

        <div class="space-y-3">
            <details
                v-for="faq in commonFAQ"
                :key="faq.question"
                class="collapse p-4 border rounded-lg bg-base-200/70 border-base-300"
            >
                <summary class="flex items-center justify-between gap-8 font-bold cursor-pointer text-base-content">
                    <div>{{ faq.question }}</div>
                    <i class="text-violet-500 fas fa-chevron-down" />
                </summary>
                <p class="mt-3 leading-relaxed text-base-content/70">{{ faq.answer }}</p>
            </details>
        </div>
    </section>
</template>

<script setup>
import commonFAQ from '../content/faq.js';

</script>
