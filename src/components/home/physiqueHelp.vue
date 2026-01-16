<script setup lang="ts">
import { onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  const path = document.querySelector<SVGPathElement>("#animatedPath")
  
  if (path) {
    const pathLength = path.getTotalLength()
    // Initialisation
    path.style.strokeDasharray = String(pathLength)
    path.style.strokeDashoffset = String(pathLength)
    
    // Animation synchronisée au scroll - plus rapide avec un déclenchement plus sensible
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: "#sectionAnimation",
        start: "top 80%", // Commence plus tôt
        end: "bottom 60%", // Finit plus tôt aussi
        scrub: 1, // Animation plus fluide et rapide (1 au lieu de true)
        onUpdate: (self) => {
          // Animation plus aggressive pour un effet rapide
          const progress = self.progress
          path.style.strokeDashoffset = String(pathLength * (1 - progress))
        }
      }
    })
  }
})
</script>

<template>
  <section
    id="sectionAnimation"
    class="relative  flex flex-col justify-center items-center overflow-hidden"
  >
    <!-- SVG en arrière-plan avec z-index faible -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1920 1080"
      class="absolute inset-0 w-full h-full z-0"
      preserveAspectRatio="none"
    >
      <path
        id="animatedPath"
        d="M0,400 C600,100 1400,200 1920,300 C1800,400 1600,500 1700,700 C1750,850 1850,950 1920,1080"
        stroke="#72E75833"
        stroke-opacity="0.6"
        stroke-width="72"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>

    <!-- Contenu au premier plan avec z-index élevé -->
    <div class="md:flex justify-center items-center w-full z-10 relative">
      <!-- Bloc gauche : image -->
      <div class="md:w-1/2 flex">
        <img
          src="/src/assets/images/img_ifeLemon.webp"
          alt="Ife Lemon"
          class="w-full h-auto relative z-10"
        />
      </div>
      
      <!-- Bloc droit : texte -->
      <div class="text-[#201F44] font-new-kansas font-extrabold text-3xl sm:text-5xl lg:text-6xl 2xl:text-7xl md:w-1/2 relative z-10 px-5 text-center md:text-left mb-10 -mt-10 md:-mt-0">
        {{ $t("helpPhysiqueAndmental") }}
      </div>
    </div>
  </section>
</template>

<style scoped>
#animatedPath {
  filter: drop-shadow(0 0 8px rgba(114, 231, 88, 0.4));
}

/* S'assurer que le contenu est bien au-dessus */
.z-10 {
  position: relative;
  z-index: 10;
}

.z-0 {
  z-index: 0;
}
</style>