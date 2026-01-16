<script setup lang="ts">
import icTakeRDV from '../../assets/icon/ic_takeRDVBlack.svg'
import IMGOldMAnHero from '../../assets/images/img_pragnent.webp'
</script>

<template>
  <div class="bg-[#F3704C] lg:ps-28 flex flex-col md:flex-row justify-center items-center pt-18">
    <!-- Bloc texte -->
    <div class="space-y-5 w-full md:w-2/4 md:-mr-40 mt-6 md:mt-0 text-center md:text-left px-6 md:px-0">
      <div class="text-[#FFFFFF] font-extrabold text-6xl 2xl:text-8xl font-new-kansas">
        Femme enceinte
      </div>
      <div class="text-[#FFFFFF] font-medium md:text-xl 2xl:text-2xl">
        La femme enceinte a des besoins nutritionnels spéciaux. 
        En étant enceinte elle doit non seulement fournir au foetus
        les nutriments essentiels pour une croissance optimale mais aussi 
        constituer des réserves nutritionnelles pour nourrir le bébé. Elle 
        se retrouve aussi vulnérable face au diabète gestationnel, à l’hypertension 
        gravidique. Votre grossesse vous cause de petits bobos, venez on en parle !
      </div>

      <!-- Bouton -->
      <div class="w-full flex justify-center md:justify-start my-8">
        <div class="bg-[#FFFFFF] px-16 md:px-8 py-2 rounded-full cursor-pointer inline-block mx-auto md:mx-0">
          <router-link to="/makeAppointment" class="flex justify-center gap-3 items-center text-[#1B1A2F] sm:text-xs lg:text-lg 2xl:text-2xl font-extrabold">
            {{ $t("takeRdv") }}
            <img :src="icTakeRDV" class="w-3 h-3" alt="">
          </router-link>
        </div>
      </div>
    </div>

    <!-- Image -->
    <div class="flex justify-center md:justify-end w-full md:w-11/12">
      <img :src="IMGOldMAnHero" alt="femme enceinte" class="" />
    </div>
  </div>
</template>
