import React, { useState } from 'react';
import { Download, Mail, Phone, MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

/**
 * Email Capture Form for Blog Lead Generation
 */
export default function EmailCaptureForm({ 
  articleTitle = "Healthcare Guide",
  downloadText = "Download Complete Guide (PDF)",
  inline = false
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    condition: '',
    consent: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // FormSubmit.co integration. NOTE: posts lead PII (name, email, phone,
    // city) to a third-party relay — the endpoint is the existing one and is
    // intentionally unchanged here, but it should move to a first-party
    // backend before this form handles regulated health data.
    const form = e.target;
    const payload = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: payload,
        headers: { 'Accept': 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`Lead form failed with HTTP ${response.status}`);
      }

      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', city: '', condition: '', consent: false });
    } catch (error) {
      // A network error still means the browser may have completed the POST
      // after a redirect; report it as unknown rather than claiming success.
      console.error('Form submission error:', error);
      setSubmitError('We could not submit that. Please try again, or call +91-9555-9555-95.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 border-2 border-green-600 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Download className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-700 mb-4">Your guide is being prepared and sent to your inbox shortly.</p>
      </div>
    );
  }

  return (
    <div className={`${inline ? 'bg-gradient-to-br from-green-50 to-blue-50' : 'bg-white'} border-2 border-green-600 rounded-xl p-6 md:p-8 shadow-lg my-8`}>
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
          <Download className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Get Your Free Complete Guide
        </h3>
        <p className="text-gray-600">
          Expert advice on natural pain management delivered to your inbox
        </p>
      </div>

      {submitError && (
        <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {submitError}
        </div>
      )}

      <form
        action="https://formsubmit.co/digitaldoctors.sales@gmail.com"
        method="POST"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input type="hidden" name="_subject" value={`New Lead: ${articleTitle} Download`} />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <Input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="w-full"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full pl-10"
            />
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number *
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+91 98765 43210"
              pattern="[\+]?[0-9\s\-\(\)]{10,}"
              className="w-full pl-10"
            />
          </div>
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
            Your City *
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:border-transparent"
            >
              <option value="">Select City</option>
              <option value="Delhi">Delhi</option>
              <option value="Kolkata">Kolkata</option>
              <option value="Panchkula">Panchkula</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="condition" className="block text-sm font-medium text-gray-700 mb-1">
            Primary Concern *
          </label>
          <select
            id="condition"
            name="condition"
            value={formData.condition}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-600 focus:border-transparent"
          >
            <option value="">Select condition</option>
            <option value="Knee Pain">Knee Pain/Osteoarthritis</option>
            <option value="Back Pain">Back Pain</option>
            <option value="Sciatica">Sciatica</option>
            <option value="Arthritis">Arthritis</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="flex items-start">
          <input
            type="checkbox"
            id="consent"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            required
            className="mt-1 mr-2"
          />
          <label htmlFor="consent" className="text-sm text-gray-600">
            I agree to receive information about pain treatment options from OPTM Healthcare
          </label>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 text-lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Download className="w-5 h-5 mr-2" />
              {downloadText}
            </>
          )}
        </Button>

        <p className="text-xs text-center text-gray-500 mt-4">
          We respect your privacy. Unsubscribe anytime. No spam, ever.
        </p>
      </form>
    </div>
  );
}