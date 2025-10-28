<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div>
      <label for="title" class="block text-sm font-medium text-gray-700">
        Title <span class="text-red-500">*</span>
      </label>
      <input
        type="text"
        id="title"
        v-model="form.title"
        :class="[
          'mt-1 block w-full rounded-md border shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2',
          errors.title ? 'border-red-300' : 'border-gray-300',
        ]"
      />
      <p v-if="errors.title" class="mt-1 text-sm text-red-600">
        {{ errors.title[0] }}
      </p>
    </div>

    <div>
      <label for="description" class="block text-sm font-medium text-gray-700">
        Description
      </label>
      <textarea
        id="description"
        rows="4"
        v-model="form.description"
        :class="[
          'mt-1 block w-full rounded-md border shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2',
          errors.description ? 'border-red-300' : 'border-gray-300',
        ]"
        placeholder="Add a detailed description..."
      />
      <p v-if="errors.description" class="mt-1 text-sm text-red-600">
        {{ errors.description[0] }}
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label for="status" class="block text-sm font-medium text-gray-700">
          Status <span class="text-red-500">*</span>
        </label>
        <select
          id="status"
          v-model="form.status"
          :class="[
            'mt-1 block w-full rounded-md bg-white py-2 px-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm',
            errors.status ? 'border-red-300' : 'border-gray-300',
          ]"
        >
          <option
            v-for="option in statusOptions"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
        <p v-if="errors.status" class="mt-1 text-sm text-red-600">
          {{ errors.status[0] }}
        </p>
      </div>

      <div>
        <label for="priority" class="block text-sm font-medium text-gray-700">
          Priority
        </label>
        <select
          id="priority"
          v-model="form.priority"
          class="mt-1 block w-full rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
        >
          <option
            v-for="option in priorityOptions"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
      </div>
    </div>

    <div class="flex justify-end space-x-3">
      <button
        type="button"
        @click="onCancel"
        class="inline-flex justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Cancel
      </button>
      <button
        type="submit"
        :disabled="isSubmitting"
        class="inline-flex justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg
          v-if="isSubmitting"
          class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          />
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        {{
          isSubmitting
            ? props.ticket
              ? "Updating..."
              : "Creating..."
            : props.ticket
            ? "Update Ticket"
            : "Create Ticket"
        }}
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, reactive, watch } from "vue";
import { useToast } from "vue-toastification";
import { validateTicket } from "../validations/ticket.schema.js";

const props = defineProps({
  ticket: {
    type: Object,
    default: null,
  },
  onSubmit: {
    type: Function,
    required: true,
  },
  onCancel: {
    type: Function,
    required: true,
  },
});

const emit = defineEmits(["submit", "cancel"]);

const statusOptions = [
  { value: "open", label: "Open", color: "bg-green-100 text-green-800" },
  {
    value: "in_progress",
    label: "In Progress",
    color: "bg-amber-100 text-amber-800",
  },
  { value: "closed", label: "Closed", color: "bg-gray-100 text-gray-800" },
];

const priorityOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const form = reactive({
  title: "",
  description: "",
  status: "open",
  priority: "medium",
});

const errors = ref({});
const isSubmitting = ref(false);
const toast = useToast();

// Watch for prop changes to update form
watch(
  () => props.ticket,
  (newTicket) => {
    if (newTicket) {
      form.title = newTicket.title || "";
      form.description = newTicket.description || "";
      form.status = newTicket.status || "open";
      form.priority = newTicket.priority || "medium";
    } else {
      form.title = "";
      form.description = "";
      form.status = "open";
      form.priority = "medium";
    }
    errors.value = {};
  },
  { immediate: true }
);

const handleSubmit = async () => {
  errors.value = {};

  // Validate form
  const validation = validateTicket(form);
  if (!validation.success) {
    errors.value = validation.error.flatten().fieldErrors;
    return;
  }

  isSubmitting.value = true;
  try {
    await props.onSubmit({ ...form });
  } catch (error) {
    const errorMessage =
      error?.response?.data?.message ||
      error.message ||
      "An error occurred. Please try again.";
    toast.error(errorMessage);
  } finally {
    isSubmitting.value = false;
  }
};
</script>
