"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Calendar, MapPin, Car, Mail, Phone, User, MessageSquare } from "lucide-react";

// Form Zod validation schema
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  location: z.string().min(1, "Please select a dealership location"),
  model: z.string().min(1, "Please select a model of interest"),
  date: z.string().min(1, "Please select a preferred date"),
  notes: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms to proceed",
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function TestDriveForm() {
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      location: "",
      model: "",
      date: "",
      notes: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    try {
      const response = await fetch("/api/test-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSubmitSuccessful(true);
      } else {
        setServerError(result.message || "Something went wrong. Please check your submission.");
      }
    } catch (err) {
      setServerError("Unable to connect to the reservation system. Please try again later.");
    }
  };

  const modelVal = watch("model");
  const locationVal = watch("location");

  return (
    <section
      id="book"
      className="relative min-h-screen w-full bg-obsidian-medium py-24 md:py-32 border-t border-obsidian-border flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 w-full relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.4em] text-gold font-medium block mb-3 animate-pulse">
            PRIVATE APPOINTMENT
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-white leading-tight">
            Reserve Your <span className="italic font-normal text-gold">Flight</span>
          </h2>
          <p className="max-w-lg mx-auto text-white/50 text-xs md:text-sm mt-4 leading-relaxed font-light">
            Due to extremely high global demand, test drives are restricted to verified applicants. 
            Fill out the request below, and a private coordinator will contact you.
          </p>
        </div>

        {/* Booking Card Container */}
        <div className="w-full max-w-2xl mx-auto rounded-2xl glassmorphism p-8 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl">
          <AnimatePresence mode="wait">
            {!isSubmitSuccessful ? (
              <motion.form
                key="booking-form"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6 md:space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {serverError && (
                  <div className="p-4 rounded-lg bg-red-950/40 border border-red-500/30 text-red-200 text-xs tracking-wider">
                    {serverError}
                  </div>
                )}

                {/* Input Fields Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase flex items-center gap-2">
                      <User size={12} className="text-gold" /> FULL NAME
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alexander Mercer"
                      {...register("name")}
                      className="w-full px-4 py-3 rounded-lg bg-obsidian-dark border border-white/15 focus:border-gold/50 text-sm text-white placeholder-white/20 transition-all duration-300 focus:outline-none"
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-400 tracking-wider mt-0.5">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase flex items-center gap-2">
                      <Mail size={12} className="text-gold" /> EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. alex@mercer.com"
                      {...register("email")}
                      className="w-full px-4 py-3 rounded-lg bg-obsidian-dark border border-white/15 focus:border-gold/50 text-sm text-white placeholder-white/20 transition-all duration-300 focus:outline-none"
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-400 tracking-wider mt-0.5">
                        {errors.email.message}
                      </span>
                    )}
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase flex items-center gap-2">
                      <Phone size={12} className="text-gold" /> PHONE NUMBER
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 555-0199"
                      {...register("phone")}
                      className="w-full px-4 py-3 rounded-lg bg-obsidian-dark border border-white/15 focus:border-gold/50 text-sm text-white placeholder-white/20 transition-all duration-300 focus:outline-none"
                    />
                    {errors.phone && (
                      <span className="text-[10px] text-red-400 tracking-wider mt-0.5">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>

                  {/* Date field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase flex items-center gap-2">
                      <Calendar size={12} className="text-gold" /> PREFERRED DATE
                    </label>
                    <input
                      type="date"
                      {...register("date")}
                      className="w-full px-4 py-3 rounded-lg bg-obsidian-dark border border-white/15 focus:border-gold/50 text-sm text-white transition-all duration-300 focus:outline-none [color-scheme:dark]"
                    />
                    {errors.date && (
                      <span className="text-[10px] text-red-400 tracking-wider mt-0.5">
                        {errors.date.message}
                      </span>
                    )}
                  </div>

                  {/* Model dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase flex items-center gap-2">
                      <Car size={12} className="text-gold" /> MODEL OF INTEREST
                    </label>
                    <select
                      {...register("model")}
                      className={`w-full px-4 py-3 rounded-lg bg-obsidian-dark border border-white/15 focus:border-gold/50 text-sm transition-all duration-300 focus:outline-none ${
                        modelVal ? "text-white" : "text-white/20"
                      }`}
                    >
                      <option value="" disabled hidden>Select your model...</option>
                      <option value="Aether One Hypercar" className="text-white">Aether One (2,000 HP Coupe)</option>
                      <option value="Aether Roadster" className="text-white">Aether Roadster (Open-Top)</option>
                    </select>
                    {errors.model && (
                      <span className="text-[10px] text-red-400 tracking-wider mt-0.5">
                        {errors.model.message}
                      </span>
                    )}
                  </div>

                  {/* Location dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase flex items-center gap-2">
                      <MapPin size={12} className="text-gold" /> RESERVATION CENTER
                    </label>
                    <select
                      {...register("location")}
                      className={`w-full px-4 py-3 rounded-lg bg-obsidian-dark border border-white/15 focus:border-gold/50 text-sm transition-all duration-300 focus:outline-none ${
                        locationVal ? "text-white" : "text-white/20"
                      }`}
                    >
                      <option value="" disabled hidden>Select showroom...</option>
                      <option value="Monaco Center" className="text-white">Monaco Bay Showroom</option>
                      <option value="Geneva Center" className="text-white">Geneva Luxury Lounge</option>
                      <option value="London Center" className="text-white">London Mayfair Gallery</option>
                      <option value="Silicon Valley Center" className="text-white">Palo Alto Tech Studio</option>
                      <option value="Tokyo Center" className="text-white">Tokyo Ginza Pavilion</option>
                    </select>
                    {errors.location && (
                      <span className="text-[10px] text-red-400 tracking-wider mt-0.5">
                        {errors.location.message}
                      </span>
                    )}
                  </div>
                </div>

                {/* Notes field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] tracking-[0.2em] font-semibold text-white/50 uppercase flex items-center gap-2">
                    <MessageSquare size={12} className="text-gold" /> ADDITIONAL INQUIRIES
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Specify special bespoke requests, customization options, or current fleet vehicles..."
                    {...register("notes")}
                    className="w-full px-4 py-3 rounded-lg bg-obsidian-dark border border-white/15 focus:border-gold/50 text-sm text-white placeholder-white/20 transition-all duration-300 focus:outline-none resize-none"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="flex flex-col gap-1.5 pt-2">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      {...register("consent")}
                      className="mt-0.5 accent-gold cursor-pointer"
                    />
                    <span className="text-[10px] md:text-xs text-white/40 group-hover:text-white/60 transition-colors leading-relaxed font-light">
                      I authorize Aether Dynamics to process my credentials and contact me via phone/email. I verify that I am an accredited buyer and accept the Privacy Policy.
                    </span>
                  </label>
                  {errors.consent && (
                    <span className="text-[10px] text-red-400 tracking-wider mt-1">
                      {errors.consent.message}
                    </span>
                  )}
                </div>

                {/* Submit button with loader */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gold hover:bg-gold-hover disabled:bg-gold/45 text-black rounded-lg font-bold text-xs tracking-[0.3em] transition-all duration-300 hover:scale-[1.02] active:scale-98 flex items-center justify-center gap-2 shadow-lg shadow-gold/15 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin text-black" />
                      SECURE RESERVATION...
                    </>
                  ) : (
                    "SUBMIT RESERVATION REQUEST"
                  )}
                </button>
              </motion.form>
            ) : (
              // Success confirmation screen state
              <motion.div
                key="booking-success"
                className="flex flex-col items-center justify-center text-center py-12 space-y-6"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 15 }}
              >
                <motion.div
                  initial={{ rotate: -15, scale: 0.5 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", delay: 0.15, stiffness: 200 }}
                  className="p-4 rounded-full bg-gold/10 border border-gold/30 text-gold shadow-glow"
                >
                  <CheckCircle2 size={56} className="stroke-[1.5]" />
                </motion.div>
                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-serif text-white tracking-wide">
                    Reservation Received
                  </h3>
                  <p className="text-xs md:text-sm text-white/60 max-w-md mx-auto leading-relaxed font-light">
                    Your credentials have been securely registered under reservation ID{" "}
                    <span className="text-gold font-semibold uppercase tracking-wider">
                      AE-{Math.floor(100000 + Math.random() * 900000)}
                    </span>
                    . Our concierge team will review your application and contact you in the next 24 hours.
                  </p>
                </div>
                <div className="h-[1px] w-16 bg-white/10" />
                <button
                  onClick={() => setIsSubmitSuccessful(false)}
                  className="px-6 py-2.5 rounded-full border border-white/10 text-[10px] tracking-[0.2em] font-medium text-white/50 hover:text-white hover:border-white/30 transition-all duration-300"
                >
                  SUBMIT ANOTHER RESERVATION
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
