<template>
  <div>
    <div class="page-header">
      <h1>➕ حجز موعد جديد</h1>
      <p>اختر الطبيب والوقت المناسب لك</p>
    </div>
    <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
    <div class="card">
      <div class="card-body">
        <form @submit.prevent="handleBook">
          <div class="form-row">
            <div class="form-group">
              <label>اختر الطبيب</label>
              <select v-model="form.doctorId" class="form-control" required>
                <option value="">اختر طبيباً</option>
                <option v-for="doc in doctors" :key="doc.id" :value="doc.id">{{ doc.name }} — {{ doc.specialization }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>نوع الزيارة</label>
              <select v-model="form.type" class="form-control" required>
                <option value="">اختر نوع الزيارة</option>
                <option value="فحص دوري">فحص دوري</option>
                <option value="تنظيف أسنان">تنظيف أسنان</option>
                <option value="حشوة">حشوة</option>
                <option value="خلع">خلع</option>
                <option value="تقويم">تقويم</option>
                <option value="زراعة أسنان">زراعة أسنان</option>
                <option value="تبييض أسنان">تبييض أسنان</option>
                <option value="علاج عصب">علاج عصب</option>
                <option value="أخرى">أخرى</option>
              </select>
            </div>
          </div>
          <div v-if="selectedDoctorSchedule.length > 0" class="card" style="margin-bottom:20px; background:var(--primary-50);">
            <div class="card-body">
              <h3 style="margin-bottom:12px; font-size:15px; color:var(--primary-dark);">🕐 أوقات عمل الطبيب</h3>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <span v-for="sch in selectedDoctorSchedule" :key="sch.id" style="padding:6px 14px; border-radius:var(--radius-full); font-size:13px; font-weight:600;" :style="sch.isWorking ? 'background:#dcfce7;color:#166534;' : 'background:#fee2e2;color:#991b1b;'">
                  {{ sch.dayName }}: {{ sch.isWorking ? sch.startTime + ' - ' + sch.endTime : 'إجازة' }}
                </span>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>التاريخ</label>
              <input v-model="form.date" type="date" class="form-control" :min="todayDate" required />
            </div>
            <div class="form-group">
              <label>الوقت</label>
              <input v-model="form.time" type="time" class="form-control" required />
            </div>
          </div>
          <div class="form-group">
            <label>ملاحظات إضافية</label>
            <textarea v-model="form.notes" class="form-control" placeholder="أضف أي ملاحظات تود إخبار الطبيب بها..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary" :disabled="isLoading">{{ isLoading ? 'جاري الحجز...' : 'تأكيد الحجز' }}</button>
        </form>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive, computed } from 'vue';
import { useAuthStore } from '../../stores/auth.js';
import { DoctorService, AppointmentService } from '../../services/storage.js';
const authStore = useAuthStore();
const doctors = computed(() => DoctorService.getAll());
const isLoading = ref(false);
const successMessage = ref('');
const todayDate = new Date().toISOString().split('T')[0];
const form = reactive({ doctorId: '', type: '', date: '', time: '', notes: '' });
const selectedDoctorSchedule = computed(() => form.doctorId ? DoctorService.getSchedule(Number(form.doctorId)) : []);
async function handleBook() {
  isLoading.value = true;
  await new Promise((r) => setTimeout(r, 500));
  AppointmentService.create({ patientId: authStore.user.id, doctorId: Number(form.doctorId), date: form.date, time: form.time, type: form.type, notes: form.notes });
  successMessage.value = 'تم حجز الموعد بنجاح! سيتم إشعارك عند تأكيد الطبيب.';
  form.doctorId = ''; form.type = ''; form.date = ''; form.time = ''; form.notes = '';
  isLoading.value = false;
  setTimeout(() => { successMessage.value = ''; }, 4000);
}
</script>
