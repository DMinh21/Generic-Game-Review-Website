<script setup>
import { computed } from "vue";
import { useStore } from "vuex";
import { deleteReview } from "../services/reviewService";
import { toggleFavorite } from "../services/reviewService";

const emit = defineEmits(["deleted"]);

const props = defineProps({
    review: Object
});



const store = useStore();

const isOwner = computed(() => {
    return store.state.user && store.state.user.id === props.review.user_id;
});

async function handleDelete(){

    if(!confirm("Delete this review?"))
        return;

    const result = await deleteReview(
        props.review.review_id,
        store.state.user.id
    );

    if(result.success){
        emit("deleted");
        window.location.reload();
    }

}

async function handleFavorite() {

    if (!store.state.user) {
        return;
    }

    const result = await toggleFavorite(
        props.review.review_id,
        store.state.user.id
    );

    if (result.success) {

        props.review.favorites = result.favorites;
        props.review.favorited = result.favorited;
        
    }

}
</script>

<template>

<div class="card mb-3">

    <div class="card-body">

        <div class="d-flex justify-content-between">

            <strong>

                {{ review.username }}

            </strong>

            <span
                class="badge" :class="review.recommended ? 'bg-success' : 'bg-danger'">

                {{ review.recommended ? "Recommended" : "Not Recommended" }}

            </span>

        </div>

        <p class="mt-3">

            {{ review.review }}

        </p>

        <button class="btn" :class="review.favorited ? 'btn-danger' : 'btn-outline-danger'" @click="handleFavorite">

            ❤️ {{ review.favorites }}

        </button>

        <button v-if="isOwner" class="btn btn-danger btn-sm" @click="handleDelete">

            Delete Review

        </button>

    </div>

</div>

</template>