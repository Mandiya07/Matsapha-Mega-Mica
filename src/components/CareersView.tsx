import React, { useState } from "react";
import { 
  Briefcase, GraduationCap, Award, Compass, HeartHandshake, Smile, ShieldAlert, 
  MapPin, CheckCircle, AlertCircle, ChevronRight, FileText, Send, User, Mail, 
  Phone, Users, Sparkles, Trophy, BookOpen, Clock
} from "lucide-react";

interface Vacancy {
  id: string;
  title: string;
  department: string;
  type: string;
  experience: string;
  description: string;
  benefits: string;
}

interface CareersViewProps {
  vacancies: Vacancy[];
  onSubmitApplication: (application: {
    name: string;
    email: string;
    phone: string;
    position: string;
    experience: string;
  }) => Promise<void>;
  isSubmitting: boolean;
  successMessage: string;
}

// Add supplementary static lists for Internships and Graduate programs to make the page dynamic and complete
const INTERNSHIPS = [
  {
    id: "INT-01",
    title: "Paint Formulations & Pigments Apprentice",
    department: "Custom Paint Lab",
    duration: "6 Months • Paid",
    allowance: "E 4,500 / Month",
    requirements: "Basic chemistry exposure, meticulous color eye coordination, customer-oriented demeanor.",
    description: "Learn custom digital pigment formulation using advanced computerized spectrometers, and run high-grade test mixings representing premium brands like Plascon."
  },
  {
    id: "INT-02",
    title: "Plumbing Specialties & Fluid Delivery Intern",
    department: "Hydraulics & Drainage Yard",
    duration: "6 Months • Paid",
    allowance: "E 4,500 / Month",
    requirements: "Enrolled in or graduate of vocational plumbing diploma, physical stamina, basic pipe threader familiarity.",
    description: "Assist master plumbers in formulating builder delivery plans for high-pressure HDPE water grids, booster setups, and domestic JoJo tank assemblies."
  },
  {
    id: "INT-03",
    title: "Power Tools Servicing Apprentice",
    department: "Elite Diagnostics & Warranties",
    duration: "3 Months • Paid",
    allowance: "E 4,200 / Month",
    requirements: "Strong background in electrical hardware assembly, active diagnostic logical workflows.",
    description: "Rotational learning under expert mechanics troubleshooting brushless motors, trigger coils, and armature gears for Makita and Bosch drills."
  }
];

const GRAD_PROGRAMS = [
  {
    id: "GRAD-01",
    title: "Rotational Retail Management Graduate",
    department: "Eswatini Operations Command",
    duration: "18 Months Rotational",
    placement: "Matsapha Lifestyle Centre (Hub Office)",
    requirements: "L8 Business Administration, Supply Chain Management, or Commerce graduates with an average grade of 65% or above.",
    description: "Multi-phased rotational training encompassing point-of-sale audits, staff coordination schedules, client account books, visual merchandising layout design, and contractor account services."
  },
  {
    id: "GRAD-02",
    title: "Supply Chain & Logistics Graduate Planner",
    department: "SADC Distribution Yards",
    duration: "12 Months Intake",
    placement: "Matsapha Heavy Freight Terminal",
    requirements: "Degree in Logistics, Operations Systems, Transport Management, or industrial planning certifications.",
    description: "Formulate spatial yard aggregate loading maps, configure freight routes to reduce transit fuel cycles across regional Eswatini, and assist bulk supervisors with purchase orders."
  }
];

const CULTURE_PILLARS = [
  {
    icon: <Users className="w-5 h-5 text-[#004C97]" />,
    title: "One Collaborative Family",
    desc: "We operate with a supportive, flat corporate hierarchy. Directors, sales counselors, and depot managers share ideas, resolve local issues, and eat at the exact same lunch deck."
  },
  {
    icon: <Trophy className="w-5 h-5 text-[#F7941D]" />,
    title: "Regional Trade Excellence",
    desc: "We represent elite hardware brands with extreme competence. Our staff receive continuous technical workshops, certifications, and product training directly from Bosch and Plascon."
  },
  {
    icon: <HeartHandshake className="w-5 h-5 text-emerald-600" />,
    title: "SADC Sincere Community First",
    desc: "Matsapha Mega Mica is deeply rooted in Eswatini. We actively champion local building programs, school upgrades, water sanitation tank donations, and vocational sponsorships."
  },
  {
    icon: <Clock className="w-5 h-5 text-purple-600" />,
    title: "Career Lifecycle Promotion",
    desc: "We do not hire for transient shifts; we build careers. Over 75% of our current floor managers started as junior loaders, checkout operators, or vocational apprentices."
  }
];

