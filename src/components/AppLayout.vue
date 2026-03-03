<template>
  <div class="app-layout">
    <div class="sidebar-overlay" :class="{ show: sidebarOpen }" @click="sidebarOpen = false"></div>
    <button class="mobile-menu-toggle" @click="sidebarOpen = !sidebarOpen">
      {{ sidebarOpen ? '✕' : '☰' }}
    </button>
    <aside class="sidebar" :class="{ open: sidebarOpen }">
      <div class="sidebar-header">
        <span class="logo-icon">🦷</span>
        <h2>عيادة الأسنان</h2>
        <span class="role-badge">{{ isDoctor ? 'لوحة تحكم الطبيب' : 'لوحة تحكم المريض' }}</span>
      </div>
      <nav class="sidebar-nav">
        <router-link v-for="item in navItems" :key="item.to" :to="item.to" class="nav-item" :class="{ active: $route.path === item.to }" @click="sidebarOpen = false">
          <span class="nav-icon">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
          <span v-if="item.badge && item.badge > 0" class="badge">{{ item.badge }}</span>
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <button class="logout-btn" @click="handleLogout">
          <span class="nav-icon">🚪</span>
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth.js';
import { NotificationService } from '../services/storage.js';

const router = useRouter();
const authStore = useAuthStore();
const sidebarOpen = ref(false);
const isDoctor = computed(() => authStore.user?.role === 'doctor');
const unreadCount = computed(() => authStore.user ? NotificationService.getUnreadCount(authStore.user.id) : 0);

const patientNav = computed(() => [
  { icon: '📊', label: 'الرئيسية', to: '/patient/dashboard' },
  { icon: '📅', label: 'مواعيدي', to: '/patient/appointments' },
  { icon: '➕', label: 'حجز موعد', to: '/patient/book-appointment' },
  { icon: '👨‍⚕️', label: 'الأطباء', to: '/patient/doctors' },
  { icon: '📋', label: 'السجل الطبي', to: '/patient/medical-records' },
  { icon: '🔔', label: 'الإشعارات', to: '/patient/notifications', badge: unreadCount.value },
  { icon: '👤', label: 'ملفي الشخصي', to: '/patient/profile' },
]);

const doctorNav = computed(() => [
  { icon: '📊', label: 'الرئيسية', to: '/doctor/dashboard' },
  { icon: '📅', label: 'المواعيد', to: '/doctor/appointments' },
  { icon: '👥', label: 'المرضى', to: '/doctor/patients' },
  { icon: '🕐', label: 'جدول العمل', to: '/doctor/schedule' },
  { icon: '🔔', label: 'الإشعارات', to: '/doctor/notifications', badge: unreadCount.value },
  { icon: '👤', label: 'ملفي الشخصي', to: '/doctor/profile' },
]);

const navItems = computed(() => isDoctor.value ? doctorNav.value : patientNav.value);

function handleLogout() {
  authStore.logout();
  router.push('/login');
}
</script>
