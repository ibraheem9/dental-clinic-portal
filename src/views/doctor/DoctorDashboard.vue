<template>
  <div>
    <div class="welcome-banner">
      <h2>مرحباً، {{ authStore.user?.name }} 👋</h2>
      <p>إليك ملخص عيادتك اليوم</p>
    </div>
    <div class="stats-grid">
      <div class="stat-card primary"><div class="stat-icon">📅</div><div class="stat-info"><h3>{{ stats.todayAppointments }}</h3><p>مواعيد اليوم</p></div></div>
      <div class="stat-card warning"><div class="stat-icon">⏳</div><div class="stat-info"><h3>{{ stats.pendingAppointments }}</h3><p>بانتظار التأكيد</p></div></div>
      <div class="stat-card success"><div class="stat-icon">✅</div><div class="stat-info"><h3>{{ stats.completedAppointments }}</h3><p>مواعيد مكتملة</p></div></div>
      <div class="stat-card info"><div class="stat-icon">👥</div><div class="stat-info"><h3>{{ stats.totalPatients }}</h3><p>إجمالي المرضى</p></div></div>
    </div>
    <div class="card" style="margin-bottom:24px;">
      <div class="card-header"><h3>⏳ مواعيد بانتظار التأكيد</h3></div>
      <div class="card-body" v-if="pendingAppointments.length === 0"><div class="empty-state"><span class="empty-icon">✅</span><h3>لا توجد مواعيد معلقة</h3></div></div>
      <div class="table-wrapper" v-else>
        <table>
          <thead><tr><th>المريض</th><th>التاريخ</th><th>الوقت</th><th>النوع</th><th>الإجراءات</th></tr></thead>
          <tbody>
            <tr v-for="apt in pendingAppointments" :key="apt.id">
              <td>{{ getPatientName(apt.patientId) }}</td><td>{{ apt.date }}</td><td>{{ apt.time }}</td><td>{{ apt.type }}</td>
              <td><div class="actions-row"><button class="btn btn-sm btn-success" @click="updateStatus(apt.id, 'confirmed')">تأكيد</button><button class="btn btn-sm btn-danger" @click="updateStatus(apt.id, 'cancelled')">رفض</button></div></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>🔔 آخر الإشعارات</h3><router-link to="/doctor/notifications" class="btn btn-sm btn-outline">عرض الكل</router-link></div>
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
import { ref, computed } from 'vue';
import { useAuthStore } from '../../stores/auth.js';
import { DoctorService, AppointmentService, PatientService, NotificationService } from '../../services/storage.js';
const authStore = useAuthStore();
const refreshKey = ref(0);
const stats = computed(() => { refreshKey.value; return DoctorService.getStatistics(authStore.user?.id); });
const pendingAppointments = computed(() => { refreshKey.value; return AppointmentService.getByDoctor(authStore.user?.id).filter((a) => a.status === 'pending').sort((a, b) => a.date.localeCompare(b.date)); });
const recentNotifications = computed(() => { refreshKey.value; return NotificationService.getByUser(authStore.user?.id).slice(0, 3); });
function getPatientName(id) { const p = PatientService.getById(id); return p ? p.name : 'غير معروف'; }
function updateStatus(aptId, status) { AppointmentService.updateStatus(aptId, status); refreshKey.value++; }
</script>
