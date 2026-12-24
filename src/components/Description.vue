<template>
    <section class="space-y-5 leading-relaxed mt-14 text-base-content">
        <h2 class="text-2xl font-extrabold text-base-content">{{ page.bodyTitle }}</h2>

        <p v-for="paragraph in page.body" :key="paragraph">
            {{ paragraph }}
        </p>
    </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { getPageByPath } from '../content/pages.js';

const route = useRoute();

const page = computed(() => getPageByPath(route.path));

</script>
