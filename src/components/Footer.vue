<template>
    <footer class="flex flex-col gap-6 mt-16 text-sm md:flex-row items-center md:justify-between text-base-content/50">
        <div>
            &copy; {{ new Date().getFullYear() }}
            <a href="https://orangeweb.biz" class="font-semibold text-orange-500 transition-colors hover:text-orange-400">OrangeWeb</a>
        </div>

        <a href='https://ko-fi.com/I5B42D1HYA' target='_blank' class="btn btn-secondary btn-xs">
            <img src='https://storage.ko-fi.com/cdn/logomarkLogo.png' border='0' alt='Buy Me a Coffee logo' class="h-3" />
            Buy me a coffee
        </a>

        <div class="flex flex-wrap gap-2">
            <a href="https://www.iubenda.com/privacy-policy/58923215" class="iubenda-black iubenda-noiframe iubenda-embed" title="Privacy Policy">Privacy Policy</a>
            <a href="https://www.iubenda.com/privacy-policy/58923215/cookie-policy" class="iubenda-black iubenda-noiframe iubenda-embed" title="Cookie Policy">Cookie Policy</a>
        </div>
    </footer>
</template>

<script setup>

</script>
