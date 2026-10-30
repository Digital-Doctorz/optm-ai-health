/**
 * Appointment — local storage repository.
 *
 * The Base44 entity API this used to call is retired (404). Appointments are
 * now persisted in the browser only. This is not a booking backend: it exists
 * so the (now removed) admin dashboard and any local form flow can round-trip
 * data without a server.
 */

const STORAGE_KEY = 'optm_appointments';

function readStore() {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStore(appointments) {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    }
  } catch {
    // Storage may be unavailable (private mode / quota). Nothing to do.
  }
}

function recordDate(record) {
  return new Date(record.created_date || record.appointmentDate || 0).getTime() || 0;
}

const Appointment = {
  list: async () => {
    const local = readStore();
    return local.sort((a, b) => recordDate(b) - recordDate(a));
  },

  create: async (data) => {
    const local = readStore();
    const record = {
      ...data,
      id: data.id || `local-${Date.now()}`,
      status: data.status || 'Pending',
      created_date: data.created_date || new Date().toISOString(),
    };
    local.push(record);
    writeStore(local);
    return record;
  },

  update: async (id, data) => {
    const local = readStore();
    const index = local.findIndex((a) => a.id === id || a.appointmentId === id);
    if (index === -1) return null;
    local[index] = { ...local[index], ...data, updated_date: new Date().toISOString() };
    writeStore(local);
    return local[index];
  },

  delete: async (id) => {
    const local = readStore();
    writeStore(local.filter((a) => a.id !== id && a.appointmentId !== id));
  },

  get: async (id) => {
    const local = readStore();
    return local.find((a) => a.id === id || a.appointmentId === id) || null;
  },
};

export { Appointment };
export default Appointment;
