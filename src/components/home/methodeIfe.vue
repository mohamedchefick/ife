<script setup lang="ts">
import icOne from '../../assets/icon/ic_one.svg'
import icTwo from '../../assets/icon/ic_two.svg'
import icThree from '../../assets/icon/ic_three.svg'
import icMethodLeft from '../../assets/icon/ic_methodologieLeft.svg'
import icMethodRight from '../../assets/icon/ic_methodologieRight.svg'

// Configuration des blocs dans un tableau
const methodologySteps = [
  {
    id: 1,
    icon: icOne,
    titleKey: 'question',
    descriptionKey: 'fillQuestionnaire',
    hasLeftDecor: true
  },
  {
    id: 2,
    icon: icTwo,
    titleKey: 'rdv',
    descriptionKey: 'planifRdv',
    hasLeftDecor: false
  },
  {
    id: 3,
    icon: icThree,
    titleKey: 'plan&suivi',
    descriptionKey: 'consultationEnd',
    hasRightDecor: true
  }
]
</script>

<template>
  <div class="px-6 lg:px-28 py-10 md:py-20 relative">
    <!-- Titre -->
    <div class="w-full">
      <div class="text-[#191A2E] font-extrabold text-4xl lg:text-5xl xl:text-6xl text-center font-new-kansas">
        {{ $t("methodIfe") }}
      </div>
      <div class="text-[#FFA401] font-bold text-4xl lg:text-5xl xl:text-6xl text-center font-new-kansas">
        {{ $t("foundedOnListening") }}
      </div>
    </div>

    <!-- Conteneur des blocs -->
    <div class="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
      <div
        v-for="step in methodologySteps"
        :key="step.id"
        class="bg-[#4B9F5A] rounded-4xl px-8 py-6 relative flex flex-col items-start"
      >
        <!-- Décor gauche -->
        <img
          v-if="step.hasLeftDecor"
          :src="icMethodLeft"
          class="absolute -left-32 bottom-0 w-28 md:w-32"
          alt="Décor gauche"
        />

        <!-- Décor droite -->
        <img
          v-if="step.hasRightDecor"
          :src="icMethodRight"
          class="absolute  md:-right-28  -top-28 w-32 md:w-40 z-10 hidden lg:flex"
          alt="Décor droite"
        />

        <!-- Icône principale -->
        <div class="mb-5 md:mb-8">
          <img :src="step.icon" class="w-16 md:w-20 2xl:w-24" alt="">
        </div>

        <!-- Titre -->
        <div class="mb-4 text-white font-semibold text-2xl md:text-3xl 2xl:text-5xl font-new-kansas">
          {{ $t(step.titleKey) }}
        </div>

        <!-- Description -->
        <div class="text-[#CCEED2] font-semibold text-base md:text-lg 2xl:text-2xl">
          {{ $t(step.descriptionKey) }}
        </div>
      </div>
    </div>
  </div>
</template>
