// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Import de tes vues (pages)
import Home from '../views/home/indexView.vue'
import WeightLoss from '../views/weightLoss/indexView.vue'
import Diabetes from '../views/diabetes/indexView.vue'
import Hypertension from '../views/hypertension/indexView.vue'
import PregnantWoman from '../views/PregnantWoman/indexView.vue'
import Contact from '../views/contact/indexView.vue'
import Office from '../views/office/indexView.vue'
import conseilWellBeing from '../views/wellBeing/indexView.vue'
import Blog from '../views/blog/indexView.vue'
import ArticleDetail from '../views/blog/ArticleDetailView.vue'
import MakeAppointment from '../views/makeAppointment/indexView.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/weightLoss',
    name: 'WeightLoss',
    component: WeightLoss
  },
  {
    path: '/diabetes',
    name: 'Diabetes',
    component: Diabetes
  },
  {
    path: '/hypertension',
    name: 'Hypertension',
    component: Hypertension
  },
  {
    path: '/pregnantWoman',
    name: 'PregnantWoman',
    component: PregnantWoman
  },
    {
    path: '/contact',
    name: 'Contact',
    component: Contact
  },
  {
    path: '/office',
    name: 'Office',
    component: Office
  },
  {
    path: '/conseilWellBeing',
    name: 'conseilWellBeing',
    component: conseilWellBeing
  },
  {
    path: '/blog',
    name: 'Blog',
    component: Blog
  },
  {
    path: '/blog/:id',
    name: 'ArticleDetail',
    component: ArticleDetail
  },
  {
    path: '/makeAppointment',
    name: 'MakeAppointment',
    component: MakeAppointment
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
