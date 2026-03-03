<template>
  <div>
    <div class="page-header">
      <h1>📅 مواعيدي</h1>
      <p>عرض جميع مواعيدك السابقة والقادمة</p>
    </div>
    <div class="filter-tabs">
      <button class="filter-tab" :class="{ active: activeFilter === 'all' }" @click="activeFilter = 'all'">الكل</button>
      <button class="filter-tab" :class="{ active: activeFilter === 'pending' }" @click="activeFilter = 'pending'">بانتظار التأكيد</button>
      <button class="filter-tab" :class="{ active: activeFilter === 'confirmed' }" @click="activeFilter = 'confirmed'">مؤكد</button>
      <button class="filter-tab" :class="{ active: activeFilter === 'completed' }" @click="activeFilter = 'completed'">مكتمل</button>
      <button class="filter-tab" :class="{ active: activeFilter === 'cancelled' }" @click="activeFilter = 'cancelled'">ملغي</button>
    </div>
    <div class="card">
      <div class="card-body" v-if="filteredAppointments.length === 0">
        <div class="empty-state"><span class="empty-icon">📅</span><h3>لا توجد مواعيد</h3><p>لم يتم العثور على مواعيد بهذا الفلتر</p></div>
      </div>
      <div class="table-wrapper" v-else>
        <table>
          <thead><tr><th>الطبيب</th><th>التاريخ</th><th>الوقت</th><th>النوع</th><th>ملاحظات</th><th>الحالة</th></tr></thead>
          <tbody>
            <tr v-for="apt in filteredAppointments" :key="apt.id">
              <td>{{ getDoctorName(apt.doctorId) }}</td>
              <td>{{ apt.date }}</td>
              <td>{{ apt.time }}</td>
              <td>{{ apt.type }}</td>
              <td>{{ apt.notes || '—' }}</td>
              <td><span class="status-badge" :class="apt.status">{{ statusLabel(apt.status) }}</span></td>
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
import { AppointmentService, DoctorService } from '../../services/storage.js';
const authStore = useAuthStore();
const activeFilter = ref('all');
const allAppointments = computed(() => AppointmentService.getByPatient(authStore.user?.id).sort((a, b) => b.date.localeCompare(a.date)));
const filteredAppointments = computed(() => activeFilter.value === 'all' ? allAppointments.value : allAppointments.value.filter((a) => a.status === activeFilter.value));
function getDoctorName(id) { const d = DoctorService.getById(id); return d ? d.name : 'غير معروف'; }
function statusLabel(s) { return { pending: 'بانتظار التأكيد', confirmed: 'مؤكد', completed: 'مكتمل', cancelled: 'ملغي' }[s] || s; }
</script>
