<template>
  <div>
    <div class="page-header"><h1>👤 تفاصيل المريض</h1><p>عرض بيانات المريض وسجله الطبي</p></div>
    <div v-if="!patient" class="card"><div class="card-body"><div class="empty-state"><span class="empty-icon">❌</span><h3>المريض غير موجود</h3></div></div></div>
    <template v-else>
      <div class="profile-header">
        <div class="profile-avatar">{{ patient.gender === 'female' ? '👩' : '👨' }}</div>
        <div class="profile-info"><h2>{{ patient.name }}</h2><p>{{ patient.email }} • {{ patient.phone }}</p></div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:24px;">
        <div class="card"><div class="card-body">
          <h3 style="margin-bottom:16px; font-size:16px; font-weight:700;">📋 البيانات الشخصية</h3>
          <div style="display:grid; gap:12px;">
            <div><span style="font-weight:600; color:var(--gray-500);">الجنس:</span> {{ patient.gender === 'male' ? 'ذكر' : 'أنثى' }}</div>
            <div><span style="font-weight:600; color:var(--gray-500);">تاريخ الميلاد:</span> {{ patient.dateOfBirth }}</div>
            <div><span style="font-weight:600; color:var(--gray-500);">العنوان:</span> {{ patient.address || 'غير محدد' }}</div>
            <div><span style="font-weight:600; color:var(--gray-500);">المشاكل الصحية:</span> {{ patient.healthProblems || 'لا يوجد' }}</div>
          </div>
        </div></div>
        <div class="card"><div class="card-body">
          <h3 style="margin-bottom:16px; font-size:16px; font-weight:700;">📊 الإحصائيات</h3>
          <div style="display:grid; gap:12px;">
            <div><span style="font-weight:600; color:var(--gray-500);">إجمالي المواعيد:</span> {{ patientAppointments.length }}</div>
            <div><span style="font-weight:600; color:var(--gray-500);">مواعيد مكتملة:</span> {{ patientAppointments.filter(a => a.status === 'completed').length }}</div>
            <div><span style="font-weight:600; color:var(--gray-500);">السجلات الطبية:</span> {{ medicalRecords.length }}</div>
          </div>
        </div></div>
      </div>
      <div class="card" style="margin-bottom:24px;">
        <div class="card-header"><h3>📋 السجل الطبي</h3><button class="btn btn-sm btn-primary" @click="showAddRecord = !showAddRecord">{{ showAddRecord ? 'إلغاء' : '➕ إضافة سجل' }}</button></div>
        <div v-if="showAddRecord" class="card-body" style="border-bottom:1px solid var(--gray-100);">
          <form @submit.prevent="addRecord">
            <div class="form-row"><div class="form-group"><label>التشخيص</label><input v-model="newRecord.diagnosis" class="form-control" required /></div><div class="form-group"><label>العلاج</label><input v-model="newRecord.treatment" class="form-control" required /></div></div>
            <div class="form-row"><div class="form-group"><label>الوصفة الطبية</label><input v-model="newRecord.prescription" class="form-control" /></div><div class="form-group"><label>ملاحظات</label><input v-model="newRecord.notes" class="form-control" /></div></div>
            <button type="submit" class="btn btn-sm btn-success">حفظ السجل</button>
          </form>
        </div>
        <div class="card-body" v-if="medicalRecords.length === 0 && !showAddRecord"><div class="empty-state"><span class="empty-icon">📋</span><h3>لا توجد سجلات طبية</h3></div></div>
        <div class="table-wrapper" v-else-if="medicalRecords.length > 0">
          <table><thead><tr><th>التاريخ</th><th>التشخيص</th><th>العلاج</th><th>الوصفة</th><th>ملاحظات</th></tr></thead>
          <tbody><tr v-for="r in medicalRecords" :key="r.id"><td>{{ r.date }}</td><td>{{ r.diagnosis }}</td><td>{{ r.treatment }}</td><td>{{ r.prescription || '—' }}</td><td>{{ r.notes || '—' }}</td></tr></tbody></table>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>📅 سجل المواعيد</h3></div>
        <div class="table-wrapper" v-if="patientAppointments.length > 0">
          <table><thead><tr><th>التاريخ</th><th>الوقت</th><th>النوع</th><th>الحالة</th></tr></thead>
          <tbody><tr v-for="apt in patientAppointments" :key="apt.id"><td>{{ apt.date }}</td><td>{{ apt.time }}</td><td>{{ apt.type }}</td><td><span class="status-badge" :class="apt.status">{{ statusLabel(apt.status) }}</span></td></tr></tbody></table>
        </div>
        <div class="card-body" v-else><div class="empty-state"><h3>لا توجد مواعيد</h3></div></div>
      </div>
    </template>
  </div>
</template>
<script setup>
import { ref, computed, reactive } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../../stores/auth.js';
import { PatientService, AppointmentService, MedicalRecordService } from '../../services/storage.js';
const route = useRoute();
const authStore = useAuthStore();
const patientId = computed(() => Number(route.params.id));
const patient = computed(() => PatientService.getById(patientId.value));
const refreshKey = ref(0);
const patientAppointments = computed(() => { refreshKey.value; return AppointmentService.getByPatient(patientId.value).filter((a) => a.doctorId === authStore.user?.id).sort((a, b) => b.date.localeCompare(a.date)); });
const medicalRecords = computed(() => { refreshKey.value; return MedicalRecordService.getByPatient(patientId.value).filter((r) => r.doctorId === authStore.user?.id).sort((a, b) => b.date.localeCompare(a.date)); });
const showAddRecord = ref(false);
const newRecord = reactive({ diagnosis: '', treatment: '', prescription: '', notes: '' });
function addRecord() { MedicalRecordService.create({ patientId: patientId.value, doctorId: authStore.user.id, date: new Date().toISOString().split('T')[0], ...newRecord }); newRecord.diagnosis = ''; newRecord.treatment = ''; newRecord.prescription = ''; newRecord.notes = ''; showAddRecord.value = false; refreshKey.value++; }
function statusLabel(s) { return { pending: 'بانتظار التأكيد', confirmed: 'مؤكد', completed: 'مكتمل', cancelled: 'ملغي' }[s] || s; }
</script>
