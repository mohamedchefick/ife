<script setup lang="ts">
import icCheck from '../../assets/icon/ic_check.svg'
import icLearnMorePack from '../../assets/icon/ic_learnMorePack.svg'
import ictraitMedium from '../../assets/icon/ic_traitMedium.svg'
import icFlowerMedium from '../../assets/icon/ic_flowerMedium.svg'
import icCheckmedium from '../../assets/icon/ic_checkmedium.svg'

const packs = [
  {
    id: 'basique',
    name: 'Basique',
    price: '20 000',
    currency: 'FCFA',
    features: [
      'Diagnostic anthropométrique',
      'Évaluation de la consommation alimentaire',
      'Évaluation de la diversité alimentaire',
      'Analyse biochimique',
      'Rapport de consultation nutritionnelle'
    ],
    isHighlighted: false,
    bgClass: 'bg-white border-[#D1E4FF] border',
    textClass: 'text-[#201F44]',
    priceClass: 'text-[#1B712A]',
    featureTextClass: 'text-black',
    checkIcon: icCheck
  },
  {
    id: 'medium',
    name: 'Medium',
    price: '120 000',
    currency: 'FCFA',
    features: [
      'Diagnostic anthropométrique',
      'Évaluation de la consommation alimentaire',
      'Évaluation de la diversité alimentaire',
      'Analyse biochimique',
      'Rapport de consultation nutritionnelle',
      'Plan alimentaire avec des propositions de repas personnalisés sur deux semaines',
      'Suivi journalier et motivationnel sur 30 jours'
    ],
    isHighlighted: true,
    bgClass: 'bg-[#186B27]',
    textClass: 'text-[#F4FAFF]',
    priceClass: 'text-white',
    featureTextClass: 'text-[#F4FAFF]',
    checkIcon: icCheckmedium
  },
  {
    id: 'vip',
    name: 'VIP',
    price: '200 000',
    currency: 'FCFA',
    features: [
      'Diagnostic anthropométrique',
      'Évaluation de la consommation alimentaire',
      'Évaluation de la diversité alimentaire',
      'Analyse biochimique',
      'Rapport de consultation nutritionnelle',
      '06 Séances d\'éducation nutritionnelle individuelle ou en famille'
    ],
    isHighlighted: false,
    bgClass: 'bg-white border-[#D1E4FF] border',
    textClass: 'text-[#201F44]',
    priceClass: 'text-[#1B712A]',
    featureTextClass: 'text-black',
    checkIcon: icCheck
  }
]
</script>

<template>
  <div class="py-32">
    <!-- Titre -->
    <div class="text-center text-[#191A2E] font-extrabold text-3xl md:text-5xl 2xl:text-6xl font-new-kansas">
      {{ $t("packSoin") }}
    </div>
    
    <!-- Conteneur -->
    <div class="px-6 xl:px-28 flex flex-col lg:flex-row justify-center gap-3 mt-20 items-stretch">
      <div 
        v-for="pack in packs" 
        :key="pack.id"
        class="rounded-[40px] md:rounded-[60px] relative overflow-hidden flex flex-col"
        :class="[
          pack.bgClass,
          pack.isHighlighted 
            ? 'pb-10 lg:w-[34%]' 
            : 'px-6 py-8 md:px-8 md:py-10 lg:w-[32%]',
          'w-full' // base: full width on mobile
        ]"
      >
        <!-- Décoration pour le pack Medium -->
        <template v-if="pack.isHighlighted">
          <img :src="icFlowerMedium" class="absolute top-0 left-0 w-20 md:w-28 z-0" alt="">
          <img :src="ictraitMedium" class="absolute bottom-0 right-0 w-28 md:w-40 z-0" alt="">
        </template>

        <!-- Contenu principal -->
        <div 
          class="flex flex-col h-full relative z-10"
          :class="pack.isHighlighted ? 'pt-8 md:pt-10 px-6 md:px-8' : ''"
        >
          <!-- En-tête -->
          <div 
            class="font-medium text-2xl md:text-3xl text-center md:text-left"
            :class="pack.textClass"
          >
            {{ pack.name }}
          </div>
          
          <!-- Prix -->
          <div 
            class="font-extrabold text-4xl md:text-5xl flex justify-center md:justify-start"
            :class="pack.priceClass"
          >
            {{ pack.price }} 
            <div class="text-xl md:text-3xl ml-1">{{ pack.currency }}</div>
          </div>

          <!-- Features -->
          <div class="mt-6 md:mt-8 flex-grow">
            <div 
              v-for="(feature, index) in pack.features" 
              :key="index"
              class="flex items-start gap-3 md:gap-5"
              :class="index > 0 ? 'mt-3' : ''"
            >
              <div class="flex-shrink-0">
                <img :src="pack.checkIcon" class="w-4 md:w-5" alt="">
              </div>
              <div :class="[pack.featureTextClass, 'text-sm md:text-base']">{{ feature }}</div>
            </div>
          </div>

          <!-- Bouton -->
          <router-link to="/makeAppointment" class="bg-[#EEF2F0] rounded-full mt-8 md:mt-10 flex justify-center items-center py-2 md:py-3 gap-2 md:gap-3 relative z-10 cursor-pointer hover:scale-105 transition">
            <div class="font-bold text-base md:text-lg 2xl:text-xl">
              {{ $t("takeREndezVous") }}
            </div>
            <div>
              <img :src="icLearnMorePack" class="w-8 md:w-10 2xl:w-16" alt="">
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>
