import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import MemberList from '../views/MemberList.vue'

const routes = [
  {path:'/',redirect:'/login'},
  {path:'/login',component:Login},
  {path:'/member',component:MemberList}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})
export default router