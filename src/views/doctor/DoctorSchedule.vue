<template>
  <div>
    <div class="page-header"><h1>🕐 جدول العمل</h1><p>إدارة أوقات عملك الأسبوعية</p></div>
    <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
    <div class="card">
      <div class="card-header"><h3>📅 أيام العمل</h3></div>
      <div class="card-body">
        <div class="schedule-grid">
          <div v-for="day in schedule" :key="day.dayOfWeek" class="schedule-day" :class="{ off: !day.isWorking }">
            <span class="day-name">{{ day.dayName }}</span>
            <div class="day-toggle" :class="{ active: day.isWorking }" @click="day.isWorking = !day.isWorking"></div>
            <div class="time-inputs" v-if="day.isWorking">
              <span>من</span><input type="time" v-model="day.startTime" />
              <span>إلى</span><input type="time" v-model="day.endTime" />
            </div>
            <span v-else style="color:var(--gray-400); font-size:14px;">إجازة</span>
          </div>
        </div>
        <div style="margin-top:24px;"><button class="btn btn-primary" style="max-width:300px;" @click="saveSchedule" :disabled="isLoading">{{ isLoading ? 'جاري الحفظ...' : 'حفظ الجدول' }}</button></div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useAuthStore } from '../../stores/auth.js';
import { DoctorService } from '../../services/storage.js';
const authStore = useAuthStore();
const isLoading = ref(false);
const successMessage = ref('');
const defaultDays = [
  { dayOfWeek: 0, dayName: 'الأحد', isWorking: true, startTime: '09:00', endTime: '17:00' },
  { dayOfWeek: 1, dayName: 'الاثنين', isWorking: true, startTime: '09:00', endTime: '17:00' },
  { dayOfWeek: 2, dayName: 'الثلاثاء', isWorking: true, startTime: '09:00', endTime: '17:00' },
  { dayOfWeek: 3, dayName: 'الأربعاء', isWorking: true, startTime: '09:00', endTime: '17:00' },
  { dayOfWeek: 4, dayName: 'الخميس', isWorking: true, startTime: '09:00', endTime: '14:00' },
  { dayOfWeek: 5, dayName: 'الجمعة', isWorking: false, startTime: '', endTime: '' },
  { dayOfWeek: 6, dayName: 'السبت', isWorking: false, startTime: '', endTime: '' },
];
const schedule = reactive([...defaultDays]);
onMounted(() => { const saved = DoctorService.getSchedule(authStore.user?.id); if (saved.length > 0) { saved.forEach((s) => { const idx = schedule.findIndex((d) => d.dayOfWeek === s.dayOfWeek); if (idx !== -1) { schedule[idx].isWorking = s.isWorking; schedule[idx].startTime = s.startTime; schedule[idx].endTime = s.endTime; } }); } });
async function saveSchedule() { isLoading.value = true; await new Promise((r) => setTimeout(r, 500)); DoctorService.updateSchedule(authStore.user.id, schedule.map((d) => ({ ...d }))); successMessage.value = 'تم حفظ جدول العمل بنجاح'; isLoading.value = false; setTimeout(() => { successMessage.value = ''; }, 3000); }
</script>
