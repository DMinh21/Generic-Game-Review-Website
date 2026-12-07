<script setup>

import { ref, computed } from 'vue'
import news from '../data/news.json'

const search = ref("")
const currentPage = ref(1)
const perPage = 5
const filteredNews = computed(()=>
news.filter(item=>(item.title + item.content + item.category + item.date).toLowerCase().includes(search.value.toLowerCase()))
)

const totalPages = computed(()=> Math.ceil(filteredNews.value.length/perPage)
)

const displayedNews = computed(()=>{ const start=(currentPage.value-1)*perPage
return filteredNews.value.slice(start,start+perPage)
})

</script>

<template>
<div>
    <h2>Gaming News</h2>

    <label for="news-search" class="form-label visually-hidden"> Search games </label>

    <input id="news-search" v-model="search" class="form-control mb-3" placeholder="Search...">

    <div v-for="item in displayedNews" :key="item.id" class="card mb-3">

        <div class="card-body">
            <h5>{{ item.title }}</h5>
            <p><strong>Date:</strong> {{ item.date }}</p>
            <p><strong>Category:</strong> {{ item.category }}</p>
            <p>{{ item.content }}</p>
        </div>
    </div>

    <div class="text-center">

    <button class="btn btn-primary me-2" @click="currentPage--" :disabled="currentPage==1"> Previous </button>
    {{ currentPage }} / {{ totalPages }}
    <button class="btn btn-primary ms-2" @click="currentPage++" :disabled="currentPage==totalPages"> Next </button>
    </div>
</div>
</template>