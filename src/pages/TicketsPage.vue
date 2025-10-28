<template>
  <div class="min-h-screen bg-gray-50 py-0 px-0">
    <header class="bg-white shadow w-full">
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-3"
      >
        <div class="flex items-center">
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
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-700">
            Welcome, {{ user?.name || "User" }}!
          </span>
          <router-link
            to="/user/dashboard"
            class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Dashboard
          </router-link>
          <button
            @click="handleLogout"
            class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Logout
          </button>
        </div>
      </div>
    </header>

    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div
        class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8"
      >
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Ticket Management</h1>
          <p class="mt-1 text-sm text-gray-500">
            Manage all your support tickets in one place
          </p>
        </div>
        <button
          @click="openCreateForm"
          class="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg
            class="-ml-1 mr-2 h-5 w-5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
              clip-rule="evenodd"
            />
          </svg>
          New Ticket
        </button>
      </div>

      <div class="mb-6">
        <label
          for="status-filter"
          class="block text-sm font-medium text-gray-700 mb-1"
        >
          Filter by status:
        </label>
        <select
          id="status-filter"
          v-model="filter"
          class="mt-1 block w-full md:w-70 border pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
        >
          <option value="all">All Tickets</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <!-- Modal for Create/Edit Form -->
      <div
        v-if="isFormOpen"
        class="fixed inset-0 bg-gray-500/50 flex items-center justify-center p-4 z-50"
      >
        <div
          class="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <h2 class="text-xl font-semibold mb-4">
            {{ editingTicket ? "Edit Ticket" : "Create New Ticket" }}
          </h2>
          <TicketForm
            :ticket="editingTicket"
            :on-submit="editingTicket ? handleUpdateTicket : handleCreateTicket"
            :on-cancel="closeForm"
          />
        </div>
      </div>

      <div v-if="loading" class="flex justify-center items-center min-h-screen">
        <div
          class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
        ></div>
      </div>

      <template v-else>
        <div
          v-if="filteredTickets.length > 0"
          class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <TicketCard
            v-for="ticket in filteredTickets"
            :key="ticket.id"
            :ticket="ticket"
            :on-edit="handleEditClick"
            :on-delete="handleDeleteTicket"
          />
        </div>

        <div v-else class="text-center py-12 bg-white rounded-lg shadow">
          <svg
            class="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">No tickets</h3>
          <p class="mt-1 text-sm text-gray-500">
            {{
              filter === "all"
                ? "Get started by creating a new ticket."
                : `No ${filter.replace("_", " ")} tickets found.`
            }}
          </p>
          <div class="mt-6">
            <button
              @click="openCreateForm"
              class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <svg
                class="-ml-1 mr-2 h-5 w-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clip-rule="evenodd"
                />
              </svg>
              New Ticket
            </button>
          </div>
        </div>
      </template>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../composables/useAuth.js";
import { useTickets } from "../composables/useTickets.js";
import TicketForm from "../components/TicketForm.vue";
import TicketCard from "../components/TicketCard.vue";
import Footer from "../components/Footer.vue";

const router = useRouter();
const { user, logout: authLogout } = useAuth();
const { loading, tickets, createTicket, updateTicket, deleteTicket } =
  useTickets();

const filter = ref("all");
const isFormOpen = ref(false);
const editingTicket = ref(null);

const filteredTickets = computed(() => {
  if (filter.value === "all") return tickets.value;
  return tickets.value.filter((ticket) => ticket.status === filter.value);
});

const handleCreateTicket = async (ticketData) => {
  await createTicket(ticketData);
  closeForm();
};

const handleUpdateTicket = async (ticketData) => {
  const updatedTicket = { ...editingTicket.value, ...ticketData };
  await updateTicket(updatedTicket.id, updatedTicket);
  closeForm();
};

const handleDeleteTicket = async (ticketId) => {
  await deleteTicket(ticketId);
};

const handleEditClick = (ticket) => {
  editingTicket.value = ticket;
  isFormOpen.value = true;
};

const openCreateForm = () => {
  editingTicket.value = null;
  isFormOpen.value = true;
};

const closeForm = () => {
  isFormOpen.value = false;
  editingTicket.value = null;
};

const handleLogout = () => {
  authLogout();
  router.push("/");
};
</script>
