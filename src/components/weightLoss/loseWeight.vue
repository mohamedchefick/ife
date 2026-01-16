<script setup lang="ts">
import icAlimentation from '../../assets/icon/ic_alimentation.svg'
import icDrinkWata from '../../assets/icon/ic_drinkWata.svg'
import icDoSport from '../../assets/icon/ic_doSport.svg'
import icTime from '../../assets/icon/ic_time.svg'
import icNoStress from '../../assets/icon/ic_noStress.svg'
import icAccompagnement from '../../assets/icon/ic_accompagnement.svg'

const tips = [
  {
    id: 1,
    icon: icAlimentation,
    title: 'Une alimentation équilibrée',
    description: 'Réduire les sucres ajoutés, les produits ultra-transformés et les portions trop grandes. Privilégier la cuisson maison et les repas simples. Manger plus de légumes, fruits, protéines maigres et fibres.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 2,
    icon: icDrinkWata,
    title: 'Boire beaucoup d\'eau',
    description: 'Boire 1,5 à 2 litres par jour, surtout avant les repas (ça réduit la faim). Éviter les sodas et les boissons sucrées, même les jus "100 % fruits".',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: 'rotate-3'
  },
  {
    id: 3,
    icon: icDoSport,
    title: 'Activité physique régulière',
    description: 'Faire au moins 30 minutes d\'activité physique par jour : marche rapide, natation, vélo, musculation, etc. Intégrer des mouvements dans la journée (prendre les escaliers, marcher après les repas…).',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 4,
    icon: icTime,
    title: 'Être patient avec soi-même',
    description: 'La perte de poids prend du temps. Ce n\'est pas grave de faire des écarts : l\'important, c\'est de reprendre le bon chemin ensuite.',
    bgClass: 'bg-[#FFF9E5]',
    textClass: 'text-[#525269]',
    rotation: '-rotate-2'
  },
  {
    id: 5,
    icon: icNoStress,
    title: 'Une bonne gestion du stress',
    description: 'Le stress peut pousser à manger de manière émotionnelle. Pratiquer des techniques de relaxation : respiration, méditation, yoga... Suivre l\'évolution de son corps régulièrement avec une balance.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 6,
    icon: icAccompagnement,
    title: 'Se faire accompagner',
    description: 'Avoir du soutien augmente les chances de succès. C\'est pourquoi il est important de se faire accompagner par un coach ou un(e) diététicien(ne).',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: ''
  }
]
</script>

<template>
  <div class="py-20 px-6 lg:px-28">
    <!-- Titre -->
    <div>
      <div class="text-[#004E0E] text-4xl 2xl:text-6xl text-center font-new-kansas">
        {{ $t("weightLossEfficemnt") }}
      </div>
      <div class="w-full md:w-1/2 text-center mx-auto mt-4 text-[#1B1A2F] font-medium text-lg 2xl:text-2xl">
        {{ $t("myMission") }}
      </div>
    </div>

    <!-- Grille des conseils -->
    <div
      class="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <div
        v-for="tip in tips"
        :key="tip.id"
        class="rounded-4xl p-8 flex flex-col"
        :class="[tip.bgClass, tip.rotation]"
        style="min-height: 400px;"
      >
        <div class="flex-shrink-0 flex justify-center md:justify-start">
          <img :src="tip.icon" class="w-28 h-28" alt="">
        </div>

        <div class="text-black font-semibold text-2xl 2xl:text-4xl mt-5 flex-shrink-0 text-center md:text-left">
          {{ tip.title }}
        </div>

        <div
          class="font-semibold text-base sm:text-lg lg:text-sm 2xl:text-xl mt-5 flex-grow flex items-start text-center md:text-left"
          :class="tip.textClass"
        >
          {{ tip.description }}
        </div>
      </div>
    </div>
  </div>
</template>
