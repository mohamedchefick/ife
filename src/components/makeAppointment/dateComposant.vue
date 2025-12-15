<!-- dateComposant.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppointmentStore } from '../../stores/useAppointmentStore'
import ic_dateRdv from '../../assets/icon/ic_dateRdv.svg'

// --- Store global pour la réservation ---
const store = useAppointmentStore()

// --- État local ---
const errors = ref({ date: '', time: '' })

// --- Date minimum / maximum ---
const minDate = computed(() => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return today
})

const maxDate = computed(() => {
  const limit = new Date()
  limit.setMonth(limit.getMonth() + 3)
  return limit
})


// --- Sélection d’un horaire ---
const selectTime = (time: string) => {
  store.selectedTime = time
}

// --- Validation avant passage à l’étape suivante ---
const handleContinue = () => {
  errors.value = { date: '', time: '' }

  if (!store.selectedDate) {
    errors.value.date = 'Veuillez sélectionner une date'
  }
  if (!store.selectedTime) {
    errors.value.time = 'Veuillez sélectionner une heure'
  }

  if (store.isStep1Valid()) {
    store.nextStep()
  }
}

</script>

<template>
  <div class="m-2 sm:m-8 md:m-12 lg:m-20 p-4 sm:p-6 md:p-8 lg:p-10 border border-[#E1E8EC] rounded-4xl shadow-2xl bg-white">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center mb-6 sm:mb-8 border-b border-[#E6EDED] pb-4 sm:pb-5">
      <img :src="ic_dateRdv" alt="" class="w-8 h-8 sm:w-10 sm:h-10" />
      <div>
        <div class="font-bold text-lg sm:text-xl">Date du rendez-vous</div>
        <div class="font-medium text-sm sm:text-base text-[#9A9B9F]">
          Sélectionnez la date et l'heure qui vous conviennent le mieux
        </div>
      </div>
    </div>

    <!-- Contenu principal -->
    <div class="w-full flex flex-col lg:flex-row gap-5">
      <!-- Calendrier -->
      <div class="w-full lg:w-1/2">
        <label class="font-semibold text-base sm:text-lg mb-2 block">
          Choisissez une date <span class="text-[#FF4E4E]">*</span>
        </label>
        <VDatePicker
          v-model="store.selectedDate"
          :min-date="minDate"
          :max-date="maxDate"
          expanded
          is-inline
          class="w-full border border-[#000] h-14 sm:h-16 rounded-2xl bg-[#F5F6F6] px-4 text-base sm:text-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1B712A] transition-all"
          :class="{ 'border-red-500': errors.date }"
        />

        <p v-if="errors.date" class="text-red-500 text-sm mt-2">{{ errors.date }}</p>
      </div>

      <!-- Heures disponibles -->
      <div class="w-full lg:w-1/2 lg:border-l border-t lg:border-t-0 border-dashed border-[#D5DFDF] pt-5 lg:pt-0 lg:ps-3">
        <div class="text-sm sm:text-base font-medium mb-3 sm:mb-4 text-[#252525]">
          {{ store.selectedDate
            ? new Date(store.selectedDate).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
            : 'Veuillez choisir une date' }}
        </div>

        <div class="flex gap-3 sm:gap-5 mt-3 w-full">
          <!-- Colonne 1 -->
          <div class="w-1/2">
            <div
              v-for="time in ['09:00', '10:00', '11:00', '12:00']"
              :key="time"
              @click="selectTime(time)"
              :class="[
                'border rounded-xl text-center mb-2 sm:mb-3 py-3 cursor-pointer transition-colors text-xs sm:text-sm font-medium',
                store.selectedTime === time
                  ? 'bg-[#F8A804] text-white border-[#F8A804]'
                  : 'border-[#1B712A4D] text-[#1B712A] hover:bg-[#F8A804] hover:text-white hover:border-[#F8A804]'
              ]"
            >
              {{ time }}
            </div>
          </div>

          <!-- Colonne 2 -->
          <div class="w-1/2">
            <div
              v-for="time in ['14:00', '15:00', '16:00', '17:00']"
              :key="time"
              @click="selectTime(time)"
              :class="[
                'border rounded-xl text-center mb-2 sm:mb-3 py-3 cursor-pointer transition-colors text-xs sm:text-sm font-medium',
                store.selectedTime === time
                  ? 'bg-[#F8A804] text-white border-[#F8A804]'
                  : 'border-[#1B712A4D] text-[#1B712A] hover:bg-[#F8A804] hover:text-white hover:border-[#F8A804]'
              ]"
            >
              {{ time }}
            </div>
          </div>
        </div>

        <p v-if="errors.time" class="text-red-500 text-sm mt-2">{{ errors.time }}</p>
      </div>
    </div>

    <!-- Résumé de sélection -->
    <div
      v-if="store.selectedDate && store.selectedTime"
      class="mt-6 bg-gradient-to-r from-[#1B712A] to-[#2a8f3d] text-white p-4 rounded-2xl shadow-md"
    >
      <div class="flex items-center gap-3">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <div>
          <p class="font-semibold text-sm sm:text-base">Rendez-vous sélectionné :</p>
          <p class="text-sm sm:text-base">
            📅 {{ new Date(store.selectedDate).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}
            à {{ store.selectedTime }}
          </p>
        </div>
      </div>
    </div>

    <!-- Bouton Continuer -->
    <div class="flex justify-center sm:justify-end mt-8">
      <button
        @click="handleContinue"
        :disabled="!store.isStep1Valid()"
        :class="[
          'w-full sm:w-2/3 md:w-1/2 lg:w-1/3 py-3 sm:py-4 rounded-full text-white text-center text-sm sm:text-base font-semibold transition-all',
          store.isStep1Valid()
            ? 'bg-[#1B712A] hover:bg-[#155a22] hover:scale-105 cursor-pointer shadow-lg'
            : 'bg-gray-400 cursor-not-allowed opacity-50'
        ]"
      >
        Continuer →
      </button>
    </div>
  </div>
</template>
