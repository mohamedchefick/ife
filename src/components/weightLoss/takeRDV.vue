<script setup lang="ts">
import icTakeRDV from '../../assets/icon/ic_takeRDV.svg'
import imgIfeGreen from '../../assets/images/img_ifeGreen.webp'
import icTime2 from '../../assets/icon/ic_time2.svg'
</script>

<template>
  <div class="lg:px-20">
    <div class="bg-[#D1FEC7] md:rounded-[60px] relative overflow-hidden flex items-center h-96 md:min-h-[500px]">
      
      <!-- Image en arrière-plan -->
      <div class="absolute right-0 top-0 hidden md:flex h-full z-0">
        <img :src="imgIfeGreen" class="w-full h-full object-cover rounded-r-[60px]" alt="" />
      </div>
      
      <!-- Bloc texte au premier plan avec superposition -->
      <div class="w-full md:w-3/5 flex flex-col justify-center gap-6 px-5 lg:ps-10 xl:ps-28 relative z-10">
        <div
          class="text-[#191A2E] font-extrabold text-2xl lg:text-4xl leading-snug md:w-3/5 text-center mx-auto md:text-left md:mx-0"
        >
          {{ $t("reserveYourRdv") }}
        </div>
        <!-- Bouton et info horaire -->
        <router-link
          to="/makeAppointment"
          class="bg-[#1B712A] py-3 rounded-full cursor-pointer flex items-center justify-center gap-3 text-white sm:text-lg 2xl:text-2xl font-extrabold shadow-md hover:bg-[#14581f] transition md:max-w-fit px-6"
        >
          {{ $t("reserveConslutation") }}
          <img :src="icTakeRDV" class="w-4 h-4" alt="" />
        </router-link>
        <div class="flex justify-center md:justify-start items-center gap-3  text-[#191A2E] font-bold md:text-lg">
          <img :src="icTime2" class="w-5 h-5" alt="" />
          <span>{{ $t("lundiToVendredi") }}</span>
        </div>
      </div>
    </div>
  </div>
</template>