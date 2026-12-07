<script setup>
import { computed } from "vue";
import { logout } from "./services/authService";
import { useRouter } from "vue-router";
import { useStore } from "vuex";


const user = computed(() => store.getters.currentUser);
const loggedIn = computed(() => store.getters.isAuthenticated);
const store = useStore();
const router = useRouter();

async function handleLogout(){
    store.commit("clearUser");
    router.push("/login");
}
</script>

<template> 

<nav class="navbar navbar-expand-lg navbar-dark bg-dark">

<div class="container">

<router-link class="navbar-brand" to="/">
GameVerse Reviews
</router-link>

<button
    class="navbar-toggler"
    type="button"
    data-bs-toggle="collapse"
    data-bs-target="#navbarNav"
    aria-controls="navbarNav"
    aria-expanded="false"
    aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>

</button>

<div class="collapse navbar-collapse" id="navbarNav">

<ul class="navbar-nav ms-auto">

<li class="nav-item">
<router-link class="nav-link" to="/">Home</router-link>
</li>

<li class="nav-item">
<router-link class="nav-link" to="/news">News</router-link>
</li>

<li class="nav-item">
<router-link class="nav-link" to="/about">About</router-link>
</li>

<li v-if="!loggedIn" class="nav-item">
    <router-link class="nav-link" to="/login">
        Login
    </router-link>
</li>

<li v-if="!loggedIn" class="nav-item">
    <router-link class="nav-link" to="/register">
        Register
    </router-link>
</li>

<li class="nav-item" v-if="loggedIn">
    <router-link class="nav-link" to="/">Welcome {{ user.username }}</router-link>
</li>

<li v-if="loggedIn" class="nav-item">
    <button class="btn btn-danger" @click="handleLogout"> Logout </button>
</li>

</ul>

</div>

</div>

</nav>

<div class="container mt-4">

<router-view/>

</div>

</template>

