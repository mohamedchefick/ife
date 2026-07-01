<!-- Step 3 - Formulaire de Pré-consultation -->
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppointmentStore } from '../../stores/useAppointmentStore'
import ic_infoPerso from '../../assets/icon/ic_infoPerso.svg'
import ic_selection from '../../assets/icon/ic_selection.svg'
import ic_noSelection from '../../assets/icon/ic_noSelection.svg'

const router = useRouter()

const store = useAppointmentStore()

const errors = ref<Record<string, string>>({})
const showSuccessPopup = ref(false)
const showRecapDialog = ref(false)

const healthProblems = [
  { key: 'obesite', label: 'Surpoids ou Obésité' },
  { key: 'hypertension', label: 'Hypertension Artérielle' },
  { key: 'constipation', label: 'Constipation, hémoroïdes, colon irritable' },
  { key: 'ulcere', label: 'Ulcères gastro-oesophagien' },
  { key: 'autre', label: 'Autre' }
]

const eatingRhythmOptions = [
  { key: 'lent', label: 'Je prends tout mon temps plus de 15 minutes' },
  { key: 'rapide', label: 'Je mange rapidement pour moi manger est une perte de temps' }
]

const rewardOptions = [
  { key: 'sucre', label: 'Une bonne glace, des gateaux, des crèpes au chocolat' },
  { key: 'sale', label: 'Des tranches de saucisson ou du pain au jambon' }
]

const validateStep3 = () => {
  errors.value = {}
  if (!store.problemesSante) errors.value.problemesSante = 'Veuillez sélectionner un problème de santé'
  if (!store.aversions) errors.value.aversions = 'Ce champ est obligatoire'
  if (!store.selleDailyOuiNon) errors.value.selleDailyOuiNon = 'Veuillez sélectionner une réponse'
  if (!store.tisanesPoidOuiNon) errors.value.tisanesPoidOuiNon = 'Veuillez sélectionner une réponse'
  if (!store.dortApres22h) errors.value.dortApres22h = 'Veuillez sélectionner une réponse'
  if (!store.mangeEcrans) errors.value.mangeEcrans = 'Veuillez sélectionner une réponse'
  if (!store.faimPasse) errors.value.faimPasse = 'Veuillez sélectionner une réponse'
  return Object.keys(errors.value).length === 0
}

