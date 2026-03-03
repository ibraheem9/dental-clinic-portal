/**
 * localStorage Data Service
 * Simulates a backend by persisting all data in browser storage.
 * Each entity has full CRUD operations.
 */

const STORAGE_KEYS = {
  USERS: 'dc_users',
  APPOINTMENTS: 'dc_appointments',
  NOTIFICATIONS: 'dc_notifications',
  SCHEDULES: 'dc_schedules',
  MEDICAL_RECORDS: 'dc_medical_records',
  CURRENT_USER: 'dc_current_user',
  INITIALIZED: 'dc_initialized',
};

/* ───────────────────── Default Seed Data ───────────────────── */

const DEFAULT_DOCTORS = [
  {
    id: 1,
    name: 'د. أحمد محمد',
    email: 'doctor1@clinic.com',
    password: 'password',
    phone: '0551234567',
    role: 'doctor',
    gender: 'male',
    dateOfBirth: '1980-05-15',
    address: 'الرياض، حي العليا',
    healthProblems: '',
    specialization: 'تقويم الأسنان',
    bio: 'خبرة أكثر من 15 سنة في تقويم الأسنان وتجميلها. حاصل على البورد السعودي في طب الأسنان.',
    avatar: '',
    createdAt: '2024-01-01',
  },
  {
    id: 2,
    name: 'د. سارة العتيبي',
    email: 'doctor2@clinic.com',
    password: 'password',
    phone: '0559876543',
    role: 'doctor',
    gender: 'female',
    dateOfBirth: '1985-08-20',
    address: 'الرياض، حي النخيل',
    healthProblems: '',
    specialization: 'طب أسنان الأطفال',
    bio: 'متخصصة في طب أسنان الأطفال مع خبرة 10 سنوات. حاصلة على الماجستير من جامعة الملك سعود.',
    avatar: '',
    createdAt: '2024-01-01',
  },
  {
    id: 3,
    name: 'د. خالد الشمري',
    email: 'doctor3@clinic.com',
    password: 'password',
    phone: '0554567890',
    role: 'doctor',
    gender: 'male',
    dateOfBirth: '1978-03-10',
    address: 'الرياض، حي الملقا',
    healthProblems: '',
    specialization: 'جراحة الفم والأسنان',
    bio: 'جراح فم وأسنان متخصص في زراعة الأسنان وجراحات الفكين. خبرة 18 سنة.',
    avatar: '',
    createdAt: '2024-01-01',
  },
];

const DEFAULT_PATIENTS = [
  {
    id: 100,
    name: 'محمد عبدالله',
    email: 'patient1@test.com',
    password: 'password',
    phone: '0551234567',
    role: 'patient',
    gender: 'male',
    dateOfBirth: '1995-06-20',
    address: 'الرياض، حي السلام',
    healthProblems: 'لا يوجد',
    specialization: '',
    bio: '',
    avatar: '',
    createdAt: '2024-01-15',
  },
  {
    id: 101,
    name: 'فاطمة أحمد',
    email: 'patient2@test.com',
    password: 'password',
    phone: '0559876543',
    role: 'patient',
    gender: 'female',
    dateOfBirth: '1990-11-05',
    address: 'الرياض، حي الروضة',
    healthProblems: 'سكري من النوع الثاني',
    specialization: '',
    bio: '',
    avatar: '',
    createdAt: '2024-02-01',
  },
  {
    id: 102,
    name: 'عبدالرحمن خالد',
    email: 'patient3@test.com',
    password: 'password',
    phone: '0554567890',
    role: 'patient',
    gender: 'male',
    dateOfBirth: '2000-01-25',
    address: 'الرياض، حي الياسمين',
    healthProblems: 'حساسية من البنسلين',
    specialization: '',
    bio: '',
    avatar: '',
    createdAt: '2024-02-10',
  },
];

