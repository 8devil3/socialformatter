<template>
    <main>
        <!-- intro -->
        <Intro />
        <!-- / -->

        <!-- write inputs -->
        <WritingTool />
        <!-- / -->

        <!-- example -->
        <Examples />
        <!-- / -->

        <!-- tool description -->
        <Description />
        <!-- / -->

        <!-- FAQ -->
        <FAQ />
        <!-- / -->

        <!-- more tools -->
        <MoreTools />
        <!-- / -->
    </main>

    <Footer />
</template>

<script setup>
import Intro from '@/components/Intro.vue';
import WritingTool from '@/components/WritingTool.vue';
import Examples from '@/components/Examples.vue';
import Description from '@/components/Description.vue';
import FAQ from '@/components/FAQ.vue';
import MoreTools from '@/components/MoreTools.vue';
import Footer from '@/components/Footer.vue';

</script>
