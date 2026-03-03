<template>
  <div>
    <div class="welcome-banner">
      <h2>مرحباً، {{ authStore.user?.name }} 👋</h2>
      <p>نتمنى لك يوماً سعيداً. إليك ملخص حسابك</p>
    </div>
    <div class="stats-grid">
      <div class="stat-card primary"><div class="stat-icon">📅</div><div class="stat-info"><h3>{{ stats.upcomingAppointments }}</h3><p>مواعيد قادمة</p></div></div>
      <div class="stat-card success"><div class="stat-icon">✅</div><div class="stat-info"><h3>{{ stats.completedAppointments }}</h3><p>مواعيد مكتملة</p></div></div>
      <div class="stat-card warning"><div class="stat-icon">📊</div><div class="stat-info"><h3>{{ stats.totalAppointments }}</h3><p>إجمالي المواعيد</p></div></div>
      <div class="stat-card danger"><div class="stat-icon">❌</div><div class="stat-info"><h3>{{ stats.cancelledAppointments }}</h3><p>مواعيد ملغية</p></div></div>
    </div>
    <div class="card" style="margin-bottom:24px;">
      <div class="card-header"><h3>📅 المواعيد القادمة</h3><router-link to="/patient/appointments" class="btn btn-sm btn-outline">عرض الكل</router-link></div>
      <div class="card-body" v-if="upcomingAppointments.length === 0"><div class="empty-state"><span class="empty-icon">📅</span><h3>لا توجد مواعيد قادمة</h3><p>يمكنك حجز موعد جديد من صفحة حجز المواعيد</p></div></div>
      <div class="table-wrapper" v-else>
        <table>
          <thead><tr><th>الطبيب</th><th>التاريخ</th><th>الوقت</th><th>النوع</th><th>الحالة</th></tr></thead>
          <tbody><tr v-for="apt in upcomingAppointments" :key="apt.id"><td>{{ getDoctorName(apt.doctorId) }}</td><td>{{ apt.date }}</td><td>{{ apt.time }}</td><td>{{ apt.type }}</td><td><span class="status-badge" :class="apt.status">{{ statusLabel(apt.status) }}</span></td></tr></tbody>
        </table>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>🔔 آخر الإشعارات</h3><router-link to="/patient/notifications" class="btn btn-sm btn-outline">عرض الكل</router-link></div>
      <div class="card-body" v-if="recentNotifications.length === 0"><div class="empty-state"><span class="empty-icon">🔔</span><h3>لا توجد إشعارات</h3></div></div>
      <div v-else>
        <div v-for="notif in recentNotifications" :key="notif.id" class="notification-item" :class="{ unread: !notif.isRead }">
          <div class="notification-icon">🔔</div>
          <div class="notification-content"><h4>{{ notif.title }}</h4><p>{{ notif.message }}</p><div class="notification-time">{{ notif.createdAt }}</div></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { useAuthStore } from '../../stores/auth.js';
import { PatientService, AppointmentService, DoctorService, NotificationService } from '../../services/storage.js';
const authStore = useAuthStore();
const stats = computed(() => PatientService.getStatistics(authStore.user?.id));
const upcomingAppointments = computed(() => {
  const today = new Date().toISOString().split('T')[0];
  return AppointmentService.getByPatient(authStore.user?.id).filter((a) => a.date >= today && a.status !== 'cancelled').sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
});
const recentNotifications = computed(() => NotificationService.getByUser(authStore.user?.id).slice(0, 3));
function getDoctorName(id) { const d = DoctorService.getById(id); return d ? d.name : 'غير معروف'; }
function statusLabel(s) { return { pending: 'بانتظار التأكيد', confirmed: 'مؤكد', completed: 'مكتمل', cancelled: 'ملغي' }[s] || s; }
</script>
