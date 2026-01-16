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
    title: 'Alimentation pauvre en Sodium',
    description: 'Une alimentation riche en sel induit l’élévation de la pression artérielle. Il est recommandé de ne pas dépasser 2,3g de sodium par jour. Évitez tous les aliments ultra-transformés conservés essentiellement dans du sel, les chips, les biscuits salés, les aliments très transformés, la charcuterie et les viandes conservés chimiquement. L’élimination du sel à table favorise également la baisse de la tension artérielle.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 2,
    icon: icDrinkWata,
    title: 'Alimentation riche en potassium ',
    description: 'Une alimentation riche en potassium induit une baisse de la tension artérielle. Afin d’optimiser vos apports journaliers en potassium, augmentez la consommation des céréales complètes, des noix, des légumineuses, des fruits et des légumes. ',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: 'rotate-3'
  },
  {
    id: 3,
    icon: icDoSport,
    title: 'Meilleure contrôle du poids ',
    description: 'Un meilleur contrôle du poids permet une bonne gestion de la tension artérielle. En perdant essentiellement de la masse grasse, les chiffres tensionnels se normalisent progressivement et les traitements sont beaucoup plus efficaces. ',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 4,
    icon: icTime,
    title: 'Alimentation riches en noix, oléagineux et poissons ',
    description: 'Les poissons, noix et oléagineux sont riches en protéines de bonne qualité mais aussi en Oméga 3 utilisé pour faire baisser la pression artérielle, assouplir les vaisseaux sanguins et éviter les complications de l’HTA. Attention veillez à ne pas abuser des quantités des noix qui sont tout de même assez caloriques. ',
    bgClass: 'bg-[#FFF9E5]',
    textClass: 'text-[#525269]',
    rotation: '-rotate-2'
  },
  {
    id: 5,
    icon: icNoStress,
    title: 'Meilleur sommeil ',
    description: 'La dette de sommeil participe à l’élévation de la pression artérielle avec la sécrétion du cortisol. En effet le cortisol est une hormone qui une fois sécrétée en grande quantité peut participer à une grande élévation de la pression artérielle. Pour éviter cela, faites des nuits de calme de 7 à 8h au moins.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 6,
    icon: icAccompagnement,
    title: 'Activité sportive ',
    description: 'L’activité sportive est essentielle pour la baisse de la tension artérielle. Elle est constituée d\'une stratégie a plusieurs avantages pour la santé cardiovasculaire. Non seulement elle permet de sécréter des endorphines qui provoquent une relaxation et une baisse de la tension artérielle.',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: ''
  }
]
</script>

<template>
  <div class="py-20 px-6 lg:px-28">
    <div class="">
      <div class="text-[#004E0E] text-3xl 2xl:text-6xl text-center md:w-1/2 xl:w-2/5 mx-auto font-new-kansas">
        {{ $t("conseilHypertension") }}
      </div>
      <div class=" lg:w-1/2 text-center mx-auto mt-4 text-[#1B1A2F] font-medium text-lg 2xl:text-2xl">
        {{ $t("habitudeAvc") }}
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