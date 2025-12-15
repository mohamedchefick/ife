<!-- Step 2 - Informations Personnelles -->
<script setup lang="ts">
import { ref } from 'vue'
import { useAppointmentStore } from '../../stores/useAppointmentStore'
import ic_infoPerso from '../../assets/icon/ic_infoPerso.svg'
import ic_selection from '../../assets/icon/ic_selection.svg'
import ic_noSelection from '../../assets/icon/ic_noSelection.svg'

const store = useAppointmentStore()

const errors = ref<Record<string, string>>({})

const validateStep2 = () => {
  errors.value = {}
  
  if (!store.civilite) errors.value.civilite = 'La civilité est obligatoire'
  if (!store.nomPrenom) errors.value.nomPrenom = 'Le nom et prénom sont obligatoires'
  if (!store.email) errors.value.email = 'L\'email est obligatoire'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(store.email)) {
    errors.value.email = 'Email invalide'
  }
  if (!store.telephone) errors.value.telephone = 'Le téléphone est obligatoire'
  if (!store.age) errors.value.age = 'L\'âge est obligatoire'
  if (!store.profession) errors.value.profession = 'La profession est obligatoire'
  if (!store.journeeType) errors.value.journeeType = 'Ce champ est obligatoire'
  if (!store.situationMatrimoniale) errors.value.situationMatrimoniale = 'Veuillez sélectionner'
  // Autoriser explicitement 0 comme valeur valide pour "nombre d'enfants".
  // On vérifie les valeurs vides ("", null, undefined) plutôt que de tester la
  // vérité générale qui considérerait 0 comme falsy.
  if (store.nombreEnfants === '' || store.nombreEnfants === null || store.nombreEnfants === undefined) {
    errors.value.nombreEnfants = 'Ce champ est obligatoire'
  }
  if (!store.habiteEnFamille) errors.value.habiteEnFamille = 'Veuillez sélectionner'
  if (!store.cuisineResponsable) errors.value.cuisineResponsable = 'Ce champ est obligatoire'
  
  return Object.keys(errors.value).length === 0
}

