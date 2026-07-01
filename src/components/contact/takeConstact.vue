<script setup lang="ts">
import { ref } from 'vue'

// État du formulaire
const formData = ref({
  nomPrenom: '',
  email: '',
  telephone: '',
  message: ''
})

const loading = ref(false)
const success = ref(false)
const error = ref('')
const showConfirmationModal = ref(false)

// Fonction d'envoi du formulaire
const submitForm = async () => {
  // Validation
  if (!formData.value.nomPrenom || !formData.value.email || !formData.value.telephone || !formData.value.message) {
    error.value = 'Veuillez remplir tous les champs'
    return
  }

  const API_KEY = import.meta.env.VITE_BREVO_API_KEY
  const SENDER_EMAIL = import.meta.env.VITE_SENDER_EMAIL
  const RECIPIENT_EMAIL = import.meta.env.VITE_RECIPIENT_EMAIL

  if (!API_KEY || !SENDER_EMAIL || !RECIPIENT_EMAIL) {
    error.value = 'Configuration email manquante'
    return
  }

  loading.value = true
  error.value = ''
  success.value = false

  try {
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
        <h2 style="color: #1B712A; border-bottom: 3px solid #F8A804; padding-bottom: 10px;">
          Nouveau message de contact
        </h2>
        
        <div style="background: #F5F6F6; padding: 20px; margin: 20px 0; border-radius: 10px;">
          <h3 style="color: #004E0E; margin-top: 0;">📝 Informations du contact</h3>
          <p><strong>Nom et prénom :</strong> ${formData.value.nomPrenom}</p>
          <p><strong>Email :</strong> ${formData.value.email}</p>
          <p><strong>Téléphone :</strong> ${formData.value.telephone}</p>
        </div>

        <div style="background: #FFFEF5; padding: 20px; margin: 20px 0; border-radius: 10px;">
          <h3 style="color: #004E0E; margin-top: 0;">💬 Message</h3>
          <p style="white-space: pre-wrap;">${formData.value.message}</p>
        </div>

        <div style="margin-top: 30px; padding: 15px; background: #1B712A; color: white; border-radius: 10px; text-align: center;">
          <p style="margin: 0;">📧 Répondre à : <strong>${formData.value.email}</strong></p>
          <p style="margin: 5px 0 0 0;">📱 Téléphone : <strong>${formData.value.telephone}</strong></p>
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
          { email: 'ife.nutritionbj@gmail.com' }
        ],
        replyTo: { email: formData.value.email, name: formData.value.nomPrenom },
        subject: `📧 Nouveau message - ${formData.value.nomPrenom}`,
        htmlContent: emailContent,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('❌ Erreur Brevo:', data)
      throw new Error(data.message || 'Erreur API')
    }

    console.log('✅ Message envoyé avec succès')
    success.value = true
    showConfirmationModal.value = true
    
    // Réinitialiser le formulaire après 4 secondes
    setTimeout(() => {
      formData.value = {
        nomPrenom: '',
        email: '',
        telephone: '',
        message: ''
      }
      success.value = false
      showConfirmationModal.value = false
    }, 4000)

  } catch (err: any) {
    console.error('❌ Erreur:', err.message)
    error.value = 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
    <div class="mt-40 2xl:mt-60 mb-40 ">
        <div class="text-[#004E0E] font-semibold text-5xl md:text-7xl text-center font-new-kansas">
            Prenons contact
        </div>
        <div class="text-[#1B1A2F] font-medium text-xl md:text-2xl text-center md:w-2/3 mx-auto mt-4 mb-20 font-new-kansas">
            Chaque parcours commence par une première discussion. Remplissez le formulaire ci-dessous ou utilisez les coordonnées pour me contacter.
        </div>
        <div class="px-6 lg:px-28 flex flex-col md:flex-row justify-center gap-10">
        <!-- Bloc Infos -->
        <div class="w-full md:w-1/2 mt-10 md:mt-20 text-center md:text-left font-new-kansas">
            <div class="text-[#1B1A2F] w-full lg:w-3/4 text-2xl md:text-4xl 2xl:text-6xl font-normal mb-5">
            Laissez-moi un message, ou appelez-moi directement au :
            </div>
            <div class="space-y-3">
            <div class="flex items-center justify-center md:justify-start gap-3 text-sm 2xl:text-xl font-medium">
                <!-- SVG Téléphone -->
                <svg width="24" height="27" viewBox="0 0 24 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M17.3107 24.0717C15.6307 24.0099 10.8695 23.3519 5.88319 18.3667C0.898021 13.3804 0.241187 8.62038 0.178187 6.93922C0.0848535 4.37722 2.04719 1.88872 4.31402 0.916885C4.58699 0.799013 4.88592 0.754136 5.18147 0.786657C5.47702 0.819178 5.75904 0.927979 5.99985 1.10239C7.86652 2.46272 9.15452 4.52072 10.2605 6.13889C10.5039 6.4944 10.6079 6.92702 10.5528 7.35431C10.4978 7.78161 10.2874 8.1737 9.96185 8.45588L7.68569 10.1464C7.57572 10.2258 7.49831 10.3424 7.46784 10.4746C7.43737 10.6068 7.45591 10.7455 7.52002 10.8651C8.03569 11.8019 8.95269 13.1972 10.0027 14.2472C11.0527 15.2972 12.5145 16.2749 13.5167 16.8489C13.6423 16.9194 13.7902 16.9391 13.93 16.904C14.0697 16.8688 14.1907 16.7815 14.268 16.6599L15.7497 14.4047C16.0221 14.0429 16.4239 13.8005 16.8711 13.7283C17.3182 13.6561 17.7759 13.7597 18.1484 14.0174C19.7899 15.1537 21.7055 16.4196 23.1079 18.2151C23.2964 18.4576 23.4164 18.7464 23.4552 19.0511C23.4939 19.3559 23.4502 19.6655 23.3284 19.9475C22.3519 22.2261 19.8809 24.1662 17.3107 24.0717Z" fill="#1B712A"/>
                </svg>
                +229 0152389190
            </div>
            <div class="flex items-center justify-center md:justify-start gap-3 text-sm 2xl:text-xl font-medium" >
                <!-- SVG Email -->
                <svg width="26" height="20" viewBox="0 0 26 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.7535 3.89013C0.797912 2.8766 1.2318 1.91933 1.96472 1.21788C2.69763 0.516429 3.67301 0.124929 4.6875 0.125H21.3125C22.327 0.124929 23.3024 0.516429 24.0353 1.21788C24.7682 1.91933 25.2021 2.8766 25.2465 3.89013L23.955 4.60763L13 10.506L2.045 4.60763L0.7535 3.89013ZM0.75 5.8895V15.4375C0.75 16.4818 1.16484 17.4833 1.90327 18.2217C2.64169 18.9602 3.64321 19.375 4.6875 19.375H21.3125C22.3568 19.375 23.3583 18.9602 24.0967 18.2217C24.8352 17.4833 25.25 16.4818 25.25 15.4375V5.8895L24.7898 6.14587L13.4148 12.2709C13.2873 12.3395 13.1448 12.3754 13 12.3754C12.8552 12.3754 12.7127 12.3395 12.5852 12.2709L1.19975 6.13975L0.75 5.8895Z" fill="#1B712A"/>
                </svg>
                ife.nutritionbj@gmail.com
            </div>
            <div class="text-sm 2xl:text-xl font-medium w-full lg:w-2/4">
                02BP1560 Immeuble SYECA 2ème étage, Gbedjromede, Cotonou - Bénin
            </div>
            </div>
        </div>

        <!-- Bloc Formulaire -->
        <div class="bg-[#FFF4E5] w-full md:w-1/2 rounded-4xl p-2 md:p-8 flex flex-col gap-4">
            <!-- Message de succès -->
            <div v-if="success" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-2xl">
                ✅ Message envoyé avec succès !
            </div>

            <!-- Message d'erreur -->
            <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-2xl">
                ❌ {{ error }}
            </div>

            <div>
            <label class="font-semibold text-[#1B1A2F]">Nom et prénom</label>
            <input 
                v-model="formData.nomPrenom"
                type="text" 
                class="rounded-2xl h-14 2xl:h-16 bg-white w-full mt-2 px-4 border border-gray-200 focus:outline-none focus:border-[#1B712A]"
                placeholder="Votre nom et prénom"
            >
            </div>
            <div>
            <label class="font-semibold text-[#1B1A2F]">Adresse e-mail</label>
            <input 
                v-model="formData.email"
                type="email" 
                class="rounded-2xl h-14 2xl:h-16 bg-white w-full mt-2 px-4 border border-gray-200 focus:outline-none focus:border-[#1B712A]"
                placeholder="votre.email@exemple.com"
            >
            </div>
            <div>
            <label class="font-semibold text-[#1B1A2F]">Numéro de téléphone</label>
            <input 
                v-model="formData.telephone"
                type="tel" 
                class="rounded-2xl h-14 2xl:h-16 bg-white w-full mt-2 px-4 border border-gray-200 focus:outline-none focus:border-[#1B712A]"
                placeholder="+229 XXXXXXXX"
            >
            </div>
            <div>
            <label class="font-semibold text-[#1B1A2F]">Message</label>
            <textarea 
                v-model="formData.message"
                class="rounded-2xl h-80 bg-white w-full mt-2 px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#1B712A] resize-none"
                placeholder="Votre message..."
            ></textarea>
            </div>

            <!-- Bouton d'envoi -->
            <button
                @click="submitForm"
                :disabled="loading"
                class="rounded-2xl h-14 2xl:h-16 bg-[#1B712A] text-white font-semibold w-full mt-4 hover:bg-[#004E0E] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
                {{ loading ? '⏳ Envoi en cours...' : 'Envoyer le message' }}
            </button>
        </div>
        </div>

    </div>

    <!-- Modal de confirmation -->
    <transition name="fade">
        <div v-if="showConfirmationModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-3xl p-8 md:p-12 max-w-md w-full text-center animate-bounce-in shadow-2xl">
                <!-- Icône de succès animée -->
                <div class="mb-6 flex justify-center">
                    <div class="relative">
                        <div class="absolute inset-0 bg-green-200 rounded-full animate-ping"></div>
                        <div class="relative bg-green-100 rounded-full p-6">
                            <svg class="w-12 h-12 text-green-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                    </div>
                </div>

                <!-- Titre -->
                <h2 class="text-2xl md:text-3xl font-bold text-[#004E0E] mb-3">
                    Message envoyé ! 🎉
                </h2>

                <!-- Sous-titre -->
                <p class="text-[#1B1A2F] text-lg mb-2">
                    Merci de votre message
                </p>

                <!-- Description -->
                <p class="text-gray-600 mb-6">
                    Nous avons bien reçu votre demande. Je vous répondrai dans les plus brefs délais.
                </p>

                <!-- Info de contact -->
                <div class="bg-[#FFF4E5] rounded-2xl p-4 mb-6">
                    <p class="text-sm text-[#1B1A2F] font-semibold mb-2">Vous allez recevoir une confirmation à :</p>
                    <p class="text-[#1B712A] font-bold text-sm">{{ formData.email }}</p>
                </div>

                <!-- Message de fermeture automatique -->
                <p class="text-xs text-gray-500">
                    ⏱️ Fermeture automatique dans quelques secondes...
                </p>
            </div>
        </div>
    </transition>
</template>

<style scoped>
/* Animation fade pour le modal */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Animation bounce pour le contenu du modal */
@keyframes bounce-in {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-bounce-in {
  animation: bounce-in 0.5s ease-out;
}

/* Animation ping pour le cercle */
@keyframes ping {
  75%,
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

.animate-ping {
  animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}
</style>