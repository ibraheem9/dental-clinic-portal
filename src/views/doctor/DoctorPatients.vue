<template>
  <div>
    <div class="page-header"><h1>👥 المرضى</h1><p>قائمة المرضى الذين لديهم مواعيد معك</p></div>
    <div class="card">
      <div class="card-body" v-if="patients.length === 0"><div class="empty-state"><span class="empty-icon">👥</span><h3>لا يوجد مرضى</h3></div></div>
      <div class="table-wrapper" v-else>
        <table>
          <thead><tr><th>الاسم</th><th>الهاتف</th><th>الجنس</th><th>تاريخ الميلاد</th><th>المشاكل الصحية</th><th>الإجراءات</th></tr></thead>
          <tbody>
            <tr v-for="patient in patients" :key="patient.id">
              <td style="font-weight:600;">{{ patient.name }}</td><td>{{ patient.phone }}</td>
              <td>{{ patient.gender === 'male' ? 'ذكر' : 'أنثى' }}</td><td>{{ patient.dateOfBirth }}</td>
              <td>{{ patient.healthProblems || 'لا يوجد' }}</td>
              <td><router-link :to="'/doctor/patients/' + patient.id" class="btn btn-sm btn-outline">عرض التفاصيل</router-link></td>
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
import { DoctorService } from '../../services/storage.js';
const authStore = useAuthStore();
const patients = computed(() => DoctorService.getPatients(authStore.user?.id));
</script>
