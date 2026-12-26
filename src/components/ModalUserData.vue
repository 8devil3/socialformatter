<template>
    <dialog id="modal_1" ref="modal1" class="modal">
        <div class="modal-box max-w-xs">
            <form method="dialog">
                <h3 class="text-lg font-bold">Preview settings</h3>
                <button class="btn btn-sm btn-circle btn-ghost absolute right-4 top-4">
                    <i class="fas fa-xmark" />
                </button>
            </form>

            <div class="modal-action">
                <form method="dialog" class="grow space-y-2">
                    <fieldset class="fieldset">
                        <legend for="username" class="fieldset-legend">Username</legend>
                        <input type="text" id="username" v-model="username" autocomplete="off" class="input input-primary" placeholder="My social username" />
                        <p class="label">You can edit the username to customize the preview.</p>
                    </fieldset>

                    <fieldset class="fieldset">
                        <legend class="fieldset-legend">Avatar</legend>
                        <input type="file" @change="setAvatar" ref="inputAvatar" accept="image/*" class="file-input file-input-primary" />
                        <label class="label">You can edit the avatar to customize the preview.<br>Choose a square image (1:1 aspect ratio), max 4MB.</label>
                    </fieldset>

                    <div class="pt-4 space-y-3">
                        <button class="btn btn-sm btn-success btn-block text-white">Save</button>
                        <button @click="reset()" class="btn btn-sm btn-error btn-block text-white">Reset</button>
                        <p class="text-xs text-center">All your data is stored locally in your browser.</p>
                    </div>
                </form>
            </div>
        </div>
    </dialog>
</template>

<script setup>
import { ref } from 'vue';
import { username, avatar } from '../content/store.js';

const modal1 = ref(null);
const inputAvatar = ref(null);

defineExpose({
    modal1
});

const reset = ()=>{
    username.value = 'User Name';
    avatar.value = null;
    inputAvatar.value.value = null;
};

const setAvatar = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    // Controllo preventivo peso (es. max 3 MB)
    if (file.size > 4 * 1024 * 1024) {
        alert('The image is too large to be saved. Max image size: 4MB');
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        // Salva la stringa "data:image/png;base64,..." nello store
        avatar.value = reader.result;
    };
    reader.readAsDataURL(file);
};

</script>
