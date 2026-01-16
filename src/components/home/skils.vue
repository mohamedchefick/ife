<script setup lang="ts">
const stats = [
  {
    value: "13+ ans",
    subtitle: "d’expérience",
    description: "Au service de votre bien-être nutritionnel."
  },
  {
    value: "800+",
    subtitle: "consultations réalisées",
    description: "En cabinet et en ligne, partout au Bénin et ailleurs."
  },
  {
    value: "95%",
    subtitle: "de taux de satisfaction",
    description: "Des patients accompagnés sur le long terme."
  },
  {
    value: "60+",
    subtitle: "conférences & ateliers animés",
    description: "En entreprise, en ligne, dans la presse ou lors d'événements bien-être."
  }
]
</script>

<template>
  <div class="px-2 lg:px-28">
    <!-- Conteneur scroll horizontal sur mobile -->
    <div
      class="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth"
    >
      <div
        v-for="(stat, index) in stats"
        :key="index"
        class="flex-shrink-0 flex flex-col justify-center w-72 sm:w-80 lg:w-auto border-4 border-[#A1D2A966] rounded-4xl p-6 py-8 text-center space-y-3 bg-white shadow-sm hover:shadow-lg transition duration-300 snap-start"
      >
        <div class="font-bold text-4xl 2xl:text-7xl text-[#1B712A] font-new-kansas">
          {{ stat.value }}
        </div>
        <div class="text-[#1B712A] font-extrabold text-lg 2xl:text-xl font-new-kansas">
          {{ stat.subtitle }}
        </div>
        <div class="text-[#13131F] font-semibold text-lg 2xl:text-2xl">
          {{ stat.description }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Masque la scrollbar pour un rendu propre */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Améliore le défilement tactile */
.scroll-smooth {
  scroll-behavior: smooth;
}
</style>
