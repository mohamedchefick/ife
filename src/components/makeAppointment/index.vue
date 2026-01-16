<!-- index.vue - Composant principal qui orchestre les 3 steps -->
<script setup lang="ts">
import { computed } from 'vue'
import { useAppointmentStore } from '../../stores/useAppointmentStore'
import Step1DateSelection from './dateComposant.vue'
import Step2PersonalInfo from './infoPerso.vue'
import Step3HealthForm from './formulaire.vue'

const store = useAppointmentStore()

const currentStepComponent = computed(() => {
  switch (store.currentStep) {
    case 1:
      return Step1DateSelection
    case 2:
      return Step2PersonalInfo
    case 3:
      return Step3HealthForm
    default:
      return Step1DateSelection
  }
})
</script>

<template>
  <div class="px-2 sm:px-6 lg:px-28">
    <!-- Titre principal -->
    <div class="text-2xl lg:text-5xl 2xl:text-7xl font-semibold text-[#004E0E] pt-10 mx-auto text-center lg:w-1/2 font-new-kansas">
      Prenez rendez-vous avec votre nutritionniste
    </div>

    <!-- Indicateur de progression -->
    <div class="max-w-3xl mx-auto mt-10 mb-6">
      <div class="flex items-center justify-between">
        <!-- Step 1 -->
        <div class="flex items-center flex-1">
          <div :class="[
            'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all',
            store.currentStep >= 1 ? 'bg-[#1B712A] text-white' : 'bg-gray-300 text-gray-600'
          ]">
            {{ store.currentStep > 1 ? '✓' : '1' }}
          </div>
          <div class="ml-3 hidden sm:block">
            <div class="text-sm font-semibold" :class="store.currentStep >= 1 ? 'text-[#1B712A]' : 'text-gray-500'">
              Date & Heure
            </div>
          </div>
          <div class="flex-1 h-1 mx-4" :class="store.currentStep >= 2 ? 'bg-[#1B712A]' : 'bg-gray-300'"></div>
        </div>

        <!-- Step 2 -->
        <div class="flex items-center flex-1">
          <div :class="[
            'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all',
            store.currentStep >= 2 ? 'bg-[#1B712A] text-white' : 'bg-gray-300 text-gray-600'
          ]">
            {{ store.currentStep > 2 ? '✓' : '2' }}
          </div>
          <div class="ml-3 hidden sm:block">
            <div class="text-sm font-semibold" :class="store.currentStep >= 2 ? 'text-[#1B712A]' : 'text-gray-500'">
              Informations
            </div>
          </div>
          <div class="flex-1 h-1 mx-4" :class="store.currentStep >= 3 ? 'bg-[#1B712A]' : 'bg-gray-300'"></div>
        </div>

        <!-- Step 3 -->
        <div class="flex items-center">
          <div :class="[
            'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all',
            store.currentStep >= 3 ? 'bg-[#1B712A] text-white' : 'bg-gray-300 text-gray-600'
          ]">
            3
          </div>
          <div class="ml-3 hidden sm:block">
            <div class="text-sm font-semibold" :class="store.currentStep >= 3 ? 'text-[#1B712A]' : 'text-gray-500'">
              Santé
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Composant du step actuel -->
    <div class="mb-40">
      <component :is="currentStepComponent" />
    </div>
  </div>
</template>