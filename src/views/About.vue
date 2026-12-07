<script setup>

import { ref, computed } from 'vue'

const first = ref("")
const last = ref("")
const image = ref("ocean")

const fullName = computed(() => {

if(first.value=="" && last.value=="")
return ""

return `${first.value} ${last.value}`

})

</script>

<template>

    <div>
        <h2 v-if="fullName"> Welcome {{fullName}}! </h2>
        <h2 v-else> Welcome! </h2>
        <p>What is your name?</p>

        <div class="mb-2">
        <label for="first-name" class="form-label"> First Name </label>
        <input id="first-name" v-model="first" class="form-control">
        </div>

        <div class="mb-3">
        <label for="last-name" class="form-label"> Last Name </label>
        <input id="last-name" v-model="last" class="form-control">
        </div>

        
        <div>
        <label for="ocean" class="form-label visually-hidden"> Select Ocean </label>
        <input id="ocean" type="radio" value="ocean" v-model="image"> Ocean </input>
        <label for="mountain" class="form-label visually-hidden"> Select Mountain </label>
        <input id="mountain" type="radio" value="mountain" v-model="image" class="ms-3"> Mountain </input>
        </div>

        <img
        v-if="image=='ocean'"
        src="/ocean.jpg"
        class="img-fluid mt-3"
        alt="Ocean">

        <img
        v-else
        src="/mountain.jpg"
        class="img-fluid mt-3"
        alt="Mountain">

    </div>

</template>