import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { AuthService } from '../services/storage.js';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(AuthService.getCurrentUser());
  const isAuthenticated = computed(() => !!user.value);
  const isDoctor = computed(() => user.value?.role === 'doctor');
  const isPatient = computed(() => user.value?.role === 'patient');

  function login(email, password) {
    const result = AuthService.login(email, password);
    if (result.success) {
      user.value = result.user;
    }
    return result;
  }

  function logout() {
    AuthService.logout();
    user.value = null;
  }

  function register(userData) {
    const result = AuthService.register(userData);
    if (result.success) {
      user.value = result.user;
    }
    return result;
  }

  function updateProfile(updates) {
    if (!user.value) return { success: false };
    const result = AuthService.updateProfile(user.value.id, updates);
    if (result.success) {
      user.value = result.user;
    }
    return result;
  }

  function refreshUser() {
    user.value = AuthService.getCurrentUser();
  }

  return {
    user,
    isAuthenticated,
    isDoctor,
    isPatient,
    login,
    logout,
    register,
    updateProfile,
    refreshUser,
  };
});
