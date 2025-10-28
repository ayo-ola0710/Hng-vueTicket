<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow">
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
            to="/user/tickets"
            class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Tickets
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

    <main class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-2xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div
          v-for="stat in stats"
          :key="stat.name"
          class="bg-white overflow-hidden shadow rounded-lg"
        >
          <div class="px-4 py-5 sm:p-6">
            <div class="flex items-center">
              <div class="shrink-0 bg-blue-500 rounded-md p-3">
                <svg
                  class="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">
                    {{ stat.name }}
                  </dt>
                  <dd class="flex items-baseline">
                    <div class="text-2xl font-semibold text-gray-900">
                      {{ stat.value }}
                    </div>
                    <div
                      :class="[
                        'ml-2 flex items-baseline text-sm font-semibold',
                        stat.changeType === 'increase'
                          ? 'text-green-600'
                          : 'text-red-600',
                      ]"
                    >
                      <svg
                        v-if="stat.changeType === 'increase'"
                        class="self-center shrink-0 h-5 w-5 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      <svg
                        v-else
                        class="self-center shrink-0 h-5 w-5 text-red-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      <span class="sr-only">
                        {{
                          stat.changeType === "increase"
                            ? "Increased"
                            : "Decreased"
                        }}
                        by
                      </span>
                      {{ stat.change }}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white shadow overflow-hidden sm:rounded-lg">
        <div
          class="px-4 py-5 sm:px-6 flex justify-between items-center border-b border-gray-200"
        >
          <h2 class="text-lg leading-6 font-medium text-gray-900">
            Recent Activity
          </h2>
          <router-link
            to="/user/tickets"
            class="text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            View all
          </router-link>
        </div>
        <div class="bg-white overflow-hidden">
          <ul class="divide-y divide-gray-200">
            <li
              v-for="ticket in recentTickets"
              :key="ticket.id"
              class="px-6 py-4"
            >
              <div class="flex items-center">
                <div
                  class="shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center"
                >
                  <svg
                    class="h-6 w-6 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      :d="getActivityIcon(ticket.status)"
                    />
                  </svg>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-900">
                    Ticket #{{ String(ticket.id).slice(-4) }}
                    {{ getActivityText(ticket.status) }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ formatDate(ticket.createdAt) }}
                  </p>
                </div>
              </div>
            </li>
            <li
              v-if="tickets.length === 0"
              class="px-6 py-4 text-center text-gray-500"
            >
              No recent activity
            </li>
          </ul>
        </div>
      </div>
      <Footer />
    </main>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../composables/useAuth.js";
import { useTickets } from "../composables/useTickets.js";
import Footer from "../components/Footer.vue";

const router = useRouter();
const { user, logout: authLogout } = useAuth();
const { tickets } = useTickets();

const stats = computed(() => {
  const totalTickets = tickets.value.length;
  const openTickets = tickets.value.filter((t) => t.status === "open").length;
  const resolvedTickets = tickets.value.filter(
    (t) => t.status === "closed"
  ).length;
  const avgResolutionTime = resolvedTickets > 0 ? "2.5h" : "N/A";

  return [
    {
      name: "Total Tickets",
      value: totalTickets.toString(),
      change: "+0%",
      changeType: "increase",
    },
    {
      name: "Open Tickets",
      value: openTickets.toString(),
      change: "+0%",
      changeType: "increase",
    },
    {
      name: "Resolved Tickets",
      value: resolvedTickets.toString(),
      change: "+0%",
      changeType: "increase",
    },
    {
      name: "Avg. Resolution Time",
      value: avgResolutionTime,
      change: "0h",
      changeType: "neutral",
    },
  ];
});

const recentTickets = computed(() => tickets.value.slice(0, 5));

const handleLogout = () => {
  authLogout();
  router.push("/");
};

const getActivityIcon = (status) => {
  if (status === "closed") {
    return "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z";
  } else if (status === "in_progress") {
    return "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z";
  } else {
    return "M12 6v6m0 0v6m0-6h6m-6 0H6";
  }
};

const getActivityText = (status) => {
  if (status === "closed") {
    return "has been resolved";
  } else if (status === "in_progress") {
    return "is in progress";
  } else {
    return "has been created";
  }
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString();
};
</script>
