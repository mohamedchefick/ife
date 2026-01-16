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
    title: 'Prenez soin de votre alimentation',
    description: 'Pendant la grossesse, il est essentiel d’avoir une alimentation équilibrée riche en nutriments essentiels pour le développement du fœtus et votre santé. Assurez-vous de manger des fruits, des légumes, des protéines maigres et des céréales complètes. Évitez les aliments crus ou mal cuits, ainsi que les substances nocives comme l\'alcool et le tabac.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 2,
    icon: icDrinkWata,
    title: 'Restez hydratée',
    description: 'Boire suffisamment d\'eau est crucial pendant la grossesse pour maintenir la santé de la mère et du fœtus. Essayez de boire au moins 8 verres d\'eau par jour et évitez les boissons sucrées ou caféinées. Une bonne hydratation peut aider à prévenir les problèmes de santé tels que les infections urinaires, la constipation et les crises d\'hémorroïdes douloureuses. ',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: 'rotate-3'
  },
  {
    id: 3,
    icon: icDoSport,
    title: 'Faites de l\'exercice régulièrement',
    description: 'L\'exercice physique régulier pendant la grossesse peut aider à réduire les risques de complications et à améliorer la santé globale. Optez pour des activités à faible impact comme la marche, la natation ou le yoga prénatal.Consultez votre gynécologue avant de commencer tout programme d\'exercice pour vous assurer qu\'il est sûr pour vous et votre bébé.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 4,
    icon: icTime,
    title: 'Gérez votre stress',
    description: 'Le stress pendant la grossesse peut avoir des effets négatifs sur la santé de la mère et du fœtus. Essayez des techniques de relaxation comme la méditation, la respiration profonde ou le yoga pour aider à gérer votre stress. Il est également important de prendre du temps pour vous et de faire des choses qui vous font plaisir.',
    bgClass: 'bg-[#FFF9E5]',
    textClass: 'text-[#525269]',
    rotation: '-rotate-2'
  },
  {
    id: 5,
    icon: icNoStress,
    title: 'Préparez-vous pour l\'accouchement',
    description: 'Il est important de se préparer pour l\'accouchement en apprenant les différentes options et en créant un plan de naissance. Discutez avec votre gynécologue ou votre sage-femme des différentes possibilités, telles que l\'accouchement naturel ou la péridurale. Il est aussi important de choisir très tôt le mode d’alimentation de votre bébé durant ses 06 premiers mois. Préparez vous à l\'allaitement maternel exclusif ou à l’allaitement mixte. Assurez-vous également de connaître les signes de l\'accouchement et de savoir quoi faire lorsque le moment arrive.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 6,
    icon: icAccompagnement,
    title: 'Prenez soin de votre santé mentale',
    description: 'La grossesse peut être une période émotionnellement difficile pour certaines femmes. Il est important de prendre soin de votre santé mentale en parlant à un professionnel de la santé si vous ressentez des sentiments de tristesse, d\'anxiété ou de stress. N\'oubliez pas que vous n\'êtes pas seule et que des ressources sont disponibles pour vous aider.',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: ''
  }
]

// Séparer les conseils en deux lignes de 3
// const firstRow = tips.slice(0, 3)
// const secondRow = tips.slice(3, 6)
</script>

<template>
  <div class="py-20 px-6 lg:px-28">
    <div class="">
      <div class="text-[#004E0E] text-4xl 2xl:text-6xl text-center md:w-2/5 mx-auto font-new-kansas">
        Conseils pratiques pour une femme enceinte
      </div>
      <div class="md:w-1/2 text-center mx-auto mt-4 text-[#1B1A2F] font-medium text-lg 2xl:text-2xl">
        Ces habitudes permettent d’assurer une grossesse en bonne santé, tant pour elle que pour son bébé.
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