const handleContinue = () => {
  if (validateStep2()) {
    store.nextStep()
  } else {
    // Scroll vers la première erreur
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="bg-white border border-[#E1E8EC] shadow-2xl rounded-4xl m-2 sm:m-8 md:m-12 lg:m-20 p-4 sm:p-6 md:p-8 lg:p-10 mt-4 sm:mt-6 md:mt-8 lg:mt-10">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center mb-6 sm:mb-8 border-b border-[#E6EDED] pb-4 sm:pb-5">
      <div class="flex-shrink-0">
        <img :src="ic_infoPerso" alt="" class="w-8 h-8 sm:w-10 sm:h-10">
      </div>
      <div class="flex-1">
        <div class="font-bold text-lg sm:text-xl">
          Informations personnelles
        </div>
        <div class="font-medium text-sm sm:text-base text-[#9A9B9F]">
          Parlez-nous de vous pour mieux vous accompagner
        </div>
      </div>
      <div class="text-sm font-medium text-[#F8A804]">
        Étape 2/3
      </div>
    </div>

    <div>
      <!-- Civilité et Nom -->
      <div class="flex flex-col sm:flex-row items-start w-full gap-3">
        <div class="w-full sm:w-1/4">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Civilité <span class="text-[#FF4E4E]">*</span>
          </div>
          <select
            v-model="store.civilite"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base cursor-pointer"
            :class="{ 'border-red-500': errors.civilite }"
          >
            <option value="">Sélectionner</option>
            <option value="M">M</option>
            <option value="Mme">Mme</option>
            <option value="Mlle">Mlle</option>
          </select>
          <p v-if="errors.civilite" class="text-red-500 text-xs mt-1">{{ errors.civilite }}</p>
        </div>
        <div class="w-full sm:w-3/4">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Nom et prénoms <span class="text-[#FF4E4E]">*</span>
          </div>
          <input
            v-model="store.nomPrenom"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.nomPrenom }"
            placeholder="Ex: Koudenoukpo Abiola Mohamed Chêfick"
          />
          <p v-if="errors.nomPrenom" class="text-red-500 text-xs mt-1">{{ errors.nomPrenom }}</p>
        </div>
      </div>

      <!-- Email, Téléphone, Âge -->
      <div class="flex flex-col lg:flex-row items-start w-full gap-3 mt-3">
        <div class="w-full lg:w-1/3">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Email <span class="text-[#FF4E4E]">*</span>
          </div>
          <input
            v-model="store.email"
            type="email"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.email }"
            placeholder="exemple@email.com"
          />
          <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
        </div>
        <div class="w-full lg:w-1/3">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Numéro de téléphone <span class="text-[#FF4E4E]">*</span>
          </div>
          <input
            v-model="store.telephone"
            type="tel"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.telephone }"
            placeholder="+229 XX XX XX XX"
          />
          <p v-if="errors.telephone" class="text-red-500 text-xs mt-1">{{ errors.telephone }}</p>
        </div>
        <div class="w-full lg:w-1/3">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Quelle âge avez-vous ? <span class="text-[#FF4E4E]">*</span>
          </div>
          <input
            v-model="store.age"
            type="number"
            min="1"
            max="120"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.age }"
            placeholder="Ex: 35"
          />
          <p v-if="errors.age" class="text-red-500 text-xs mt-1">{{ errors.age }}</p>
        </div>
      </div>

      <!-- Profession -->
      <div class="flex items-start w-full gap-3 mt-3">
        <div class="w-full">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Quelle est votre profession? <span class="text-[#FF4E4E]">*</span>
          </div>
          <input
            v-model="store.profession"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.profession }"
            placeholder="Ex: Comptable, Enseignant, Commerçant..."
          />
          <p v-if="errors.profession" class="text-red-500 text-xs mt-1">{{ errors.profession }}</p>
        </div>
      </div>

      <!-- Journée type -->
      <div class="flex items-start w-full gap-3 mt-3">
        <div class="w-full">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Comment occupez vous vos journées
            <span class="text-[#979797] text-xs sm:text-sm block sm:inline">(Décrivez comment se déroule une journée de travail type)</span>
            <span class="text-[#FF4E4E]">*</span>
          </div>
          <textarea
            v-model="store.journeeType"
            rows="3"
            class="w-full border border-[#DADDDF] rounded-2xl bg-[#F5F6F6] px-3 py-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.journeeType }"
            placeholder="Ex: Je travaille de 8h à 17h au bureau, je prends mon déjeuner à la cantine..."
          ></textarea>
          <p v-if="errors.journeeType" class="text-red-500 text-xs mt-1">{{ errors.journeeType }}</p>
        </div>
      </div>

      <!-- Situation matrimoniale et Enfants -->
      <div class="flex flex-col md:flex-row items-start md:items-start w-full gap-3 mt-3">
        <div class="w-full md:w-1/2">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Quelle est votre situation matrimoniale <span class="text-[#FF4E4E]">*</span>
          </div>
          <div class="flex items-center">
            <div
              @click="store.situationMatrimoniale = 'celibataire'"
              :class="store.situationMatrimoniale === 'celibataire' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
              class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-l-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
            >
              <img :src="store.situationMatrimoniale === 'celibataire' ? ic_selection : ic_noSelection" class="w-4 h-4 sm:w-5 sm:h-5" />
              <span class="hidden xs:inline">Célibataire</span>
              <span class="xs:hidden">Célib.</span>
            </div>
            <div
              @click="store.situationMatrimoniale = 'marie'"
              :class="store.situationMatrimoniale === 'marie' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
              class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-r-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
            >
              <img :src="store.situationMatrimoniale === 'marie' ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5">
              Marié(e)
            </div>
          </div>
          <p v-if="errors.situationMatrimoniale" class="text-red-500 text-xs mt-1">{{ errors.situationMatrimoniale }}</p>
        </div>
        <div class="w-full md:w-1/2">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Combien d'enfants avez vous ? <span class="text-[#FF4E4E]">*</span>
          </div>
          <input
            v-model="store.nombreEnfants"
            type="number"
            min="0"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.nombreEnfants }"
            placeholder="Ex: 0, 1, 2..."
          />
          <p v-if="errors.nombreEnfants" class="text-red-500 text-xs mt-1">{{ errors.nombreEnfants }}</p>
        </div>
      </div>

      <!-- Habite en famille et Cuisine -->
      <div class="flex flex-col md:flex-row items-start md:items-start w-full gap-3 mt-3 border-b border-[#E6EDED] pb-6 sm:pb-10">
        <div class="w-full md:w-1/2">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Habitez-vous en Famille? <span class="text-[#FF4E4E]">*</span>
          </div>
          <div class="flex items-center">
            <div
              @click="store.habiteEnFamille = 'oui'"
              :class="store.habiteEnFamille === 'oui' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
              class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-l-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
            >
              <img :src="store.habiteEnFamille === 'oui' ? ic_selection : ic_noSelection" class="w-4 h-4 sm:w-5 sm:h-5" />
              OUI
            </div>
            <div
              @click="store.habiteEnFamille = 'non'"
              :class="store.habiteEnFamille === 'non' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
              class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-r-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
            >
              <img :src="store.habiteEnFamille === 'non' ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5">
              NON
            </div>
          </div>
          <p v-if="errors.habiteEnFamille" class="text-red-500 text-xs mt-1">{{ errors.habiteEnFamille }}</p>
        </div>
        <div class="w-full md:w-1/2">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Qui s'occupe des achats d'aliments et de la cuisine ? <span class="text-[#FF4E4E]">*</span>
          </div>
          <input
            v-model="store.cuisineResponsable"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.cuisineResponsable }"
            placeholder="Ex: Moi-même, Mon conjoint, Ma mère..."
          />
          <p v-if="errors.cuisineResponsable" class="text-red-500 text-xs mt-1">{{ errors.cuisineResponsable }}</p>
        </div>
      </div>

      <!-- Message d'erreur global -->
      <div v-if="Object.keys(errors).length > 0" class="mt-5 p-4 bg-red-50 border border-red-200 rounded-xl">
        <p class="text-red-600 text-sm font-medium">
          ⚠️ Veuillez remplir tous les champs obligatoires avant de continuer
        </p>
      </div>

      <!-- Boutons -->
      <div class="flex flex-col sm:flex-row justify-between items-center gap-3 mt-5">
        <button
          @click="store.prevStep()"
          class="w-full sm:w-auto px-6 py-3 rounded-full border-2 border-[#1B712A] text-[#1B712A] font-semibold hover:bg-[#1B712A] hover:text-white transition-colors cursor-pointer"
        >
          ← Retour
        </button>
        <button
          @click="handleContinue"
          :disabled="!store.isStep2Valid()"
          :class="[
            'w-full sm:w-auto px-8 py-3 rounded-full text-white text-center text-sm sm:text-base font-semibold transition-all',
            store.isStep2Valid()
              ? 'bg-[#1B712A] hover:bg-[#155a22] hover:scale-105 cursor-pointer shadow-lg'
              : 'bg-gray-400 cursor-not-allowed opacity-50'
          ]"
        >
          Continuer vers la consultation →
        </button>
      </div>
    </div>
  </div>
</template>