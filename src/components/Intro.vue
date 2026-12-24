<template>
    <!-- eyebrow -->
    <div class="space-y-4 text-center mb-4">
        <span class="mr-3 text-xs font-bold uppercase text-emerald-400">
            Free tool
        </span>

        <a href='https://ko-fi.com/I5B42D1HYA' target='_blank' class="btn btn-secondary btn-xs">
            <img src='https://storage.ko-fi.com/cdn/logomarkLogo.png' border='0' alt='Buy Me a Coffee logo' class="h-3" />
            Buy me a coffee
        </a>
    </div>
    <!-- / -->

    <h1 class="mx-auto mb-4 text-3xl font-extrabold text-center w-fit md:mb-6 md:text-5xl text-gradient">
        {{ page.h1 }}
    </h1>

    <!-- intro -->
    <p class="max-w-3xl mx-auto mb-10 text-base font-semibold leading-relaxed text-center md:text-lg">
        <span aria-hidden="true">&#10024;</span>
        {{ page.intro }}
        <span aria-hidden="true">&#10024;</span>
    </p>
    <!-- / -->
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { getPageByPath } from '../content/pages.js';

const route = useRoute();

const page = computed(() => getPageByPath(route.path));

</script>
