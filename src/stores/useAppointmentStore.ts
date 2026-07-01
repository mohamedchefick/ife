import { defineStore } from 'pinia'
import { ref } from 'vue'
import emailjs from '@emailjs/browser'

export const useAppointmentStore = defineStore('appointment', () => {
  // Step 1 - Date et Heure
  const selectedDate = ref('')
  const selectedTime = ref('')

  // Step 2 - Informations personnelles
  const civilite = ref('')
  const nomPrenom = ref('')
  const email = ref('')
  const telephone = ref('')
  const age = ref('')
  const profession = ref('')
  const journeeType = ref('')
  const situationMatrimoniale = ref('')
  const nombreEnfants = ref('')
  const habiteEnFamille = ref('')
  const cuisineResponsable = ref('')

  // Step 3 - Informations santé
  const problemesSante = ref('')
  const allergies = ref('')
  const aversions = ref('')
  const traitementsEnCours = ref('')
  const antecedentsChirurgicaux = ref('')
  const selleDailyOuiNon = ref('')
  const tisanesPoidOuiNon = ref('')
  const alcoolTypes = ref<string[]>([])
  const tabacProduits = ref('')
  const activitePhysique = ref('')
  const heuresSommeil = ref('')
  const dortApres22h = ref('')
  const mangeEcrans = ref('')
  const faimPasse = ref('')
  const quantiteEau = ref<string[]>([])
  const rythmeAlimentaire = ref('')
  const recompense = ref('')

  // États UI
  const currentStep = ref(1)
  const loading = ref(false)
  const success = ref(false)
  const error = ref('')

  const isStep1Valid = () => {
    return selectedDate.value !== '' && selectedTime.value !== ''
  }

  const isStep2Valid = () => {
    return (
      civilite.value !== '' &&
      nomPrenom.value !== '' &&
      email.value !== '' &&
      telephone.value !== '' &&
      age.value !== '' &&
      profession.value !== '' &&
      journeeType.value !== '' &&
      situationMatrimoniale.value !== '' &&
      nombreEnfants.value !== '' &&
      habiteEnFamille.value !== '' &&
      cuisineResponsable.value !== ''
    )
  }

  const isStep3Valid = () => {
    return (
      problemesSante.value !== '' &&
      aversions.value !== '' &&
      selleDailyOuiNon.value !== '' &&
      tisanesPoidOuiNon.value !== '' &&
      dortApres22h.value !== '' &&
      mangeEcrans.value !== '' &&
      faimPasse.value !== ''
    )
  }

  const nextStep = () => {
    if (currentStep.value < 3) currentStep.value++
  }

  const prevStep = () => {
    if (currentStep.value > 1) currentStep.value--
  }

  // Envoi via EmailJS
  const submitAppointment = async () => {
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error('❌ Configuration EmailJS manquante')
      error.value = ''
      return false
    }

    loading.value = true
    error.value = ''
    success.value = false

    try {
      const formattedDate = new Date(selectedDate.value).toLocaleDateString('fr-FR', {
        day: '2-digit', month: 'long', year: 'numeric'
      })

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        date: formattedDate,
        heure: selectedTime.value,
        civilite: civilite.value,
        nom_prenom: nomPrenom.value,
        email: email.value,
        telephone: telephone.value,
        age: age.value,
        profession: profession.value,
        journee_type: journeeType.value,
        situation_matrimoniale: situationMatrimoniale.value,
        nombre_enfants: nombreEnfants.value,
        habite_en_famille: habiteEnFamille.value,
        cuisine_responsable: cuisineResponsable.value,
        problemes_sante: problemesSante.value,
        allergies: allergies.value || 'Aucune',
        aversions: aversions.value,
        traitements_en_cours: traitementsEnCours.value || 'Aucun',
        antecedents_chirurgicaux: antecedentsChirurgicaux.value || 'Aucun',
        selle_daily: selleDailyOuiNon.value,
        tisanes_poid: tisanesPoidOuiNon.value,
        alcool_types: alcoolTypes.value.length > 0 ? alcoolTypes.value.join(', ') : 'Aucune',
        tabac_produits: tabacProduits.value || 'Aucun',
        activite_physique: activitePhysique.value || 'Aucune',
        heures_sommeil: heuresSommeil.value || 'Non précisé',
        dort_apres_22h: dortApres22h.value,
        mange_ecrans: mangeEcrans.value,
        faim_passe: faimPasse.value,
        quantite_eau: quantiteEau.value.length > 0 ? quantiteEau.value.join(', ') : 'Non précisé',
        rythme_alimentaire: rythmeAlimentaire.value || 'Non précisé',
        recompense: recompense.value || 'Non précisé',
      }, PUBLIC_KEY)

      console.log('✅ Email envoyé avec succès')
      success.value = true
      return true
    } catch (err: any) {
      console.error('❌ Erreur EmailJS:', err)
      error.value = ''
      return false
    } finally {
      loading.value = false
    }
  }

  const resetForm = () => {
    selectedDate.value = ''
    selectedTime.value = ''
    civilite.value = ''
    nomPrenom.value = ''
    email.value = ''
    telephone.value = ''
    age.value = ''
    profession.value = ''
    journeeType.value = ''
    situationMatrimoniale.value = ''
    nombreEnfants.value = ''
    habiteEnFamille.value = ''
    cuisineResponsable.value = ''
    problemesSante.value = ''
    allergies.value = ''
    aversions.value = ''
    traitementsEnCours.value = ''
    antecedentsChirurgicaux.value = ''
    selleDailyOuiNon.value = ''
    tisanesPoidOuiNon.value = ''
    alcoolTypes.value = []
    tabacProduits.value = ''
    activitePhysique.value = ''
    heuresSommeil.value = ''
    dortApres22h.value = ''
    mangeEcrans.value = ''
    faimPasse.value = ''
    quantiteEau.value = []
    rythmeAlimentaire.value = ''
    recompense.value = ''
    currentStep.value = 1
    success.value = false
    error.value = ''
  }

  return {
    selectedDate,
    selectedTime,
    civilite,
    nomPrenom,
    email,
    telephone,
    age,
    profession,
    journeeType,
    situationMatrimoniale,
    nombreEnfants,
    habiteEnFamille,
    cuisineResponsable,
    problemesSante,
    allergies,
    aversions,
    traitementsEnCours,
    antecedentsChirurgicaux,
    selleDailyOuiNon,
    tisanesPoidOuiNon,
    alcoolTypes,
    tabacProduits,
    activitePhysique,
    heuresSommeil,
    dortApres22h,
    mangeEcrans,
    faimPasse,
    quantiteEau,
    rythmeAlimentaire,
    recompense,
    currentStep,
    loading,
    success,
    error,
    isStep1Valid,
    isStep2Valid,
    isStep3Valid,
    nextStep,
    prevStep,
    submitAppointment,
    resetForm,
  }
})
