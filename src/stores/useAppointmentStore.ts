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
  const paymentProcessing = ref(false)
  const paymentSuccess = ref(false)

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
      
      // Réinitialiser après 3 secondes seulement si ce n'est pas un paiement
      // (pour les paiements, on laisse le popup de succès s'afficher)
      if (!paymentSuccess.value) {
        setTimeout(() => {
          resetForm()
        }, 3000)
      }

      return true
    } catch (err: any) {
      console.error('❌ Erreur:', err.message)
      error.value = ''
      return false
    } finally {
      loading.value = false
    }
  }

  // Référence pour la résolution du paiement
  let paymentResolver: ((value: boolean) => void) | null = null
  let paymentRejecter: ((reason?: any) => void) | null = null

  // Fonction de callback globale pour KKiaPay (sera appelée par le widget)
  const handleKkiapayCallback = (response: any) => {
    console.log('📞 Callback KKiaPay reçu:', response)
    
    if (paymentResolver && paymentRejecter) {
      // Vérifier le statut du paiement selon différentes structures de réponse KKiaPay
      const isSuccess = 
        response?.status === 'SUCCESS' || 
        response?.status === 'success' ||
        response?.transactionId ||
        (response && typeof response === 'object' && !response.error && !response.failed)
      
      if (isSuccess) {
        console.log('✅ Paiement réussi:', response)
        paymentSuccess.value = true
        paymentResolver(true)
      } else {
        console.log('❌ Paiement échoué ou annulé:', response)
        paymentSuccess.value = false
        paymentRejecter(new Error('Le paiement a échoué ou a été annulé'))
      }
      
      // Réinitialiser les références
      paymentResolver = null
      paymentRejecter = null
    } else {
      console.warn('⚠️ Callback reçu mais aucun resolver actif')
    }
  }

  // Exposer la fonction de callback globalement pour que KKiaPay puisse l'appeler
  if (typeof window !== 'undefined') {
    (window as any).handleKkiapayCallback = handleKkiapayCallback
  }

  // Initialiser le paiement KKiaPay via le widget
  const initializePayment = async (amount: number) => {
    return new Promise<boolean>((resolve, reject) => {
      try {
        // Stocker les fonctions de résolution
        paymentResolver = resolve
        paymentRejecter = reject

        // Attendre que le script KKiaPay soit chargé
        const checkKkiapayLoaded = () => {
          if (typeof (window as any).openKkiapayWidget !== 'undefined') {
            // Ouvrir le widget de paiement
            const kkiapayApiKey = 'a2c7ac57eea179b6fa9f3397041740d9d19219af'
            
            // Nettoyer et formater le numéro de téléphone (garder uniquement les chiffres)
            const cleanedPhone = telephone.value.replace(/[^\d]/g, '')
            
            // Vérifier que le numéro est valide (au moins 8 chiffres)
            if (!cleanedPhone || cleanedPhone.length < 8) {
              paymentResolver = null
              paymentRejecter = null
              reject(new Error('Numéro de téléphone invalide'))
              return
            }
            
            // Numéro de téléphone pour recevoir l'argent
            
            // Ouvrir le widget KKiaPay
            const paymentData = {
              amount: Math.round(amount), // S'assurer que le montant est un entier
              phone: cleanedPhone, // Numéro du client qui paie
              email: email.value,
              name: nomPrenom.value,
              key: kkiapayApiKey,
              callback: 'handleKkiapayCallback', // Nom de la fonction de callback globale
              data: {
                description: `Pré-consultation nutritionnelle - ${selectedDate.value}`,
                appointmentDate: selectedDate.value,
                appointmentTime: selectedTime.value,
              }
            }
            
            console.log('🚀 Ouverture du widget KKiaPay avec:', { 
              ...paymentData, 
              key: '***',
              amount: `${paymentData.amount} XOF`
            })
            ;(window as any).openKkiapayWidget(paymentData)
          } else {
            // Réessayer après un court délai
            setTimeout(() => {
              if (typeof (window as any).openKkiapayWidget !== 'undefined') {
                checkKkiapayLoaded()
              } else {
                paymentResolver = null
                paymentRejecter = null
                reject(new Error('Erreur lors du chargement du service de paiement.'))
              }
            }, 500)
          }
        }

        // Vérifier immédiatement ou attendre le chargement
        if (typeof (window as any).openKkiapayWidget !== 'undefined') {
          checkKkiapayLoaded()
        } else {
          // Attendre que le script soit chargé
          const maxAttempts = 20
          let attempts = 0
          const interval = setInterval(() => {
            attempts++
            if (typeof (window as any).openKkiapayWidget !== 'undefined') {
              clearInterval(interval)
              checkKkiapayLoaded()
            } else if (attempts >= maxAttempts) {
              clearInterval(interval)
              paymentResolver = null
              paymentRejecter = null
              reject(new Error('Erreur lors du chargement du service de paiement.'))
            }
          }, 100)
        }
      } catch (err: any) {
        console.error('❌ Erreur initialisation paiement:', err)
        paymentResolver = null
        paymentRejecter = null
        reject(err)
      }
    })
  }

  // Soumettre le rendez-vous avec paiement
  const submitAppointmentWithPayment = async (amount: number) => {
    paymentProcessing.value = true
    error.value = ''
    paymentSuccess.value = false

    try {
      console.log('💳 Initialisation du paiement pour', amount, 'XOF')
      
      // Effectuer le paiement
      const paymentResult = await initializePayment(amount)
      
      if (!paymentResult) {
        console.error('❌ Paiement échoué')
        return false
      }
      
      console.log('✅ Paiement confirmé, envoi de l\'email...')
      
      // Si paiement réussi, soumettre le rendez-vous
      const emailSent = await submitAppointment()
      
      if (emailSent) {
        console.log('✅ Rendez-vous confirmé et email envoyé')
        // Ne pas réinitialiser immédiatement, laisser le popup de succès s'afficher
        return true
      } else {
        console.error('❌ Email non envoyé malgré le paiement réussi')
        return false
      }
    } catch (err: any) {
      console.error('❌ Erreur paiement:', err)
      paymentSuccess.value = false
      return false
    } finally {
      paymentProcessing.value = false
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
    paymentProcessing.value = false
    paymentSuccess.value = false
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
    paymentProcessing,
    paymentSuccess,
    
    // Methods
    isStep1Valid,
    isStep2Valid,
    isStep3Valid,
    nextStep,
    prevStep,
    submitAppointment,
    submitAppointmentWithPayment,
    resetForm,
  }
})