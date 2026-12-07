<script setup>
defineProps({
    game: Object
});
</script>

<style>
.hero-image{

    height:450px;

    object-fit:cover;
}</style>

<template>

<div class="card mb-5 shadow">

    <img :src="game.background_image" class="card-img-top hero-image"  alt="Game Image" >

    <div class="card-body">

        <h1> {{ game.name }} </h1>

        <p> ⭐ {{ game.rating }}
            •
            Released:
            {{ game.released }}
        </p>

        <p>
            <span v-for="genre in game.genres" :key="genre.id" class="badge bg-primary me-2">
                {{ genre.name }}
            </span>
        </p>

        <p v-html="game.description"></p>

    </div>

</div>

</template>