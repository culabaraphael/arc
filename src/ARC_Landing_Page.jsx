import { useState, useEffect, useRef } from "react";
import aboutImg from './assets/pexels-wesley-novais-2150620479-35285560.jpg'

const ArcLogo = ({ width = 64, height = 32, color = "white" }) => (
  <svg width={width} height={height} viewBox="500 300 920 480" xmlns="http://www.w3.org/2000/svg">
    <path fill={color} d="M559.19,405.74v357.85c0,3.83,2.72,5.79,6.09,4.41,33.16-13.17,66.6-24.64,100.83-34.73,3.68-1.04,6.68-4.97,6.68-8.8v-173.1c0-3.83,3-7.76,6.71-8.76h0c3.71-1,6.74,1.32,6.74,5.14v173.1c0,3.83,3.02,6.14,6.77,5.18,36.51-9.28,73.39-16.21,110.62-21.9,3.99-.58,7.24-4.12,7.24-7.95v-357.85c0-3.83-3.25-6.49-7.24-5.91-82.07,12.64-161.16,33.2-238.36,63.86-3.38,1.38-6.09,5.63-6.09,9.45ZM679.5,481.02h0c-3.71,1-6.71-1.27-6.71-5.1v-47.72c0-3.83,3-7.76,6.71-8.76h0c3.71-1,6.74,1.32,6.74,5.14v47.72c0,3.83-3.03,7.72-6.74,8.72Z"/>
    <path fill={color} d="M1100.02,328.62c-89.3-9.64-177.97-9.64-267.27,0-4.05.47-7.32,3.99-7.32,7.81v357.85c0,3.83,3.27,6.53,7.32,6.05,39.4-4.28,78.64-6.79,118.27-7.63,4.23-.06,7.67-3.18,7.67-7.01v-173.1c0-3.83,3.44-6.96,7.69-6.96h0c4.25,0,7.69,3.13,7.69,6.96v173.1c0,3.83,3.44,6.95,7.67,7.01,39.63.85,78.87,3.35,118.28,7.64,4.05.47,7.32-2.22,7.32-6.05v-183.03c0-2.48-1.39-4.94-3.65-6.45-11.1-7.41-16.69-11.05-27.92-18.2-4.94-3.14-4.94-9.81,0-12.01,11.23-5.01,16.82-7.44,27.92-12.18,2.26-.97,3.65-3.08,3.65-5.56v-120.43c0-3.83-3.27-7.34-7.32-7.81ZM966.38,444.05h0c-4.25,0-7.69-3.08-7.69-6.91v-47.72c0-3.83,3.44-6.96,7.69-6.96h0c4.25,0,7.69,3.13,7.69,6.96v47.72c0,3.83-3.44,6.91-7.69,6.91Z"/>
    <path fill={color} d="M1259.98,475.92v-47.72c0-3.83-3-7.76-6.71-8.76h0c-3.71-1-6.74,1.32-6.74,5.14v232.47c0,3.83,3.03,7.72,6.74,8.72h0c3.72,1,6.71-1.27,6.71-5.1v-109.3c0-3.83,3-6.11,6.68-5.06,34.22,10.09,67.66,21.55,100.81,34.72,3.38,1.38,6.09,5.63,6.09,9.46v173.1c0,3.83-2.72,5.79-6.09,4.41-77.21-30.66-156.29-51.22-238.36-63.86-3.99-.58-7.24-4.12-7.24-7.95v-357.85c0-3.83,3.25-6.49,7.24-5.91,82.06,12.64,161.15,33.2,238.36,63.86,3.38,1.38,6.09,5.63,6.09,9.45v109.3c0,3.83-2.72,5.79-6.09,4.41-33.16-13.17-66.6-24.64-100.81-34.72-3.68-1.04-6.68-4.98-6.68-8.8Z"/>
  </svg>
);

