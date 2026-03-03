<template>
  <div>
    <div class="page-header" style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px;">
      <div><h1>🔔 الإشعارات</h1><p>جميع إشعاراتك ومستجداتك</p></div>
      <button v-if="notifications.length > 0" class="btn btn-sm btn-outline" @click="markAllRead">تحديد الكل كمقروء</button>
    </div>
    <div class="card">
      <div class="card-body" v-if="notifications.length === 0">
        <div class="empty-state"><span class="empty-icon">🔔</span><h3>لا توجد إشعارات</h3><p>ستظهر هنا الإشعارات الجديدة</p></div>
      </div>
      <div v-else>
        <div v-for="notif in notifications" :key="notif.id" class="notification-item" :class="{ unread: !notif.isRead }" @click="markRead(notif.id)" style="cursor:pointer;">
          <div class="notification-icon">{{ getNotifIcon(notif.type) }}</div>
          <div class="notification-content"><h4>{{ notif.title }}</h4><p>{{ notif.message }}</p><div class="notification-time">{{ notif.createdAt }}</div></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth.js';
import { NotificationService } from '../../services/storage.js';
const authStore = useAuthStore();
const notifications = ref(NotificationService.getByUser(authStore.user?.id));
function markRead(id) { NotificationService.markAsRead(id); notifications.value = NotificationService.getByUser(authStore.user?.id); }
function markAllRead() { NotificationService.markAllAsRead(authStore.user?.id); notifications.value = NotificationService.getByUser(authStore.user?.id); }
function getNotifIcon(type) { return { appointment_confirmed: '✅', appointment_reminder: '⏰', appointment_completed: '🎉', appointment_cancelled: '❌', new_appointment: '📅' }[type] || '🔔'; }
</script>
