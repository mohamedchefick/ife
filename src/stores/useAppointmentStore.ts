// stores/useAppointmentStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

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

  // Validation Step 1
  const isStep1Valid = () => {
    return selectedDate.value !== '' && selectedTime.value !== ''
  }

  // Validation Step 2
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

  // Validation Step 3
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

  // Passer au step suivant
  const nextStep = () => {
    if (currentStep.value < 3) {
      currentStep.value++
    }
  }

  // Retour au step précédent
  const prevStep = () => {
    if (currentStep.value > 1) {
      currentStep.value--
    }
  }

  // Envoi via Brevo
  const submitAppointment = async () => {
    const API_KEY = import.meta.env.VITE_BREVO_API_KEY
    const SENDER_EMAIL = import.meta.env.VITE_SENDER_EMAIL
    const RECIPIENT_EMAIL = import.meta.env.VITE_RECIPIENT_EMAIL

    if (!API_KEY || !SENDER_EMAIL || !RECIPIENT_EMAIL) {
      console.error('❌ Configuration Brevo manquante')
      error.value = ''
      return false
    }

    loading.value = true
    error.value = ''
    success.value = false

    try {
      const emailContent = `
        <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
          <h2 style="color: #1B712A; border-bottom: 3px solid #F8A804; padding-bottom: 10px;">
            Nouveau rendez-vous nutritionniste
          </h2>
          
          <!-- DATE ET HEURE -->
          <div style="background: #F5F6F6; padding: 20px; margin: 20px 0; border-radius: 10px;">
            <h3 style="color: #004E0E; margin-top: 0;">📅 Date du rendez-vous</h3>
            <p><strong>Date :</strong> ${selectedDate.value}</p>
            <p><strong>Heure :</strong> ${selectedTime.value}</p>
          </div>

          <!-- INFORMATIONS PERSONNELLES -->
          <div style="background: #FFFEF5; padding: 20px; margin: 20px 0; border-radius: 10px;">
            <h3 style="color: #004E0E; margin-top: 0;">👤 Informations personnelles</h3>
            <p><strong>Civilité :</strong> ${civilite.value}</p>
            <p><strong>Nom et prénoms :</strong> ${nomPrenom.value}</p>
            <p><strong>Email :</strong> ${email.value}</p>
            <p><strong>Téléphone :</strong> ${telephone.value}</p>
            <p><strong>Âge :</strong> ${age.value} ans</p>
            <p><strong>Profession :</strong> ${profession.value}</p>
            <p><strong>Journée type :</strong> ${journeeType.value}</p>
            <p><strong>Situation matrimoniale :</strong> ${situationMatrimoniale.value}</p>
            <p><strong>Nombre d'enfants :</strong> ${nombreEnfants.value}</p>
            <p><strong>Habite en famille :</strong> ${habiteEnFamille.value}</p>
            <p><strong>Responsable cuisine :</strong> ${cuisineResponsable.value}</p>
          </div>

          <!-- INFORMATIONS SANTÉ -->
          <div style="background: #F5F6F6; padding: 20px; margin: 20px 0; border-radius: 10px;">
            <h3 style="color: #004E0E; margin-top: 0;">🏥 Informations santé</h3>
            <p><strong>Problèmes de santé actuels :</strong> ${problemesSante.value}</p>
            <p><strong>Allergies alimentaires :</strong> ${allergies.value || 'Aucune'}</p>
            <p><strong>Aversions alimentaires :</strong> ${aversions.value}</p>
            <p><strong>Traitements en cours :</strong> ${traitementsEnCours.value || 'Aucun'}</p>
            <p><strong>Antécédents chirurgicaux :</strong> ${antecedentsChirurgicaux.value || 'Aucun'}</p>
          </div>

          <!-- HABITUDES -->
          <div style="background: #FFFEF5; padding: 20px; margin: 20px 0; border-radius: 10px;">
            <h3 style="color: #004E0E; margin-top: 0;">🍽️ Habitudes alimentaires & vie quotidienne</h3>
            <p><strong>Selle quotidienne :</strong> ${selleDailyOuiNon.value}</p>
            <p><strong>Tisanes/décoctions pour maigrir :</strong> ${tisanesPoidOuiNon.value}</p>
            <p><strong>Consommation alcool :</strong> ${alcoolTypes.value.length > 0 ? alcoolTypes.value.join(', ') : 'Aucune'}</p>
            <p><strong>Tabac/produits addictifs :</strong> ${tabacProduits.value || 'Aucun'}</p>
            <p><strong>Activité physique :</strong> ${activitePhysique.value || 'Aucune'}</p>
            <p><strong>Heures de sommeil :</strong> ${heuresSommeil.value || 'Non précisé'}</p>
            <p><strong>Dort après 22h :</strong> ${dortApres22h.value}</p>
            <p><strong>Mange devant écrans :</strong> ${mangeEcrans.value}</p>
            <p><strong>La faim passe :</strong> ${faimPasse.value}</p>
            <p><strong>Quantité d'eau :</strong> ${quantiteEau.value.length > 0 ? quantiteEau.value.join(', ') : 'Non précisé'}</p>
            <p><strong>Rythme alimentaire :</strong> ${rythmeAlimentaire.value || 'Non précisé'}</p>
            <p><strong>Préférence récompense :</strong> ${recompense.value || 'Non précisé'}</p>
          </div>

          <div style="margin-top: 30px; padding: 15px; background: #1B712A; color: white; border-radius: 10px; text-align: center;">
            <p style="margin: 0;">📧 Répondre directement à : <strong>${email.value}</strong></p>
            <p style="margin: 5px 0 0 0;">📱 Téléphone : <strong>${telephone.value}</strong></p>
          </div>
        </div>
      `

      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': API_KEY,
        },
        body: JSON.stringify({
          sender: { name: 'Site Nutritionniste', email: SENDER_EMAIL },
          to: [
            { email: RECIPIENT_EMAIL },
            { email: 'alikhaliq66@gmail.com' },
            { email: 'info@ifenutrition.com' },
            { email: 'ifekohossi@gmail.com' }
          ],
          replyTo: { email: email.value, name: nomPrenom.value },
          subject: `🗓️ Nouveau RDV - ${nomPrenom.value} - ${selectedDate.value} à ${selectedTime.value}`,
          htmlContent: emailContent,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        console.error('❌ Erreur Brevo:', data)
        throw new Error(data.message || 'Erreur API Brevo')
      }

      console.log('✅ Email envoyé avec succès')
      success.value = true
      
      // Réinitialiser après 3 secondes
      setTimeout(() => {
        resetForm()
      }, 3000)

      return true
    } catch (err: any) {
      console.error('❌ Erreur:', err.message)
      error.value = ''
      return false
    } finally {
      loading.value = false
    }
  }

  // Réinitialiser le formulaire
  const resetForm = () => {
    // Step 1
    selectedDate.value = ''
    selectedTime.value = ''
    
    // Step 2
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
    
    // Step 3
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
    
    // UI
    currentStep.value = 1
    success.value = false
    error.value = ''
  }

  return {
    // State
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
    
    // Methods
    isStep1Valid,
    isStep2Valid,
    isStep3Valid,
    nextStep,
    prevStep,
    submitAppointment,
    resetForm,
  }
})