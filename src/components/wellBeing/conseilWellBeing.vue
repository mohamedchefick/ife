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
    title: 'Prendre soin de son corps',
    description: 'Le bien-être physique est essentiel pour une vie saine et équilibrée. Il est important de prendre soin de son corps en adoptant une alimentation équilibrée, en faisant de l\'exercice régulièrement et en dormant suffisamment. Une bonne hygiène de vie peut aider à prévenir les maladies chroniques et à améliorer la qualité de vie.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 2,
    icon: icDrinkWata,
    title: 'La gestion du stress',
    description: 'Le stress peut avoir des effets négatifs sur la santé mentale et physique. Il est important de trouver des moyens pour gérer le stress, tels que la méditation, le yoga ou la respiration profonde. En prenant du temps pour se relaxer et se détendre, on peut réduire les effets négatifs du stress et améliorer son bien-être.',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: 'rotate-3'
  },
  {
    id: 3,
    icon: icDoSport,
    title: 'L\'importance de la connexion sociale',
    description: 'Les relations sociales sont essentielles pour notre bien-être. Il est important de prendre du temps pour les personnes qui nous sont chères et de cultiver des relations positives. Les liens sociaux peuvent aider à réduire le stress, à améliorer l\'humeur et à augmenter la sensation de bonheur.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 4,
    icon: icTime,
    title: 'La prise en charge de la santé mentale',
    description: 'La santé mentale est tout aussi importante que la santé physique. Il est important de prendre soin de sa santé mentale en pratiquant des activités qui nous font plaisir, en cherchant de l\'aide lorsque nécessaire et en prenant du temps pour se relaxer et se détendre. En prenant soin de sa santé mentale, on peut améliorer son bien-être et sa qualité de vie.',
    bgClass: 'bg-[#FFF9E5]',
    textClass: 'text-[#525269]',
    rotation: '-rotate-2'
  },
  {
    id: 5,
    icon: icNoStress,
    title: 'L\'importance de la gratitude',
    description: 'La gratitude peut avoir un impact positif sur notre bien-être. En prenant du temps pour réfléchir aux choses pour lesquelles nous sommes reconnaissants, on peut améliorer notre humeur et notre satisfaction de vie. La gratitude peut également aider à réduire le stress et à améliorer les relations sociales.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 6,
    icon: icAccompagnement,
    title: 'Le pouvoir de l\'auto-soin',
    description: 'L\'auto-soin est essentiel pour notre bien-être. Il est important de prendre du temps pour soi-même, de faire des choses qui nous font plaisir et de prendre soin de son corps et de son esprit. En pratiquant l\'auto-soin, on peut améliorer son bien-être et sa qualité de vie.',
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
        {{ $t("conseilWellBeing") }}
      </div>
      <div class="w-full md:w-1/2 text-center mx-auto mt-4 text-[#1B1A2F] font-medium text-lg 2xl:text-2xl">
        {{ $t("conseilWellBeingDesc") }}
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
