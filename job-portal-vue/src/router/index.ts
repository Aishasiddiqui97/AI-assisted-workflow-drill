import { createRouter, createWebHistory } from 'vue-router'
import JobList from '../pages/JobList.vue'
import JobDetail from '../pages/JobDetail.vue'
import ApplyJob from '../pages/ApplyJob.vue'
import PostJob from '../pages/PostJob.vue'
import NotFound from '../pages/NotFound.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'JobList', component: JobList },
    { path: '/jobs/:id', name: 'JobDetail', component: JobDetail },
    { path: '/jobs/:id/apply', name: 'ApplyJob', component: ApplyJob },
    { path: '/post-job', name: 'PostJob', component: PostJob },
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
  ],
})

export default router
