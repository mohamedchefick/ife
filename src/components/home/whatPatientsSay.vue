<script setup lang="ts">
import IMGChristelleAHOUANTO from '../../assets/images/IMG_christelleAHOUANTO.webp'
import IMGOuabiAbdelAziz from '../../assets/images/IMG_OuabiAbdelAziz.webp'
import Petit_bloc from '../../assets/images/Petit_bloc.png'
import IMGBigMan from '../../assets/images/IMG_bigMan.webp'
import IMGBigWoman from '../../assets/images/IMG_bigWoman.webp'

const testimonials = [
    {
    img: IMGBigWoman,
    name: "ARudy ABOUA",
    role: "CEO de l'épicurienne",
    text: `Avec mon rythme de vie très nomade, rarement au même endroit, je pensais qu’un mode de vie sain était impossible pour moi… et que cela finirait toujours par peser sur ma santé, surtout sur mon poids.Ife Nutrition m’a prouvé le contraire.
            Elle m’a appris à intégrer de bonnes habitudes dans ma réalité, même sans être une grande adepte du sport, en me proposant des alternatives simples et efficaces.
            Résultat : mon poids est stabilisé, mon alimentation est plus équilibrée, j’ai gagné en énergie et en légèreté malgré le stress et les voyages permanents… et, surtout, je me suis réconciliée avec les légumes !
            Un accompagnement sur-mesure qui change vraiment la donne et me motive chaque jour à ancrer des habitudes saines.`,
    color: "#FFE4E6"
  },
  {
    img: IMGChristelleAHOUANTO,
    name: "CHRISTELLE Ahouanto",
    role: "Ingénieur logiciel",
    text: `Les plans alimentaires de Ife sont très variés et je ne me prive de rien (PS: J’adore la bonne bouffe). 
           En plus d’être une coach hors pair, elle est toujours débordante d’énergie positive et trouve toujours 
           le moyen de vous remonter le moral quand vous avez envie de tout abandonner.`,
    color: "#FBBF77"
  },
  {
    img: IMGBigMan,
    name: "Uriel Jacob MIAN",
    role: "Financier",
    text: `Si vous recherchez un nutritionniste humain, avec un sens de l'écoute professionnel
          et qui adapte ses avis et conseils au contexte et à l'alimentation locale, vous devrez 
          sûrement voir Ife Nutrition. J'ai personnellement apprécié ma consultation chez elle.`,
    color: "#D1FAE5"
  },
  {
    img: IMGOuabiAbdelAziz,
    name: "Ouabi Abdel Aziz",
    role: "Ingénieur logiciel",
    text: `Les plans alimentaires de Ife sont très variés et je ne me prive de rien (PS: J’adore la bonne bouffe). 
           En plus d’être une coach hors pair, elle est toujours débordante d’énergie positive et trouve toujours 
           le moyen de vous remonter le moral quand vous avez envie de tout abandonner.`,
    color: "#C8EFFE"
  }
]
</script>

<template>
  <div class="py-20">
    <!-- Titre -->
    <div class="text-[#191A2E] font-extrabold text-4xl lg:text-6xl mb-12 px-6 lg:px-28 text-center font-new-kansas">
      {{ $t("whatPtaientsSays") }}
    </div>

    <!-- Scroll horizontal -->
    <div class="flex gap-8 overflow-x-auto pb-6 ps-2 lg:ps-28 pr-6 scrollbar-hide">
      <div
        v-for="(item, i) in testimonials"
        :key="i"
        class="flex flex-row w-[900px] xl:w-[1000px] 2xl:w-[1500px] flex-shrink-0 snap-center -space-x-3 rounded-[30px] overflow-hidden"
      >
        <!-- Bloc gauche -->
        <div
          class="flex flex-col items-center justify-center px-10 py-12 w-1/3 rounded-4xl"
          :style="{ backgroundColor: item.color }"
        >
          <img 
            :src="item.img" 
            :alt="item.name" 
            class="w-40 h-40 object-cover rounded-full border-4 border-white shadow-md"
          />
          <div class="text-center mt-6">
            <div class="font-extrabold text-xl text-[#000000] uppercase">
              {{ item.name }}
            </div>
            <div class="text-[#000000] font-medium text-sm mt-1">
              {{ item.role }}
            </div>
          </div>
        </div>

        <!-- Reliure -->
        <div class="flex justify-center items-center">
          <img :src="Petit_bloc" alt="reliure" class="w-4 h-auto" />
          <img :src="Petit_bloc" alt="reliure inversée" class="w-4 h-auto scale-x-[-1]" />
        </div>

        <!-- Bloc droit -->
        <div
          class="flex items-center p-10 w-2/3 rounded-4xl"
          :style="{ backgroundColor: item.color }"
        >
          <div class="text-[#191A2E] text-lg 2xl:text-2xl leading-relaxed font-semibold">
            {{ item.text }}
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