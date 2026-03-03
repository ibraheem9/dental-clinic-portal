import { createRouter, createWebHistory } from 'vue-router';
import { AuthService } from '../services/storage.js';

import LoginView from '../views/auth/LoginView.vue';
import RegisterView from '../views/auth/RegisterView.vue';
import AppLayout from '../components/AppLayout.vue';

import PatientDashboard from '../views/patient/PatientDashboard.vue';
import PatientAppointments from '../views/patient/PatientAppointments.vue';
import BookAppointment from '../views/patient/BookAppointment.vue';
import PatientProfile from '../views/patient/PatientProfile.vue';
import PatientNotifications from '../views/patient/PatientNotifications.vue';
import PatientMedicalRecords from '../views/patient/PatientMedicalRecords.vue';

import DoctorDashboard from '../views/doctor/DoctorDashboard.vue';
import DoctorAppointments from '../views/doctor/DoctorAppointments.vue';
import DoctorPatients from '../views/doctor/DoctorPatients.vue';
import DoctorPatientDetails from '../views/doctor/DoctorPatientDetails.vue';
import DoctorSchedule from '../views/doctor/DoctorSchedule.vue';
import DoctorProfile from '../views/doctor/DoctorProfile.vue';
import DoctorNotifications from '../views/doctor/DoctorNotifications.vue';

import DoctorsListView from '../views/shared/DoctorsListView.vue';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: LoginView, meta: { guest: true } },
  { path: '/register', name: 'Register', component: RegisterView, meta: { guest: true } },

  {
    path: '/patient',
    component: AppLayout,
    meta: { requiresAuth: true, role: 'patient' },
    children: [
      { path: 'dashboard', name: 'PatientDashboard', component: PatientDashboard },
      { path: 'appointments', name: 'PatientAppointments', component: PatientAppointments },
      { path: 'book-appointment', name: 'BookAppointment', component: BookAppointment },
      { path: 'doctors', name: 'DoctorsList', component: DoctorsListView },
      { path: 'profile', name: 'PatientProfile', component: PatientProfile },
      { path: 'notifications', name: 'PatientNotifications', component: PatientNotifications },
      { path: 'medical-records', name: 'PatientMedicalRecords', component: PatientMedicalRecords },
    ],
  },

  {
    path: '/doctor',
    component: AppLayout,
    meta: { requiresAuth: true, role: 'doctor' },
    children: [
      { path: 'dashboard', name: 'DoctorDashboard', component: DoctorDashboard },
      { path: 'appointments', name: 'DoctorAppointments', component: DoctorAppointments },
      { path: 'patients', name: 'DoctorPatients', component: DoctorPatients },
      { path: 'patients/:id', name: 'DoctorPatientDetails', component: DoctorPatientDetails, props: true },
      { path: 'schedule', name: 'DoctorSchedule', component: DoctorSchedule },
      { path: 'profile', name: 'DoctorProfile', component: DoctorProfile },
      { path: 'notifications', name: 'DoctorNotifications', component: DoctorNotifications },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const currentUser = AuthService.getCurrentUser();

  if (to.meta.requiresAuth && !currentUser) {
    return next('/login');
  }
  if (to.meta.guest && currentUser) {
    return next(currentUser.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
  }
  if (to.meta.role && currentUser && currentUser.role !== to.meta.role) {
    return next(currentUser.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
  }
  next();
});

export default router;
