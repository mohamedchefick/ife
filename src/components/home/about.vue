<script setup lang="ts">
import imgPresentation from '../../assets/images/img_presentation.webp'
</script>

<template>
    <div class="flex justify-center px-6 lg:px-28 py-12 gap-10 items-center">
        <div class="md:w-[40%] space-y-2">
            <div class="text-[#FDA502] font-semibold text-2xl text-center md:text-left font-new-kansas">
                {{ $t("helloGuys") }}
            </div>
            <div class="text-[#1B712A] font-bold text-5xl md:text-7xl text-center md:text-left font-new-kansas">
                {{ $t("ifeKOHOSSI") }}
            </div>
            <div class="text-[#191A2E] font-semibold text-2xl md:text-3xl text-center md:text-left font-new-kansas">
                {{ $t("13ansExpere") }}
            </div>
            <div class="text-[#60726B] font-medium 2xl:text-2xl text-center md:text-left">
                {{ $t("workWithEveryOne") }}
                    <br>
                    <br>
                {{ $t("compagnCompanies") }}
            </div>
            <div class="">
                <div class="md:flex items-center gap-4">
                    <div class="w-full md:w-auto">
                        <router-link
                            to="/makeAppointment"
                            class="block w-full md:inline-block bg-[#1B712A] px-6 2xl:px-12 py-3 md:py-2 rounded-full text-white cursor-pointer font-semibold text-lg md:text-sm xl:text-lg text-center"
                            aria-label="Prendre rendez-vous"
                        >
                            {{ $t("takeRdv") }}
                        </router-link>
                    </div>

                    <div class="w-full md:w-auto mt-3 md:mt-0">
                        <a
                            href="https://blog.ifenutrition.com/produit/guide-nutritionnel-des-fruits-beninois/"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="block w-full md:inline-block bg-white px-4 2xl:px-8 py-3 md:py-2 rounded-full border border-[#DDDDDD] cursor-pointer font-extrabold text-lg md:text-sm xl:text-lg text-center"
                            aria-label="Guide nutritionnel"
                        >
                            {{ $t("guideNutritionnel") }}
                        </a>
                    </div>
                </div>
            </div>
        </div>
        <div class="w-[60%] hidden md:flex">
            <img :src="imgPresentation" class="" alt="">
        </div>
    </div>
</template>