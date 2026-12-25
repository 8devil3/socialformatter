import { ref, watch } from 'vue';

// --- USERNAME ---
// 1. Legge da localStorage (solo nel browser, sicuro per la build)
const init = typeof window !== 'undefined'
    ? localStorage.getItem('username') || 'User Name' 
    : 'User Name';

// 2. Un UNICO ref condiviso in tutta l'app
export const username = ref(init);

// 3. Salva in localStorage ogni volta che cambia
watch(username, (newUsername) => {
    if (typeof window !== 'undefined') localStorage.setItem('username', newUsername);
});

// --- AVATAR (Base64) ---
const imgInit = typeof window !== 'undefined' 
    ? localStorage.getItem('avatar') || null 
    : null;

export const avatar = ref(imgInit);

watch(avatar, (newAvatar) => {
    if (typeof window === 'undefined') return;

    if (!newAvatar) {
        localStorage.removeItem('avatar');
        return;
    }

    try {
        localStorage.setItem('avatar', newAvatar);
    } catch (errore) {
        alert('The image is too large to be saved. Max image size: 4MB.');
    }
});
