<template>
    <section class="mt-14">
        <h2 class="mb-5 text-2xl font-extrabold text-base-content">More text tools</h2>

        <div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <RouterLink
                v-for="item in relatedPages"
                :key="item.path"
                :to="item.path"
                class="block p-4 transition-colors border rounded-lg bg-base-200/70 border-base-300 hover:border-emerald-500/70 hover:bg-base-100"
            >
                <span class="block mb-2 font-bold text-base-content">{{ item.h1 }}</span>
                <span class="block text-sm leading-relaxed text-base-content/50">{{ item.description }}</span>
            </RouterLink>
        </div>
    </section>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { getPageByPath, pages } from '../content/pages';

const route = useRoute();

const page = computed(() => getPageByPath(route.path));

const relatedPages = computed(() => pages.filter((item) => item.path !== page.value.path));

</script>
