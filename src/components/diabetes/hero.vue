<script setup lang="ts">
import icTakeRDV from '../../assets/icon/ic_takeRDVBlack.svg'
import IMGOldMAnHero from '../../assets/images/img_didiabete.webp'
</script>

<template>
  <div class="bg-[#7D37D8] lg:ps-28 flex flex-col md:flex-row justify-center items-center pt-28">
    <!-- Bloc texte -->
    <div class="space-y-5 md:w-2/4 mt-6 md:mt-0 text-center md:text-left px-6 md:px-0">
      <div class="text-[#FFFFFF] font-extrabold text-6xl 2xl:text-8xl font-new-kansas">
        Diabète
      </div>
      <div class="text-[#FFFFFF] font-medium text-xl 2xl:text-2xl">
        Vous souffrez de diabète de type 2 depuis quelques années,
        vous n’avez plus accès à une alimentation variée, goûteuse
        et sécurisante pour votre équilibre glycémique. Venez on en parle ici !
      </div>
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
    <div class="flex justify-center md:justify-end w-full md:w-11/12">
      <img :src="IMGOldMAnHero" alt="" />
    </div>
  </div>
</template>
