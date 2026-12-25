<template>
    <div class="flex gap-4 p-4 rounded-lg bg-white dark:bg-black font-segoeui">
        <Avatar sizeClass="size-8" class="mt-1 shrink-0" />

        <div class="grow">
            <div class="flex items-center gap-4 justify-between">
                <div class="font-bold flex gap-2">
                    {{ username }}
                    <span class="relative size-3 mt-1.5">
                        <i class="fas fa-certificate absolute top-1/2 left-1/2 -translate-1/2 text-sky-500 text-[12px]" />
                        <i class="fas fa-check absolute top-1/2 left-1/2 -translate-1/2 text-white z-10 text-[5px]" />
                    </span>
                </div>

                <div class="text-slate-400 text-sm leading-none flex items-center gap-3">
                    <span>now</span>
                    <i class="fas fa-ellipsis" />
                </div>
            </div>

            <textarea
                id="threads-result"
                :value="props.resultText"
                readonly
                placeholder="Your formatted text will appear here."
                class="focus:outline-none resize-none w-full field-sizing-content"
            />

            <div class="text-base-content/80 flex gap-4 text-lg mt-2">
                <i class="far fa-heart" />
                <i class="far fa-comment rotate-270" />
                <i class="fas fa-repeat scale-x-80" />
                <i class="far fa-paper-plane" />
            </div>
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
