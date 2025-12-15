<script setup lang="ts">
import Heade from '../../components/helper/header/index.vue';
import Hero from '../../components/home/hero.vue';
import HelpYou from '../../components/home/helpYou.vue';
import About from '../../components/home/about.vue';
import MethodeIfe from '../../components/home/methodeIfe.vue';
import PhysiqueHelp from '../../components/home/physiqueHelp.vue';
import Skils from '../../components/home/skils.vue';
import WhatPatientsSay from '../../components/home/whatPatientsSay.vue';
import GuideNutrition from '../../components/home/guideNutrition.vue';
import PackSoin from '../../components/home/packSoin.vue';
import ArticleNutrition from '../../components/home/articleNutrition.vue';
import Foote from '../../components/helper/footer/index.vue'
</script>

<template>
    <div class="bg-[#FFFDED]">
        <div class="">
            <Heade />
        </div>
        <Hero />
        <HelpYou />
        <About />
        <MethodeIfe />
        <PhysiqueHelp />
        <Skils />
        <WhatPatientsSay />
        <GuideNutrition />
        <PackSoin />
        <ArticleNutrition />
        <Foote />
    </div>
</template>