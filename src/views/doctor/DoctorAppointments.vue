<template>
  <div>
    <div class="page-header"><h1>📅 إدارة المواعيد</h1><p>عرض وإدارة جميع مواعيدك</p></div>
    <div class="filter-tabs">
      <button class="filter-tab" :class="{ active: activeFilter === 'all' }" @click="activeFilter = 'all'">الكل</button>
      <button class="filter-tab" :class="{ active: activeFilter === 'pending' }" @click="activeFilter = 'pending'">بانتظار التأكيد</button>
      <button class="filter-tab" :class="{ active: activeFilter === 'confirmed' }" @click="activeFilter = 'confirmed'">مؤكد</button>
      <button class="filter-tab" :class="{ active: activeFilter === 'completed' }" @click="activeFilter = 'completed'">مكتمل</button>
      <button class="filter-tab" :class="{ active: activeFilter === 'cancelled' }" @click="activeFilter = 'cancelled'">ملغي</button>
    </div>
    <div class="card">
      <div class="card-body" v-if="filteredAppointments.length === 0"><div class="empty-state"><span class="empty-icon">📅</span><h3>لا توجد مواعيد</h3></div></div>
      <div class="table-wrapper" v-else>
        <table>
          <thead><tr><th>المريض</th><th>التاريخ</th><th>الوقت</th><th>النوع</th><th>ملاحظات</th><th>الحالة</th><th>الإجراءات</th></tr></thead>
          <tbody>
            <tr v-for="apt in filteredAppointments" :key="apt.id">
              <td>{{ getPatientName(apt.patientId) }}</td><td>{{ apt.date }}</td><td>{{ apt.time }}</td><td>{{ apt.type }}</td><td>{{ apt.notes || '—' }}</td>
              <td><span class="status-badge" :class="apt.status">{{ statusLabel(apt.status) }}</span></td>
              <td>
                <div class="actions-row" v-if="apt.status === 'pending'"><button class="btn btn-sm btn-success" @click="changeStatus(apt.id, 'confirmed')">تأكيد</button><button class="btn btn-sm btn-danger" @click="changeStatus(apt.id, 'cancelled')">رفض</button></div>
                <div class="actions-row" v-else-if="apt.status === 'confirmed'"><button class="btn btn-sm btn-success" @click="changeStatus(apt.id, 'completed')">إكمال</button><button class="btn btn-sm btn-danger" @click="changeStatus(apt.id, 'cancelled')">إلغاء</button></div>
                <span v-else style="color:var(--gray-400); font-size:13px;">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue';
import { useAuthStore } from '../../stores/auth.js';
import { AppointmentService, PatientService } from '../../services/storage.js';
const authStore = useAuthStore();
const activeFilter = ref('all');
const refreshKey = ref(0);
const allAppointments = computed(() => { refreshKey.value; return AppointmentService.getByDoctor(authStore.user?.id).sort((a, b) => b.date.localeCompare(a.date)); });
const filteredAppointments = computed(() => activeFilter.value === 'all' ? allAppointments.value : allAppointments.value.filter((a) => a.status === activeFilter.value));
function getPatientName(id) { const p = PatientService.getById(id); return p ? p.name : 'غير معروف'; }
function statusLabel(s) { return { pending: 'بانتظار التأكيد', confirmed: 'مؤكد', completed: 'مكتمل', cancelled: 'ملغي' }[s] || s; }
function changeStatus(aptId, status) { AppointmentService.updateStatus(aptId, status); refreshKey.value++; }
</script>
