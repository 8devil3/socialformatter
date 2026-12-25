<template>
    <div v-if="!avatar" class="bg-slate-200 text-slate-500 flex items-center justify-center rounded-full overflow-clip shrink-0" :class="props.sizeClass">
        <i class="fas fa-user" :class="sizeClass === 'size-8' ? 'text-3xl mt-3' : 'text-4xl mt-4'" />
    </div>
    <div v-else class="rounded-full overflow-clip shrink-0" :class="props.sizeClass">
        <img :src="avatar" alt="avatar" class="w-full h-full">
    </div>
</template>

<script setup>
import { avatar } from '../../content/store.js';

const props = defineProps({
    sizeClass: {
        type: String,
        default: 'size-10'
    },
});

</script>
