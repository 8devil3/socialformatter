<template>
    <div class="bg-white dark:bg-neutral-950 p-4 font-roboto">
        <div class="flex items-center gap-2">
            <Avatar />
            <div>
                <div class="font-bold">
                    Channel Name <i class="fas fa-circle-check text-[10px] text-neutral-500" />
                </div>
                <div class="text-xs text-neutral-500">
                    510K subscribers
                </div>
            </div>
            <span class="bg-black dark:bg-white px-3.5 py-2.5 text-xs font-semibold rounded-full text-white dark:text-black ml-4">
                Subscribe
            </span>
        </div>

        <div class="p-3 bg-neutral-100 rounded-lg dark:bg-neutral-800/80 text-sm mt-4">
            <div class="font-bold">
                142K views&nbsp;&nbsp;&nbsp;2 years ago
            </div>
            <div>
                {{ props.resultText }}
            </div>
        </div>
    </div>
</template>

<script setup>
import Avatar from './Avatar.vue';

const props = defineProps({
    resultText: String,    
});

</script>