const DEFAULT_APPOINTMENTS = [
  {
    id: 1,
    patientId: 100,
    doctorId: 1,
    date: '2026-03-10',
    time: '10:00',
    status: 'confirmed',
    type: 'فحص دوري',
    notes: 'فحص دوري للأسنان',
    createdAt: '2026-02-25',
  },
  {
    id: 2,
    patientId: 100,
    doctorId: 2,
    date: '2026-03-15',
    time: '14:00',
    status: 'pending',
    type: 'تنظيف أسنان',
    notes: 'تنظيف وتلميع',
    createdAt: '2026-03-01',
  },
  {
    id: 3,
    patientId: 101,
    doctorId: 1,
    date: '2026-03-12',
    time: '09:00',
    status: 'confirmed',
    type: 'تركيب تقويم',
    notes: 'جلسة تركيب التقويم الأولى',
    createdAt: '2026-02-28',
  },
  {
    id: 4,
    patientId: 102,
    doctorId: 3,
    date: '2026-03-08',
    time: '11:00',
    status: 'pending',
    type: 'خلع ضرس العقل',
    notes: 'خلع ضرس العقل السفلي الأيمن',
    createdAt: '2026-03-02',
  },
  {
    id: 5,
    patientId: 101,
    doctorId: 3,
    date: '2026-02-15',
    time: '10:00',
    status: 'completed',
    type: 'فحص أولي',
    notes: 'فحص شامل وأشعة',
    createdAt: '2026-02-10',
  },
  {
    id: 6,
    patientId: 100,
    doctorId: 1,
    date: '2026-01-20',
    time: '15:00',
    status: 'completed',
    type: 'حشوة',
    notes: 'حشوة ضرس علوي',
    createdAt: '2026-01-15',
  },
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 1,
    userId: 100,
    title: 'تأكيد موعد',
    message: 'تم تأكيد موعدك مع د. أحمد محمد بتاريخ 10 مارس 2026 الساعة 10:00 صباحاً',
    type: 'appointment_confirmed',
    isRead: false,
    createdAt: '2026-02-26',
  },
  {
    id: 2,
    userId: 100,
    title: 'تذكير بموعد',
    message: 'تذكير: لديك موعد غداً مع د. سارة العتيبي الساعة 2:00 مساءً',
    type: 'appointment_reminder',
    isRead: false,
    createdAt: '2026-03-01',
  },
  {
    id: 3,
    userId: 1,
    title: 'موعد جديد',
    message: 'لديك حجز جديد من المريض محمد عبدالله بتاريخ 10 مارس 2026',
    type: 'new_appointment',
    isRead: false,
    createdAt: '2026-02-25',
  },
  {
    id: 4,
    userId: 1,
    title: 'موعد جديد',
    message: 'لديك حجز جديد من المريض محمد عبدالله بتاريخ 15 مارس 2026',
    type: 'new_appointment',
    isRead: true,
    createdAt: '2026-03-01',
  },
  {
    id: 5,
    userId: 101,
    title: 'تأكيد موعد',
    message: 'تم تأكيد موعدك مع د. أحمد محمد بتاريخ 12 مارس 2026 الساعة 9:00 صباحاً',
    type: 'appointment_confirmed',
    isRead: false,
    createdAt: '2026-02-28',
  },
];

const DEFAULT_SCHEDULES = [
  { id: 1, doctorId: 1, dayOfWeek: 0, dayName: 'الأحد', isWorking: true, startTime: '09:00', endTime: '17:00' },
  { id: 2, doctorId: 1, dayOfWeek: 1, dayName: 'الاثنين', isWorking: true, startTime: '09:00', endTime: '17:00' },
  { id: 3, doctorId: 1, dayOfWeek: 2, dayName: 'الثلاثاء', isWorking: true, startTime: '09:00', endTime: '17:00' },
  { id: 4, doctorId: 1, dayOfWeek: 3, dayName: 'الأربعاء', isWorking: true, startTime: '09:00', endTime: '17:00' },
  { id: 5, doctorId: 1, dayOfWeek: 4, dayName: 'الخميس', isWorking: true, startTime: '09:00', endTime: '14:00' },
  { id: 6, doctorId: 1, dayOfWeek: 5, dayName: 'الجمعة', isWorking: false, startTime: '', endTime: '' },
  { id: 7, doctorId: 1, dayOfWeek: 6, dayName: 'السبت', isWorking: false, startTime: '', endTime: '' },
  { id: 8, doctorId: 2, dayOfWeek: 0, dayName: 'الأحد', isWorking: true, startTime: '08:00', endTime: '16:00' },
  { id: 9, doctorId: 2, dayOfWeek: 1, dayName: 'الاثنين', isWorking: true, startTime: '08:00', endTime: '16:00' },
  { id: 10, doctorId: 2, dayOfWeek: 2, dayName: 'الثلاثاء', isWorking: true, startTime: '08:00', endTime: '16:00' },
  { id: 11, doctorId: 2, dayOfWeek: 3, dayName: 'الأربعاء', isWorking: false, startTime: '', endTime: '' },
  { id: 12, doctorId: 2, dayOfWeek: 4, dayName: 'الخميس', isWorking: true, startTime: '08:00', endTime: '16:00' },
  { id: 13, doctorId: 2, dayOfWeek: 5, dayName: 'الجمعة', isWorking: false, startTime: '', endTime: '' },
  { id: 14, doctorId: 2, dayOfWeek: 6, dayName: 'السبت', isWorking: false, startTime: '', endTime: '' },
  { id: 15, doctorId: 3, dayOfWeek: 0, dayName: 'الأحد', isWorking: true, startTime: '10:00', endTime: '18:00' },
  { id: 16, doctorId: 3, dayOfWeek: 1, dayName: 'الاثنين', isWorking: true, startTime: '10:00', endTime: '18:00' },
  { id: 17, doctorId: 3, dayOfWeek: 2, dayName: 'الثلاثاء', isWorking: false, startTime: '', endTime: '' },
  { id: 18, doctorId: 3, dayOfWeek: 3, dayName: 'الأربعاء', isWorking: true, startTime: '10:00', endTime: '18:00' },
  { id: 19, doctorId: 3, dayOfWeek: 4, dayName: 'الخميس', isWorking: true, startTime: '10:00', endTime: '18:00' },
  { id: 20, doctorId: 3, dayOfWeek: 5, dayName: 'الجمعة', isWorking: false, startTime: '', endTime: '' },
  { id: 21, doctorId: 3, dayOfWeek: 6, dayName: 'السبت', isWorking: false, startTime: '', endTime: '' },
];

