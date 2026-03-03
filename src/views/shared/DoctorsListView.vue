<template>
  <div>
    <div class="page-header"><h1>👨‍⚕️ أطباء العيادة</h1><p>تعرف على فريقنا الطبي المتميز</p></div>
    <div class="doctors-grid">
      <div v-for="doctor in doctors" :key="doctor.id" class="doctor-card">
        <div class="doctor-card-header">
          <div class="doctor-avatar">{{ doctor.gender === 'female' ? '👩‍⚕️' : '👨‍⚕️' }}</div>
          <h3>{{ doctor.name }}</h3>
          <div class="specialization">{{ doctor.specialization }}</div>
        </div>
        <div class="doctor-card-body">
          <div class="doctor-info-row"><span class="info-icon">📞</span><span>{{ doctor.phone }}</span></div>
          <div class="doctor-info-row"><span class="info-icon">📧</span><span>{{ doctor.email }}</span></div>
          <div class="doctor-info-row"><span class="info-icon">📍</span><span>{{ doctor.address || 'غير محدد' }}</span></div>
          <div v-if="doctor.bio" class="doctor-info-row" style="flex-direction:column; align-items:flex-start; gap:4px;">
            <span style="font-weight:700; color:var(--gray-800);">نبذة:</span>
            <span style="line-height:1.8;">{{ doctor.bio }}</span>
          </div>
        </div>
        <div v-if="getSchedule(doctor.id).length > 0" class="doctor-card-body" style="padding-top:0;">
          <div style="font-weight:700; font-size:14px; margin-bottom:8px; color:var(--gray-800);">🕐 أوقات العمل:</div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <span v-for="sch in getSchedule(doctor.id)" :key="sch.id" style="padding:4px 10px; border-radius:var(--radius-full); font-size:12px; font-weight:600;" :style="sch.isWorking ? 'background:#dcfce7;color:#166534;' : 'background:#fee2e2;color:#991b1b;'">
              {{ sch.dayName }}{{ sch.isWorking ? ': ' + sch.startTime + '-' + sch.endTime : '' }}
            </span>
          </div>
        </div>
        <div class="doctor-card-footer">
          <router-link to="/patient/book-appointment" class="btn btn-sm btn-primary" style="width:100%;">📅 حجز موعد</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { DoctorService } from '../../services/storage.js';
const doctors = computed(() => DoctorService.getAll());
function getSchedule(id) { return DoctorService.getSchedule(id).filter((s) => s.isWorking); }
</script>
