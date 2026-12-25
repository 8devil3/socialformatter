<template>
    <div class="flex gap-4 p-4 bg-white dark:bg-neutral-900">
        <Avatar />

        <div>
            <div>
                <span class="font-bold truncate">{{ username }}</span>
                <span class="text-xs text-gray-400 ml-2">{{ dayjs().format('DD/MM/YYYY HH:mm') }}</span>
            </div>

            <textarea
                id="discord-result"
                :value="props.resultText"
                readonly
                placeholder="Your formatted text will appear here."
                class="focus:outline-none resize-none w-full field-sizing-content"
            />
        </div>
    </div>
</template>

<script setup>
import { username } from '../../content/store.js';
import Avatar from './Avatar.vue';
import dayjs from 'dayjs';

const props = defineProps({
    resultText: String,
});

</script>