const DEFAULT_MEDICAL_RECORDS = [
  {
    id: 1,
    patientId: 100,
    doctorId: 1,
    date: '2026-01-20',
    diagnosis: 'تسوس في الضرس العلوي الأيمن',
    treatment: 'حشوة تجميلية',
    prescription: 'مسكن ألم عند الحاجة',
    notes: 'يحتاج متابعة بعد 3 أشهر',
    createdAt: '2026-01-20',
  },
  {
    id: 2,
    patientId: 101,
    doctorId: 3,
    date: '2026-02-15',
    diagnosis: 'ضرس عقل مطمور',
    treatment: 'فحص وأشعة بانورامية',
    prescription: 'لا يوجد',
    notes: 'يحتاج جراحة لخلع ضرس العقل',
    createdAt: '2026-02-15',
  },
];

/* ───────────────────── Core Helpers ───────────────────── */

function getData(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getNextId(key) {
  const items = getData(key) || [];
  if (items.length === 0) return 1;
  return Math.max(...items.map((i) => i.id)) + 1;
}

/* ───────────────────── Initialization ───────────────────── */

export function initializeStorage() {
  if (getData(STORAGE_KEYS.INITIALIZED)) return;

  setData(STORAGE_KEYS.USERS, [...DEFAULT_DOCTORS, ...DEFAULT_PATIENTS]);
  setData(STORAGE_KEYS.APPOINTMENTS, DEFAULT_APPOINTMENTS);
  setData(STORAGE_KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS);
  setData(STORAGE_KEYS.SCHEDULES, DEFAULT_SCHEDULES);
  setData(STORAGE_KEYS.MEDICAL_RECORDS, DEFAULT_MEDICAL_RECORDS);
  setData(STORAGE_KEYS.INITIALIZED, true);
}

export function resetStorage() {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  initializeStorage();
}

/* ───────────────────── Auth Service ───────────────────── */

export const AuthService = {
  login(email, password) {
    const users = getData(STORAGE_KEYS.USERS) || [];
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
    const { password: _, ...safeUser } = user;
    setData(STORAGE_KEYS.CURRENT_USER, safeUser);
    return { success: true, user: safeUser };
  },

  logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  getCurrentUser() {
    return getData(STORAGE_KEYS.CURRENT_USER);
  },

  register(userData) {
    const users = getData(STORAGE_KEYS.USERS) || [];
    if (users.find((u) => u.email === userData.email)) {
      return { success: false, message: 'البريد الإلكتروني مستخدم بالفعل' };
    }
    const newUser = {
      ...userData,
      id: getNextId(STORAGE_KEYS.USERS),
      createdAt: new Date().toISOString().split('T')[0],
    };
    users.push(newUser);
    setData(STORAGE_KEYS.USERS, users);
    const { password: _, ...safeUser } = newUser;
    setData(STORAGE_KEYS.CURRENT_USER, safeUser);
    return { success: true, user: safeUser };
  },

  updateProfile(userId, updates) {
    const users = getData(STORAGE_KEYS.USERS) || [];
    const index = users.findIndex((u) => u.id === userId);
    if (index === -1) return { success: false };
    users[index] = { ...users[index], ...updates };
    setData(STORAGE_KEYS.USERS, users);
    const { password: _, ...safeUser } = users[index];
    setData(STORAGE_KEYS.CURRENT_USER, safeUser);
    return { success: true, user: safeUser };
  },
};

/* ───────────────────── Doctors Service ───────────────────── */

export const DoctorService = {
  getAll() {
    const users = getData(STORAGE_KEYS.USERS) || [];
    return users.filter((u) => u.role === 'doctor').map(({ password: _, ...d }) => d);
  },

  getById(id) {
    const users = getData(STORAGE_KEYS.USERS) || [];
    const doctor = users.find((u) => u.id === id && u.role === 'doctor');
    if (!doctor) return null;
    const { password: _, ...safe } = doctor;
    return safe;
  },

  getSchedule(doctorId) {
    const schedules = getData(STORAGE_KEYS.SCHEDULES) || [];
    return schedules.filter((s) => s.doctorId === doctorId);
  },

  updateSchedule(doctorId, scheduleData) {
    let schedules = getData(STORAGE_KEYS.SCHEDULES) || [];
    schedules = schedules.filter((s) => s.doctorId !== doctorId);
    const newSchedules = scheduleData.map((s, i) => ({
      ...s,
      id: getNextId(STORAGE_KEYS.SCHEDULES) + i,
      doctorId,
    }));
    schedules.push(...newSchedules);
    setData(STORAGE_KEYS.SCHEDULES, schedules);
    return newSchedules;
  },

  getPatients(doctorId) {
    const appointments = getData(STORAGE_KEYS.APPOINTMENTS) || [];
    const patientIds = [...new Set(appointments.filter((a) => a.doctorId === doctorId).map((a) => a.patientId))];
    const users = getData(STORAGE_KEYS.USERS) || [];
    return users
      .filter((u) => patientIds.includes(u.id))
      .map(({ password: _, ...p }) => p);
  },

  getStatistics(doctorId) {
    const appointments = getData(STORAGE_KEYS.APPOINTMENTS) || [];
    const doctorAppointments = appointments.filter((a) => a.doctorId === doctorId);
    const today = new Date().toISOString().split('T')[0];
    return {
      todayAppointments: doctorAppointments.filter((a) => a.date === today).length,
      pendingAppointments: doctorAppointments.filter((a) => a.status === 'pending').length,
      completedAppointments: doctorAppointments.filter((a) => a.status === 'completed').length,
      cancelledAppointments: doctorAppointments.filter((a) => a.status === 'cancelled').length,
      totalAppointments: doctorAppointments.length,
      totalPatients: new Set(doctorAppointments.map((a) => a.patientId)).size,
    };
  },
};

/* ───────────────────── Appointments Service ───────────────────── */

export const AppointmentService = {
  getAll() {
    return getData(STORAGE_KEYS.APPOINTMENTS) || [];
  },

  getByPatient(patientId) {
    const appointments = getData(STORAGE_KEYS.APPOINTMENTS) || [];
    return appointments.filter((a) => a.patientId === patientId);
  },

  getByDoctor(doctorId) {
    const appointments = getData(STORAGE_KEYS.APPOINTMENTS) || [];
    return appointments.filter((a) => a.doctorId === doctorId);
  },

  create(appointmentData) {
    const appointments = getData(STORAGE_KEYS.APPOINTMENTS) || [];
    const newAppointment = {
      ...appointmentData,
      id: getNextId(STORAGE_KEYS.APPOINTMENTS),
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    appointments.push(newAppointment);
    setData(STORAGE_KEYS.APPOINTMENTS, appointments);

    // Create notification for doctor
    const patient = getData(STORAGE_KEYS.USERS)?.find((u) => u.id === appointmentData.patientId);
    if (patient) {
      NotificationService.create({
        userId: appointmentData.doctorId,
        title: 'موعد جديد',
        message: `لديك حجز جديد من المريض ${patient.name} بتاريخ ${appointmentData.date}`,
        type: 'new_appointment',
      });
    }

    return newAppointment;
  },

  updateStatus(appointmentId, status) {
    const appointments = getData(STORAGE_KEYS.APPOINTMENTS) || [];
    const index = appointments.findIndex((a) => a.id === appointmentId);
    if (index === -1) return null;
    appointments[index].status = status;
    setData(STORAGE_KEYS.APPOINTMENTS, appointments);

    // Notify patient
    const appointment = appointments[index];
    const doctor = getData(STORAGE_KEYS.USERS)?.find((u) => u.id === appointment.doctorId);
    const statusMessages = {
      confirmed: `تم تأكيد موعدك مع ${doctor?.name} بتاريخ ${appointment.date}`,
      completed: `تم إكمال موعدك مع ${doctor?.name}`,
      cancelled: `تم إلغاء موعدك مع ${doctor?.name} بتاريخ ${appointment.date}`,
    };
    const statusTitles = {
      confirmed: 'تأكيد موعد',
      completed: 'اكتمال موعد',
      cancelled: 'إلغاء موعد',
    };
    if (statusMessages[status]) {
      NotificationService.create({
        userId: appointment.patientId,
        title: statusTitles[status],
        message: statusMessages[status],
        type: `appointment_${status}`,
      });
    }

    return appointments[index];
  },
};

/* ───────────────────── Notifications Service ───────────────────── */

export const NotificationService = {
  getByUser(userId) {
    const notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    return notifications.filter((n) => n.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  getUnreadCount(userId) {
    const notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    return notifications.filter((n) => n.userId === userId && !n.isRead).length;
  },

  create(notificationData) {
    const notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    const newNotification = {
      ...notificationData,
      id: getNextId(STORAGE_KEYS.NOTIFICATIONS),
      isRead: false,
      createdAt: new Date().toISOString().split('T')[0],
    };
    notifications.push(newNotification);
    setData(STORAGE_KEYS.NOTIFICATIONS, notifications);
    return newNotification;
  },

  markAsRead(notificationId) {
    const notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    const index = notifications.findIndex((n) => n.id === notificationId);
    if (index !== -1) {
      notifications[index].isRead = true;
      setData(STORAGE_KEYS.NOTIFICATIONS, notifications);
    }
  },

  markAllAsRead(userId) {
    const notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    notifications.forEach((n) => {
      if (n.userId === userId) n.isRead = true;
    });
    setData(STORAGE_KEYS.NOTIFICATIONS, notifications);
  },
};

/* ───────────────────── Medical Records Service ───────────────────── */

export const MedicalRecordService = {
  getByPatient(patientId) {
    const records = getData(STORAGE_KEYS.MEDICAL_RECORDS) || [];
    return records.filter((r) => r.patientId === patientId);
  },

  getByDoctor(doctorId) {
    const records = getData(STORAGE_KEYS.MEDICAL_RECORDS) || [];
    return records.filter((r) => r.doctorId === doctorId);
  },

  create(recordData) {
    const records = getData(STORAGE_KEYS.MEDICAL_RECORDS) || [];
    const newRecord = {
      ...recordData,
      id: getNextId(STORAGE_KEYS.MEDICAL_RECORDS),
      createdAt: new Date().toISOString().split('T')[0],
    };
    records.push(newRecord);
    setData(STORAGE_KEYS.MEDICAL_RECORDS, records);
    return newRecord;
  },
};

/* ───────────────────── Patients Service ───────────────────── */

export const PatientService = {
  getAll() {
    const users = getData(STORAGE_KEYS.USERS) || [];
    return users.filter((u) => u.role === 'patient').map(({ password: _, ...p }) => p);
  },

  getById(id) {
    const users = getData(STORAGE_KEYS.USERS) || [];
    const patient = users.find((u) => u.id === id && u.role === 'patient');
    if (!patient) return null;
    const { password: _, ...safe } = patient;
    return safe;
  },

  getStatistics(patientId) {
    const appointments = getData(STORAGE_KEYS.APPOINTMENTS) || [];
    const patientAppointments = appointments.filter((a) => a.patientId === patientId);
    const today = new Date().toISOString().split('T')[0];
    return {
      upcomingAppointments: patientAppointments.filter((a) => a.date >= today && a.status !== 'cancelled').length,
      completedAppointments: patientAppointments.filter((a) => a.status === 'completed').length,
      cancelledAppointments: patientAppointments.filter((a) => a.status === 'cancelled').length,
      totalAppointments: patientAppointments.length,
    };
  },
};
