<script setup>
import { ref, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import { getPopularGames, searchGames, getTags } from "../services/apiService";

const router = useRouter();

const games = ref([]);

const search = ref("");
const results = ref([]);
const showResults = ref(false);
const tags = ref([]);
const selectedTag = ref("");
let timeout;

watch([search, selectedTag], () => {

    clearTimeout(timeout);

    timeout = setTimeout(async () => {

        if (
            search.value.trim() === "" &&
            selectedTag.value === ""
        ) {

            results.value = [];
            showResults.value = false;
            return;

        }

        results.value = await searchGames(
            search.value,
            selectedTag.value
        );

        showResults.value = results.value.length > 0;

    }, 300);

});

function selectGame(game){

    search.value = "";
    results.value = [];
    showResults.value = false;

    router.push(`/game/${game.id}`);

}

function closeDropdown() {
    showResults.value = false;
}

onMounted(async () => { 
    games.value = await getPopularGames(); 
    tags.value = await getTags();
    });
</script>

<style>
.search-dropdown{

    position:absolute;

    top:100%;

    left:0;

    right:0;

    z-index:1000;

    max-height:400px;

    overflow-y:auto;

    box-shadow:0 6px 20px rgba(0,0,0,.2);

}

</style>>

<template>

<div class="container">

    <h1 class="text-center mb-4"> GameVerse Reviews </h1>

    <p class="lead text-center">
        Welcome to GameVerse Reviews!
        Get updated with the newest game releases and user reviews.
    </p>


    <div class="row justify-content-center my-5">

    <div class="col-md-6 position-relative" v-click-outside="closeDropdown">
        <label for="game-search" class="form-label visually-hidden">Search games</label>
        <input id="game-search" class="form-control form-control-lg" placeholder="Search games..." v-model="search" >

        <div v-if="showResults" class="list-group search-dropdown">
            <button v-for="game in results" :key="game.id" type="button" class="list-group-item list-group-item-action" @click="selectGame(game)">
                <div class="d-flex align-items-center">
                    <img :src="game.background_image" style="width:50px;height:50px;object-fit:cover" class="me-3 rounded" alt="Game Image">
                    <div>
                        <strong>{{ game.name }}</strong>
                        <br>
                        <small>⭐ {{ game.rating }}</small>
                    </div>
                </div>
            </button>
        </div>
    </div>

    <div class="col-md-2">
        <label for="tagFilter" class="form-label visually-hidden">Tag</label>
        <select id="tagFilter" class="form-select" v-model="selectedTag">
            <option value="">All Tags</option>
            <option v-for="tag in tags" :key="tag.id" :value="tag.slug">{{ tag.name }}</option>
        </select>
    </div>

    </div>


    <h2 class="text-center mt-5 mb-4"> Most Popular Games </h2>

    <div class="row">
        <div class="col-lg-3 col-md-6 mb-4" v-for="game in games" :key="game.id">

            <div class="card game-card" @click="$router.push(`/game/${game.id}`)">
                <img :src="game.background_image" class="card-img-top" :alt="game.name">
                <div class="overlay">
                    <h5> {{ game.name }} </h5>
                    <p> ⭐ {{ game.rating }} </p>
                </div>
            </div>
        </div>
    </div>
</div>

</template>