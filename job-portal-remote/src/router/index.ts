import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import JobDetail from '../pages/JobDetail.vue'
import PostJob from '../pages/PostJob.vue'
import NotFound from '../pages/NotFound.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Home', component: HomePage },
    { path: '/jobs/:id', name: 'JobDetail', component: JobDetail },
    { path: '/post-job', name: 'PostJob', component: PostJob },
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
  ],
})

export default router
