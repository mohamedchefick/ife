<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { WPPost, ExtendedWPPost } from '../../api/wordpressApi'
import { getPosts } from '../../api/wordpressApi'
import Headee from '../../components/helper/header/index.vue'

const router = useRouter()
const articles = ref<ExtendedWPPost[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

// Fonction pour coloriser selon la catégorie
const getCategoryColor = (category: string) => {
  switch (category?.toLowerCase()) {
    case 'nutrition':
      return 'bg-[#FFCCDD]'
    case 'bien-être':
      return 'bg-[#CCFFFE]'
    default:
      return 'bg-[#FFEACC]'
  }
}

// Fonction pour ouvrir l'article
const openArticle = (id: number) => {
  router.push(`/blog/${id}`)
}

onMounted(async () => {
  try {
    const data = await getPosts()
    const filteredData = data.filter((post: any) => post.title.rendered.trim() !== '')
    
    articles.value = filteredData.map((post: WPPost) => {
      return {
        ...post,
        category: post._embedded?.['wp:term']?.[0]?.[0]?.name || 'Non classé',
        categoryBg: getCategoryColor(post._embedded?.['wp:term']?.[0]?.[0]?.name),
        title: { 
          rendered: post.title.rendered.replace(/&#8217;/g, "'").replace(/&amp;/g, "&")
        },
        image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/default-image.webp',
        displayDate: new Date(post.date).toLocaleDateString('fr-FR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      }
    })
  } catch (e) {
    error.value = "Impossible de charger les articles"
    console.error(e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
    <div class="mt-10">
        <Headee />
    </div>
  <div class="px-6 lg:px-28 py-10 min-h-screen">
    <!-- Titre de la page -->
    <h1 class="text-4xl font-bold text-center mb-12 font-new-kansas">Blog Santé</h1>

    <!-- Loading state -->
    <div v-if="loading" class="flex justify-center items-center h-64">
      <div class="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#1B712A]"></div>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="text-center text-red-600 py-10">
      {{ error }}
    </div>

    <!-- Grid d'articles -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div
        v-for="article in articles"
        :key="article.id"
        class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
        @click="openArticle(article.id)"
      >
        <!-- Image -->
          <img
          :src="article.featured_media_url"
          :alt="article.title.rendered"
          class="w-full h-48 object-cover"
        />        <div class="p-6">
          <!-- Catégorie -->
          <div
            :class="[article.categoryBg, 'px-4 py-1 rounded-full inline-block text-sm font-medium mb-3']"
          >
            {{ article.category }}
          </div>
          
          <!-- Titre -->
          <h2 
            class="text-xl font-bold mb-3 line-clamp-2"
            v-html="article.title.rendered"
          ></h2>
          
          <!-- Date -->
          <div class="text-gray-600 text-sm mb-3">
            {{ article.displayDate }}
          </div>
          
          <!-- Extrait -->
          <div 
            class="text-gray-700 line-clamp-3 text-sm"
            v-html="article.excerpt.rendered"
          ></div>
        </div>
      </div>
    </div>

    <!-- Pas d'articles -->
    <div v-if="!loading && !error && articles.length === 0" class="text-center py-10">
      Aucun article disponible
    </div>
  </div>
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