<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import type { WPPost } from '../../api/wordpressApi'
import { getSinglePost } from '../../api/wordpressApi'
import Headee from '../../components/helper/header/index.vue'
import Footee from '../../components/helper/footer/index.vue'

const route = useRoute()
const article = ref<WPPost | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    const articleId = route.params.id as string
    article.value = await getSinglePost(articleId)
  } catch (e) {
    error.value = "Impossible de charger l'article"
    console.error(e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
    <div class="mt-10">
        <Headee  />
    </div>
  <div class="px-6 lg:px-28 py-10 min-h-screen">
    <!-- Bouton retour -->
    <button 
      @click="$router.back()" 
      class="cursor-pointer mb-8 text-sm lg:text-lg flex items-center gap-2 px-6 py-3 bg-[#1B712A] text-white rounded-full hover:bg-[#14581f] transition-colors duration-300"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
      </svg>
      Retour 
    </button>

    <!-- Loading state -->
    <div v-if="loading" class="flex justify-center items-center h-64">
      <div class="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#1B712A]"></div>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="text-center text-red-600 py-10">
      {{ error }}
    </div>

    <!-- Article content -->
    <article v-else-if="article" class="max-w-4xl mx-auto">
      <!-- Image de l'article -->
      <img 
        v-if="article.featured_media_url" 
        :src="article.featured_media_url" 
        :alt="article.title.rendered"
        class="w-full h-[400px] object-cover rounded-2xl mb-8"
      />

      <!-- Titre -->
      <h1 class="text-3xl md:text-4xl font-bold mb-6" v-html="article.title.rendered"></h1>

      <!-- Date -->
      <div class="text-gray-600 mb-8">
        {{ new Date(article.date).toLocaleDateString('fr-FR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) }}
      </div>

      <!-- Contenu -->
      <div 
        class="prose prose-lg max-w-none"
        v-html="article.content.rendered"
      ></div>
    </article>

    <!-- No article found -->
    <div v-else class="text-center py-10">
      Article non trouvé
    </div>
  </div>
    <Footee />
</template>

<style scoped>
:deep(.prose) {
  max-width: none;
}

:deep(.prose img) {
  border-radius: 1rem;
  margin: 2rem auto;
}

:deep(.prose h2) {
  color: #1B712A;
  margin-top: 2rem;
}

:deep(.prose a) {
  color: #1B712A;
  text-decoration: underline;
}
</style>