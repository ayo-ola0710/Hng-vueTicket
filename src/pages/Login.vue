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
      <div class="flex items-center justify-center h-16">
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
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Sign in to your account
        </h2>
      </div>

      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <div class="rounded-md space-y-4">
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
        </div>

        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              v-model="form.rememberMe"
              class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label for="remember-me" class="ml-2 block text-sm text-gray-900">
              Remember me
            </label>
          </div>

          <div class="text-sm">
            <a href="#" class="font-medium text-blue-600 hover:text-blue-500">
              Forgot your password?
            </a>
          </div>
        </div>

        <div>
          <button
            type="submit"
            :disabled="isSubmitting"
            class="group relative w-full flex justify-center py-3 px-4 text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
          >
            {{ isSubmitting ? "Signing in..." : "Sign in" }}
          </button>
        </div>
        <p class="mt-2 text-center text-sm text-gray-600">
          Don't have an account?
          <router-link
            to="/auth/signup"
            class="font-medium text-blue-600 hover:text-blue-500"
          >
            Sign up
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
import { validateLogin } from "../validations/auth.schema.js";

const router = useRouter();
const { login } = useAuth();

const form = reactive({
  email: "",
  password: "",
  rememberMe: false,
});

const errors = ref({});
const isSubmitting = ref(false);

const goBack = () => {
  router.push("/");
};

const handleSubmit = async () => {
  errors.value = {};

  // Validate form
  const validation = validateLogin(form);
  if (!validation.success) {
    errors.value = validation.error.flatten().fieldErrors;
    return;
  }

  isSubmitting.value = true;
  try {
    await login({ email: form.email, password: form.password });
    router.push("/user/dashboard");
  } catch (error) {
  } finally {
    isSubmitting.value = false;
  }
};
</script>
