<template>
  <div>
    <div class="page-header"><h1>👤 ملفي الشخصي</h1><p>عرض وتعديل بياناتك الشخصية</p></div>
    <div class="profile-header">
      <div class="profile-avatar">{{ authStore.user?.gender === 'female' ? '👩' : '👨' }}</div>
      <div class="profile-info"><h2>{{ authStore.user?.name }}</h2><p>{{ authStore.user?.email }} • {{ authStore.user?.phone }}</p></div>
    </div>
    <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
    <div class="card">
      <div class="card-header"><h3>📝 تعديل البيانات</h3></div>
      <div class="card-body">
        <form @submit.prevent="handleUpdate">
          <div class="profile-form">
            <div class="form-group"><label>الاسم الكامل</label><input v-model="form.name" type="text" class="form-control" required /></div>
            <div class="form-group"><label>البريد الإلكتروني</label><input v-model="form.email" type="email" class="form-control" required /></div>
            <div class="form-group"><label>رقم الهاتف</label><input v-model="form.phone" type="tel" class="form-control" required /></div>
            <div class="form-group"><label>الجنس</label><select v-model="form.gender" class="form-control"><option value="male">ذكر</option><option value="female">أنثى</option></select></div>
            <div class="form-group"><label>تاريخ الميلاد</label><input v-model="form.dateOfBirth" type="date" class="form-control" /></div>
            <div class="form-group"><label>العنوان</label><input v-model="form.address" type="text" class="form-control" /></div>
            <div class="form-group full-width"><label>المشاكل الصحية</label><textarea v-model="form.healthProblems" class="form-control" placeholder="اذكر أي مشاكل صحية..."></textarea></div>
          </div>
          <div style="margin-top:24px;"><button type="submit" class="btn btn-primary" style="max-width:300px;" :disabled="isLoading">{{ isLoading ? 'جاري الحفظ...' : 'حفظ التعديلات' }}</button></div>
        </form>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useAuthStore } from '../../stores/auth.js';
const authStore = useAuthStore();
const isLoading = ref(false);
const successMessage = ref('');
const form = reactive({ name: '', email: '', phone: '', gender: '', dateOfBirth: '', address: '', healthProblems: '' });
onMounted(() => { const u = authStore.user; if (u) { Object.assign(form, { name: u.name, email: u.email, phone: u.phone, gender: u.gender, dateOfBirth: u.dateOfBirth, address: u.address, healthProblems: u.healthProblems }); } });
async function handleUpdate() { isLoading.value = true; await new Promise((r) => setTimeout(r, 500)); authStore.updateProfile({ ...form }); successMessage.value = 'تم تحديث البيانات بنجاح'; isLoading.value = false; setTimeout(() => { successMessage.value = ''; }, 3000); }
</script>
