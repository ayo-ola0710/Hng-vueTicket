import { ref, computed, onMounted } from "vue";
import { useToast } from "vue-toastification";

const tickets = ref([]);
const loading = ref(false);

// Load tickets from localStorage on mount
onMounted(() => {
  const storedTickets = localStorage.getItem("ticketapp_tickets");
  if (storedTickets) {
    tickets.value = JSON.parse(storedTickets);
  }
});

// Save tickets to localStorage
const saveTickets = () => {
  localStorage.setItem("ticketapp_tickets", JSON.stringify(tickets.value));
};

export const useTickets = () => {
  const toast = useToast();

  const createTicket = async (ticketData) => {
    try {
      loading.value = true;
      const newTicket = {
        id: Date.now(),
        title: ticketData.title,
        description: ticketData.description,
        status: "open", // open, in-progress, resolved, closed
        priority: ticketData.priority || "medium", // low, medium, high, urgent
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        // You can add more fields like assignedTo, createdBy, etc.
      };
      tickets.value.push(newTicket);
      saveTickets();
      toast.success("Ticket created successfully!");
      return newTicket;
    } catch (error) {
      toast.error("Failed to create ticket");
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const updateTicket = async (id, updates) => {
    try {
      loading.value = true;
      const ticketIndex = tickets.value.findIndex((t) => t.id === id);
      if (ticketIndex !== -1) {
        tickets.value[ticketIndex] = {
          ...tickets.value[ticketIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        saveTickets();
        toast.success("Ticket updated successfully!");
        return tickets.value[ticketIndex];
      }
      toast.error("Ticket not found");
      return null;
    } catch (error) {
      toast.error("Failed to update ticket");
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const deleteTicket = async (id) => {
    try {
      loading.value = true;
      const ticketIndex = tickets.value.findIndex((t) => t.id === id);
      if (ticketIndex !== -1) {
        const deletedTicket = tickets.value.splice(ticketIndex, 1)[0];
        saveTickets();
        toast.success("Ticket deleted successfully!");
        return deletedTicket;
      }
      toast.error("Ticket not found");
      return null;
    } catch (error) {
      toast.error("Failed to delete ticket");
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const getTicketById = (id) => {
    return tickets.value.find((t) => t.id === id);
  };

  const getFilteredTickets = (filter) => {
    if (filter === "all") return tickets.value;
    return tickets.value.filter((ticket) => ticket.status === filter);
  };

  // Computed properties for different ticket views
  const allTickets = computed(() => tickets.value);

  const openTickets = computed(() =>
    tickets.value.filter((t) => t.status === "open")
  );

  const inProgressTickets = computed(() =>
    tickets.value.filter((t) => t.status === "in_progress")
  );

  const resolvedTickets = computed(() =>
    tickets.value.filter((t) => t.status === "resolved")
  );

  const closedTickets = computed(() =>
    tickets.value.filter((t) => t.status === "closed")
  );

  const pendingTickets = computed(() =>
    tickets.value.filter(
      (t) => t.status === "open" || t.status === "in_progress"
    )
  );

  // Stats
  const stats = computed(() => ({
    total: tickets.value.length,
    open: openTickets.value.length,
    inProgress: inProgressTickets.value.length,
    resolved: resolvedTickets.value.length,
    closed: closedTickets.value.length,
    pending: pendingTickets.value.length,
  }));

  return {
    // Data
    tickets: allTickets,
    stats,
    loading: computed(() => loading.value),

    // Methods
    createTicket,
    updateTicket,
    deleteTicket,
    getTicketById,
    getFilteredTickets,

    // Filtered views
    openTickets,
    inProgressTickets,
    resolvedTickets,
    closedTickets,
    pendingTickets,
  };
};
