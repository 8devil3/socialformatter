<template>
    <div class="flex flex-col justify-between p-3 rounded-lg bg-linear-120 from-[#2C2647] to-[#100E18] min-h-64 font-tiktok">
        <div class="py-14 flex items-center justify-center">
            <i class="fas fa-circle-play text-5xl text-neutral-400" />
        </div>

        <div class="shrink-0 text-white">
            <div class="font-semibold flex gap-2">
                @{{ username }}
                <span class="relative size-3 mt-1.5">
                    <i class="fas fa-certificate absolute top-1/2 left-1/2 -translate-1/2 text-sky-500 text-[12px]" />
                    <i class="fas fa-check absolute top-1/2 left-1/2 -translate-1/2 text-white z-10 text-[5px]" />
                </span>
            </div>

            <textarea
                id="tiktok-result"
                :value="props.resultText"
                readonly
                placeholder="Your formatted text will appear here."
                class="focus:outline-none resize-none w-full field-sizing-content text-sm my-0.5"
            />

            <div class="text-sm">
                <span class="text-base font-bold">♪</span>
                &nbsp;AC/DC - Guns for hire
            </div>
        </div>
    </div>
</template>

<script setup>
import { username } from '@/content/store.js';

const props = defineProps({
    resultText: String,
});

</script>
