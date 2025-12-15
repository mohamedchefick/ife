<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import img_sensibilsation from '../../assets/images/img_sensibilsation.webp'
import ic_lasensibilation from '../../assets/icon/ic_sensibilation.svg'
import ic_prev from '../../assets/icon/ic_prev.svg'
import ic_next from '../../assets/icon/ic_next.svg'

// --- Typage strict des slides ---
interface Slide {
  id: number
  titleKey: string
  descKey: string
  img: string
}

const slides: Slide[] = [
  {
    id: 1,
    titleKey: 'Sensibilisation',
    descKey: 'sensibilisationDesc',
    img: img_sensibilsation,
  },
  {
    id: 2,
    titleKey: 'Formation',
    descKey: 'formationDesc',
    img: img_sensibilsation,
  },
  {
    id: 3,
    titleKey: 'priseCharge',
    descKey: 'priseChargeDesc',
    img: img_sensibilsation,
  },
]

// --- Index du carousel ---
const currentIndex = ref(0)

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.length
}
const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length
}

// --- Gestion du viewport ---
const isDesktop = ref(window.innerWidth >= 768)

const handleResize = () => {
  isDesktop.value = window.innerWidth >= 768
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

// --- Slide actuel sécurisé ---
const currentSlide = computed<Slide | null>(() => slides[currentIndex.value] ?? null)
</script>

<template>
  <section
    class="relative overflow-hidden bg-[#FFFDED] py-16 flex flex-col items-center justify-center"
  >
    <!-- Icône de fond -->
    <img
      :src="ic_lasensibilation"
      alt="Icône de fond"
      class="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] md:w-[70%] opacity-10 pointer-events-none select-none"
    />

    <!-- --- VERSION CAROUSEL (uniquement à partir de md) --- -->
    <div
      v-if="isDesktop"
      class="relative w-full md:w-2/3 lg:w-3/4 flex flex-col items-center text-center transition-all duration-500"
    >
      <transition name="fade" mode="out-in">
        <div v-if="currentSlide" :key="currentSlide.id" class="w-full">
          <div class="flex justify-center pb-5">
            <img
              :src="currentSlide.img"
              alt="Illustration"
              class="w-2/3 md:w-1/4 h-auto drop-shadow-md"
            />
          </div>

          <div class="text-[#1B1A2F] text-4xl md:text-5xl font-semibold mb-6">
            {{ $t(currentSlide.titleKey) }}
          </div>

          <div class="text-[#525269] text-lg md:text-2xl font-semibold px-4 md:px-0">
            {{ $t(currentSlide.descKey) }}
          </div>
        </div>
      </transition>

      <!-- Boutons navigation -->
      <div class="flex justify-center gap-10 mt-10 z-10">
        <img
          :src="ic_prev"
          alt="Précédent"
          @click="prevSlide"
          class="w-12 md:w-16 cursor-pointer hover:scale-110 transition-transform duration-300"
        />
        <img
          :src="ic_next"
          alt="Suivant"
          @click="nextSlide"
          class="w-12 md:w-16 cursor-pointer hover:scale-110 transition-transform duration-300"
        />
      </div>
    </div>

    <!-- --- VERSION MOBILE (sous md) : affichage en colonne --- -->
    <div
      v-else
      class="flex flex-col items-center justify-center gap-12 w-full px-6"
    >
      <div
        v-for="slide in slides"
        :key="slide.id"
        class="flex flex-col items-center text-center"
      >
        <img :src="slide.img" alt="" class="w-2/3 h-auto mb-6 drop-shadow-md" />
        <h2 class="text-[#1B1A2F] text-3xl font-semibold mb-3">
          {{ $t(slide.titleKey) }}
        </h2>
        <p class="text-[#525269] text-lg font-medium">
          {{ $t(slide.descKey) }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.6s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
