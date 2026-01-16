<!-- premier step -->

<script setup lang="ts">
import { onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import img_creat from '../../assets/images/img_creat.webp'

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  const path = document.querySelector<SVGPathElement>('#animatedPath')
  if (path) {
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`

    gsap.to(path, {
      strokeDashoffset: 0,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#creatSection',
        start: 'top 85%',
        end: 'bottom 40%',
        scrub: 1.2,
      },
    })
  }
})
</script>

<template>
  <section
    id="creatSection"
    class="relative overflow-hidden flex flex-col justify-center items-center py-20"
  >
    <!-- SVG courbe verte animée -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1920 600"
      preserveAspectRatio="none"
      class="absolute -top-20 left-0 w-full h-full z-0 md:flex hidden"
    >
      <path
        id="animatedPath"
        d="M-100,400 C300,200 800,500 1200,300 C1500,150 1800,350 2100,150"
        stroke="#72E75866"
        stroke-width="25"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        opacity="0.6"
        filter="url(#glow)"
      />
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="10" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>

    <!-- Contenu principal -->
    <div class="relative z-10 w-full px-6 lg:px-28">
      <div class="font-semibold text-3xl md:text-5xl 2xl:text-6xl text-[#004E0E] md:w-2/3 text-center md:text-left font-new-kansas">
        {{ $t("creatTitle") }}
      </div>

      <div class="flex flex-col md:flex-row gap-5 mt-10">
        <!-- Colonne gauche -->
        <div class="md:w-1/2">
          <div class="text-[#1B1A2F] font-medium md:text-2xl 2xl:text-4xl text-center md:text-left">
            {{ $t("creatDesc") }}
          </div>

          <div class="hidden md:flex items-center gap-4 mt-10">
            <router-link to="/makeAppointment"
              class="bg-[#1B712A] px-4 xl:px-8 py-2 rounded-full text-white cursor-pointer text-sm xl:text-2xl font-semibold hover:scale-105 transition-transform duration-300"
            >
              {{ $t("takeRdv") }}
            </router-link>
            <router-link to="/contact"
              class="bg-[#FFFEF5] px-4 xl:px-8 py-2 rounded-full border-[#E1E5E3] border cursor-pointer text-sm xl:text-2xl font-semibold mt-3 md:mt-0 hover:scale-105 transition-transform duration-300"
            >
              {{ $t("contactMe") }}
            </router-link>
          </div>
        </div>

        <!-- Colonne droite -->
        <div class="md:w-1/2 flex justify-center items-center">
          <img
            :src="img_creat"
            class="w-full h-auto max-w-xl"
            alt="Immeuble Ife"
          />
        </div>
        <div class="text-center flex md:hidden">
            <div
                class="bg-[#FFFEF5] w-full px-8 py-2 rounded-full border-[#E1E5E3] border cursor-pointer text-sm xl:text-2xl font-semibold mt-3 md:mt-0"
                >
                {{ $t("takeRdv") }}
            </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#animatedPath {
  filter: drop-shadow(0 0 12px rgba(114, 231, 88, 0.5));
}
</style>
