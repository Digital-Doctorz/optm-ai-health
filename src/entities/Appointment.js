import { base44 } from '../api/base44Client';

// Helper for localStorage fallback
const STORAGE_KEY = 'optm_appointments';

const getLocalAppointments = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const saveLocalAppointments = (appointments) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
};

const Appointment = {
  list: async (sort = '-created_date') => {
    try {
      // Prioritize Base44 if entities are available
      if (base44.entities && base44.entities.Appointment) {
        // If user is admin, they might need service role access to see all
        const client = base44.asServiceRole || base44;
        return await client.entities.Appointment.list({ sort });
      }
    } catch (e) {
      console.warn('Base44 Appointment.list failed, using local storage:', e.message);
    }
    
    // Fallback to localStorage
    const local = getLocalAppointments();
    return local.sort((a, b) => new Date(b.created_date || b.appointmentDate) - new Date(a.created_date || a.appointmentDate));
  },

  create: async (data) => {
    const newRecord = {
      ...data,
      status: data.status || 'Pending',
      created_date: new Date().toISOString(),
    };

    try {
      if (base44.entities && base44.entities.Appointment) {
        return await base44.entities.Appointment.create(newRecord);
      }
    } catch (e) {
      console.warn('Base44 Appointment.create failed, saving locally:', e.message);
    }

    // Fallback to localStorage
    const local = getLocalAppointments();
    const withId = { ...newRecord, id: newRecord.id || `local-${Date.now()}` };
    local.push(withId);
    saveLocalAppointments(local);
    return withId;
  },

  update: async (id, data) => {
    try {
      if (base44.entities && base44.entities.Appointment) {
        const client = base44.asServiceRole || base44;
        return await client.entities.Appointment.update(id, data);
      }
    } catch (e) {
      console.warn('Base44 Appointment.update failed, updating locally:', e.message);
    }

    // Fallback to localStorage
    const local = getLocalAppointments();
    const index = local.findIndex(a => (a.id === id || a.appointmentId === id));
    if (index !== -1) {
      local[index] = { ...local[index], ...data, updated_date: new Date().toISOString() };
      saveLocalAppointments(local);
      return local[index];
    }
    return null;
  },

  delete: async (id) => {
    try {
      if (base44.entities && base44.entities.Appointment) {
        const client = base44.asServiceRole || base44;
        await client.entities.Appointment.delete(id);
        return;
      }
    } catch (e) {
      console.warn('Base44 Appointment.delete failed, deleting locally:', e.message);
    }

    // Fallback to localStorage
    const local = getLocalAppointments();
    const filtered = local.filter(a => (a.id !== id && a.appointmentId !== id));
    saveLocalAppointments(filtered);
  },

  get: async (id) => {
    try {
      if (base44.entities && base44.entities.Appointment) {
        return await base44.entities.Appointment.get(id);
      }
    } catch (e) {
      console.warn('Base44 Appointment.get failed, fetching locally:', e.message);
    }

    const local = getLocalAppointments();
    return local.find(a => (a.id === id || a.appointmentId === id)) || null;
  }
};

export { Appointment };
export default Appointment;

