<template>
    <div v-if="props.currentTab !== 'text' && affiliates[props.currentTab]" class="mt-4 text-center">
        <p class="text-sm mb-1">
            {{ affiliates[props.currentTab].label }}<br>
            <a :href="affiliates[props.currentTab].href" class="btn btn-xs mt-1" :class="affiliates[props.currentTab].href.includes('typefully') ? 'bg-sky-600' : 'bg-lime-300 text-black'">
                {{ affiliates[props.currentTab].cta }}
                <!-- <span v-html="affiliates[props.currentTab].icon" /> -->
            </a>
        </p>
    </div>
</template>

<script setup>
import affiliates from '@/content/affiliates.js';

const props = defineProps({
    currentTab: String,
});

</script>
