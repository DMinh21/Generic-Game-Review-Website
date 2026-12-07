<script setup>
import { ref } from "vue";
import { useStore } from "vuex";
import { submitReview } from "../services/reviewService";

const props = defineProps({
    gameId: {
        type: Number,
        required: true
    }
});

const emit = defineEmits(["reviewSubmitted"]);

const store = useStore();

const recommended = ref(true);
const review = ref("");

const error = ref("");
const success = ref("");

async function handleSubmit() {

    error.value = "";
    success.value = "";

    if (review.value.trim() === "") {
        error.value = "Please write a review.";
        return;
    }

    const result = await submitReview({
        user_id: store.state.user.id,
        game_id: props.gameId,
        recommended: recommended.value,
        review: review.value
    });

    if(result.success){
        success.value = "Review submitted.";
        emit("reviewSubmitted");
        review.value = "";
        recommended.value = true;
    }
    else{

        error.value = result.message;

    }

}
</script>

<template>

<div class="card shadow mb-4">

    <div class="card-body">

        <h3 class="mb-4">
            Write a Review
        </h3>

        <div class="mb-3">

            <label class="form-label">
                Would you recommend this game?
            </label>

            <fieldset>
            <legend class="visually-hidden"> Would you recommend this game? </legend>
            <div class="form-check">
                <input id="recommended-yes" class="form-check-input" type="radio" value="true" v-model="recommended" :checked="recommended">
                <label class="form-check-label" for="recommended-yes"> 👍 Recommended </label>
                </input>
            </div>

            <div class="form-check">
                <input id="recommended-no" class="form-check-input" type="radio" :value="false" v-model="recommended">
                <label class="form-check-label" for="recommended-no"> 👎 Not Recommended </label>
                </input>
            </div>
            </fieldset>

        </div>
        

        <div class="mb-3">
            <label class="form-label" for="text-area"> Review </label>
            <textarea id="text-area" class="form-control" rows="6" maxlength="1000" v-model="review"></textarea>
            <small class="text-muted"> {{ review.length }}/1000 </small>
        </div>

        <div class="alert alert-danger" v-if="error"> {{ error }} </div>

        <div class="alert alert-success" v-if="success"> {{ success }} </div>

        <button class="btn btn-primary" @click="handleSubmit"> Submit Review </button>

    </div>

</div>

</template>