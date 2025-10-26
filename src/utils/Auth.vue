<template>
  <div v-if="loading" class="flex justify-center items-center min-h-screen">
    <div
      class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
    ></div>
  </div>
  <router-view v-else-if="user" />
  <router-view v-else :to="{ name: 'Login' }" />
</template>

<script setup>
import { useAuth } from "../composables/useAuth.js";

const { user, loading } = useAuth();
</script>
