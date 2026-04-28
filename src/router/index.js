import {createWebHistory, createRouter} from 'vue-router'
import HomeView from '../view/HomeView.vue'

import { useArticleStore } from '../store';

const AboutView = () => import('../view/AboutView.vue');
const FormView = () => import('../view/FormView.vue');
const ArticleView = () => import('../view/ArticleView.vue');

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomeView
    },
    {
        path: '/about',
        name: 'About',
        component: AboutView
    },
    {
        path: '/article/:id',
        component: ArticleView,
        props: (route) => {
            const store = useArticleStore();
            return store.articles.find((x) => x.id == route.params.id)
        }
    },
    {
        path: '/new',
        name: 'Add new Article',
        component: FormView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router