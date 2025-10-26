import { ref, computed, onMounted } from "vue";
import { useToast } from "vue-toastification";

const user = ref(null);
const loading = ref(true);

export const useAuth = () => {
  const toast = useToast();

  // Load user from localStorage on mount
  onMounted(() => {
    const storedSession = localStorage.getItem("ticketapp_session");
    if (storedSession && storedSession !== "undefined") {
      try {
        user.value = JSON.parse(storedSession);
      } catch (error) {
        console.error("Error parsing stored session:", error);
        localStorage.removeItem("ticketapp_session");
      }
    }
    loading.value = false;
  });

  const signup = async (userData) => {
    try {
      const { name, email, password } = userData;
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const existingUser = users.find((u) => u.email === email);
      if (existingUser) {
        throw new Error("User already exists");
      }
      const newUser = { id: Date.now(), name, email, password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      user.value = newUser;
      localStorage.setItem("ticketapp_session", JSON.stringify(newUser));
      toast.success("Account created successfully!");
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const login = async (credentials) => {
    try {
      const { email, password } = credentials;
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );
      if (!foundUser) {
        throw new Error("Invalid email or password");
      }
      user.value = foundUser;
      localStorage.setItem("ticketapp_session", JSON.stringify(foundUser));
      toast.success("Logged in successfully!");
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const logout = () => {
    user.value = null;
    localStorage.removeItem("ticketapp_session");
    toast.info("Logged out successfully");
  };

  const isAuthenticated = computed(() => !!user.value);

  return {
    user: computed(() => user.value),
    loading: computed(() => loading.value),
    isAuthenticated,
    signup,
    login,
    logout,
  };
};
