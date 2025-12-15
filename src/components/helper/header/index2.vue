<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import IFELOGO from '../../../assets/images/img_ife.webp'

const router = useRouter()
const route = useRoute()

// Menu actif (desktop et mobile)
const activeMenu = computed(() => {
  switch (route.path) {
    case '/': return 'Accueil'
    case '/office': return 'Le cabinet'
    case '/blog': return 'Blog santé'
    case '/contact': return 'Contact'
    case '/makeAppointment': return 'Prendre RDV'
    default: return 'Accueil'
  }
})
// Burger menu ouvert
const menuOpen = ref(false)
// Header scroll state
const scrolled = ref(false)

// Fonction pour naviguer
function setActive(menu: string) {
  menuOpen.value = false

  if (menu === 'Accueil') {
    router.push('/')
  }
  else if (menu === 'Le cabinet') {
    router.push('/office')
  }
  else if (menu === 'Blog santé') {
    router.push('/blog')
  } 
  else if (menu === 'Contact') {
    router.push('/contact')
  }
  else if (menu === 'Prendre RDV') {
    router.push('/makeAppointment')
  }
}

// Détection du scroll
function handleScroll() {
  scrolled.value = window.scrollY > 10
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white',
      scrolled ? 'bg-gradient-to-b from-[#faf7e2] to-[#FFFDED00]' : 'bg-transparent'
    ]"
    class="py-3 px-6 lg:px-28 flex justify-between items-center bg-white"
  >
    <!-- Logo (redirige vers "/") -->
    <div @click="router.push('/')" class="cursor-pointer">
      <img :src="IFELOGO" class="w-24 h-14" alt="Logo IFE" />
    </div>

    <!-- Menu Desktop -->
    <nav class="hidden md:flex gap-5 font-bold text-sm 2xl:text-lg font-quicksand bg-[#98A6AA1A] p-2 rounded-full">
      <div
        v-for="item in ['Accueil','Le cabinet','Blog santé','Contact']"
        :key="item"
        @click="setActive(item)"
        :class="['px-4 py-1 rounded-full cursor-pointer transition hover:border-b border-gray-500', activeMenu === item ? 'bg-white' : 'bg-transparent']"
      >
        {{ item }}
      </div>
    </nav>

    <!-- Bouton RDV Desktop -->
    <div class="hidden md:block">
      <div
        class="bg-[#1B712A] px-8 py-2 rounded-full text-white cursor-pointer"
        @click="setActive('Prendre RDV')"
      >
        Prendre RDV
      </div>
    </div>

    <!-- Hamburger Mobile -->
    <div class="md:hidden">
      <button @click="menuOpen = !menuOpen" class="focus:outline-none relative z-50">
        <span v-if="!menuOpen" class="block w-6 h-0.5 bg-black mb-1"></span>
        <span v-if="!menuOpen" class="block w-6 h-0.5 bg-black mb-1"></span>
        <span v-if="!menuOpen" class="block w-6 h-0.5 bg-black"></span>
        <!-- Croix -->
        <svg v-if="menuOpen" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none"
             viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>
  </header>

  <!-- Menu Mobile -->
  <transition name="slide-fade">
    <div v-if="menuOpen" class="fixed inset-0 bg-white flex flex-col justify-center items-center z-40 space-y-4">
      <div
        v-for="item in ['Accueil','Le cabinet','Blog santé','Contact']"
        :key="item"
        @click="setActive(item)"
        :class="['px-6 py-3 rounded-full w-3/4 text-center font-bold text-sm 2xl:text-lg cursor-pointer transition', activeMenu === item ? 'bg-white' : 'bg-[#98A6AA1A]']"
      >
        {{ item }}
      </div>
      <div
        class="bg-[#1B712A] w-3/4 py-3 rounded-full text-white text-center cursor-pointer"
        @click="setActive('Prendre RDV')"
      >
        Prendre RDV
      </div>
    </div>
  </transition>
</template>

<style scoped>
/* Animation pour le menu mobile */
.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from, .slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
