"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { TopBar } from "../../components/TopBar";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { Check, Send, RefreshCw, Briefcase, Award } from "lucide-react";

const careersFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  role: z.string().min(1, "Select a target position"),
  portfolioUrl: z.string().url("Valid URL format is required"),
  notes: z.string().min(10, "Provide a brief introductory bio in 10+ characters")
});

type CareersFormValues = z.infer<typeof careersFormSchema>;

export default function CareersPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<CareersFormValues>({
    resolver: zodResolver(careersFormSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "System Engineer",
      portfolioUrl: "",
      notes: ""
    }
  });

  const positions = [
    { title: "Lead Systems Engineer", team: "Engineering", type: "Full-time Retainer", desc: "Responsible for headless NextJS front frameworks, Supabase schema pipelines, and automation API routes." },
    { title: "Senior Video Storyteller", team: "Creative Visibility", type: "Batched Freelance", desc: "Storyboard and produce raw vertical content hooks, lifestyle captures, and cinematic F&B clips." },
    { title: "Media Buyer & whitelister", team: "Acquisition", type: "Full-time Retainer", desc: "Manage multi-channel paid whitelists campaigns, retargeting funnels, and lead qualification matchers." }
  ];

  const onSubmit = (data: CareersFormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar />
      <Navigation />

      <main className="grow">
        {/* Header Hero */}
        <section className="bg-white py-16 px-6 border-b border-zinc-205">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              JOIN THE OPERATIONS TEAM
            </span>
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none font-extrabold">
              Build the Future of CRM <br />
              <span className="text-zinc-400 font-light italic">And Cinematic Growth.</span>
            </h1>
            <p className="font-sans text-sm sm:text-base text-zinc-650 max-w-xl mx-auto leading-relaxed">
              We look for clean coders, precise paid media buyers, and outstanding video creative directors. Explore open roles below.
            </p>
          </div>
        </section>

        {/* Roles List */}
        <section className="py-20 px-6 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-start">
          
          {/* Left Panel: Open Positions */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-display font-bold text-2xl text-black font-extrabold flex items-center gap-2">
              <Briefcase size={20} className="text-coral" />
              <span>Open Roles</span>
            </h2>

            <div className="space-y-4">
              {positions.map((pos, idx) => (
                <div key={idx} className="bg-white border border-zinc-200 p-6 space-y-3 rounded-none">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-display font-bold text-base text-black">{pos.title}</h3>
                      <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-wider">{pos.team} • {pos.type}</span>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed font-sans">{pos.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel: Application Form */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 p-8 shadow-sm rounded-none">
            <h3 className="font-display font-bold text-lg text-black mb-6 flex items-center gap-2">
              <Award size={18} className="text-coral" />
              <span>Express Interest</span>
            </h3>

            {isSuccess ? (
              <div className="bg-zinc-50 border border-emerald-500/35 p-6 flex gap-4 animate-in zoom-in duration-300">
                <Check size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-black uppercase font-mono">APPLICATION LOGGED</div>
                  <p className="text-xs text-zinc-600 leading-normal font-sans">
                    We have successfully registered your application coordinates. Our systems coordinator will review your profiles.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block font-mono text-[9px] uppercase text-zinc-500 tracking-wider mb-1 font-semibold">Your Name *</label>
                  <input
                    type="text"
                    {...register("name")}
                    placeholder=" Rachel Tan"
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none focus:border-black font-sans transition-all"
                  />
                  {errors.name && <span className="text-[9px] text-coral mt-1 block font-mono">{errors.name.message}</span>}
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase text-zinc-500 tracking-wider mb-1 font-semibold">Business Email *</label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="director@company.com"
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none focus:border-black font-sans transition-all"
                  />
                  {errors.email && <span className="text-[9px] text-coral mt-1 block font-mono">{errors.email.message}</span>}
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase text-zinc-500 tracking-wider mb-1 font-semibold">Target role *</label>
                  <select
                    {...register("role")}
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none focus:border-black font-sans cursor-pointer transition-all"
                  >
                    <option value="System Engineer">Lead Systems Engineer</option>
                    <option value="Senior Video Storyteller">Senior Video Storyteller</option>
                    <option value="Media Buyer & whitelister">Media Buyer & whitelister</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase text-zinc-500 tracking-wider mb-1 font-semibold">Portfolio / Github URL *</label>
                  <input
                    type="text"
                    {...register("portfolioUrl")}
                    placeholder="https://github.com/profile"
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none focus:border-black font-sans transition-all"
                  />
                  {errors.portfolioUrl && <span className="text-[9px] text-coral mt-1 block font-mono">{errors.portfolioUrl.message}</span>}
                </div>

                <div>
                  <label className="block font-mono text-[9px] uppercase text-zinc-500 tracking-wider mb-1 font-semibold">Tell us about your craft *</label>
                  <textarea
                    rows={3}
                    {...register("notes")}
                    placeholder="Provide a brief introductory bio details..."
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none focus:border-black font-sans transition-all"
                  />
                  {errors.notes && <span className="text-[9px] text-coral mt-1 block font-mono">{errors.notes.message}</span>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-4 rounded-full cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 border-0 shadow-xs"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw size={12} className="animate-spin" />
                        <span>LOGGING PROFILE...</span>
                      </>
                    ) : (
                      <>
                        <Send size={12} />
                        <span>SUBMIT APPLICATION</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