const BENEFITS_LIST = [
  {
    title: "Uncompromising Medical Cover",
    description: "Comprehensive private medical insurance option with dental support for full-time staff and primary dependents."
  },
  {
    title: "20% Gold Member Staff Discount",
    description: "Save deeply on all structural timber, high-power Makita tools, JoJo reservoirs, and home coatings for personal builds."
  },
  {
    title: "Annual Safety & Performance Awards",
    description: "Quarterly performance-based cash bonuses, delivery safety certifications, and group incentive retreats."
  },
  {
    title: "Vocational & Degree Training Bursaries",
    description: "100% financial tuition sponsorship for evening trade licenses, advanced heavy transport logistics, and business degrees."
  },
  {
    title: "Flexible Shift Balance Plans",
    description: "Generous leave allowances, structured family days, and sustainable rotational rosters to minimize overtime burnout."
  },
  {
    title: "Safe Transport & Meal Allowances",
    description: "Secure shuttle services for night closing staff and freshly prepared healthy lunch options subsidized at the Yard Cafe."
  }
];

export default function CareersView({
  vacancies,
  onSubmitApplication,
  isSubmitting,
  successMessage
}: CareersViewProps) {
  // Navigation tabs for Careers: Vacancies vs Internships vs Graduate programs
  const [roleCategory, setRoleCategory] = useState<"vacancies" | "internships" | "graduates">("vacancies");

  // Form states local fallback
  const [nameVal, setNameVal] = useState("");
  const [emailVal, setEmailVal] = useState("");
  const [phoneVal, setPhoneVal] = useState("");
  const [positionVal, setPositionVal] = useState("Hardware Sales Associate (Matsapha)");
  const [expVal, setExpVal] = useState("");
  const [eduLevel, setEduLevel] = useState("Vocational Certificate / Diploma");

  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const handleApplyClick = (title: string) => {
    setPositionVal(title);
    // Smooth scroll down to application form
    const element = document.getElementById("application-form-element");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const submitLocalApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!nameVal.trim() || !emailVal.trim() || !phoneVal.trim() || !expVal.trim()) {
      setFormError("Kindly populate all mandated fields adorned with an asterisk (*).");
      return;
    }

    // Capture the custom formatted block to include education level
    const compiledExperience = `Education Level: ${eduLevel}\n\nTechnical Qualifications / Portfolio Profile Details:\n${expVal}`;

    try {
      await onSubmitApplication({
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        position: positionVal,
        experience: compiledExperience
      });

      setFormSuccess("Your application was registered! Check your inbox soon.");
      // Clear fields on success
      setNameVal("");
      setEmailVal("");
      setPhoneVal("");
      setExpVal("");
    } catch (err) {
      setFormError("Transmission encountered an issue. Please try again.");
    }
  };

  return (
    <div className="space-y-12 animate-fadeIn text-xs lg:text-sm text-left">
      
      {/* 1. HERO BANNER BRAND PROFILE */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-gray-50/50 p-6 md:p-8 rounded-3xl border border-gray-150">
        <div className="md:col-span-7 space-y-4">
          <span className="bg-[#004C97]/10 text-[#004C97] text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded font-mono">
            BUILD ESWATINI WITH US
          </span>
          <h2 className="text-xl md:text-3xl font-black text-gray-900 tracking-tight leading-tight">
            Work at Matsapha Mega Mica
          </h2>
          <p className="text-xs text-gray-650 leading-relaxed font-sans">
            We are more than just an aggregate supplier yard; we are a dedicated, high-integrity collective driving foundational physical development across Eswatini. Based inside the thriving Matsapha Lifestyle Centre, we seek friendly retail hardware consultants, experienced bulk crane heavy freight dispatchers, technical paint mixing specialists, and ambitious young graduates looking for rotational apprenticeships.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2 text-center text-xs">
            <div className="p-3 bg-white rounded-xl border border-gray-150">
              <strong className="text-md font-bold text-[#004C97] block">60+ Staff</strong>
              <span className="text-[10px] text-gray-400">Matsapha Campus</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-gray-150">
              <strong className="text-md font-bold text-[#F7941D] block">8 Departments</strong>
              <span className="text-[10px] text-gray-400 font-sans">Growth Framework</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-gray-150 col-span-2 md:col-span-1">
              <strong className="text-md font-bold text-[#4CAF50] block">20% Off</strong>
              <span className="text-[10px] text-gray-400">Staff Hardware</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 relative rounded-2xl overflow-hidden h-60 md:h-72 border border-gray-150 shadow-sm">
          <img 
            src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=500" 
            alt="Matsapha store display yard employees" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 bg-[#F7941D] text-white font-black text-[9px] uppercase tracking-wider px-2.5 py-1 rounded flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Active SADC SANS Approved Workplace
          </span>
        </div>
      </div>

      {/* 2. COMPANY CULTURE SECTOR */}
      <div className="space-y-4" id="company-culture-hub">
        <div className="text-center md:text-left">
          <span className="text-[10px] text-[#F7941D] font-extrabold uppercase tracking-widest font-mono">Matsapha Essence</span>
          <h3 className="text-md md:text-lg font-black text-gray-900 uppercase tracking-tight mt-0.5">Our Living Company Culture</h3>
          <p className="text-xs text-gray-500 font-sans mt-0.5">Explore the foundational priorities that guide our physical retail store operations and contractor relationships.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CULTURE_PILLARS.map((pillar, idx) => (
            <div key={idx} className="bg-white border border-gray-150 p-5 rounded-2xl space-y-3 shadow-xs hover:border-[#004C97]/30 transition-all text-left">
              <div className="bg-gray-50 p-2.5 rounded-xl w-fit border border-gray-100">
                {pillar.icon}
              </div>
              <h4 className="font-extrabold text-[#004C97] text-[11.5px] uppercase tracking-wide">{pillar.title}</h4>
              <p className="text-[11px] text-gray-550 leading-relaxed font-sans">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. CORE BENEFITS SECTION */}
      <div className="bg-slate-50 border border-gray-150 rounded-3xl p-6 md:p-8 space-y-6" id="benefits-hub">
        <div>
          <span className="text-[10px] text-emerald-600 font-extrabold uppercase tracking-widest font-mono">Supportive Workplace</span>
          <h3 className="text-md md:text-lg font-black text-gray-950 uppercase tracking-tight mt-0.5">Comprehensive Staff Benefits & Care</h3>
          <p className="text-xs text-gray-600 font-sans mt-0.5">We invest deeply in our personnel, underwriting high family care and life security standards.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {BENEFITS_LIST.map((benefit, idx) => (
            <div key={idx} className="bg-white p-4.5 rounded-xl border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-2">
              <h4 className="font-extrabold text-gray-900 text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#F7941D] shrink-0" />
                <span>{benefit.title}</span>
              </h4>
              <p className="text-[11px] text-gray-500 leading-relaxed font-sans">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. OPEN ROLE SELECTION (VACANCIES, INTERNSHIPS, GRAD PROGRAMS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-gray-150 pt-8" id="role-directories-portal">
        
        {/* LEFT COLUMN: ACTIVE RECRUITMENT PROGRAM DIRECTORY */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#F7941D] tracking-wider">Eswatini Job Openings</span>
            <h3 className="text-lg md:text-xl font-black text-gray-900 mt-0.5">Enrollment & Opportunities</h3>
            <p className="text-xs text-gray-500 font-sans mt-0.5">Select the target track below to explore current roles, internships, and graduate programs.</p>
          </div>

          {/* OPPORTUNITIES TABS */}
          <div className="flex gap-2 border-b border-gray-200 pb-2">
            <button 
              onClick={() => setRoleCategory("vacancies")}
              className={`pb-2 px-3 text-xs font-extrabold uppercase tracking-wider relative transition-colors ${roleCategory === "vacancies" ? "text-[#004C97]" : "text-gray-400 hover:text-gray-700"}`}
            >
              Vacancies ({vacancies.length})
              {roleCategory === "vacancies" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#004C97]" />}
            </button>
            <button 
              onClick={() => setRoleCategory("internships")}
              className={`pb-2 px-3 text-xs font-extrabold uppercase tracking-wider relative transition-colors ${roleCategory === "internships" ? "text-[#004C97]" : "text-gray-400 hover:text-gray-700"}`}
            >
              Internships ({INTERNSHIPS.length})
              {roleCategory === "internships" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#004C97]" />}
            </button>
            <button 
              onClick={() => setRoleCategory("graduates")}
              className={`pb-2 px-3 text-xs font-extrabold uppercase tracking-wider relative transition-colors ${roleCategory === "graduates" ? "text-[#004C97]" : "text-gray-400 hover:text-gray-700"}`}
            >
              Graduate Programs ({GRAD_PROGRAMS.length})
              {roleCategory === "graduates" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#004C97]" />}
            </button>
          </div>

          <div className="space-y-4">
            {/* T-1 STANDARD VACANCIES list */}
            {roleCategory === "vacancies" && (
              <>
                {vacancies.length === 0 ? (
                  <div className="p-8 text-center bg-gray-50 rounded-2xl border border-gray-200 italic text-gray-400 font-sans">
                    No general vacancies listed today. Look at our dynamic internship vacancies or check back briefly!
                  </div>
                ) : (
                  vacancies.map((vac) => (
                    <div key={vac.id} className="bg-white border border-gray-205 p-5 rounded-2xl space-y-3 hover:border-gray-300 shadow-xs" id={`vac-card-${vac.id}`}>
                      <div className="flex justify-between items-start border-b border-gray-100 pb-2.5 gap-3">
                        <div>
                          <span className="bg-[#004C97]/10 text-[#004C97] font-extrabold text-[9px] uppercase px-2 py-0.5 rounded tracking-wider">{vac.type} • {vac.department}</span>
                          <h4 className="font-extrabold text-sm text-gray-900 mt-1">{vac.title}</h4>
                        </div>
                        <span className="text-gray-400 font-mono text-[9px] uppercase mt-1 shrink-0 bg-slate-50 p-1 rounded">SADC Core</span>
                      </div>
                      <p className="text-[11.5px] text-gray-650 leading-relaxed font-sans">{vac.description}</p>
                      
                      <div className="space-y-1 text-[11px] font-sans">
                        <p className="text-gray-550"><strong>Prior Experience mandate:</strong> {vac.experience}</p>
                        <p className="text-emerald-700 font-bold"><strong>Core Benefits Package:</strong> {vac.benefits}</p>
                      </div>

                      <div className="pt-2 border-t border-gray-100 flex justify-end">
                        <button 
                          onClick={() => handleApplyClick(vac.title)}
                          className="bg-[#004C97] hover:bg-blue-800 text-white font-extrabold text-[10.5px] px-4.5 py-2.5 rounded-xl uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <span>Apply For This Role</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </>
            )}

            {/* T-2 INTERNSHIPS vacancies list */}
            {roleCategory === "internships" && (
              <>
                {INTERNSHIPS.map((intern) => (
                  <div key={intern.id} className="bg-white border border-gray-205 p-5 rounded-2xl space-y-3 hover:border-gray-300 shadow-xs" id={`intern-card-${intern.id}`}>
                    <div className="flex justify-between items-start border-b border-gray-100 pb-2.5 gap-3">
                      <div>
                        <span className="bg-orange-50 text-orange-700 font-extrabold text-[9px] uppercase px-2 py-0.5 rounded tracking-wider">{intern.duration}</span>
                        <h4 className="font-extrabold text-sm text-gray-900 mt-1">{intern.title}</h4>
                      </div>
                      <span className="text-green-700 font-mono font-bold text-[10px] mt-1 bg-green-50 px-2 py-0.5 rounded shrink-0">{intern.allowance}</span>
                    </div>
                    
                    <p className="text-[11.5px] text-gray-650 leading-relaxed font-sans">{intern.description}</p>
                    
                    <div className="space-y-1 text-[11px] font-sans">
                      <p className="text-gray-550"><strong>Academics & Skills checklist:</strong> {intern.requirements}</p>
                      <p className="text-[#004C97] font-bold"><strong>Track Department:</strong> {intern.department}</p>
                    </div>

                    <div className="pt-2 border-t border-gray-100 flex justify-end">
                      <button 
                        onClick={() => handleApplyClick(`Internship: ${intern.title}`)}
                        className="bg-[#004C97] hover:bg-blue-800 text-white font-extrabold text-[10.5px] px-4.5 py-2.5 rounded-xl uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <span>Apply For Internship</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* T-3 GRAD OPPORTUNITIES list */}
            {roleCategory === "graduates" && (
              <>
                {GRAD_PROGRAMS.map((grad) => (
                  <div key={grad.id} className="bg-white border border-gray-205 p-5 rounded-2xl space-y-3 hover:border-gray-300 shadow-xs" id={`grad-card-${grad.id}`}>
                    <div className="flex justify-between items-start border-b border-gray-100 pb-2.5 gap-3">
                      <div>
                        <span className="bg-purple-50 text-purple-700 font-extrabold text-[9px] uppercase px-2 py-0.5 rounded tracking-wider">{grad.duration}</span>
                        <h4 className="font-extrabold text-sm text-gray-900 mt-1">{grad.title}</h4>
                      </div>
                      <span className="text-[#004C97] font-mono text-[9px] uppercase mt-1 shrink-0 bg-blue-50 p-1 rounded font-bold">{grad.department}</span>
                    </div>
                    
                    <p className="text-[11.5px] text-gray-650 leading-relaxed font-sans">{grad.description}</p>
                    
                    <div className="space-y-1 text-[11px] font-sans">
                      <p className="text-gray-550"><strong>Eligibility / GPA Benchmark:</strong> {grad.requirements}</p>
                      <p className="text-purple-700 font-bold"><strong>Primary Location placement:</strong> {grad.placement}</p>
                    </div>

                    <div className="pt-2 border-t border-gray-100 flex justify-end">
                      <button 
                        onClick={() => handleApplyClick(`Graduate Program: ${grad.title}`)}
                        className="bg-[#004C97] hover:bg-blue-800 text-white font-extrabold text-[10.5px] px-4.5 py-2.5 rounded-xl uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <span>Apply For Graduate Track</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: DIGITALIZED ONLINE APPLICATION FORM COMPONENT */}
        <div className="lg:col-span-5 bg-gray-50 p-6 rounded-3xl border border-gray-150 space-y-5" id="application-form-element">
          <div className="border-b border-gray-200 pb-3 text-left">
            <span className="text-[10px] uppercase font-bold text-gray-400 font-mono block">Direct submission channels</span>
            <h4 className="font-extrabold text-gray-950 text-xs uppercase tracking-wider mt-0.5">Online Job Application Form</h4>
            <p className="text-[10.5px] text-gray-400 mt-0.5 font-sans leading-relaxed">
              Populate candidate specifications. Your profile will dispatch directly into our database for immediate review.
            </p>
          </div>

          <form onSubmit={submitLocalApplication} className="space-y-4">
            
            {/* Name input */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Your Full Name *</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <User className="w-3.5 h-3.5" />
                </span>
                <input 
                  type="text" required
                  placeholder="Ntokozo Simelane"
                  value={nameVal}
                  onChange={(e) => setNameVal(e.target.value)}
                  className="w-full bg-white border border-gray-200 pl-9 pr-3 py-2 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                />
              </div>
            </div>

            {/* Email + Phone grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Email Address *</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <input 
                    type="email" required
                    placeholder="ntokozo@gmail.com"
                    value={emailVal}
                    onChange={(e) => setEmailVal(e.target.value)}
                    className="w-full bg-white border border-gray-200 pl-9 pr-3 py-2 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Phone Line *</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <input 
                    type="text" required
                    placeholder="e.g. +268 7688 9900"
                    value={phoneVal}
                    onChange={(e) => setPhoneVal(e.target.value)}
                    className="w-full bg-white border border-gray-200 pl-9 pr-3 py-2 text-xs rounded-xl focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Target Job Position Selector */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Target Position Designation</label>
              <select
                className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl text-gray-700 focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                value={positionVal}
                onChange={(e) => setPositionVal(e.target.value)}
              >
                {/* Dynamically list standard roles + custom traineeships */}
                <optgroup label="Core Professional Vacancies">
                  {vacancies.map(v => (
                    <option key={v.id} value={v.title}>{v.title}</option>
                  ))}
                  {!vacancies.some(v => v.title.startsWith("Hardware Sales")) && (
                    <option value="Hardware Sales Associate (Matsapha)">Hardware Sales Associate (Matsapha)</option>
                  )}
                  {!vacancies.some(v => v.title.startsWith("Delivery Driver")) && (
                    <option value="Delivery Driver & Crane Operator (Heavy Cargo)">Delivery Driver & Crane Operator (Heavy Cargo)</option>
                  )}
                </optgroup>
                <optgroup label="SADC Internship Tracks">
                  {INTERNSHIPS.map(i => (
                    <option key={i.id} value={`Internship: ${i.title}`}>Internship: {i.title}</option>
                  ))}
                </optgroup>
                <optgroup label="rotational Graduate Opportunities">
                  {GRAD_PROGRAMS.map(g => (
                    <option key={g.id} value={`Graduate Program: ${g.title}`}>Graduate Program: {g.title}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Academic Level */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Highest Completed Academics Level</label>
              <select
                className="w-full bg-white border border-gray-200 p-2.5 text-xs rounded-xl text-gray-700 focus:ring-2 focus:ring-[#004C97]/20 outline-none"
                value={eduLevel}
                onChange={(e) => setEduLevel(e.target.value)}
              >
                <option value="High School Certificate with Matrix Pass">High School Certificate with Matrix Pass</option>
                <option value="Vocational Certificate / Diploma (e.g. SCOT)">Vocational Certificate / Diploma (e.g. SCOT)</option>
                <option value="Associate Trade Level Degree">Associate Trade Level Degree</option>
                <option value="Completed Undergraduate Science/Commerce/Arts Degree">Completed Undergraduate Science/Commerce/Arts Degree</option>
                <option value="Postgraduate Honours / Masters qualification">Postgraduate Honours / Masters qualification</option>
              </select>
            </div>

            {/* Experience / technical skills write-up */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[10px] uppercase font-bold text-gray-500">Technical Experience / Narrative *</label>
                <span className="text-[9px] text-gray-400 font-mono">{expVal.length} chars</span>
              </div>
              <textarea required
                rows={3}
                placeholder="Include previous hardware stores experience, vehicle heavy license grades, specialized chemical pigments experience, or academic transcripts details."
                value={expVal}
                onChange={(e) => setExpVal(e.target.value)}
                className="w-full bg-white border border-gray-200 p-3 text-xs rounded-xl h-28 leading-relaxed focus:ring-2 focus:ring-[#004C97]/20 outline-none text-gray-750"
              />
            </div>

            {/* Simulated Resume Link */}
            <div>
              <span className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-mono">CV / Portfolio Attachments</span>
              <div className="bg-white rounded-xl border border-dashed border-gray-250 p-3 text-center">
                <FileText className="w-4 h-4 text-gray-400 mx-auto" />
                <p className="text-[10px] text-gray-500 mt-1 font-sans">Resume Attachment linked to sandbox digital transmission file.</p>
                <p className="text-[9px] text-[#004C97] font-bold mt-0.5">Mock Resume generated instantly at compile queue.</p>
              </div>
            </div>

            {/* Verification / validation messages */}
            {formError && (
              <div className="p-2.5 bg-red-50 text-red-700 font-bold rounded-xl border border-red-100 flex items-center gap-2 text-[10.5px]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {formSuccess && (
              <div className="p-2.5 bg-green-50 text-green-700 font-bold rounded-xl border border-green-150 flex items-center gap-2 text-[10.5px]">
                <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{formSuccess}</span>
              </div>
            )}

            {successMessage && !formSuccess && (
              <div className="p-2.5 bg-green-50 text-green-700 font-bold rounded-xl border border-green-150 flex items-center gap-2 text-[10.5px]">
                <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#004C97] hover:bg-blue-800 text-white p-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center justify-center gap-1.5"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Broadcasting Registry Details...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Digital Registration</span>
                </>
              )}
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
