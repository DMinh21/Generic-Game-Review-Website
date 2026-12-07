<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

import { register } from "../services/authService";

const router = useRouter();

const username = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

const error = ref("");
const success = ref("");

async function handleRegister() {

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    error.value = "";
    success.value = "";

    if (
        username.value === "" ||
        email.value === "" ||
        password.value === "" ||
        confirmPassword.value === ""
    ) {
        error.value = "Please fill in all fields.";
        return;
    }

    if (!emailRegex.test(email.value)) {
    error.value = "Please enter a valid email address.";
    return;
    }

    if (password.value.length < 8) {
        error.value = "Password must be at least 8 characters long.";
        return;
    }

    if (password.value !== confirmPassword.value) {
        error.value = "Passwords do not match.";
        return;
    }

    const result = await register({
        username: username.value,
        email: email.value,
        password: password.value
    });

    if (result.success) {

        success.value = result.message;

        setTimeout(() => {
            router.push("/login");
        }, 1500);

    } else {
        error.value = result.message;
    }

}
</script>

<template>
<div class="container mt-5">

    <div class="row justify-content-center">

        <div class="col-md-6">

            <div class="card shadow">

                <div class="card-body">

                    <form @submit.prevent="handleRegister">

                    <h2 class="mb-4 text-center">
                        Register
                    </h2>

                    <div class="mb-3">
                        <label for="username" class="form-label"> Username </label>
                        <input id="username" class="form-control" v-model="username">
                    </div>

                    <div class="mb-3">
                        <label for="email" class="form-label"> Email </label>
                        <input id="email" class="form-control" type="email" v-model="email">
                    </div>

                    <div class="mb-3">
                        <label for="password" class="form-label"> Password </label>
                        <input id="password" class="form-control" type="password" v-model="password">
                    </div>

                    <div class="mb-3">
                        <label for="confirmPassword" class="form-label"> Confirm Password </label>
                        <input id="confirmPassword" class="form-control" type="password" v-model="confirmPassword" >
                    </div>

                    <div class="alert alert-danger" v-if="error"> {{ error }} </div>
                    <div class="alert alert-success" v-if="success"> {{ success }} </div>

                    <button class="btn btn-primary w-100" type="submit"> Register </button>

                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
</template>