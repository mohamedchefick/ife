<script setup lang="ts">
import icTakeRDV from '../../assets/icon/ic_takeRDVBlack.svg'
import IMGAputchouHero from '../../assets/images/img_aputchouHero.webp'
</script>

<template>
  <div class="bg-[#2BD859] lg:ps-28 flex flex-col md:flex-row justify-center items-center">
    <!-- Bloc texte -->
    <div class="md:w-3xl px-3 md:px-0 space-y-5 mt-24 mb-5 md:mb-0 md:mt-0">
      <div class="text-[#004E0E] font-extrabold text-5xl md:text-3xl xl:text-6xl 2xl:text-8xl text-center md:text-start font-new-kansas">
        {{ $t("weightLoss") }}
      </div>
      <div class="text-[#1B1A2F] font-medium text-xl md:text-xs lg:text-sm xl:text-xl 2xl:text-2xl text-center md:text-start">
        {{ $t("obesite") }}
      </div>

      <!-- Bouton centré en mobile -->
      <div class="flex justify-center md:justify-start">
        <div class="bg-[#FFFFFF] px-16 md:px-8 py-2 rounded-full cursor-pointer inline-block">
          <router-link to="/makeAppointment" class="flex justify-center gap-3 items-center text-[#1B1A2F] sm:text-xs lg:text-lg 2xl:text-2xl font-extrabold">
            {{ $t("takeRdv") }}
            <img :src="icTakeRDV" class="w-3 h-3" alt="">
          </router-link>
        </div>
      </div>
    </div>

    <!-- Image -->
    <div class="md:w-7xl mt-6 md:mt-0 flex justify-center md:justify-end">
      <img :src="IMGAputchouHero" alt="">
    </div>
  </div>
</template>
