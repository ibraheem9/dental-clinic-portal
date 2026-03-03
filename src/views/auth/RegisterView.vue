<template>
  <div class="auth-page">
    <div class="auth-card" style="max-width: 540px;">
      <div class="auth-logo">
        <span class="logo-icon">🦷</span>
        <h1>عيادة الأسنان</h1>
        <p>إنشاء حساب جديد</p>
      </div>
      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>نوع الحساب</label>
          <select v-model="form.role" class="form-control">
            <option value="patient">مريض</option>
            <option value="doctor">طبيب</option>
          </select>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>الاسم الكامل</label>
            <input v-model="form.name" type="text" class="form-control" placeholder="أدخل اسمك الكامل" required />
          </div>
          <div class="form-group">
            <label>البريد الإلكتروني</label>
            <input v-model="form.email" type="email" class="form-control" placeholder="أدخل بريدك الإلكتروني" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>رقم الهاتف</label>
            <input v-model="form.phone" type="tel" class="form-control" placeholder="05xxxxxxxx" required />
          </div>
          <div class="form-group">
            <label>الجنس</label>
            <select v-model="form.gender" class="form-control" required>
              <option value="">اختر الجنس</option>
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>تاريخ الميلاد</label>
            <input v-model="form.dateOfBirth" type="date" class="form-control" required />
          </div>
          <div class="form-group">
            <label>العنوان</label>
            <input v-model="form.address" type="text" class="form-control" placeholder="أدخل عنوانك" />
          </div>
        </div>
        <div v-if="form.role === 'doctor'" class="form-group">
          <label>التخصص</label>
          <input v-model="form.specialization" type="text" class="form-control" placeholder="مثال: تقويم الأسنان" required />
        </div>
        <div v-if="form.role === 'doctor'" class="form-group">
          <label>نبذة مختصرة</label>
          <textarea v-model="form.bio" class="form-control" placeholder="اكتب نبذة عن خبراتك ومؤهلاتك"></textarea>
        </div>
        <div v-if="form.role === 'patient'" class="form-group">
          <label>المشاكل الصحية (إن وجدت)</label>
          <textarea v-model="form.healthProblems" class="form-control" placeholder="اذكر أي مشاكل صحية مثل: سكري، ضغط، حساسية..."></textarea>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>كلمة المرور</label>
            <input v-model="form.password" type="password" class="form-control" placeholder="أدخل كلمة المرور" required minlength="6" />
          </div>
          <div class="form-group">
            <label>تأكيد كلمة المرور</label>
            <input v-model="confirmPassword" type="password" class="form-control" placeholder="أعد إدخال كلمة المرور" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary" :disabled="isLoading">
          {{ isLoading ? 'جاري إنشاء الحساب...' : 'إنشاء الحساب' }}
        </button>
      </form>
      <div class="auth-footer">
        لديك حساب بالفعل؟
        <router-link to="/login">سجل دخولك</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth.js';

const router = useRouter();
const authStore = useAuthStore();
const errorMessage = ref('');
const isLoading = ref(false);
const confirmPassword = ref('');
const form = reactive({
  role: 'patient', name: '', email: '', phone: '', gender: '',
  dateOfBirth: '', address: '', healthProblems: '', specialization: '',
  bio: '', password: '', avatar: '',
});

async function handleRegister() {
  errorMessage.value = '';
  if (form.password !== confirmPassword.value) {
    errorMessage.value = 'كلمة المرور غير متطابقة';
    return;
  }
  isLoading.value = true;
  await new Promise((r) => setTimeout(r, 500));
  const result = authStore.register({ ...form });
  if (result.success) {
    router.push(result.user.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
  } else {
    errorMessage.value = result.message;
  }
  isLoading.value = false;
}
</script>
