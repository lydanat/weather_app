import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue';
import About from '@/pages/About.vue';
import NotFoundView from '@/pages/NotFoundView.vue';
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home
        },
        {
            path: '/about',
            name: 'about',
            component: About,
        },
        {
            path: '/:catchAll(.*)',
            name: 'not-found',
            component: NotFoundView,
        }
    ]
});

export default router;