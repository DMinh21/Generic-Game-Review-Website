import { createRouter, createWebHashHistory } from 'vue-router'

import Home from '../views/Home.vue'
import News from '../views/News.vue'
import About from '../views/About.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import GameEntry from '../views/GameEntry.vue'

const routes = [
    {
        path: '/',
        component: Home
    },
    {
        path: '/news',
        component: News
    },
    {
        path: '/about',
        component: About
    },
    {
        path: '/login',
        component: Login
    },
    {
        path: '/register',
        component: Register
    },
    {
        path: '/game/:id',
        component: GameEntry
    }
]

export default createRouter({
    history: createWebHashHistory(),
    routes
})