<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-logo">
        <span class="logo-icon">🦷</span>
        <h1>عيادة الأسنان</h1>
        <p>مرحباً بك، سجل دخولك للمتابعة</p>
      </div>
      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>البريد الإلكتروني</label>
          <input v-model="email" type="email" class="form-control" placeholder="أدخل بريدك الإلكتروني" required />
        </div>
        <div class="form-group">
          <label>كلمة المرور</label>
          <input v-model="password" type="password" class="form-control" placeholder="أدخل كلمة المرور" required />
        </div>
        <button type="submit" class="btn btn-primary" :disabled="isLoading">
          {{ isLoading ? 'جاري الدخول...' : 'تسجيل الدخول' }}
        </button>
      </form>
      <div class="auth-footer">
        ليس لديك حساب؟
        <router-link to="/register">سجل الآن</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth.js';

const router = useRouter();
const authStore = useAuthStore();
const email = ref('');
const password = ref('');
const errorMessage = ref('');
const isLoading = ref(false);

async function handleLogin() {
  errorMessage.value = '';
  isLoading.value = true;
  await new Promise((r) => setTimeout(r, 500));
  const result = authStore.login(email.value, password.value);
  if (result.success) {
    router.push(result.user.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
  } else {
    errorMessage.value = result.message;
  }
  isLoading.value = false;
}
</script>
