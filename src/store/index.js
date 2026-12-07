import { createStore } from "vuex";

export default createStore({

    state: {
        user: JSON.parse(localStorage.getItem("user")) || null
    },

    mutations: {

        setUser(state, user) {

            state.user = user;

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

        },

        clearUser(state) {

            state.user = null;

            localStorage.removeItem("user");

        }

    },

    getters: {

        isAuthenticated(state) {

            return state.user !== null;

        },

        currentUser(state) {

            return state.user;

        }

    }

});