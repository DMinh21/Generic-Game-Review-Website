<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

import { login } from "../services/authService";

const router = useRouter();
const store = useStore();

const username = ref("");
const password = ref("");

const error = ref("");

async function handleLogin() {

    error.value = "";

    if(username.value === "" || password.value === ""){

        error.value = "Please enter your username and password.";

        return;
    }

    const result = await login(
        username.value,
        password.value
    );

    if(result.success){
         store.commit(
            "setUser",
            result.user
        );
        router.push("/");
    }
    else{
        error.value = result.message;
    }

}
</script>

<template>

    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-5">
                <div class="card shadow mt-5">
                    <div class="card-body">
                    <h2 class="mb-4 text-center"> Login </h2>
                    <div class="mb-3">

                    <label for="username" class="form-label"> Username </label>
                    <input id="username" v-model="username" class="form-control">

                    </div>

                    <div class="mb-3">

                    <label for="password" class="form-label"> Password </label>
                    <input id="password" v-model="password" type="password" class="form-control">

                    </div>

                    <div v-if="error" class="alert alert-danger"> {{ error }} </div>

                    <button class="btn btn-primary w-100" @click="handleLogin"> Login </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

</template>