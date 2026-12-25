<template>
    <div class="bg-white dark:bg-base-100 font-segoeui">
        <div class="flex gap-4 p-4">
            <Avatar sizeClass="size-8" />

            <div class="text-sm overflow-hidden">
                <div class="font-bold truncate">{{ username }}</div>
                <textarea
                    id="instagram-result"
                    :value="props.resultText"
                    readonly
                    placeholder="Your formatted text will appear here."
                    class="focus:outline-none resize-none w-full field-sizing-content"
                />
            </div>
        </div>

        <div class="text-base-content/80 text-lg flex gap-4 items-center justify-between border-t border-t-base-content/10 p-4 mt-4">
            <div class="flex gap-4 items-center">
                <i class="far fa-heart" />
                <i class="far fa-comment rotate-270" />
                <i class="fas fa-repeat" />
                <i class="far fa-paper-plane" />
            </div>
    
            <i class="far fa-bookmark" />
        </div>
    </div>
</template>

<script setup>
import { username } from '@/content/store.js.js';
import Avatar from './Avatar.vue';

const props = defineProps({
    resultText: String,
});

</script>
