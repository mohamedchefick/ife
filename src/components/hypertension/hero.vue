<script setup lang="ts">
import icTakeRDV from '../../assets/icon/ic_takeRDVBlack.svg'
import IMGOldMAnHero from '../../assets/images/img_oldHeroHypertension.webp'
</script>

<template>
  <div class="bg-[#1E5931] lg:ps-28 flex flex-col md:flex-row justify-center items-center pt-28">
    <!-- Bloc texte -->
    <div class="space-y-5 lg:w-2/4 lg:-mr-40 mt-6 md:mt-0 text-center md:text-left px-6 md:px-0">
      <div class="text-[#FFFFFF] font-extrabold text-5xl lg:text-6xl 2xl:text-8xl text-center md:text-left font-new-kansas">
        Hypertension artérielle
      </div>
      <div class="text-[#FFFFFF] font-medium lg:text-xl 2xl:text-2xl text-center md:text-left">
        L’hypertension artérielle représente l’un des principaux
        risques de faire un arrêt vasculo-cérébral avec des séquelles
        handicapantes. Si vous souffrez d’hypertension artérielle, une
        alimentation saine, équilibrée vous aidera à maintenir votre
        tension dans les normes. Consultez votre nutritionniste ici !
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
      <img :src="IMGOldMAnHero" alt="image hypertension" class="flex items-end" />
    </div>
  </div>
</template>