const ChevronDown = ({ className = "" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9l6 6 6-6"/>
  </svg>
);

const IconCheck = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const IconTreadmill = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <circle cx="7" cy="5" r="2" strokeLinecap="round" />
    <path d="M5 21l2.5-6.5 3 1.8 1.8-3.6 3.7.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 21h20" strokeLinecap="round" />
    <path d="M6 17.5h13.5a2 2 0 0 0 2-2" strokeLinecap="round" />
  </svg>
);

const IconStairs = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <path d="M3 21v-4h4v-4h4v-4h4v-4h4v16H3z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconMat = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <circle cx="7.5" cy="4.5" r="1.5" strokeLinecap="round" />
    <path d="M8.5 6.5L11 9l4.5-1" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="2" y="10.5" width="20" height="6" rx="2" strokeLinecap="round" />
  </svg>
);

const IconRoller = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <rect x="2.5" y="7" width="14" height="10" rx="5" strokeLinecap="round" />
    <path d="M17 10v4M19.5 9v6M22 10.5v3" strokeLinecap="round" />
  </svg>
);

const IconTikTok = ({ className = "w-[18px] h-[18px]" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M16.66 2h-3.4v13.44a2.6 2.6 0 1 1-2.14-2.56v-3.45a5.98 5.98 0 1 0 5.54 5.97V9.28a7.6 7.6 0 0 0 4.24 1.29V7.14a4.28 4.28 0 0 1-4.24-4.28V2z" />
  </svg>
);

const machines = [
  {
    tag: "Cardio",
    name: "BodyShape V2",
    sub: "Vacuum Treadmill",
    tagline: "Burn More. Faster.",
    desc: "Five technologies combine into one 30-minute workout, making every session work harder: vacuum technology, infrared heat, incline walking, negative pressure and low-impact cardio.",
    stat: "Up to 65% more calories burned than a standard treadmill*",
    benefits: [
      "Targets stubborn lower-body areas",
      "Supports circulation and lymphatic flow",
      "May assist in reducing the appearance of cellulite",
      "Low-impact, suitable for a wide range of fitness levels",
    ],
    icon: <IconTreadmill />,
  },
  {
    tag: "Cardio",
    name: "Infrared",
    sub: "StairMaster",
    tagline: "Climb Smarter.",
    desc: "One of the most effective lower-body cardio workouts, combined with infrared technology. Every step works your muscles while supporting circulation and recovery.",
    stat: "High calorie-burning, full lower-body workout",
    benefits: [
      "Targets glutes, hamstrings, quads and calves",
      "Continuously engages the core",
      "Builds muscular endurance",
      "Supports circulation and muscle recovery",
    ],
    icon: <IconStairs />,
  },
  {
    tag: "Recovery",
    name: "Infrared Mat",
    sub: "Pilates",
    tagline: "Strength. Stretch. Recover.",
    desc: "Mindful movement meets infrared heat for an elevated Pilates experience — limited to just 5 mats per class for personalised coaching and a true boutique studio feel.",
    stat: "Maximum 5 participants per class",
    benefits: [
      "Warmer muscles, greater flexibility",
      "Improved circulation and range of motion",
      "One expert instructor, more personalised coaching",
      "A premium, boutique studio environment",
    ],
    icon: <IconMat />,
  },
  {
    tag: "Recovery",
    name: "RollShape",
    sub: "Body Roller",
    tagline: "Recover. Recharge. Restore.",
    desc: "Mechanical lymphatic massage combines with infrared heat, collagen-supporting light therapy and chromotherapy — designed for recovery just as much as relaxation.",
    stat: "Infrared heat, massage and light therapy in one",
    benefits: [
      "Supports circulation and lymphatic drainage",
      "Muscle relaxation and recovery support",
      "May assist skin tightening and body contouring",
      "Reduced feelings of heaviness in the legs",
    ],
    icon: <IconRoller />,
  },
];

const infraredBenefits = [
  "Increased circulation",
  "Improved muscle recovery",
  "Reduced stiffness",
  "Greater flexibility",
  "Increased mobility",
  "Muscle relaxation",
  "Improved oxygen delivery",
  "Supports collagen production",
  "May assist skin health",
  "Enhanced recovery between workouts",
];

const termsSections = [
  {
    title: "Membership Eligibility",
    body: [
      { ul: [
        "Members must be 18 years of age or older.",
        "All members must complete ARC's Health Declaration and Liability Waiver before their first visit.",
        "Members with any medical condition, injury or health concern must obtain medical clearance from their treating doctor before participating.",
        "Members must immediately notify ARC if their medical condition changes.",
      ] },
    ],
  },
  {
    title: "Membership Inclusions",
    body: [
      { p: "Membership benefits are determined by the membership selected at the time of purchase. Memberships are personal to the named member and cannot be transferred, shared, assigned or used by another person." },
      { p: "Membership inclusions may include: Infrared StairMasters, Vacuum Treadmills, Infrared Body Rollers, Infrared Mat Pilates (where included), Body Composition Scans (where included). Membership inclusions may vary between membership types." },
    ],
  },
  {
    title: "Bookings",
    body: [
      { p: "All sessions must be booked through ARC's online booking system. Bookings are subject to availability. Walk-ins are not guaranteed. Members should arrive at least 5 minutes prior to their booking. Late arrivals may result in a shortened session or forfeiture of the booking." },
    ],
  },
  {
    title: "Cancellation & No Shows",
    body: [
      { p: "Bookings may be cancelled or rescheduled up to 12 hours before the scheduled session. Bookings cancelled within 12 hours, or missed without notice, may result in:" },
      { ul: [
        "Loss of the booked session (where applicable)",
        "A no-show fee (if applicable)",
        "Temporary suspension of booking privileges for repeated late cancellations or no-shows",
      ] },
    ],
  },
  {
    title: "Membership Payments",
    body: [
      { p: "Membership fees are automatically deducted using the payment method supplied. By joining ARC, you authorise recurring payments until your membership is cancelled in accordance with these Terms." },
      { p: "If a payment is unsuccessful, ARC may:" },
      { ul: [
        "Retry the payment",
        "Suspend your membership until payment is received",
        "Recover outstanding amounts before reactivating your membership",
      ] },
    ],
  },
  {
    title: "Founding Memberships",
    body: [
      { p: "Founding Memberships are offered for a limited launch period only. Founding Membership pricing is exclusive and will not be offered again. Founding rates remain available only while:" },
      { ul: [
        "Membership remains active",
        "Payments remain up to date",
        "Membership is not cancelled",
      ] },
      { p: "If a Founding Membership is cancelled for any reason, the founding rate cannot be reinstated." },
    ],
  },
  {
    title: "Membership Freeze",
    body: [
      { p: "Memberships may be frozen for medical reasons or extended travel, subject to ARC approval." },
      { ul: [
        "Minimum freeze: 2 weeks",
        "Maximum freeze: 8 weeks per calendar year",
      ] },
      { p: "Membership payments automatically recommence at the conclusion of the approved freeze period." },
    ],
  },
  {
    title: "Membership Cancellation",
    body: [
      { p: "Cancellation requests must be submitted in writing. Notice periods applicable to your membership will apply. Membership fees already paid are non-refundable except where required under Australian Consumer Law." },
    ],
  },
  {
    title: "Health & Safety",
    body: [
      { p: "Members agree to:" },
      { ul: [
        "Follow all staff instructions",
        "Use equipment safely",
        "Remain hydrated before and during sessions",
        "Stop immediately if feeling dizzy, faint, unwell or experiencing pain",
        "Inform ARC staff immediately of any injury or medical concern",
      ] },
      { p: "ARC reserves the right to refuse participation where staff reasonably believe participation may place the member or others at risk." },
    ],
  },
  {
    title: "Studio Rules",
    body: [
      { p: "Members agree to:" },
      { ul: [
        "Respect ARC staff and fellow members",
        "Wear appropriate workout attire and enclosed footwear where required",
        "Wipe down equipment after use",
        "Respect booking times",
        "Follow all studio signage and policies",
      ] },
      { p: "Aggressive, abusive, threatening or unsafe behaviour may result in immediate suspension or termination of membership without refund." },
    ],
  },
  {
    title: "Membership Sharing",
    body: [
      { p: "Memberships are issued to one individual only. Allowing another person to use your membership, access QR code, account or booking privileges is strictly prohibited. ARC reserves the right to immediately suspend or terminate memberships found to be shared without refund." },
    ],
  },
  {
    title: "CCTV",
    body: [
      { p: "For the safety and security of members, staff and property, CCTV surveillance operates throughout the premises. Footage may be used for security, incident investigations and legal purposes where required." },
    ],
  },
  {
    title: "Equipment Availability",
    body: [
      { p: "While ARC will make every reasonable effort to maintain all equipment and services, equipment may occasionally be unavailable due to:" },
      { ul: ["Maintenance", "Repairs", "Cleaning", "Upgrades", "Unforeseen breakdowns"] },
      { p: "Temporary equipment unavailability does not entitle members to refunds, credits or compensation." },
    ],
  },
  {
    title: "Personal Property",
    body: [
      { p: "Members are responsible for their own belongings. ARC is not responsible for lost, stolen or damaged personal property unless required by law." },
    ],
  },
  {
    title: "Limitation of Liability",
    body: [
      { p: "Participation in ARC services is voluntary. Members acknowledge that exercise, infrared therapy and wellness activities involve inherent risks. To the fullest extent permitted by law, ARC is not liable for injury, illness, loss or damage arising from participation except where liability cannot legally be excluded. Nothing in these Terms excludes rights available under the Australian Consumer Law." },
    ],
  },
  {
    title: "Suspension or Termination",
    body: [
      { p: "ARC reserves the right to suspend or terminate memberships where a member:" },
      { ul: [
        "Breaches these Terms",
        "Shares their membership",
        "Fails to follow staff directions",
        "Engages in unsafe behaviour",
        "Damages ARC property",
        "Harasses staff or other members",
      ] },
    ],
  },
  {
    title: "Changes to Memberships",
    body: [
      { p: "ARC may reasonably amend:" },
      { ul: ["Membership pricing", "Studio hours", "Class schedules", "Equipment", "Services", "Policies"] },
      { p: "Where practical, members will be provided reasonable notice of significant changes." },
    ],
  },
  {
    title: "Privacy",
    body: [
      { p: "ARC collects personal information for membership administration, bookings, communication and legal obligations. Your information is handled in accordance with Australian privacy legislation." },
    ],
  },
  {
    title: "Australian Consumer Law",
    body: [
      { p: "Nothing in these Terms excludes, restricts or modifies any rights or guarantees you may have under the Competition and Consumer Act 2010 (Cth) or the Australian Consumer Law." },
    ],
  },
  {
    title: "Governing Law",
    body: [
      { p: "These Terms are governed by the laws of Victoria, Australia." },
    ],
  },
];

const GLOFOX_URL = "https://app.glofox.com/portal/#/branch/6a0c3039fcbf4cb10709982d/classes-week-view";
const FORMSPREE_ENDPOINT = "https://formspree.io/f/REPLACE_WITH_ENDPOINT";

const steps = [
  { num: "01", title: "Book", desc: "Choose a session time that works for you and book online in seconds." },
  { num: "02", title: "Visit", desc: "Arrive at our Melbourne clinic, relax, and enjoy your session. Most take just 10 to 20 minutes." },
  { num: "03", title: "Recover", desc: "Let your body do the rest. Consistent sessions deliver the best long-term results." },
];

export default function ArcLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [signupForm, setSignupForm] = useState({ firstName: "", email: "", phone: "" });
  const [signupStatus, setSignupStatus] = useState("idle"); // idle | submitting | success | error
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const benefitsRef = useRef(null);
  const howRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setSignupStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          firstName: signupForm.firstName,
          email: signupForm.email,
          phone: signupForm.phone,
        }),
      });
      if (res.ok) {
        setSignupStatus("success");
        setSignupForm({ firstName: "", email: "", phone: "" });
      } else {
        setSignupStatus("error");
      }
    } catch {
      setSignupStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');

        html { scroll-behavior: smooth; }

        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }

        .glow-line {
          background: linear-gradient(90deg, transparent, rgba(179,179,179,0.3), transparent);
          height: 1px;
        }

        .hero-gradient {
          background: radial-gradient(ellipse at 50% 0%, rgba(179,179,179,0.08) 0%, transparent 70%),
                      radial-gradient(ellipse at 80% 100%, rgba(140,140,140,0.05) 0%, transparent 50%);
        }

        .benefit-card {
          background: linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%);
          border: 1px solid rgba(255,255,255,0.06);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .benefit-card:hover {
          border-color: rgba(179,179,179,0.3);
          background: linear-gradient(135deg, rgba(179,179,179,0.05) 0%, rgba(255,255,255,0.02) 100%);
          transform: translateY(-4px);
        }

        .step-card {
          border-left: 1px solid rgba(255,255,255,0.08);
          transition: border-color 0.4s ease;
        }
        .step-card:hover {
          border-left-color: rgba(179,179,179,0.5);
        }

        .cta-btn {
          background: linear-gradient(135deg, #d4d4d4 0%, #a3a3a3 50%, #b8b8b8 100%);
          transition: all 0.3s ease;
          letter-spacing: 0.15em;
          color: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.2);
        }
        .cta-btn:hover {
          background: linear-gradient(135deg, #e0e0e0 0%, #b3b3b3 50%, #c9c9c9 100%);
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(179,179,179,0.25);
        }

        .cta-btn-outline {
          border: 1px solid rgba(255,255,255,0.2);
          transition: all 0.3s ease;
          letter-spacing: 0.15em;
        }
        .cta-btn-outline:hover {
          border-color: rgba(179,179,179,0.6);
          background: rgba(179,179,179,0.1);
        }

        .nav-link {
          position: relative;
          letter-spacing: 0.12em;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1px;
          background: rgba(179,179,179,0.6);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }

        .grain {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          pointer-events: none;
          opacity: 0.03;
          z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }

        .pulse-dot {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .scroll-indicator {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>

      <div className="grain" />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5" : ""
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <ArcLogo width={64} height={32} color="white" />
          
          <div className="hidden md:flex items-center gap-10">
            {["About", "Benefits", "How It Works"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase().replace(/\s/g, "-"))}
                className="nav-link text-[11px] font-medium uppercase text-white/60 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollTo("booking")}
              className="cta-btn text-[11px] font-semibold uppercase px-6 py-2.5 rounded-full text-[#0a0a0a]"
            >
              Book Now
            </button>
          </div>

          <button className="md:hidden text-white/60" onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round"/>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" strokeLinecap="round"/>
                  <line x1="4" y1="17" x2="20" y2="17" strokeLinecap="round"/>
                </>
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-lg border-t border-white/5 px-6 py-8">
            {["About", "Benefits", "How It Works", "Book Now"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item === "Book Now" ? "booking" : item.toLowerCase().replace(/\s/g, "-"))}
                className="block w-full text-left py-3 text-sm uppercase tracking-widest text-white/60 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="hero-gradient relative min-h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&q=80')] bg-cover bg-center opacity-[0.04]" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="reveal flex justify-center mb-8">
            <ArcLogo width={120} height={60} color="white" />
          </div>
          
          <p className="reveal reveal-delay-1 text-[11px] uppercase tracking-[0.3em] text-white/40 mb-6 font-medium">
            Accelerated Results Club
          </p>

          <h1 className="reveal reveal-delay-2 text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight mb-8">
            Recover Faster.{" "}
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal text-white/80">
              Feel Better.
            </span>
            <br />
            <span className="text-white/50">Glow From Within.</span>
          </h1>
          
          <p className="reveal reveal-delay-3 text-base md:text-lg text-white/40 max-w-xl mx-auto mb-12 font-light leading-relaxed">
            Melbourne's dedicated red light therapy and wellness club. Non-invasive treatments designed to help your body heal, recover, and perform at its best.
          </p>
          
          <div className="reveal reveal-delay-4 flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollTo("booking")} className="cta-btn text-[11px] font-semibold uppercase px-10 py-4 rounded-full text-[#0a0a0a]">
              Book Your Session
            </button>
            <button onClick={() => scrollTo("about")} className="cta-btn-outline text-[11px] font-medium uppercase px-10 py-4 rounded-full text-white/60">
              Learn More
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator">
          <ChevronDown />
        </div>
      </section>

      <div className="glow-line" />

      {/* About */}
      <section id="about" ref={aboutRef} className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">About ARC</p>
            <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight mb-8 leading-[1.15]">
              Accelerated Recovery,{" "}
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                Real Results
              </span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/40 font-light leading-relaxed mb-6">
              ARC is a fitness and wellness clinic built around the science of red light therapy. Using targeted wavelengths of red and near-infrared light, our treatments stimulate your body's natural healing processes at a cellular level.
            </p>
            <p className="reveal reveal-delay-3 text-white/40 font-light leading-relaxed">
              Whether you're recovering from training, managing pain, improving your skin, or simply looking to feel your best, ARC offers a safe, relaxing, and effective way to support your health goals.
            </p>
            <div className="reveal reveal-delay-4 mt-8 flex items-center gap-3 text-white/25 text-sm">
              <span className="w-8 h-[1px] bg-white/20" />
              No UV. No downtime. Just results.
            </div>
          </div>
          
          <div className="reveal reveal-delay-2 relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white/5">
              <img
                src={aboutImg}
                alt="Wellness and recovery"
                className="w-full h-full object-cover opacity-70"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-white/10 rounded-xl flex items-center justify-center bg-[#0a0a0a]">
              <div className="text-center">
                <span className="text-2xl font-light">30</span>
                <p className="text-[9px] uppercase tracking-widest text-white/40">min sessions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* Benefits — Machines & Infrared */}
      <section id="benefits" ref={benefitsRef} className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">The ARC Experience</p>
            <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight mb-6">
              Four Technologies.{" "}
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                One Roof.
              </span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/40 font-light leading-relaxed max-w-xl mx-auto">
              Every machine at ARC is carefully selected to complement the others — so members train smarter, not simply harder.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-24 md:mb-32">
            {machines.map((m, i) => (
              <div key={m.name} className={`reveal reveal-delay-${i + 1} benefit-card rounded-2xl p-8 md:p-10 flex flex-col`}>
                <div className="flex items-start justify-between mb-6">
                  <div className="text-white/30">{m.icon}</div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/25 border border-white/10 rounded-full px-3 py-1">
                    {m.tag}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl tracking-tight mb-1">
                  <span className="font-semibold italic" style={{ fontFamily: "'Playfair Display', serif" }}>{m.name}</span>{" "}
                  <span className="font-light text-white/60">{m.sub}</span>
                </h3>
                <p className="text-white/50 text-sm font-medium uppercase tracking-[0.15em] mb-4">{m.tagline}</p>

                <p className="text-white/40 font-light leading-relaxed text-sm mb-6">{m.desc}</p>

                <div className="inline-flex self-start items-center gap-2 text-[11px] uppercase tracking-wider text-white/70 bg-white/[0.04] border border-white/10 rounded-full px-4 py-2 mb-6">
                  {m.stat}
                </div>

                <ul className="mt-auto space-y-2.5 pt-6 border-t border-white/5">
                  {m.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-white/40 text-sm font-light">
                      <IconCheck className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/25" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* The Power of Infrared */}
          <div className="grid md:grid-cols-2 gap-14 md:gap-24 items-center">
            <div>
              <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">Why Infrared</p>
              <h3 className="reveal reveal-delay-1 text-2xl md:text-4xl font-light tracking-tight mb-6 leading-[1.15]">
                The Power of{" "}
                <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                  Infrared
                </span>
              </h3>
              <p className="reveal reveal-delay-2 text-white/40 font-light leading-relaxed mb-4">
                Infrared technology is featured throughout ARC because it offers a unique way to support your body during exercise and recovery.
              </p>
              <p className="reveal reveal-delay-3 text-white/40 font-light leading-relaxed">
                Unlike traditional heat, infrared warms the body from within — helping prepare muscles, improve circulation and enhance comfort during movement.
              </p>
            </div>

            <div className="reveal reveal-delay-2 grid grid-cols-2 gap-3">
              {infraredBenefits.map((b) => (
                <div key={b} className="flex items-center gap-2.5 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b3b3b3] shrink-0" />
                  <span className="text-white/50 text-xs md:text-sm font-light leading-snug">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* How It Works */}
      <section id="how-it-works" ref={howRef} className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">How It Works</p>
            <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight">
              Simple. Relaxing.{" "}
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                Effective.
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-0">
            {steps.map((s, i) => (
              <div key={s.num} className={`reveal reveal-delay-${i + 1} step-card p-8 md:p-10 ${i === 0 ? "border-l-0 md:border-l" : ""}`}>
                <span className="text-4xl font-extralight text-white/10 block mb-6">{s.num}</span>
                <h3 className="text-xl font-medium tracking-tight mb-3">{s.title}</h3>
                <p className="text-white/40 font-light leading-relaxed text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* Booking */}
      <section id="booking" ref={ctaRef} className="py-24 md:py-36 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(179,179,179,0.04)] to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="reveal">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/30 mb-6 font-medium">
                <span className="pulse-dot w-2 h-2 rounded-full bg-[#b3b3b3]" />
                Now Accepting Bookings
              </span>
            </div>

            <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight mb-6 leading-[1.15]">
              Book Your{" "}
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                Session
              </span>
            </h2>

            <p className="reveal reveal-delay-2 text-white/40 font-light leading-relaxed mb-10 max-w-lg mx-auto">
              Browse the weekly class schedule and reserve your spot online — your first step toward better recovery starts here.
            </p>
          </div>

          <div className="reveal reveal-delay-3 rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-medium">Weekly Class Schedule</span>
              <a
                href={GLOFOX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] uppercase tracking-[0.15em] text-white/60 hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                Open Full Schedule ↗
              </a>
            </div>
            <iframe
              src={GLOFOX_URL}
              title="ARC Class Schedule — Book on Glofox"
              loading="lazy"
              className="w-full bg-white"
              style={{ height: "800px", border: "none" }}
            />
          </div>

          <p className="reveal reveal-delay-4 text-center text-white/25 text-xs font-light mt-6">
            If the schedule doesn't load below, use the "Open Full Schedule" link above to book directly on Glofox.
          </p>

          <div className="reveal reveal-delay-4 flex justify-center mt-10">
            <a
              href={GLOFOX_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn inline-block text-[11px] font-semibold uppercase px-12 py-4 rounded-full text-[#0a0a0a]"
            >
              Book Your Session
            </a>
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* Sign Up */}
      <section id="signup" className="py-24 md:py-36 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(179,179,179,0.03)] to-transparent" />

        <div className="relative z-10 max-w-lg mx-auto text-center">
          <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">Stay Connected</p>
          <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight mb-6 leading-[1.15]">
            Be In The{" "}
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
              Know
            </span>
          </h2>
          <p className="reveal reveal-delay-2 text-white/40 font-light leading-relaxed mb-12">
            Be the first to hear about Founding Memberships, new class times and studio launch news.
          </p>

          <div className="reveal reveal-delay-3 benefit-card rounded-2xl p-8 md:p-10 text-left">
            {signupStatus === "success" ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-5">
                  <IconCheck className="w-5 h-5 text-white/60" />
                </div>
                <h3 className="text-lg font-medium tracking-tight mb-2">You're on the list</h3>
                <p className="text-white/40 font-light text-sm leading-relaxed">
                  Thanks for signing up — we'll keep you in the know.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                <div>
                  <label htmlFor="firstName" className="block text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    value={signupForm.firstName}
                    onChange={handleSignupChange}
                    placeholder="Jane"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={signupForm.email}
                    onChange={handleSignupChange}
                    placeholder="jane@email.com"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={signupForm.phone}
                    onChange={handleSignupChange}
                    placeholder="04XX XXX XXX"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={signupStatus === "submitting"}
                  className="cta-btn w-full text-[11px] font-semibold uppercase px-8 py-4 rounded-full text-[#0a0a0a] mt-2 disabled:opacity-50"
                >
                  {signupStatus === "submitting" ? "Submitting..." : "Sign Up"}
                </button>

                {signupStatus === "error" && (
                  <p className="text-red-400/70 text-xs text-center pt-1">
                    Something went wrong — please try again.
                  </p>
                )}

                <p className="text-white/20 text-[11px] font-light text-center pt-2">
                  By signing up you agree to receive emails from ARC. Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* Terms & Conditions */}
      <section id="terms" className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">Accelerated Results Club</p>
            <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight mb-4">
              Membership{" "}
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                Terms & Conditions
              </span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/30 text-xs uppercase tracking-[0.2em]">
              Effective Date: 22/07/2026
            </p>
          </div>

          <p className="reveal reveal-delay-2 text-white/40 font-light leading-relaxed text-sm text-center mb-14">
            By purchasing a membership, booking a session, attending Accelerated Results Club ("ARC"), or using our facilities, you agree to these Membership Terms & Conditions.
          </p>

          <div className="reveal reveal-delay-3 benefit-card rounded-2xl px-6 md:px-8 divide-y divide-white/[0.06]">
            {termsSections.map((t, i) => (
              <details key={t.title} className="group py-5 first:pt-6 last:pb-6">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="text-sm md:text-base font-medium tracking-tight text-white/80">
                    {String(i + 1).padStart(2, "0")}. {t.title}
                  </span>
                  <ChevronDown className="shrink-0 text-white/30 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="mt-4 space-y-3 text-white/40 font-light text-sm leading-relaxed">
                  {t.body.map((block, bi) =>
                    block.p ? (
                      <p key={bi}>{block.p}</p>
                    ) : (
                      <ul key={bi} className="space-y-1.5 pl-5 list-disc marker:text-white/15">
                        {block.ul.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              </details>
            ))}
          </div>

          <p className="reveal reveal-delay-4 text-white/25 text-xs text-center mt-10">
            Contact: Accelerated Results Club, Williamstown, Victoria
          </p>
        </div>
      </section>

      <div className="glow-line" />

      {/* Footer */}
      <footer className="py-16 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
            <div className="flex justify-center md:justify-start mb-3">
              <ArcLogo width={56} height={28} color="white" />
            </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/25 font-medium">
                Accelerated Results Club
              </p>
              <p className="text-[11px] text-white/20 mt-1">2/47 Nelson Pl, Williamstown VIC 3016</p>
            </div>

            <div className="flex items-center gap-8">
              {/* Instagram */}
              <a href="https://instagram.com/arc.clubb" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-white/60 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="5"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* TikTok */}
              <a href="https://tiktok.com/@arc.clubb" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-white/60 transition-colors">
                <IconTikTok />
              </a>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-white/15 uppercase tracking-widest">
              &copy; 2026 ARC. All rights reserved.
            </p>
            <button
              onClick={() => scrollTo("terms")}
              className="text-[10px] text-white/25 hover:text-white/50 uppercase tracking-widest transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}