const handleSubmit = () => {
  if (validateStep3()) {
    showRecapDialog.value = true
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const confirmAndSend = async () => {
  showRecapDialog.value = false
  const success = await store.submitAppointment()
  if (success) {
    showSuccessPopup.value = true
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const closeSuccessPopup = () => {
  showSuccessPopup.value = false
  store.resetForm()
  setTimeout(() => {
    router.push('/makeAppointment')
  }, 300)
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
          Formulaire de pré-consultation
        </div>
        <div class="font-medium text-sm sm:text-base text-[#9A9B9F]">
          Ces informations nous aideront à mieux préparer votre séance.
        </div>
      </div>
      <div class="text-sm font-medium text-[#F8A804]">
        Étape 3/3
      </div>
    </div>

    <div>
      <!-- Problèmes de santé -->
      <div>
        <div class="font-semibold text-sm sm:text-base mb-3 sm:mb-5">
          Quels sont les problèmes de santé auxquels vous faites actuellement face
          <span class="text-[#FF4E4E]">*</span>
        </div>
        <div class="flex flex-wrap gap-2 sm:gap-3 md:gap-5">
          <div
            v-for="problem in healthProblems"
            :key="problem.key"
            @click="store.problemesSante = problem.key"
            :class="store.problemesSante === problem.key ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
            class="px-3 sm:px-4 md:px-6 rounded-xl cursor-pointer flex-grow sm:flex-grow-0"
          >
            <div :class="store.problemesSante === problem.key ? 'text-white' : 'text-[#263238]'" class="font-semibold text-sm sm:text-base md:text-lg flex justify-center items-center gap-2 sm:gap-3 h-12 sm:h-14">
              <img :src="store.problemesSante === problem.key ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5" />
              <span class="text-xs sm:text-sm md:text-base">{{ problem.label }}</span>
            </div>
          </div>
        </div>
        <p v-if="errors.problemesSante" class="text-red-500 text-xs mt-2">{{ errors.problemesSante }}</p>
      </div>

      <!-- Allergies alimentaires -->
      <div class="flex items-start w-full gap-3 mt-4">
        <div class="w-full">
          <div class="font-semibold text-sm sm:text-base mb-1">Quels sont vos allergies alimentaires?</div>
          <input
            v-model="store.allergies"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            placeholder="Ex: Arachides, Fruits de mer, Lactose..."
          />
        </div>
      </div>

      <!-- Aversions alimentaires -->
      <div class="flex items-start w-full gap-3 mt-4">
        <div class="w-full">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Quels sont vos aversions alimentaires
            <span class="text-[#979797] text-xs sm:text-sm block sm:inline">(les aliments que vous n'aimez pas manger)</span>
            <span class="text-[#FF4E4E]">*</span>
          </div>
          <input
            v-model="store.aversions"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            :class="{ 'border-red-500': errors.aversions }"
            placeholder="Ex: Poisson, Légumes verts, Épices..."
          />
          <p v-if="errors.aversions" class="text-red-500 text-xs mt-1">{{ errors.aversions }}</p>
        </div>
      </div>

      <!-- Traitements médicaux -->
      <div class="flex items-start w-full gap-3 mt-4">
        <div class="w-full">
          <div class="font-semibold text-sm sm:text-base mb-1">Avez vous des traitements médicaux en cours? Si oui lesquels ?</div>
          <input
            v-model="store.traitementsEnCours"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            placeholder="Ex: Metformine, Aspirine..."
          />
        </div>
      </div>

      <!-- Antécédents chirurgicaux -->
      <div class="flex items-start w-full gap-3 mt-4">
        <div class="w-full">
          <div class="font-semibold text-sm sm:text-base mb-1">Avez vous des antécédents chirurgicaux ?</div>
          <input
            v-model="store.antecedentsChirurgicaux"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            placeholder="Ex: Appendicectomie en 2015..."
          />
        </div>
      </div>

      <!-- Section selle + tisanes + alcool -->
      <div class="flex flex-col lg:flex-row justify-between mt-5 gap-5">
        <div class="w-full lg:w-[45%] space-y-4">
          <!-- Selle -->
          <div>
            <div class="font-semibold text-sm sm:text-base mb-1">
              Allez vous à la selle au moins 1 fois par jour ? <span class="text-[#FF4E4E]">*</span>
            </div>
            <div class="flex items-center">
              <div
                @click="store.selleDailyOuiNon = 'oui'"
                :class="store.selleDailyOuiNon === 'oui' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
                class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-l-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
              >
                <img :src="store.selleDailyOuiNon === 'oui' ? ic_selection : ic_noSelection" class="w-4 h-4 sm:w-5 sm:h-5" />
                OUI
              </div>
              <div
                @click="store.selleDailyOuiNon = 'non'"
                :class="store.selleDailyOuiNon === 'non' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
                class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-r-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
              >
                <img :src="store.selleDailyOuiNon === 'non' ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5">
                NON
              </div>
            </div>
            <p v-if="errors.selleDailyOuiNon" class="text-red-500 text-xs mt-1">{{ errors.selleDailyOuiNon }}</p>
          </div>

          <!-- Tisanes -->
          <div>
            <div class="font-semibold text-sm sm:text-base mb-1 text-[#252525]">
              Avez vous déja pris des tisanes, thés, racines ou décoctions pour perdre du poids? <span class="text-[#FF4E4E]">*</span>
            </div>
            <div class="flex items-center">
              <div
                @click="store.tisanesPoidOuiNon = 'oui'"
                :class="store.tisanesPoidOuiNon === 'oui' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
                class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-l-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
              >
                <img :src="store.tisanesPoidOuiNon === 'oui' ? ic_selection : ic_noSelection" class="w-4 h-4 sm:w-5 sm:h-5" />
                OUI
              </div>
              <div
                @click="store.tisanesPoidOuiNon = 'non'"
                :class="store.tisanesPoidOuiNon === 'non' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
                class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-r-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
              >
                <img :src="store.tisanesPoidOuiNon === 'non' ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5">
                NON
              </div>
            </div>
            <p v-if="errors.tisanesPoidOuiNon" class="text-red-500 text-xs mt-1">{{ errors.tisanesPoidOuiNon }}</p>
          </div>
        </div>

        <!-- Alcool -->
        <div class="w-full lg:w-[55%]">
          <div class="font-semibold text-sm sm:text-base mb-1 text-[#252525]">
            Consommez-vous de l'alcool ? Si oui, quelles formes ?
          </div>
          <div class="bg-[#F5F6F6] text-[#110C22] space-y-3 sm:space-y-4 py-3 px-4 sm:px-5 rounded-xl border border-[#DADDDF]">
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="biere" v-model="store.alcoolTypes" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">Bières en bouteilles ou en canettes</span>
            </label>
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="vin" v-model="store.alcoolTypes" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">Coupes de vins</span>
            </label>
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="liqueur" v-model="store.alcoolTypes" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">Liqueurs</span>
            </label>
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="tisane" v-model="store.alcoolTypes" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">Tisanes avec macération d'alcool</span>
            </label>
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="aucun" v-model="store.alcoolTypes" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">Rien de tout ça</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Tabac et produits addictifs -->
      <div class="flex items-start w-full gap-3 mt-5">
        <div class="w-full">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Consommez-vous du tabac, de la drogue, du café ou autre produit addictif ? (Veuillez les préciser si oui)
          </div>
          <input
            v-model="store.tabacProduits"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            placeholder="Ex: Café 2 fois par jour, Cigarettes..."
          />
        </div>
      </div>

      <!-- Activité physique -->
      <div class="flex items-start w-full gap-3 mt-4">
        <div class="w-full">
          <div class="font-semibold text-sm sm:text-base mb-1">
            Pratiquez vous une activité physique régulière. Si oui laquelle et combien d'heures par semaine ?
          </div>
          <input
            v-model="store.activitePhysique"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            placeholder="Ex: Course à pied 3h/semaine, Gym..."
          />
        </div>
      </div>

      <!-- Sommeil -->
      <div class="flex flex-col md:flex-row items-start md:items-start w-full gap-3 mt-4">
        <div class="w-full md:w-3/5">
          <div class="font-semibold text-sm sm:text-base mb-1">Combien d'heures dormez vous par jour en moyenne ?</div>
          <input
            v-model="store.heuresSommeil"
            type="text"
            class="w-full border border-[#DADDDF] h-12 sm:h-14 rounded-2xl bg-[#F5F6F6] px-3 text-sm sm:text-base"
            placeholder="Ex: 7 heures"
          />
        </div>
        <div class="w-full md:w-2/5">
          <div class="font-semibold text-sm sm:text-base mb-1 text-[#252525]">
            Dormez vous souvent après 22h <span class="text-[#FF4E4E]">*</span>
          </div>
          <div class="flex items-center">
            <div
              @click="store.dortApres22h = 'oui'"
              :class="store.dortApres22h === 'oui' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
              class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-l-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
            >
              <img :src="store.dortApres22h === 'oui' ? ic_selection : ic_noSelection" class="w-4 h-4 sm:w-5 sm:h-5" />
              OUI
            </div>
            <div
              @click="store.dortApres22h = 'non'"
              :class="store.dortApres22h === 'non' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
              class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-r-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
            >
              <img :src="store.dortApres22h === 'non' ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5">
              NON
            </div>
          </div>
          <p v-if="errors.dortApres22h" class="text-red-500 text-xs mt-1">{{ errors.dortApres22h }}</p>
        </div>
      </div>

      <!-- Section écrans + faim + eau -->
      <div class="flex flex-col lg:flex-row justify-between mt-5 gap-5">
        <div class="w-full lg:w-[45%] space-y-4">
          <!-- Écrans -->
          <div>
            <div class="font-semibold text-sm sm:text-base mb-1">
              Est ce qu'il vous arrive de manger devant les écrans? <span class="text-[#FF4E4E]">*</span>
            </div>
            <div class="flex items-center">
              <div
                @click="store.mangeEcrans = 'oui'"
                :class="store.mangeEcrans === 'oui' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
                class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-l-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
              >
                <img :src="store.mangeEcrans === 'oui' ? ic_selection : ic_noSelection" class="w-4 h-4 sm:w-5 sm:h-5" />
                OUI
              </div>
              <div
                @click="store.mangeEcrans = 'non'"
                :class="store.mangeEcrans === 'non' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
                class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-r-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
              >
                <img :src="store.mangeEcrans === 'non' ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5">
                NON
              </div>
            </div>
            <p v-if="errors.mangeEcrans" class="text-red-500 text-xs mt-1">{{ errors.mangeEcrans }}</p>
          </div>

          <!-- Faim -->
          <div>
            <div class="font-semibold text-sm sm:text-base mb-1 text-[#252525]">
              Est ce qu'il arrive que la faim passe? <span class="text-[#FF4E4E]">*</span>
            </div>
            <div class="flex items-center">
              <div
                @click="store.faimPasse = 'oui'"
                :class="store.faimPasse === 'oui' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
                class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-l-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
              >
                <img :src="store.faimPasse === 'oui' ? ic_selection : ic_noSelection" class="w-4 h-4 sm:w-5 sm:h-5" />
                OUI
              </div>
              <div
                @click="store.faimPasse = 'non'"
                :class="store.faimPasse === 'non' ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
                class="h-12 sm:h-14 text-sm sm:text-base font-medium rounded-r-xl w-1/2 flex items-center justify-center gap-2 sm:gap-5 cursor-pointer transition-colors"
              >
                <img :src="store.faimPasse === 'non' ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5">
                NON
              </div>
            </div>
            <p v-if="errors.faimPasse" class="text-red-500 text-xs mt-1">{{ errors.faimPasse }}</p>
          </div>
        </div>

        <!-- Quantité d'eau -->
        <div class="w-full lg:w-[55%]">
          <div class="font-semibold text-sm sm:text-base mb-1 text-[#252525]">
            Quelle est la quantité d'eau que vous buvez par jour?
          </div>
          <div class="bg-[#F5F6F6] text-[#110C22] space-y-3 sm:space-y-4 py-3 px-4 sm:px-5 rounded-xl border border-[#DADDDF]">
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="moins" v-model="store.quantiteEau" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">&lt; 0,5L (Moins d'un demi litre d'eau)</span>
            </label>
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="moyen1" v-model="store.quantiteEau" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">0,5 à 1L (Entre un demi litre et un litre d'eau)</span>
            </label>
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="moyen2" v-model="store.quantiteEau" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">1 à 1,5L (Entre un litre et un litre et demi d'eau)</span>
            </label>
            <label class="flex items-center gap-2 sm:gap-3 cursor-pointer">
              <input type="checkbox" value="plus" v-model="store.quantiteEau" class="w-4 h-4 sm:w-5 sm:h-5 accent-[#F8A804] cursor-pointer flex-shrink-0">
              <span class="text-xs sm:text-sm">&gt; 1,5L (Plus d'un litre et demi d'eau)</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Rythme alimentaire et récompense -->
      <div class="mt-6 sm:mt-10 flex flex-col lg:flex-row items-start gap-5">
        <!-- Rythme -->
        <div class="space-y-3 sm:space-y-4 w-full lg:w-1/2">
          <div class="font-semibold text-sm sm:text-base">A quel rythme mangez vous ?</div>
          <div
            v-for="option in eatingRhythmOptions"
            :key="option.key"
            @click="store.rythmeAlimentaire = option.key"
            :class="store.rythmeAlimentaire === option.key ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
            class="px-4 sm:px-6 rounded-xl cursor-pointer"
          >
            <div :class="store.rythmeAlimentaire === option.key ? 'text-white' : 'text-[#263238]'" class="font-semibold text-xs sm:text-sm flex items-center gap-2 sm:gap-3 h-12 sm:h-14">
              <img :src="store.rythmeAlimentaire === option.key ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span>{{ option.label }}</span>
            </div>
          </div>
        </div>

        <!-- Récompense -->
        <div class="space-y-3 sm:space-y-4 w-full lg:w-1/2">
          <div class="font-semibold text-sm sm:text-base">Pour ressentir de la récompense que choisirez vous entre ?</div>
          <div
            v-for="option in rewardOptions"
            :key="option.key"
            @click="store.recompense = option.key"
            :class="store.recompense === option.key ? 'bg-[#F8A804] text-white border-[#F8A804]' : 'bg-[#F5F6F6] text-[#979797] border border-[#DADDDF]'"
            class="px-4 sm:px-6 rounded-xl cursor-pointer"
          >
            <div :class="store.recompense === option.key ? 'text-white' : 'text-[#263238]'" class="font-semibold text-xs sm:text-sm flex items-center gap-2 sm:gap-3 h-12 sm:h-14">
              <img :src="store.recompense === option.key ? ic_selection : ic_noSelection" alt="" class="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span>{{ option.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Message d'erreur global -->
      <div v-if="Object.keys(errors).length > 0 && !store.error" class="mt-5 p-4 bg-red-50 border border-red-200 rounded-xl">
        <p class="text-red-600 text-sm font-medium">
          ⚠️ Veuillez remplir tous les champs obligatoires avant de confirmer
        </p>
      </div>

      <!-- Boutons -->
      <div class="flex flex-col sm:flex-row justify-between items-center gap-3 mt-8">
        <button
          @click="store.prevStep()"
          :disabled="store.loading"
          class="w-full sm:w-auto px-6 py-3 rounded-full border-2 border-[#1B712A] text-[#1B712A] font-semibold hover:bg-[#1B712A] hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
         >
          ← Retour
        </button>
        <button
          @click="handleSubmit"
          :disabled="!store.isStep3Valid() || store.loading"
          :class="[
            'w-full sm:w-auto px-8 py-3 rounded-full text-white text-center text-sm sm:text-base font-semibold transition-all flex items-center justify-center gap-2',
            store.isStep3Valid() && !store.loading
              ? 'bg-[#1B712A] hover:bg-[#155a22] hover:scale-105 cursor-pointer shadow-lg'
              : 'bg-gray-400 cursor-not-allowed opacity-50'
          ]"
        >
          <svg v-if="store.loading" class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>{{ store.loading ? 'Envoi en cours...' : 'Confirmer le rendez-vous' }}</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Dialog de récapitulatif -->
  <div v-if="showRecapDialog" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl max-w-2xl w-full shadow-2xl max-h-[90vh] flex flex-col">
      <!-- En-tête -->
      <div class="p-6 border-b border-gray-100">
        <h3 class="text-xl font-bold text-[#1B712A]">Récapitulatif de votre rendez-vous</h3>
        <p class="text-sm text-gray-500 mt-1">Vérifiez vos informations avant d'envoyer</p>
      </div>

      <!-- Contenu scrollable -->
      <div class="overflow-y-auto p-6 space-y-5 text-sm">

        <!-- Date & Heure -->
        <div class="bg-[#F5F6F6] rounded-xl p-4">
          <div class="font-semibold text-[#004E0E] mb-2">Date du rendez-vous</div>
          <div class="grid grid-cols-2 gap-2">
            <div><span class="text-gray-500">Date :</span> <span class="font-medium">{{ store.selectedDate }}</span></div>
            <div><span class="text-gray-500">Heure :</span> <span class="font-medium">{{ store.selectedTime }}</span></div>
          </div>
        </div>

        <!-- Infos personnelles -->
        <div class="bg-[#FFFEF5] rounded-xl p-4">
          <div class="font-semibold text-[#004E0E] mb-2">Informations personnelles</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1">
            <div><span class="text-gray-500">Civilité :</span> <span class="font-medium">{{ store.civilite }}</span></div>
            <div><span class="text-gray-500">Nom :</span> <span class="font-medium">{{ store.nomPrenom }}</span></div>
            <div><span class="text-gray-500">Email :</span> <span class="font-medium">{{ store.email }}</span></div>
            <div><span class="text-gray-500">Téléphone :</span> <span class="font-medium">{{ store.telephone }}</span></div>
            <div><span class="text-gray-500">Âge :</span> <span class="font-medium">{{ store.age }} ans</span></div>
            <div><span class="text-gray-500">Profession :</span> <span class="font-medium">{{ store.profession }}</span></div>
            <div><span class="text-gray-500">Situation :</span> <span class="font-medium">{{ store.situationMatrimoniale }}</span></div>
            <div><span class="text-gray-500">Enfants :</span> <span class="font-medium">{{ store.nombreEnfants }}</span></div>
          </div>
        </div>

        <!-- Santé -->
        <div class="bg-[#F5F6F6] rounded-xl p-4">
          <div class="font-semibold text-[#004E0E] mb-2">Informations santé</div>
          <div class="space-y-1">
            <div><span class="text-gray-500">Problèmes de santé :</span> <span class="font-medium">{{ store.problemesSante }}</span></div>
            <div><span class="text-gray-500">Allergies :</span> <span class="font-medium">{{ store.allergies || 'Aucune' }}</span></div>
            <div><span class="text-gray-500">Aversions :</span> <span class="font-medium">{{ store.aversions }}</span></div>
            <div v-if="store.traitementsEnCours"><span class="text-gray-500">Traitements :</span> <span class="font-medium">{{ store.traitementsEnCours }}</span></div>
            <div v-if="store.antecedentsChirurgicaux"><span class="text-gray-500">Antécédents chirurgicaux :</span> <span class="font-medium">{{ store.antecedentsChirurgicaux }}</span></div>
          </div>
        </div>

        <!-- Habitudes -->
        <div class="bg-[#FFFEF5] rounded-xl p-4">
          <div class="font-semibold text-[#004E0E] mb-2">Habitudes</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1">
            <div><span class="text-gray-500">Selle quotidienne :</span> <span class="font-medium">{{ store.selleDailyOuiNon }}</span></div>
            <div><span class="text-gray-500">Tisanes minceur :</span> <span class="font-medium">{{ store.tisanesPoidOuiNon }}</span></div>
            <div><span class="text-gray-500">Dort après 22h :</span> <span class="font-medium">{{ store.dortApres22h }}</span></div>
            <div><span class="text-gray-500">Mange devant écrans :</span> <span class="font-medium">{{ store.mangeEcrans }}</span></div>
            <div><span class="text-gray-500">La faim passe :</span> <span class="font-medium">{{ store.faimPasse }}</span></div>
            <div v-if="store.alcoolTypes.length"><span class="text-gray-500">Alcool :</span> <span class="font-medium">{{ store.alcoolTypes.join(', ') }}</span></div>
            <div v-if="store.activitePhysique"><span class="text-gray-500">Activité physique :</span> <span class="font-medium">{{ store.activitePhysique }}</span></div>
            <div v-if="store.heuresSommeil"><span class="text-gray-500">Sommeil :</span> <span class="font-medium">{{ store.heuresSommeil }}h</span></div>
          </div>
        </div>

      </div>

      <!-- Boutons -->
      <div class="p-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
        <button
          @click="showRecapDialog = false"
          class="w-full sm:w-auto px-6 py-3 rounded-full border-2 border-gray-300 text-gray-600 font-semibold hover:border-gray-400 transition-colors cursor-pointer"
        >
          Modifier
        </button>
        <button
          @click="confirmAndSend"
          class="w-full sm:w-auto flex-1 px-6 py-3 rounded-full bg-[#1B712A] text-white font-semibold hover:bg-[#155a22] transition-colors cursor-pointer"
        >
          Confirmer et envoyer
        </button>
      </div>
    </div>
  </div>

  <!-- Popup de succès -->
  <div v-if="showSuccessPopup" class="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
      <div class="text-center">
        <!-- Icône de succès -->
        <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
          <svg class="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <!-- Titre -->
        <h3 class="text-xl font-bold text-gray-900 mb-2">
          Rendez-vous confirmé !
        </h3>
        
        <!-- Message -->
        <div class="text-gray-600 mb-6">
          Votre demande de rendez-vous a été envoyée avec succès. 
          Nous vous enverrons un email de confirmation sous peu.
        </div>
        
        <!-- Bouton de fermeture -->
        <button
          @click="closeSuccessPopup"
          class="w-full bg-[#1B712A] text-white py-3 px-6 rounded-full font-semibold hover:bg-[#155a22] transition-colors"
        >
          Compris
        </button>
      </div>
    </div>
  </div>
</template>