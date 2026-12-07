<script setup>
import { ref, onMounted, watch} from "vue";
import { useStore } from "vuex";

import ReviewCard from "./ReviewCard.vue";
import { getReviews } from "../services/reviewService";

const store = useStore();

const props = defineProps({
    gameId: {
        type: String,
        required: true
    }
});

const reviews = ref([]);
const loading = ref(true);

//stage3
const pageSize = 5;
const loadingMore = ref(false);
const hasMore = ref(false);
const sentinel = ref(null);
let observer;


async function loadReviews() {

    loading.value = true;
    //stage3 (limit and offset)
    const result = await getReviews(props.gameId, {limit: pageSize, offset: 0});

    if(result.success){
        reviews.value = result.reviews;
        //stage3
        hasMore.value = result.hasMore;
    }

    loading.value = false;
}


//stage3
async function loadMoreReviews() {
    if (loadingMore.value || !hasMore.value) return;
    loadingMore.value = true;

    //delay to simulate network latency 
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    await delay(500); 

    const result = await getReviews(props.gameId, {
        limit: pageSize,
        offset: reviews.value.length
    });
    if (result.success) {
        reviews.value.push(...result.reviews);
        hasMore.value = result.hasMore;
    }
    loadingMore.value = false;        
}


// onMounted(loadReviews);
//stage 3
onMounted(async () => {
    await loadReviews();

    observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            loadMoreReviews();
        }
    });

    if (sentinel.value) {
        observer.observe(sentinel.value);
    }
});

// Reload reviews if user navigates directly to another game
watch(() => props.gameId, loadReviews);
</script>

<template>

<h2 class="mb-4">
    Community Reviews
</h2>

<div v-if="loading" class="text-center">
    Loading reviews...
</div>

<div v-else-if="reviews.length === 0" class="alert alert-secondary">
    No reviews have been written for this game yet.
</div>

<ReviewCard v-else v-for="review in reviews" :key="review.review_id" :review="review" />

    <!-- stage3 -->
    <div ref="sentinel" class="text-center py-3">
        <span v-if="loadingMore" class="text-muted">Loading more reviews...</span>
    </div>

</template>