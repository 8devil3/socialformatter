<template>
    <div class="p-3 rounded-lg bg-white dark:bg-base-100 font-segoeui">
        <div>
            <div class="flex items-center gap-2">
                <Avatar />
                
                <div class="overflow-hidden">
                    <div class="truncate">
                        <span class="font-bold">{{ username }}</span>&nbsp;&nbsp;·&nbsp;&nbsp;<span class="text-[#5AA7FF] font-bold">Follow</span>
                    </div>
                    <div class="text-slate-400 text-xs truncate">
                        3 w · <i class="fas fa-earth-americas" />
                    </div>
                </div>

                <div class="text-slate-400 text-lg space-x-2 ml-auto shrink-0">
                    <i class="fas fa-ellipsis" />
                    <i class="fas fa-xmark" />
                </div>
            </div>
        </div>

        <div class="my-2">
            <textarea
                id="facebook-result"
                :value="props.resultText"
                readonly
                placeholder="Your formatted text will appear here."
                class="focus:outline-none resize-none w-full field-sizing-content"
            />
        </div>

        <div class="text-slate-500 flex justify-between gap-6 text-lg mt-6">
            <div class="flex gap-6">
                <div class="flex items-center gap-1.5">
                    <i class="far fa-thumbs-up" />
                    <span class="text-xs">568</span>
                </div>
                <div class="flex items-center gap-1.5">
                    <i class="far fa-comment rotate-270" />
                    <span class="text-xs">984</span>

                </div>
                <div class="flex items-center gap-1.5">
                    <svg viewBox="0 0 447 395" fill="none" xmlns="http://www.w3.org/2000/svg" class="fill-slate-500 h-4 inline">
                        <path d="M226.016 18.0173C228.386 3.72726 248.346 -4.25274 260.686 2.34726C321.776 59.5873 379.656 120.777 439.526 179.507C447.026 188.797 449.136 203.637 441.536 213.537L267.486 387.487C255.026 397.467 236.836 397.477 228.826 382.197C228.296 381.187 226.016 376.477 226.016 376.007V301.007C226.016 299.797 224.026 299.627 222.566 299.457C205.536 297.457 174.946 299.217 157.656 301.647C115.156 307.637 77.9261 324.377 54.5961 361.587C48.3261 371.587 44.0261 387.517 30.4261 389.417C12.2761 391.957 2.28615 378.587 1.02615 361.997C-2.57385 314.717 3.02615 256.827 22.1561 213.147C58.0561 131.187 130.616 102.487 216.406 104.727C218.376 104.777 226.016 105.007 226.016 105.007V18.0173ZM258.016 351.517L411.946 197.157L258.016 43.5173V118.017C258.016 120.957 255.616 126.847 253.596 129.387C245.346 137.857 230.136 136.227 216.556 136.057C173.246 135.507 132.556 142.717 96.6961 168.707C45.9261 205.497 31.2761 278.237 32.5061 337.517C56.0661 301.477 95.3562 281.007 136.976 272.987C159.666 268.617 187.426 266.817 210.556 267.487C218.816 267.727 232.476 268.217 240.276 269.767C248.586 271.407 258.006 282.777 258.006 291.037V351.537L258.016 351.517Z"/>
                    </svg>
                    <span class="text-xs">873</span>
                </div>
            </div>

            <div class="flex">
                <div class="text-[10px] text-white bg-sky-600 rounded-full size-4.5 flex items-center justify-center">
                    <i class="fas fa-thumbs-up" />
                </div>
                <div class="text-[10px] text-white bg-red-400 rounded-full size-4.5 flex items-center justify-center">
                    <i class="fas fa-heart" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { username } from '../../content/store.js';
import Avatar from './Avatar.vue';

const props = defineProps({
    resultText: String,
});

</script>
