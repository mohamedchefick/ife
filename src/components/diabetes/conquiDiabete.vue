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
    title: 'Des vers une alimentation diversifiée ',
    description: 'Dans le diabète l’un des plus gros pièges est de voir toute notre alimentation dépourvue d’aliments qu’on affectionne et qu’on aime. Une alimentation sans goût, sans vie et sans diversification déprime et aggrave l’état des patients. Ne vous privez surtout pas, optez plutôt pour un équilibre alimentaire chaque jour en vous basant sur des recettes riches en aliments complets riches en fibres alimentaires et en légumes. ',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 2,
    icon: icDrinkWata,
    title: 'Céréales complètes ',
    description: 'Les céréales complètes apportent des sucres lents, des vitamines, minéraux, des antioxydants, des protéines végétales et des fibres alimentaires. Ils sont utilisés à travers le monde pour de nombreuses recettes, privilégiez les formes complètes et les moins transformés possible tout en insistant sur de petites portions. ',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: 'rotate-3'
  },
  {
    id: 3,
    icon: icDoSport,
    title: 'Tubercules',
    description: 'Les tubercules sont des aliments énergétiques très nourrissants. Riches en amidon, ils servent de soutien à la chaîne alimentaire en Afrique avec des goûts et textures différentes d’une cuisine à une autre. Pour déguster en toute sérénité l’igname, le taro, la patate douce, la pomme de terre, le manioc, l’igname jaune (Léfé), optez pour les formes les moins transformés possible tout en ajoutant de très bonnes portions de légumes et de protéines. ',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 4,
    icon: icTime,
    title: 'Légumineuses',
    description: 'Reconnus pour leur valeur nutritionnelle, les légumineuses sont consommés sous différentes formes. Elles sont exceptionnellement riches en plusieurs minéraux (calcium, magnésium, potassium, fer), en vitamines du complexe B, en protéines végétales. Ce sont non seulement des aliments riches en potassium, en fibres alimentaires mais aussi très faibles en sodium. Ces caractéristiques font d’elles des alliés sûrs pour les patients diabétiques. Intégrez-les dans vos menus 02 à 03 fois par semaine. ',
    bgClass: 'bg-[#FFF9E5]',
    textClass: 'text-[#525269]',
    rotation: '-rotate-2'
  },
  {
    id: 5,
    icon: icNoStress,
    title: 'Les légumes ',
    description: 'Compagnons plus que fidèles des personnes souffrantes avec le diabète, elles ont de très faibles apports caloriques pour 100g, contiennent très peu d’amidon et comportent des fibres alimentaires en grande quantité. Une meilleure préparation et consommation des légumes favorisent une meilleure gestion de la glycémie. Gombo, crincrin, tchayo, gboma, vernonia, fotètè, moringa, feuilles de baobab séchées sont tous des légumes qui méritent leur place dans les plats pour une meilleure santé.',
    bgClass: 'bg-[#74768C1A]',
    textClass: 'text-[#525269]',
    rotation: ''
  },
  {
    id: 6,
    icon: icAccompagnement,
    title: 'Activité sportive ',
    description: 'Pratiquer de l’activité sportive, c’est essentiel pour les personnes diabétiques. Les muscles consomment le sucre ingéré et la glycémie est facilement maîtrisée. De plus, la pratique de l’activité sportive pourrait faciliter la perte de poids qui est elle aussi favorable à une meilleure gestion de la glycémie. Pratiquez une activité sportive au moins 4 fois par semaine.',
    bgClass: 'bg-[#50D559]',
    textClass: 'text-[#1E1E25CC]',
    rotation: ''
  }
]
</script>

<template>
  <div class="py-20 px-6 lg:px-28">
    <!-- Section titre -->
    <div>
      <div class="text-[#004E0E] text-4xl 2xl:text-6xl text-center w-full md:w-1/2 mx-auto font-new-kansas">
        Vaincre le diabète avec une alimentation contrôlée
      </div>

      <div class="w-full md:h-2/3 xl:w-7/12  text-center mx-auto mt-4 text-[#1B1A2F] font-medium text-lg 2xl:text-2xl leading-relaxed">
        Voici une liste de conseils pratiques et d'habitudes à adopter pour une personne atteinte de diabète
        (type 1 ou type 2, avec un accent sur le type 2, plus fréquent et souvent lié au mode de vie). Ces 
        recommandations aident à mieux gérer la glycémie, prévenir les complications et améliorer la qualité de vie :
      </div>
    </div>

    <!-- Grille des conseils -->
    <div class="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
