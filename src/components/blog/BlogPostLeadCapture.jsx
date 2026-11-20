import React, { useState } from 'react';
import { Download, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function BlogPostLeadCapture({ articleTitle, slug }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    condition: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    // Submit to FormSubmit.co
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formsubmit.co/digitaldoctors.sales@gmail.com', {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`Lead form failed with HTTP ${response.status}`);
      }

      setIsSubmitted(true);

      // Track conversion
      if (window.gtag) {
        window.gtag('event', 'lead_capture', {
          event_category: 'Blog',
          event_label: articleTitle,
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitError('We could not submit that. Please try again, or call +91-9555-9555-95.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border-2 border-green-600 rounded-xl p-8 text-center mb-8">
        <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-700">Your complete guide is being sent to your email. Check your inbox in a few minutes.</p>
      </div>
    );
  }

  return (
    <section className="bg-gradient-to-br from-blue-600 to-green-600 rounded-xl p-6 md:p-8 mb-8 text-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <Download className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Download Complete Guide (FREE)</h2>
          <p className="text-blue-100">Get the full treatment protocol, timeline, and patient success stories sent to your email.</p>
        </div>

        {submitError && (
          <div role="alert" className="mb-4 rounded-lg border border-white/40 bg-white/15 p-3 text-sm text-white">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="_subject" value={`New Lead: ${articleTitle}`} />
          <input type="hidden" name="_next" value={`https://optmhealthcare.com/thank-you-download`} />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="article" value={articleTitle} />
          <input type="hidden" name="slug" value={slug} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="text"
              name="name"
              placeholder="Your Full Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-white/90 text-gray-900"
            />
            <Input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-white/90 text-gray-900"
            />
            <Input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              pattern="[\+]?[0-9\s\-\(\)]{10,}"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="bg-white/90 text-gray-900"
            />
            <select
              name="city"
              aria-label="Select Your City"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="bg-white/90 text-gray-900 rounded-md border border-gray-300 px-3 py-2"
            >
              <option value="">Select Your City</option>
              <option value="Delhi">Delhi</option>
              <option value="Kolkata">Kolkata</option>
              <option value="Panchkula">Panchkula</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <select
            name="condition"
            aria-label="Select Primary Concern"
            required
            value={formData.condition}
            onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
            className="w-full bg-white/90 text-gray-900 rounded-md border border-gray-300 px-3 py-2"
          >
            <option value="">Select Primary Concern</option>
            <option value="Knee Pain">Knee Pain/Osteoarthritis</option>
            <option value="Back Pain">Back Pain</option>
            <option value="Sciatica">Sciatica</option>
            <option value="Arthritis">Arthritis</option>
            <option value="Other">Other</option>
          </select>

          <div className="flex items-start">
            <input
              type="checkbox"
              id="consent"
              name="consent"
              required
              className="mt-1 mr-2"
            />
            <label htmlFor="consent" className="text-sm text-blue-100">
              I agree to receive information about pain treatment options
            </label>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 text-lg"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Complete Guide (PDF)
          </Button>

          <p className="text-xs text-center text-blue-100">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </form>
      </div>
    </section>
  );
}