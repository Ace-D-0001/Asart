import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ContactPage = () => {
  const { settings } = useOutletContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Architectural Commission',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Contact & Inquiries — ASADULLAH';
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate sending inquiry email
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: 'Architectural Commission',
        message: '',
      });
    }, 800);
  };

  const address = settings?.address || 'Jagonnathpur, Vatara, Khilkhet, Dhaka, Bangladesh';
  const email = settings?.email || 'asadullah2305031003@diu.edu.bd';
  const phone = settings?.phone || '+880 1831 350583';

  return (
    <div className="pt-28 sm:pt-36 pb-24 sm:pb-32 px-6 sm:px-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-4xl mb-16 sm:mb-20">
        <span className="text-xs font-mono uppercase tracking-super-wide text-fg-subtle block mb-3">
          Dialogue & Collaborations
        </span>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-fg font-normal tracking-tightest leading-tight">
          Contact Studio
        </h1>
        <p className="text-base sm:text-lg text-fg-muted font-normal mt-4 leading-relaxed max-w-2xl">
          We welcome inquiries regarding new architectural commissions, spatial master planning, environmental research collaborations, and lecture invitations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left: Studio Coordinates */}
        <div className="lg:col-span-5 space-y-10">
          <div className="bg-bg-alt p-8 sm:p-10 border border-border space-y-8">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-fg border-b border-border pb-3">
              Studio Coordinates
            </h3>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-fg-subtle mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-fg-subtle block mb-1">
                    Address
                  </span>
                  <p className="text-fg leading-relaxed">{address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-fg-subtle mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-fg-subtle block mb-1">
                    General & Commission Inquiries
                  </span>
                  <a href={`mailto:${email}`} className="text-fg hover:underline">
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-fg-subtle mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-fg-subtle block mb-1">
                    Telephone
                  </span>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-fg hover:underline">
                    {phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border text-xs text-fg-subtle leading-relaxed">
              <p>Studio visits and portfolio viewings by prior appointment only.</p>
            </div>
          </div>

          {/* Location Map Preview */}
          <div className="aspect-[16/9] w-full bg-bg-alt border border-border relative overflow-hidden flex items-center justify-center p-6 text-center">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-fg-subtle block">
                Geographic Coordinates
              </span>
              <p className="font-mono text-sm text-fg">
                23°47'54.2"N 90°25'18.8"E
              </p>
              <p className="text-xs text-fg-muted">Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>

        {/* Right: Commission & Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="bg-bg border border-border p-8 sm:p-10 space-y-6">
            <div className="border-b border-border pb-4">
              <h2 className="font-display text-2xl text-fg font-normal">
                Direct Inquiry
              </h2>
              <p className="text-xs text-fg-muted mt-1">
                Please complete the form below. A studio partner will respond within two business days.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-display text-xl text-fg font-normal">
                  Inquiry Received
                </h3>
                <p className="text-sm text-fg-muted max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to ASADULLAH. Your message has been forwarded to our practice coordination team.
                </p>
                <Button variant="secondary" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required={true}
                  />

                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@domain.com"
                    required={true}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+880 ..."
                  />

                  <Input
                    label="Subject / Typology"
                    name="projectType"
                    type="select"
                    value={formData.projectType}
                    onChange={handleChange}
                    options={[
                      'Architectural Commission',
                      'Cultural / Public Project',
                      'Residential Design',
                      'Research Collaboration',
                      'Press & Media Inquiry',
                      'Academic / Lecture Invitation',
                      'Other Inquiry',
                    ]}
                  />
                </div>

                <Input
                  label="Message / Project Scope"
                  name="message"
                  type="textarea"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Please describe your site, programmatic requirements, or collaboration proposal..."
                  required={true}
                />

                <Button
                  type="submit"
                  variant="primary"
                  loading={submitting}
                  icon={Send}
                  className="w-full sm:w-auto"
                >
                  Submit Inquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
