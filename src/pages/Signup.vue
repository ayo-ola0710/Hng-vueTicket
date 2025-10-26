<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8"
  >
    <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-lg">
      <button
        @click="goBack"
        class="flex items-center text-gray-600 hover:text-gray-900 mb-4 border px-6 py-1 hover:scale-105 rounded-md cursor-pointer"
      >
        Back
      </button>
      <div class="flex items-center justify-center h-10">
        <div class="shrink-0 flex items-center">
          <svg
            class="h-8 w-8 text-blue-600"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span class="ml-2 text-xl font-bold text-gray-900"> TicketDash </span>
        </div>
      </div>
      <div>
        <h2 class="text-center text-3xl font-extrabold text-gray-900">
          Welcome
        </h2>
        <h2 class="text-center text-gray-400">
          Create a new account to get started
        </h2>
      </div>

      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <div class="rounded-md space-y-4">
          <div>
            <label for="name" class="sr-only"> Full Name </label>
            <input
              id="name"
              type="text"
              v-model="form.name"
              :class="[
                'appearance-none rounded-lg relative block w-full px-3 py-3 border placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm',
                errors.name ? 'border-red-300' : 'border-gray-300',
              ]"
              placeholder="Full Name"
            />
            <p v-if="errors.name" class="mt-1 text-sm text-red-600">
              {{ errors.name[0] }}
            </p>
          </div>

          <div>
            <label for="email" class="sr-only"> Email address </label>
            <input
              id="email"
              type="email"
              v-model="form.email"
              :class="[
                'appearance-none rounded-lg relative block w-full px-3 py-3 border placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm',
                errors.email ? 'border-red-300' : 'border-gray-300',
              ]"
              placeholder="Email address"
            />
            <p v-if="errors.email" class="mt-1 text-sm text-red-600">
              {{ errors.email[0] }}
            </p>
          </div>

          <div>
            <label for="password" class="sr-only"> Password </label>
            <input
              id="password"
              type="password"
              v-model="form.password"
              :class="[
                'appearance-none rounded-lg relative block w-full px-3 py-3 border placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm',
                errors.password ? 'border-red-300' : 'border-gray-300',
              ]"
              placeholder="Password"
            />
            <p v-if="errors.password" class="mt-1 text-sm text-red-600">
              {{ errors.password[0] }}
            </p>
          </div>

          <div>
            <label for="confirmPassword" class="sr-only">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              v-model="form.confirmPassword"
              :class="[
                'appearance-none rounded-lg relative block w-full px-3 py-3 border placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm',
                errors.confirmPassword ? 'border-red-300' : 'border-gray-300',
              ]"
              placeholder="Confirm Password"
            />
            <p v-if="errors.confirmPassword" class="mt-1 text-sm text-red-600">
              {{ errors.confirmPassword[0] }}
            </p>
          </div>
        </div>

        <div>
          <button
            type="submit"
            :disabled="isSubmitting"
            class="group relative w-full flex justify-center py-3 px-4 text-sm font-medium rounded-md text-white bg-blue-600 hover:scale-105 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ isSubmitting ? "Creating account..." : "Sign up" }}
          </button>
        </div>
        <p class="mt-2 text-center text-sm text-gray-600">
          Already have an account?
          <router-link
            to="/auth/login"
            class="font-medium text-blue-600 hover:text-blue-500"
          >
            Sign in
          </router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../composables/useAuth.js";
import { validateSignup } from "../validations/auth.schema.js";

const router = useRouter();
const { signup } = useAuth();

const form = reactive({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const errors = ref({});
const isSubmitting = ref(false);

const goBack = () => {
  router.push("/");
};

const handleSubmit = async () => {
  errors.value = {};

  // Validate form
  const validation = validateSignup(form);
  if (!validation.success) {
    errors.value = validation.error.flatten().fieldErrors;
    return;
  }

  isSubmitting.value = true;
  try {
    await signup({
      name: form.name,
      email: form.email,
      password: form.password,
    });
    router.push("/user/dashboard");
  } catch (error) {
  } finally {
    isSubmitting.value = false;
  }
};
</script>
