<script setup lang="ts">
import IMGLogo from '../../../assets/images/img_ife.webp'
import { useRouter } from 'vue-router'
import IcFacbook from '../../../assets/icon/ic_facebook.png'
import IcInstagram from '../../../assets/icon/ic_instagram.png'
import IcTiktok from '../../../assets/icon/ic_tiktok.png'

const router = useRouter()

function navigate(menu: string) {
  if (menu === 'Accueil') router.push('/')
  else if (menu === 'Le cabinet') router.push('/office')
  else if (menu === 'Blog santé') router.push('/blog')
  else if (menu === 'Contact') router.push('/contact')
}
</script>

<template>
  <div class="px-6 lg:px-28 mt-32 pb-20 lg:pb-32 text-[#1B1A2F] bg-gradient-to-b from-transparent to-[#FFF5DD]">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
      
    <!-- Bloc logo + description -->
      <div class="text-center space-y-3 flex flex-col md:hidden px-6 md:px-0">
        <div class="flex justify-center">
          <img :src="IMGLogo" class="w-40 mx-auto" alt="Ifê Nutrition logo" />
        </div>
        <div class="font-semibold text-sm 2xl:text-base">
          Ifê Nutrition, cabinet de santé pour une alimentation équilibrée et durable
        </div>
      </div>

      <!-- Bloc adresse -->
      <div class="space-y-3  px-6 md:px-0">
        <div class="font-bold text-lg 2xl:text-xl text-center md:text-start">Adresses</div>
        <div class="text-sm 2xl:text-xl font-medium text-center md:text-start">
          02BP1560 Immeuble SYECA 2ème étage, Gbedjromede, Cotonou - Bénin
        </div>
        <div class="flex items-center justify-center md:justify-start gap-3 text-sm 2xl:text-xl font-medium">
          <!-- Icône mail -->
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.7535 3.89013C0.797912 2.8766 1.2318 1.91933 1.96472 1.21788C2.69763 0.516429 3.67301 0.124929 4.6875 0.125H21.3125C22.327 0.124929 23.3024 0.516429 24.0353 1.21788C24.7682 1.91933 25.2021 2.8766 25.2465 3.89013L23.955 4.60763L13 10.506L2.045 4.60763L0.7535 3.89013ZM0.75 5.8895V15.4375C0.75 16.4818 1.16484 17.4833 1.90327 18.2217C2.64169 18.9602 3.64321 19.375 4.6875 19.375H21.3125C22.3568 19.375 23.3583 18.9602 24.0967 18.2217C24.8352 17.4833 25.25 16.4818 25.25 15.4375V5.8895L24.7898 6.14587L13.4148 12.2709C13.2873 12.3395 13.1448 12.3754 13 12.3754C12.8552 12.3754 12.7127 12.3395 12.5852 12.2709L1.19975 6.13975L0.75 5.8895Z" fill="#1B712A"/>
          </svg>
          ife.nutritionbj@gmail.com
        </div>
        <div class="flex items-center justify-center md:justify-start gap-3 text-sm 2xl:text-xl font-medium">
          <!-- Icône téléphone -->
          <svg width="24" height="27" viewBox="0 0 24 27" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M17.3107 24.0717C15.6307 24.0099 10.8695 23.3519 5.88319 18.3667C0.898021 13.3804 0.241187 8.62038 0.178187 6.93922C0.0848535 4.37722 2.04719 1.88872 4.31402 0.916885C4.58699 0.799013 4.88592 0.754136 5.18147 0.786657C5.47702 0.819178 5.75904 0.927979 5.99985 1.10239C7.86652 2.46272 9.15452 4.52072 10.2605 6.13889C10.5039 6.4944 10.6079 6.92702 10.5528 7.35431C10.4978 7.78161 10.2874 8.1737 9.96185 8.45588L7.68569 10.1464C7.57572 10.2258 7.49831 10.3424 7.46784 10.4746C7.43737 10.6068 7.45591 10.7455 7.52002 10.8651C8.03569 11.8019 8.95269 13.1972 10.0027 14.2472C11.0527 15.2972 12.5145 16.2749 13.5167 16.8489C13.6423 16.9194 13.7902 16.9391 13.93 16.904C14.0697 16.8688 14.1907 16.7815 14.268 16.6599L15.7497 14.4047C16.0221 14.0429 16.4239 13.8005 16.8711 13.7283C17.3182 13.6561 17.7759 13.7597 18.1484 14.0174C19.7899 15.1537 21.7055 16.4196 23.1079 18.2151C23.2964 18.4576 23.4164 18.7464 23.4552 19.0511C23.4939 19.3559 23.4502 19.6655 23.3284 19.9475C22.3519 22.2261 19.8809 24.1662 17.3107 24.0717Z" fill="#1B712A"/>
          </svg>
          +229 0152389190
        </div>
      </div>

      <!-- Bloc logo + description -->
      <div class="text-center space-y-3 hidden md:flex flex-col">
        <div class="flex justify-center">
          <img :src="IMGLogo" class="w-40 mx-auto" alt="Ifê Nutrition logo" />
        </div>
        <div class="font-semibold text-sm 2xl:text-base">
          Ifê Nutrition, cabinet de santé pour une alimentation équilibrée et durable
        </div>
      </div>
      <hr class="my-6 text-[#D0CFCB] md:hidden" />
      <!-- Bloc navigation -->
      <div class="space-y-3 text-center md:text-left  px-6 md:px-0">
        <div class="font-bold text-lg 2xl:text-xl">Navigation</div>
        <div class="flex flex-wrap gap-5 justify-center md:justify-start font-medium text-sm 2xl:text-xl">
          <div
            class="cursor-pointer"
            role="link"
            tabindex="0"
            @click="navigate('Accueil')"
            @keydown.enter="navigate('Accueil')"
          >
            Accueil
          </div>
          <div
            class="cursor-pointer"
            role="link"
            tabindex="0"
            @click="navigate('Le cabinet')"
            @keydown.enter="navigate('Le cabinet')"
          >
            Le cabinet
          </div>
          <div
            class="cursor-pointer"
            role="link"
            tabindex="0"
            @click="navigate('Blog santé')"
            @keydown.enter="navigate('Blog santé')"
            >
            Blog santé
            </div>
            <div
            class="cursor-pointer"
            role="link"
            tabindex="0"
            @click="navigate('Contact')"
            @keydown.enter="navigate('Contact')"
            >
            Contact
            </div>
          </div>
          <div class="text-sm 2xl:text-base font-medium">©2025 Ifênutrition. Tous droits réservés</div>
            <div class=" flex items-center gap-3 ">
            <a href="https://web.facebook.com/IFENUTRITIONBIENETRE" target="_blank" rel="noopener noreferrer">
              <img :src="IcFacbook" class="w-7 cursor-pointer" alt="Facebook">
            </a>
            <div class="">
              <a href="https://www.instagram.com/ifenutrition/" target="_blank" rel="noopener noreferrer">
                <img :src="IcInstagram" class="w-6 cursor-pointer" alt="Instagram">
              </a>
            </div>
            <a href="https://www.tiktok.com/@ifenutrition202?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer">
              <img :src="IcTiktok" class="w-6 cursor-pointer" alt="TikTok">
            </a>
          </div>
      </div>
    </div>
  </div>
</template>
