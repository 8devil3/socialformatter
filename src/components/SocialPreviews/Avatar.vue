<template>
    <div class="bg-slate-200 text-slate-500 flex items-center justify-center rounded-full overflow-clip shrink-0" :class="props.sizeClass">
        <i class="fas fa-user" :class="sizeClass === 'size-8' ? 'text-3xl mt-3' : 'text-4xl mt-4'" />
    </div>
</template>

<script setup>
const props = defineProps({
    sizeClass: {
        type: String,
        default: 'size-10'
    },
});

</script>
