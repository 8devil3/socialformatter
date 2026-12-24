<template>
    <section class="mt-14">
        <h2 class="mb-5 text-2xl font-extrabold text-ase-content">{{ page.examplesTitle }}</h2>

        <div class="grid gap-3 md:grid-cols-3">
            <article
                v-for="example in page.examples"
                :key="example.label"
                class="p-4 border rounded-lg bg-base-200/70 border-base-300"
            >
                <h3 class="mb-3 text-sm font-bold uppercase text-emerald-400">{{ example.label }}</h3>
                <p class="mb-2 text-sm text-base-content/50">{{ example.before }}</p>
                <p class="font-semibold text-ase-content">{{ example.after }}</p>
            </article>
        </div>
    </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { getPageByPath } from '../content/pages.js';

const route = useRoute();

const page = computed(() => getPageByPath(route.path));

</script>
