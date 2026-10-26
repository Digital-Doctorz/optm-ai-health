// Appointment booking via WhatsApp. Base44 storage was removed (see /deprecated/base44).
// Bookings are sent as a prefilled WhatsApp message to the clinic number in seo/constants.
import { CLINICS } from '@/seo/constants';

const DEFAULT_WHATSAPP = CLINICS.delhi?.whatsapp || '919555955595';

function whatsappNumberFor(location = '') {
  const key = String(location).toLowerCase();
  const clinic = Object.values(CLINICS).find(
    (c) => c && key && (key.includes(String(c.key || '').toLowerCase()) || String(c.addressLocality || '').toLowerCase().includes(key))
  );
  return (clinic && clinic.whatsapp) || DEFAULT_WHATSAPP;
}

export function buildWhatsAppBookingUrl(data = {}) {
  const lines = [
    'Hello OPTM Healthcare, I would like to book an appointment.',
    data.name && `Name: ${data.name}`,
    data.age && `Age: ${data.age}`,
    data.sex && `Sex: ${data.sex}`,
    data.contactNumber && `Phone: ${data.contactNumber}`,
    data.location && `Clinic: ${data.location}`,
    data.appointmentDate && `Preferred date: ${data.appointmentDate}`,
    data.preferredTime && `Preferred time: ${data.preferredTime}`,
    data.problemDescription && `Problem: ${data.problemDescription}`,
  ].filter(Boolean);
  return `https://wa.me/${whatsappNumberFor(data.location)}?text=${encodeURIComponent(lines.join('\n'))}`;
}

const Appointment = {
  create: async (data) => {
    const whatsappUrl = buildWhatsAppBookingUrl(data);
    if (typeof window !== 'undefined') {
      const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = whatsappUrl;
    }
    return { ...data, whatsappUrl, status: 'Sent via WhatsApp' };
  },
};

export { Appointment };
export default Appointment;
