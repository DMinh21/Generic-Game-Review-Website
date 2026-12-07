<script setup>
import { ref, onMounted, computed } from "vue";
import { useStore } from "vuex";
import { useRoute } from "vue-router";

import { getGame } from "../services/apiService";

import GameDetails from "../components/GameDetails.vue";
import ReviewList from "../components/ReviewList.vue";
import ReviewForm from "../components/ReviewForm.vue";

const reviewKey = ref(0);
const route = useRoute();
const store = useStore();
const loggedIn = computed(() => store.getters.isAuthenticated);
const game = ref(null);

onMounted(async () => {
    game.value = await getGame(route.params.id);
});
</script>

<template>

<div class="container my-4">

    <GameDetails
        v-if="game"
        :game="game"
    />

    <ReviewForm
    v-if="loggedIn"
    :game-id="Number(route.params.id)"
    @reviewSubmitted="reviewKey++"
    />

    <ReviewList
        :game-id="route.params.id"
        :key="reviewKey"
    />

</div>

</template>