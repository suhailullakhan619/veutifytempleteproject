
import LandingView from '@/views/LandingView.vue'
import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  {
    path: '/',
    name: 'home',
   component:LandingView
  },
  {
    path:'/dashboard',
    name:'dashboard',
    component:()=>import('@/views/DashboardView.vue'),
    children:[
      {path:'CRM',component:()=>import('@/views/CrmView.vue')
      },
      {path:'Logistics',component:()=>import('@/views/LogisticView.vue')
      },
      {
        path:'Ecom',component:()=>import('@/views/EcomView.vue')
      }
    ]
  },
  {
    path:'/account',
    name:'account',
    component:()=>import('@/views/AccountView.vue')
  },
  {
    path:'/about',
    name:'about',
    component:()=>import('@/views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
