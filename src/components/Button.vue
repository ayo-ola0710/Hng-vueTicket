<!-- src/components/Button.vue -->
<template>
  <button :class="[baseClasses, variants[variant], className]" @click="onClick">
    <slot></slot>
  </button>
</template>

<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: "primary",
  },
  className: {
    type: String,
    default: "",
  },
  onClick: {
    type: Function,
    default: null,
  },
});

const baseClasses = "px-6 py-3 rounded-lg font-semibold transition-colors";

const variants = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  outline:
    "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
  secondary: "bg-green-600 text-white hover:bg-green-700",
};
</script>
