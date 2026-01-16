<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getPosts } from '../../api/wordpressApi'

const router = useRouter()

// Données réactives
const articles = ref<any[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

// Fonction de récupération
const fetchArticles = async () => {
  try {
    const data = await getPosts()

    console.log('Données reçues:', data)
    // filtrer les articles au titre non vide
    const filteredData = data.filter((post: any) => post.title.rendered.trim() !== '')

    // Reformater les données
    articles.value = filteredData.map((post: any) => ({
      id: post.id,
      category: post._embedded?.['wp:term']?.[0]?.[0]?.name || 'Non classé',
      categoryBg: getCategoryColor(post._embedded?.['wp:term']?.[0]?.[0]?.name),
      title: post.title.rendered.replace(/&#8217;/g, "'").replace(/&amp;/g, "&"),
      image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/default-image.webp',
      link: post.link // 🔗 lien direct de l’article
    }))
  } catch (err: any) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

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

// ✅ Fonction pour rediriger vers la page de détails
const openArticle = (id: number) => {
  router.push(`/blog/${id}`)
}

// ✅ Redirection vers la page Blog
const goToBlog = () => {
  router.push('/blog')
}

// Charger au montage
onMounted(fetchArticles)
</script>

<template>
  <div>
    <!-- Titre -->
    <div class="text-[#191A2E] font-extrabold text-4xl text-center mb-5 font-new-kansas">
      {{ $t("articleNutrition") }}
    </div>

    <!-- Loading / Erreur -->
    <div v-if="loading" class="text-center py-10">Chargement des articles...</div>
    <div v-else-if="error" class="text-center text-red-500">{{ error }}</div>

    <!-- Grille d’articles -->
    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:mt-10 px-6 lg:px-28"
    >
      <div
        v-for="article in articles.slice(0, 4)"
        :key="article.id"
        @click="openArticle(article.id)"
        class="bg-white border-[#D1E4FF] border rounded-4xl flex flex-col h-full cursor-pointer hover:shadow-xl transition hover:-translate-y-1"
      >
        <!-- Contenu texte -->
        <div class="p-7 flex-grow flex flex-col justify-between min-h-[180px]">
          <div>
            <div
              class="px-4 py-1 rounded-full inline-block text-sm font-medium"
              :class="article.categoryBg"
            >
              {{ article.category }}
            </div>
            <div class="text-xl 2xl:text-3xl font-bold mt-2 leading-tight">
              {{ article.title }}
            </div>
          </div>
        </div>

        <!-- Image -->
        <div class="overflow-hidden rounded-b-4xl">
          <img
            :src="article.image"
            class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            :alt="article.title"
          />
        </div>
      </div>
    </div>

    <!-- Bouton "Afficher plus" -->
    <div class="w-full flex justify-center mt-10 mb-20">
      <div
        @click="goToBlog"
        class="bg-[#1B712A] py-3 rounded-full cursor-pointer flex items-center justify-center gap-3 text-white sm:text-lg 2xl:text-2xl font-extrabold shadow-md hover:bg-[#14581f] transition md:max-w-fit px-6"
      >
        {{ $t("showMeMore") }}
      </div>
    </div>
  </div>
</template>
