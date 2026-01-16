<script setup lang="ts">
import { useRouter, type RouteRecordName } from 'vue-router'
import imgApoutchou from '../../assets/images/img_apoutchou.webp'
import imgDiab from '../../assets/images/img_diab.webp'
import imgOldMan from '../../assets/images/img_oldMan.webp'
import imgPregnant from '../../assets/images/img_pregnantWoman.webp'
import imgoldWoman from '../../assets/images/img_oldWoman.webp'

import icweightLoss from '../../assets/icon/ic_weightLoss.svg'
import icdiabetes from '../../assets/icon/ic_diabetes.svg'
import ichighBloodPressure from '../../assets/icon/ic_highBloodPressure.svg'
import icpregnent from '../../assets/icon/ic_pregnent.svg'
import icgoodLife from '../../assets/icon/ic_goodLife.svg'
import icLearnMore from '../../assets/icon/ic_learnMore.svg'

interface Card {
  bg: string
  hover: string
  img: string
  icon: string
  title: string
  price: string
  route?: string
}

const router = useRouter()

const cards: Card[] = [
  {
    bg: 'bg-[#2BD859]',
    hover: 'hover:border-[#ABF2A2] hover:border-20',
    img: imgApoutchou,
    icon: icweightLoss,
    title: 'Perte de poids',
    price: 'à partir de 20.000 FCFA',
    route: 'WeightLoss'
  },
  {
    bg: 'bg-[#D1B4F7]',
    hover: 'hover:border-[#E8D8FD] hover:border-20',
    img: imgDiab,
    icon: icdiabetes,
    title: 'Diabète',
    price: 'à partir de 20.000 FCFA',
    route: 'Diabetes'
  },
  {
    bg: 'bg-[#329552]',
    hover: 'hover:border-[#ABF3C8] hover:border-20',
    img: imgOldMan,
    icon: ichighBloodPressure,
    title: 'Hypertension artérielle',
    price: 'à partir de 20.000 FCFA',
    route: 'Hypertension'
  },
  {
    bg: 'bg-[#FFCDBE]',
    hover: 'hover:border-[#FFDFD9] hover:border-20',
    img: imgPregnant,
    icon: icpregnent,
    title: 'Femme enceinte',
    price: 'à partir de 20.000 FCFA',
    route: 'PregnantWoman'
  },
  {
    bg: 'bg-[#AADDFD]',
    hover: 'hover:border-[#CFE9FD] hover:border-20',
    img: imgoldWoman,
    icon: icgoodLife,
    title: 'Bien être',
    price: 'à partir de 20.000 FCFA',
    route: 'conseilWellBeing'
  }
]

const navigateToRoute = (routeName?: string) => {
  if (!routeName) return console.warn('[navigateToRoute] route manquante')
  router.push({ name: routeName as RouteRecordName })
}
</script>

<template>
  <div class="bg-[#F2EEFD] py-12">
    <!-- Titre principal -->
    <div class="font-semibold text-4xl 2xl:text-5xl w-full flex justify-center">
      <div class="md:w-1/2">
        <div class="text-center font-semibold text-3xl xl:text-4xl font-new-kansas" v-html="$t('helpYou')"></div>
      </div>
    </div>

    <!-- Section des cartes -->
    <div class="sm:flex gap-6 px-5 md:px-28 mt-12 overflow-x-auto scrollbar-hide">
      <div
        v-for="(card, index) in cards"
        :key="index"
        :class="[
          'relative flex-shrink-0 sm:w-72 sm:h-72 2xl:w-80 2xl:h-80 rounded-4xl overflow-hidden snap-start group transition-all duration-300 mb-4 sm:mb-0',
          card.bg,
          card.hover
        ]"
      >
        <!-- Image d'arrière-plan -->
        <img :src="card.icon" alt="" class="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div class="relative z-10 flex justify-center items-end h-full">
          <img :src="card.img" alt="" />
        </div>
        <div class="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/70 via-gray-800/50 to-transparent z-20"></div>

        <!-- Contenu texte + bouton -->
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 text-center z-30 w-full">
          <div class="text-white text-2xl font-bold">{{ card.title }}</div>
          <div class="text-white mt-1">{{ card.price }}</div>

          <!-- Bouton responsive : visible jusqu'à md / visible au hover à partir de md -->
          <div
            v-if="card.route"
            class="flex justify-center w-full mt-2 transition-opacity duration-300 
                   opacity-100 md:opacity-0 md:group-hover:opacity-100"
          >
            <div
              class="text-[#1B1A2F] font-extrabold text-lg bg-white w-2/3 rounded-full 
                     flex items-center justify-center gap-4 py-2 mx-auto shadow-md cursor-pointer"
              @click="navigateToRoute(card.route)"
              role="button"
              tabindex="0"
            >
              <div class="text-center">{{ $t('learnMore') }}</div>
              <img :src="icLearnMore" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
