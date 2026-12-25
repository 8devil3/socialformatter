<template>
    <div class="flex gap-2 bg-white dark:bg-black py-3 px-4 font-twitter">
        <Avatar class="mt-1" />

        <div class="grow flex flex-col gap-0.5 overflow-hidden">
            <div class="flex items-center justify-between gap-4 overflow-hidden">
                <div class="flex overflow-hidden whitespace-nowrap">
                    <div class="font-bold">
                        {{ username }}
                    </div>
                    <div class="text-slate-400 ml-1 truncate">
                        @{{ username.replace(' ', '') }}&nbsp;&nbsp;·&nbsp;
                    </div>
                    <div class="text-slate-400 whitespace-nowrap">
                        {{ dayjs().format('DD MMM') }}
                    </div>
                </div>

                <i class="fas fa-ellipsis text-xs text-slate-400 shrink-0" />
            </div>

            <textarea
                id="twitter-result"
                :value="props.resultText"
                readonly
                placeholder="Your formatted text will appear here."
                class="focus:outline-none resize-none w-full field-sizing-content"
            />

            <div class="text-slate-500 text-sm flex items-center justify-between gap-4 mt-3">
                <div class="flex items-center gap-0.5">
                    <i class="far fa-comment" />
                    <span class="text-xs">762</span>
                </div>
                <div class="flex items-center gap-0.5">
                    <i class="fas fa-repeat rotate-90" />
                    <span class="text-xs">149</span>
                </div>
                <div class="flex items-center gap-0.5">
                    <i class="far fa-heart" />
                    <span class="text-xs">351</span>
                </div>
                <div class="flex gap-4 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" data-icon="icon-logo-grok" viewBox="0 0 24 24" display="flex" role="img" aria-hidden="true" class="fill-slate-400 h-4"><path d="m9.27 15.28 7.98-5.92c.39-.29.95-.18 1.13.27a6.6 6.6 0 0 1-1.4 7.2 6.5 6.5 0 0 1-7.15 1.42L7.1 19.5a9 9 0 0 0 13.95-9.41h.01c-.98-4.25.24-5.95 2.75-9.42L24 .43l-3.3 3.32v-.01zm-1.65 1.44c-2.79-2.68-2.3-6.83.07-9.22a6.6 6.6 0 0 1 7.17-1.43l2.7-1.26a8.95 8.95 0 0 0-11.58.97 9.1 9.1 0 0 0-1.96 9.8c1.02 2.5-.65 4.27-2.34 6.06-.6.63-1.2 1.26-1.68 1.93z"></path></svg>
                    <i class="far fa-bookmark" />
                    <i class="fas fa-arrow-up-from-bracket" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { username } from '../../content/store.js';
import dayjs from 'dayjs';
import Avatar from './Avatar.vue';

const props = defineProps({
    resultText: String,    
});

</script>
