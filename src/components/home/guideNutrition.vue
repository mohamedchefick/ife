<script setup lang="ts">
import IMGGuideButrition from '../../assets/images/IMG_guidenutrion.webp'
</script>

<template>
    <div class=" bg-[#E2FFBB] md:rounded-[99px] md:mx-6 lg:mx-28">
        <div class="px-6 lg:px-28 md:flex justify-center items-center py-6 lg:py-16">
            <div class="w-full md:w-1/2 flex justify-center">
                <img :src="IMGGuideButrition" class="w-1/2 md:w-full" alt="">
            </div>
            <div class="md:w-1/2 space-y-7">
                <div class="text-[#201F44] font-extrabold text-4xl lg:text-4xl 2xl:text-6xl hidden md:flex font-new-kansas">
                    {{ $t("guideFruits") }}
                </div>
                <div class="text-[#525269] font-semibold text-sm sm:text-sm  lg:text-xl 2xl:text-3xl text-center md:text-left">
                    {{ $t("fruitsAntioxidents") }}
                </div>
                <div class="text-[#201F44] font-extrabold text-4xl lg:text-6xl 2xl:text-8xl flex md:hidden text-center">
                    {{ $t("guideFruits") }}
                </div>
                    <div class="flex justify-center md:justify-start w-full">
                        <a
                            href="https://blog.ifenutrition.com/produit/guide-nutritionnel-des-fruits-beninois/"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="bg-[#1B712A] rounded-full text-center text-white py-4 text-xs md:text-xl 2xl:text-2xl font-extrabold cursor-pointer px-14 inline-block mx-auto md:mx-0 hover:bg-[#166223] transition-colors duration-300"
                        >
                            {{ $t("buyNow") }}
                        </a>
                    </div>
            </div>
        </div>
    </div>
</template>