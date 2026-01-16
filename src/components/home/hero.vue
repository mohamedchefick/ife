<script setup lang="ts">
import ifeProfil from '../../assets/images/img_ifeProfil.webp'
import ic_starIfe from '../../assets/icon/ic_starIfe.svg'
import ic_optionHero from '../../assets/icon/ic_optionHero.svg'
</script>

<template>
  <div class="bg-[#FFFAF4] flex justify-center md:items-center text-center md:text-start pt-28 px-1 sm:px-6 lg:px-28 relative pb-5">
    <!-- Icône option en haut à gauche -->
    <img 
      :src="ic_optionHero" 
      class="absolute top-25 left-0 w-20 lg:w-40 2xl:w-40" 
      alt="option icon"
    />

    <!-- Texte -->
    <div class="md:w-1/2 space-y-5 relative">
      <div class="text-[#1E5931] font-extrabold text-5xl lg:text-6xl 2xl:text-8xl font-new-kansas">
        {{ $t("heroHome") }}
      </div>
      <div class="text-[#13131F] text-2xl sm:text-xl lg:text-2xl 2xl:text-3xl">
        {{ $t("reconcileBalence") }}
      </div>
      <div class="md:flex items-center gap-4">
          <router-link to="/makeAppointment"
              class="bg-[#1B712A] inline-block px-12 2xl:px-16 py-2 rounded-full text-white cursor-pointer font-semibold text-sm xl:text-xl 2xl:text-2xl text-center">
              {{ $t("takeRdv") }}
          </router-link>
          <a
            href="https://blog.ifenutrition.com/produit/guide-nutritionnel-des-fruits-beninois/"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-[#FFFFFF] hidden md:flex px-4 xl:px-8 py-2 rounded-full border-[#DDDDDD] border cursor-pointer text-sm xl:text-2xl font-semibold mt-3 md:mt-0 text-[#1B712A] hover:bg-[#F4F4F4] transition-colors duration-300"
          >
            {{ $t("guideNutritionnel") }}
        </a>
      </div>

      <!-- Image affichée UNIQUEMENT sur mobile -->
      <div class="w-full flex justify-center items-center relative mt-8 md:hidden">
        <!-- Étoile haut droite -->
        <img 
          :src="ic_starIfe" 
          alt="étoile top right" 
          class="absolute top-5 right-5 w-20 h-20"
        />
        <!-- Image -->
        <img 
          :src="ifeProfil" 
          alt="profil IFE" 
          class="w-80 mx-auto"
        />
        <!-- Étoile bas gauche -->
        <img 
          :src="ic_starIfe" 
          alt="étoile bottom left" 
          class="absolute -bottom-5 left-5 w-20 h-20"
        />
      </div>
    </div>

    <!-- Image version desktop (inchangée) -->
    <div class="w-[50%] relative md:flex justify-center items-center hidden">
      <!-- Etoile en haut à droite -->
      <img 
        :src="ic_starIfe" 
        alt="étoile top right" 
        class="absolute top-20 right-0 2xl:w-32 h-28"
      />

      <!-- Image centrale -->
      <img 
        :src="ifeProfil" 
        alt="profil IFE" 
        class="w-4xl mx-auto"
      />

      <!-- Etoile en bas à gauche -->
      <img 
        :src="ic_starIfe" 
        alt="étoile bottom left" 
        class="absolute -bottom-8 lg:bottom-5 -left-0 lg:-left-20 w-20 lg:w-40 h-40"
      />
    </div>
  </div>
</template>
