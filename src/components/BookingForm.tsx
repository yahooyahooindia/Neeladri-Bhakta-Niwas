import React, { useState } from 'react';
import { HOTEL_INFO, TRANSLATIONS } from '../data/hotelData';
import { Language, BookingInquiry } from '../types';
import { Send, Calendar, Users, Phone, User, FileText, CheckCircle2 } from 'lucide-react';
import { trackFormSubmission, trackWhatsAppClick } from '../utils/analytics';

interface BookingFormProps {
  currentLang: Language;
  preselectedRoom?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  currentLang,
  preselectedRoom = 'Double Bed Room',
}) => {
  const t = TRANSLATIONS[currentLang];

  // Default dates: tomorrow and day after
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 3);
  const dayAfterStr = dayAfter.toISOString().split('T')[0];

  const [formData, setFormData] = useState<BookingInquiry>({
    guestName: '',
    mobileNumber: '',
    roomType: preselectedRoom,
    checkInDate: tomorrowStr,
    checkOutDate: dayAfterStr,
    numberOfGuests: '2 Guests',
    specialRequest: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingInquiry, string>>>({});
  const [submittedStatus, setSubmittedStatus] = useState<boolean>(false);

  // Update roomType when prop changes
  React.useEffect(() => {
    if (preselectedRoom) {
      setFormData((prev) => ({ ...prev, roomType: preselectedRoom }));
    }
  }, [preselectedRoom]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingInquiry]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Partial<Record<keyof BookingInquiry, string>> = {};

    if (!formData.guestName.trim()) {
      newErrors.guestName = 'Please enter your full name';
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Please enter your mobile phone number';
    } else if (formData.mobileNumber.trim().length < 10) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.checkInDate) {
      newErrors.checkInDate = 'Please select check-in date';
    }

    if (!formData.checkOutDate) {
      newErrors.checkOutDate = 'Please select check-out date';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Generate neat WhatsApp message matching the prompt criteria
    const message = `Hello Neeladri Bhakta Niwas,

I would like to inquire about booking a ${formData.roomType}.

Guest Details:
- Name: ${formData.guestName.trim()}
- Mobile: ${formData.mobileNumber.trim()}
- Check-in Date: ${formData.checkInDate}
- Check-out Date: ${formData.checkOutDate}
- Number of Guests: ${formData.numberOfGuests}
${formData.specialRequest.trim() ? `- Special Request: ${formData.specialRequest.trim()}\n` : ''}
Please share the room availability, price, and booking details.

Thank you.`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `${HOTEL_INFO.whatsappBaseUrl}?text=${encoded}`;

    // Track conversion events
    trackFormSubmission(formData.roomType, formData.numberOfGuests);
    trackWhatsAppClick('Booking Form Submit', formData.roomType);

    setSubmittedStatus(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="py-20 sm:py-28 bg-[#FFF3E2] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Form Container */}
        <div className="bg-white rounded-2xl border border-[#E9D7BC] shadow-xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          {/* Subtle Golden Top Border */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#B77A16] via-[#DF9E32] to-[#B77A16]" />

          {/* Form Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16] block mb-2">
              WhatsApp Booking Inquiry
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#30251D] mb-3">
              {t.bookingFormHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#30251D]/75 leading-relaxed font-light">
              {t.bookingFormSub}
            </p>
          </div>

          {submittedStatus && (
            <div className="mb-8 p-4 rounded-lg bg-[#FFF9F0] border border-[#B77A16] text-[#30251D] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#B77A16] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm">
                <p className="font-semibold">WhatsApp Inquiry Launched</p>
                <p className="text-[#30251D]/75 mt-0.5">
                  Your inquiry message was opened in WhatsApp. Simply tap "Send" in WhatsApp to deliver your dates and room choice to the hotel reception.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Guest Name */}
              <div>
                <label className="block text-xs font-semibold text-[#30251D] mb-2 uppercase tracking-wider">
                  Guest Name <span className="text-[#B77A16]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#B77A16] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    name="guestName"
                    value={formData.guestName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-lg border bg-[#FFFDF9] text-sm text-[#30251D] focus:outline-none focus:ring-2 focus:ring-[#B77A16] transition-colors ${
                      errors.guestName ? 'border-red-400' : 'border-[#E9D7BC]'
                    }`}
                  />
                </div>
                {errors.guestName && (
                  <p className="text-red-500 text-xs mt-1.5">{errors.guestName}</p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-semibold text-[#30251D] mb-2 uppercase tracking-wider">
                  Mobile Number <span className="text-[#B77A16]">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#B77A16] absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-lg border bg-[#FFFDF9] text-sm text-[#30251D] focus:outline-none focus:ring-2 focus:ring-[#B77A16] transition-colors ${
                      errors.mobileNumber ? 'border-red-400' : 'border-[#E9D7BC]'
                    }`}
                  />
                </div>
                {errors.mobileNumber && (
                  <p className="text-red-500 text-xs mt-1.5">{errors.mobileNumber}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Room Type */}
              <div>
                <label className="block text-xs font-semibold text-[#30251D] mb-2 uppercase tracking-wider">
                  Room Type <span className="text-[#B77A16]">*</span>
                </label>
                <select
                  name="roomType"
                  value={formData.roomType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#E9D7BC] bg-[#FFFDF9] text-sm text-[#30251D] focus:outline-none focus:ring-2 focus:ring-[#B77A16]"
                >
                  <option value="Double Bed Room">Double Bed Room</option>
                  <option value="Triple Bed Room">Triple Bed Room</option>
                  <option value="Four Bed Room">Four Bed Room</option>
                  <option value="5+ Bed Family Group Room">5+ Bed Family Group Room</option>
                </select>
              </div>

              {/* Number of Guests */}
              <div>
                <label className="block text-xs font-semibold text-[#30251D] mb-2 uppercase tracking-wider">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-[#B77A16] absolute left-3.5 top-3.5" />
                  <select
                    name="numberOfGuests"
                    value={formData.numberOfGuests}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E9D7BC] bg-[#FFFDF9] text-sm text-[#30251D] focus:outline-none focus:ring-2 focus:ring-[#B77A16]"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5+ Guests (Family Group)">5+ Guests (Family Group)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Check-in Date */}
              <div>
                <label className="block text-xs font-semibold text-[#30251D] mb-2 uppercase tracking-wider">
                  Check-in Date <span className="text-[#B77A16]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#B77A16] absolute left-3.5 top-3.5" />
                  <input
                    type="date"
                    name="checkInDate"
                    value={formData.checkInDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-lg border bg-[#FFFDF9] text-sm text-[#30251D] focus:outline-none focus:ring-2 focus:ring-[#B77A16] ${
                      errors.checkInDate ? 'border-red-400' : 'border-[#E9D7BC]'
                    }`}
                  />
                </div>
                {errors.checkInDate && (
                  <p className="text-red-500 text-xs mt-1.5">{errors.checkInDate}</p>
                )}
              </div>

              {/* Check-out Date */}
              <div>
                <label className="block text-xs font-semibold text-[#30251D] mb-2 uppercase tracking-wider">
                  Check-out Date <span className="text-[#B77A16]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#B77A16] absolute left-3.5 top-3.5" />
                  <input
                    type="date"
                    name="checkOutDate"
                    value={formData.checkOutDate}
                    onChange={handleChange}
                    min={formData.checkInDate || new Date().toISOString().split('T')[0]}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-lg border bg-[#FFFDF9] text-sm text-[#30251D] focus:outline-none focus:ring-2 focus:ring-[#B77A16] ${
                      errors.checkOutDate ? 'border-red-400' : 'border-[#E9D7BC]'
                    }`}
                  />
                </div>
                {errors.checkOutDate && (
                  <p className="text-red-500 text-xs mt-1.5">{errors.checkOutDate}</p>
                )}
              </div>
            </div>

            {/* Special Request */}
            <div>
              <label className="block text-xs font-semibold text-[#30251D] mb-2 uppercase tracking-wider">
                Special Request (Optional)
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 text-[#B77A16] absolute left-3.5 top-3.5" />
                <textarea
                  name="specialRequest"
                  value={formData.specialRequest}
                  onChange={handleChange}
                  rows={2}
                  placeholder="e.g. Ground floor preferred, early check-in inquiry, elder assistance"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E9D7BC] bg-[#FFFDF9] text-sm text-[#30251D] focus:outline-none focus:ring-2 focus:ring-[#B77A16]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-md bg-[#B77A16] hover:bg-[#986510] active:scale-[0.99] text-white text-sm font-semibold tracking-wider uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Booking Inquiry on WhatsApp</span>
              </button>
            </div>

            {/* Transparent Policy Disclosure */}
            <p className="text-center text-[11px] text-[#30251D]/60 leading-normal">
              No payment is collected online. Clicking above will open WhatsApp with your inquiry to confirm availability and exact seasonal tariffs directly with Neeladri Bhakta Niwas.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
