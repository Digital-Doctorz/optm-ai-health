import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, X, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Appointment } from '../entities/Appointment';
import { useLanguage } from './hooks/useLanguage';

export default function AppointmentModal({ isOpen, onClose, defaultLocation = "" }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    sex: 'Male',
    contactNumber: '',
    problemDescription: '',
    location: defaultLocation || 'Delhi',
    appointmentDate: new Date(),
    preferredTime: '10:00 AM',
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    if (defaultLocation) {
      setFormData(prev => ({ ...prev, location: defaultLocation }));
    }
  }, [defaultLocation]);
  
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = t('appointmentModal.errorName');
    if (!formData.contactNumber) newErrors.contactNumber = t('appointmentModal.errorContactNumber');
    else if (!/^\d{10}$/.test(formData.contactNumber)) newErrors.contactNumber = t('appointmentModal.errorContactNumberFormat');
    if (!formData.problemDescription) newErrors.problemDescription = t('appointmentModal.errorProblemDescription');
    if (!formData.appointmentDate) newErrors.appointmentDate = t('appointmentModal.errorAppointmentDate');
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const appointmentDateTime = `${formData.appointmentDate.toISOString().split('T')[0]}T${formData.preferredTime}`;
      const appointmentId = `APPT-${Date.now()}`;

      const result = await Appointment.create({ 
        ...formData, 
        appointmentId,
        appointmentDate: formData.appointmentDate.toISOString().split('T')[0],
        appointmentDateTime
      });

      setWhatsappUrl(result?.whatsappUrl || '');
      setIsSuccess(true);

      // Track successful booking
      if (window.gtag) {
        window.gtag('event', 'appointment_booked', {
          event_category: 'Appointment',
          event_label: formData.location,
          value: 1800
        });
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert(t('appointmentModal.errorMessage') || "There was an error booking your appointment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setWhatsappUrl('');
    setFormData({
      name: '',
      age: '',
      sex: 'Male',
      contactNumber: '',
      problemDescription: '',
      location: defaultLocation || 'Delhi',
      appointmentDate: new Date(),
      preferredTime: '10:00 AM',
    });
    setErrors({});
    onClose();
  };
  
  const timeSlots = Array.from({ length: 17 }, (_, i) => {
    const hour24 = 10 + Math.floor(i / 2);
    const minute = i % 2 === 0 ? '00' : '30';
    const suffix = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 > 12 ? hour24 - 12 : hour24;
    return `${hour12}:${minute} ${suffix}`;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
            role="dialog"
            aria-labelledby="appointment-modal-title"
            aria-modal="true"
          >
            <div className="flex justify-between items-center p-4 border-b">
              <h2 id="appointment-modal-title" className="text-xl font-bold text-gray-800">
                {isSuccess ? t('appointmentModal.confirmationTitle') : t('appointmentModal.title')}
              </h2>
              <button 
                onClick={handleClose} 
                className="text-gray-500 hover:text-gray-800"
                aria-label={t('common.close')}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {isSuccess ? (
              <div className="p-8 text-center flex flex-col items-center justify-center flex-grow">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
                  <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('appointmentModal.thankYou', { name: formData.name })}</h3>
                <p className="text-gray-600 mb-6 max-w-md">
                  {t('appointmentModal.confirmationMessage', { date: formData.appointmentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), time: formData.preferredTime })}
                </p>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-booking-link"
                    className="mb-4 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700"
                  >
                    Send booking on WhatsApp
                  </a>
                )}
                <p className="text-sm text-gray-500 mb-4">If WhatsApp did not open, tap the button above to send your booking details.</p>
                <Button onClick={handleClose} className="w-full sm:w-auto">
                  {t('common.done')}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="appt-name" className="text-sm font-medium text-gray-700">{t('appointmentModal.fullName')} *</label>
                    <Input 
                      id="appt-name"
                      name="name"
                      value={formData.name} 
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                      placeholder={t('appointmentModal.fullNamePlaceholder')} 
                      className={errors.name ? 'border-red-500' : ''}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="appt-contact" className="text-sm font-medium text-gray-700">{t('appointmentModal.contactNumber')} *</label>
                    <Input 
                      id="appt-contact"
                      name="contactNumber"
                      value={formData.contactNumber} 
                      onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })} 
                      placeholder={t('appointmentModal.contactNumberPlaceholder')} 
                      className={errors.contactNumber ? 'border-red-500' : ''} 
                    />
                    {errors.contactNumber && <p className="text-xs text-red-500 mt-1">{errors.contactNumber}</p>}
                  </div>
                  <div>
                    <label htmlFor="appt-age" className="text-sm font-medium text-gray-700">{t('appointmentModal.age')}</label>
                    <Input 
                      id="appt-age"
                      name="age"
                      value={formData.age} 
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })} 
                      placeholder={t('appointmentModal.agePlaceholder')} 
                      type="number" 
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">{t('appointmentModal.sex')}</label>
                    <Select value={formData.sex} onValueChange={(value) => setFormData({ ...formData, sex: value })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">{t('appointmentModal.male')}</SelectItem>
                        <SelectItem value="Female">{t('appointmentModal.female')}</SelectItem>
                        <SelectItem value="Other">{t('appointmentModal.other')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">{t('appointmentModal.location')} *</label>
                    <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Delhi">{t('appointmentModal.delhi')}</SelectItem>
                        <SelectItem value="Kolkata">{t('appointmentModal.kolkata')}</SelectItem>
                        <SelectItem value="Panchkula">{t('appointmentModal.panchkula')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">{t('appointmentModal.preferredDate')} *</label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={`w-full justify-start font-normal ${!formData.appointmentDate && "text-muted-foreground"}`}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.appointmentDate ? formData.appointmentDate.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : <span>{t('appointmentModal.pickDate')}</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={formData.appointmentDate} onSelect={(date) => setFormData({ ...formData, appointmentDate: date })} initialFocus />
                      </PopoverContent>
                    </Popover>
                    {errors.appointmentDate && <p className="text-xs text-red-500 mt-1">{errors.appointmentDate}</p>}
                  </div>
                   <div>
                    <label className="text-sm font-medium text-gray-700">{t('appointmentModal.preferredTime')} *</label>
                    <Select value={formData.preferredTime} onValueChange={(value) => setFormData({ ...formData, preferredTime: value })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {timeSlots.map(time => <SelectItem key={time} value={time}>{time}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label htmlFor="appt-problem" className="text-sm font-medium text-gray-700">{t('appointmentModal.problemDescription')} *</label>
                  <Textarea 
                    id="appt-problem"
                    name="problemDescription"
                    value={formData.problemDescription} 
                    onChange={(e) => setFormData({ ...formData, problemDescription: e.target.value })} 
                    placeholder={t('appointmentModal.problemDescriptionPlaceholder')} 
                    className={`min-h-[100px] ${errors.problemDescription ? 'border-red-500' : ''}`} 
                  />
                  {errors.problemDescription && <p className="text-xs text-red-500 mt-1">{errors.problemDescription}</p>}
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                  <h4 className="font-bold text-green-800">{t('appointmentModal.packageIncludes')}</h4>
                  <ul className="list-disc list-inside text-sm text-green-700 mt-2 space-y-1">
                    <li>{t('appointmentModal.package1')}</li>
                    <li>{t('appointmentModal.package2')}</li>
                    <li>{t('appointmentModal.package3')}</li>
                    <li>{t('appointmentModal.package4')}</li>
                    <li>{t('appointmentModal.package5')}</li>
                  </ul>
                </div>
                
                <div className="flex items-center justify-between pt-4">
                  <span className="text-xs text-gray-500">{t('appointmentModal.note')}</span>
                  <div className="flex gap-3">
                    <Button type="button" variant="outline" onClick={handleClose}>{t('common.cancel')}</Button>
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? t('appointmentModal.booking') : t('appointmentModal.bookAppointment')}
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}