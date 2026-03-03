<template>
  <div>
    <div class="page-header"><h1>📋 السجل الطبي</h1><p>عرض سجلاتك الطبية وتقارير الأطباء</p></div>
    <div class="card">
      <div class="card-body" v-if="records.length === 0">
        <div class="empty-state"><span class="empty-icon">📋</span><h3>لا توجد سجلات طبية</h3><p>ستظهر هنا سجلاتك الطبية بعد زيارة الطبيب</p></div>
      </div>
      <div class="table-wrapper" v-else>
        <table>
          <thead><tr><th>التاريخ</th><th>الطبيب</th><th>التشخيص</th><th>العلاج</th><th>الوصفة</th><th>ملاحظات</th></tr></thead>
          <tbody>
            <tr v-for="record in records" :key="record.id">
              <td>{{ record.date }}</td><td>{{ getDoctorName(record.doctorId) }}</td><td>{{ record.diagnosis }}</td><td>{{ record.treatment }}</td><td>{{ record.prescription || '—' }}</td><td>{{ record.notes || '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { useAuthStore } from '../../stores/auth.js';
import { MedicalRecordService, DoctorService } from '../../services/storage.js';
const authStore = useAuthStore();
const records = computed(() => MedicalRecordService.getByPatient(authStore.user?.id).sort((a, b) => b.date.localeCompare(a.date)));
function getDoctorName(id) { const d = DoctorService.getById(id); return d ? d.name : 'غير معروف'; }
</script>
