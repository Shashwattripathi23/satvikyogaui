// import logo from "./assets/newlogo.png";
import yoga1 from "./assets/yoga1.jpg";
import yoga2 from "./assets/yoga2.png";
import drycupping from "./assets/cupping2.png";
import kativasti from "./assets/kativasti.png";
import Shankhaprakshalan from "./assets/Shankhaprakshalan.png";
import tratakkriya from "./assets/TratakKriya.png";
import jalneti from "./assets/JalNeti.png";
import hathayoga from "./assets/hathayoga.png";
import ashtangayoga from "./assets/ashtangayoga.png";
import coupleyoga from "./assets/coupleyoga.png";
import senioryoga from "./assets/senioryoga.png";
import mantrajapa from "./assets/mantrajapa.png";
import logo3 from "./assets/newlogofinal.png";
import onlineyoga from "./assets/onlineyoga.png";
// import OfferPopup from "./components/offerpopup";

import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/800.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/500.css";
import "@fontsource/lora/600.css";
import "@fontsource/lora/700.css";
import "@fontsource/dancing-script/400.css";
import "@fontsource/dancing-script/500.css";
import "@fontsource/dancing-script/600.css";
import "@fontsource/dancing-script/700.css";
import { useState, useEffect, useRef } from "react";
import {
  FaHome,
  FaCalendarAlt,
  FaPhone,
  FaMapMarkerAlt,
  FaChevronLeft,
  FaChevronRight,
  FaSpa,

  FaDollarSign,
} from "react-icons/fa";
import { GiMeditation } from "react-icons/gi";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const [showFullAbout, setShowFullAbout] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedSpecialService, setSelectedSpecialService] = useState(0);
  // const [scrollElements, setScrollElements] = useState([]);
  const [selectedService, setSelectedService] = useState(0);
  const [scheduleFilter, setScheduleFilter] = useState("all");
  const serviceTabsRef = useRef(null);
  const specialServiceTabsRef = useRef(null);
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactFormData, setContactFormData] = useState({
    name: "",
    email: "",
    number: "",
    category: "",
    query: "",
  });

  // Loader effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Handle contact form submission
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Use environment variable for API URL, fallback to localhost for development
      const apiUrl = process.env.REACT_APP_API_URL;

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: window.location.origin,
        },
        body: JSON.stringify(contactFormData),
      });

      const data = await response.json();

      if (data.success) {
        setShowContactPopup(true);
        setContactFormData({
          name: "",
          email: "",
          number: "",
          category: "",
          query: "",
        });
        setTimeout(() => setShowContactPopup(false), 4000);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "services",
        "special-services",
        "schedule",
        "pricing",
        "about",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100; // Offset for header

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll Animation Effect
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        const element = entry.target;
        if (entry.isIntersecting) {
          element.style.opacity = "1";
          element.style.transform = "translateY(0) scale(1)";
          element.style.filter = "blur(0)";
        } else {
          // Reset when out of view for continuous smooth scroll experience
          element.style.opacity = "0";
          element.style.transform = "translateY(50px) scale(0.95)";
          element.style.filter = "blur(5px)";
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    });

    // Observe all scroll-animate elements
    const elements = document.querySelectorAll(".scroll-animate");
    elements.forEach((el) => {
      // Set initial state
      el.style.opacity = "0";
      el.style.transform = "translateY(50px) scale(0.95)";
      el.style.filter = "blur(5px)";
      // Add a smooth cinematic transition
      el.style.transition = "all 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleNavClick = (href) => {
    if (isMobile) setIsNavExpanded(false);

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const navItems = [
    { icon: <FaHome />, label: "Home", href: "#home" },
    { icon: <GiMeditation />, label: "Yoga Forms", href: "#services" },
    { icon: <FaSpa />, label: "Other Offerings", href: "#special-services" },
    { icon: <FaCalendarAlt />, label: "Schedule", href: "#schedule" },
    { icon: <FaDollarSign />, label: "Pricing", href: "#pricing" },
    { icon: <FaPhone />, label: "Contact Us", href: "#contact" },
    // { icon: <FaMapMarkerAlt />, label: "Location", href: "#location" },
  ];

  const services = [
    {
      name: "Hatha Yoga",
      shortDesc: "Classical practice focusing on harmony between body and mind",
      fullDesc:
        "Hatha Yoga is a classical and grounding practice that focuses on harmony between body and mind. It combines physical postures (asanas), breathing techniques (pranayama), and relaxation to build strength, flexibility, and awareness. In my Hatha classes, we move with intention — exploring alignment, balance, and going deeper into each asana. It's an ideal practice for anyone seeking to reconnect with their body and find calm within movement.",
      icon: "",
      duration: "60 mins",
      image: hathayoga,
      schedule: [
        "Monday 19:00–20:00 · Yoga Centrum Oosterwold",
        "Tuesday 19:00–20:00 · Buurtcentrum Parkwijk",
        "Thursday 19:30–20:45 · Yoga Centrum Oosterwold",
        "Sunday 10:00–11:00 · Fitnessther, Literatuurwijk",
      ],
      benefits: [
        "Builds strength and flexibility",
        "Improves body alignment",
        "Reduces stress and anxiety",
        "Enhances mind-body connection",
      ],
    },
    {
      name: "Ashtanga Yoga",
      shortDesc: "Dynamic practice synchronizing breath with flowing sequences",
      fullDesc:
        "Ashtanga Yoga is a dynamic and disciplined practice that synchronizes breath with a flowing sequence of postures. It follows a structured series that builds heat, strength, and focus while deepening the connection between body and mind. My classes guide you through mindful movement and conscious breathing — cultivating endurance, clarity, and a meditative rhythm that continues beyond the mat.",
      icon: "",
      duration: "60 mins",
      image: ashtangayoga,
      schedule: [
        "Wednesday 10:30–11:30 · Yoga Centrum Oosterwold",
        "Sunday 19:00–20:00 · Buurtcentrum Parkwijk",
      ],
      benefits: [
        "Builds heat and stamina",
        "Increases focus and discipline",
        "Strengthens entire body",
        "Cultivates meditative flow",
      ],
    },
    {
      name: "Couple / Partner Yoga",
      shortDesc:
        "Connecting practice bringing two people together through movement",
      fullDesc:
        "Couple or Partner Yoga is a joyful and connecting practice that brings two people together through movement, breath, and awareness. It focuses on building trust, communication, and balance — both physical and emotional — as partners support and mirror each other in shared postures. Whether practiced with a partner, friend, or loved one, this practice deepens connection, enhances flexibility and strength, and invites a sense of harmony and togetherness on and off the mat.",
      icon: "",
      duration: "60 mins",
      image: coupleyoga,
      schedule: ["Upcoming Lessons"],
      benefits: [
        "Builds trust and communication",
        "Deepens relationships",
        "Enhances flexibility together",
        "Creates shared experience",
      ],
    },
    {
      name: "Yoga for Seniors",
      shortDesc:
        "Gentle practice supporting strength, flexibility, and balance",
      fullDesc:
        "Yoga for Seniors is a gentle and nurturing practice designed to support strength, flexibility, and balance at every stage of life. The classes focus on safe and accessible movements, mindful breathing, and relaxation, helping to ease stiffness, boost energy, and promote overall well-being. Beyond physical benefits, it's a space to connect with your body, cultivate awareness, and enjoy a sense of calm, confidence, and vitality in a supportive and welcoming environment.",
      icon: "",
      duration: "60 mins",
      image: senioryoga,
      schedule: ["Upcoming Lessons"],
      benefits: [
        "Improves balance and mobility",
        "Eases joint stiffness",
        "Boosts energy levels",
        "Safe and accessible movements",
      ],
    },
    {
      name: "Mantra Japa",
      shortDesc: "Meditative repetition of sacred sounds for inner stillness",
      fullDesc:
        "Mantra Japa is the meditative repetition of a sacred sound or phrase, traditionally in Sanskrit, used to focus the mind and awaken inner stillness. The rhythmic repetition of a mantra helps calm the mind, balance energy, and deepen awareness. Each mantra carries a unique intention and healing vibration, guiding you toward peace, clarity, and a deeper connection with your inner self.",
      icon: "",
      duration: "60 mins",
      image: mantrajapa,
      schedule: ["Upcoming Lessons"],
      benefits: [
        "Calms the mind",
        "Balances energy",
        "Deepens awareness",
        "Promotes inner peace",
      ],
    },
    {
      name: "Online Classes",
      shortDesc: "Meditative repetition of sacred sounds for inner stillness",
      fullDesc:
        "This all-levels online yoga package offers twice-a-week sessions for six months, helping you build strength, flexibility, and consistency from home. You’ll progress at your own pace with supportive guidance designed for every level. At the end of the six months, we gather for an uplifting in-person yoga retreat to deepen the practice and celebrate the journey together.",
      icon: "",
      duration: "60 mins",
      image: onlineyoga,
      schedule: ["Tuesday 06:30–07:30 · Online", "Friday 06:30–07:30 · Online"],
      benefits: [
        "Calms the mind",
        "Balances energy",
        "Deepens awareness",
        "Promotes inner peace",
      ],
    },
  ];

  const specialServices = [
    {
      name: "Dry Cupping Therapy",
      icon: "",
      shortDesc:
        "Ancient healing technique to improve blood circulation and release muscle tension",
      fullDesc:
        "Dry cupping therapy is an ancient healing practice that uses suction cups placed on the skin to increase blood flow, reduce inflammation, and promote healing. This non-invasive technique helps release muscle tension, improve circulation, and support the body's natural detoxification process. Ideal for those experiencing chronic pain, muscle stiffness, or sports injuries.",
      image: drycupping,
      benefits: [
        "Improves blood circulation",
        "Releases muscle tension",
        "Reduces inflammation",
        "Promotes healing",
      ],
    },
    {
      name: "Kati Vasti",
      icon: "",
      shortDesc:
        "Oil therapy for back pain relief and strengthening the lower back region",
      fullDesc:
        "Kati Vasti is a traditional Ayurvedic treatment that involves creating a reservoir of warm medicated oil on the lower back. This therapeutic technique provides deep relief from lower back pain, sciatica, and spinal disorders. The warm oil penetrates deep into the tissues, nourishing and strengthening the lumbar region while promoting flexibility and healing.",
      image: kativasti,
      benefits: [
        "Relieves lower back pain",
        "Strengthens spine",
        "Reduces stiffness",
        "Improves flexibility",
      ],
    },
    {
      name: "Shankhaprakshalan",
      icon: "",
      shortDesc:
        "Complete digestive system cleansing practice for internal purification",
      fullDesc:
        "Shankhaprakshalan is a powerful yogic cleansing technique that completely purifies the entire digestive tract from mouth to elimination. This practice involves drinking salt water and performing specific asanas to flush the system. It's excellent for detoxification, improving digestion, and resetting the body's natural balance. Performed under expert guidance for maximum safety and benefit.",
      image: Shankhaprakshalan,
      benefits: [
        "Complete digestive cleanse",
        "Detoxifies the body",
        "Improves metabolism",
        "Enhances nutrient absorption",
      ],
    },
    {
      name: "Tratak Kriya",
      icon: "",
      shortDesc:
        "Concentration technique to improve focus, eye health, and mental clarity",
      fullDesc:
        "Tratak is a powerful meditation and purification technique that involves steady gazing at a fixed point or candle flame. This practice strengthens eye muscles, improves concentration, enhances memory, and calms the mind. Regular practice of Tratak can help reduce mental stress, improve vision, and develop deep meditative states. It's particularly beneficial for students and professionals requiring high mental focus.",
      image: tratakkriya,
      benefits: [
        "Improves concentration",
        "Strengthens eyesight",
        "Calms the mind",
        "Enhances memory",
      ],
    },
    {
      name: "Jal Neti",
      icon: "",
      shortDesc:
        "Nasal cleansing practice to improve breathing and prevent respiratory issues",
      fullDesc:
        "Jal Neti is a gentle nasal irrigation technique using a specially designed pot (neti pot) filled with saline water. This practice cleanses the nasal passages, removes allergens and pollutants, and helps prevent sinus infections and respiratory issues. Regular practice improves breathing, reduces allergies, and enhances overall respiratory health. It's an essential practice for maintaining clear airways and preventing seasonal illnesses.",
      image: jalneti,
      benefits: [
        "Clears nasal passages",
        "Prevents sinus infections",
        "Reduces allergies",
        "Improves breathing",
      ],
    },
  ];

  const scheduleLocations = [
    {
      id: "parkwijk",
      name: "Buurtcentrum Parkwijk",
      shortName: "Parkwijk",
      tag: "Main Studio",
      address: "Haagbeukweg 42, 1326 CP Almere",
      bookingLabel: "Book with me",
      bookingHref: "#contact",
      external: false,
      dot: "bg-matcha",
      chip: "bg-matcha text-white border-matcha",
      card: "bg-vanilla-light text-carob-dark border-vanilla-dark",
      cardMuted: "text-carob/80",
      classes: [
        { day: "Tuesday", start: "19:00", end: "20:00", name: "Hatha Yoga" },
        { day: "Sunday", start: "19:00", end: "20:00", name: "Ashtanga Yoga" },
      ],
    },
    {
      id: "oosterwold",
      name: "Yoga Centrum Oosterwold",
      shortName: "Oosterwold",
      tag: "Partner Studio",
      address: "Almere Oosterwold",
      bookingLabel: "Book via Yoga Centrum Oosterwold",
      bookingHref: "https://yogacentrumoosterwold.nl/",
      external: true,
      dot: "bg-matcha",
      chip: "bg-matcha text-white border-matcha",
      card: "bg-vanilla-light text-carob-dark border-vanilla-dark",
      cardMuted: "text-carob/80",
      classes: [
        { day: "Monday", start: "19:00", end: "20:00", name: "Hatha Yoga" },
        { day: "Wednesday", start: "10:30", end: "11:30", name: "Ashtanga Yoga" },
        { day: "Wednesday", start: "19:00", end: "20:00", name: "Yolates" },
        { day: "Thursday", start: "19:30", end: "20:45", name: "Hatha Yoga" },
      ],
    },
    {
      id: "fitnessther",
      name: "Fitnessther",
      shortName: "Fitnessther",
      tag: "Literatuurwijk",
      address: "Literatuurwijk, Almere",
      bookingLabel: "Book via Fitnessther",
      bookingHref: "https://fitnessther.nl",
      external: true,
      dot: "bg-matcha",
      chip: "bg-matcha text-white border-matcha",
      card: "bg-vanilla-light text-carob-dark border-vanilla-dark",
      cardMuted: "text-carob/80",
      classes: [
        { day: "Sunday", start: "10:00", end: "11:00", name: "Hatha Yoga" },
      ],
    },
    {
      id: "online",
      name: "Online Classes",
      shortName: "Online",
      tag: "Live via video",
      address: "Join from anywhere",
      bookingLabel: "Book with me",
      bookingHref: "#contact",
      external: false,
      dot: "bg-matcha",
      chip: "bg-matcha text-white border-matcha",
      card: "bg-vanilla-light text-carob-dark border-vanilla-dark",
      cardMuted: "text-carob/80",
      classes: [
        { day: "Tuesday", start: "06:30", end: "07:30", name: "Online Yoga" },
        { day: "Friday", start: "06:30", end: "07:30", name: "Online Yoga" },
      ],
    },
  ];

  const weekDays = [
    { day: "Monday", shortDay: "Mon" },
    { day: "Tuesday", shortDay: "Tue" },
    { day: "Wednesday", shortDay: "Wed" },
    { day: "Thursday", shortDay: "Thu" },
    { day: "Friday", shortDay: "Fri" },
    { day: "Saturday", shortDay: "Sat" },
    { day: "Sunday", shortDay: "Sun" },
  ];

  const visibleLocations = scheduleLocations.filter(
    (loc) => scheduleFilter === "all" || loc.id === scheduleFilter
  );

  const weeklySchedule = weekDays.map((d) => ({
    ...d,
    classes: visibleLocations
      .flatMap((loc) =>
        loc.classes
          .filter((c) => c.day === d.day)
          .map((c) => ({ ...c, location: loc }))
      )
      .sort((a, b) => a.start.localeCompare(b.start)),
  }));

  const totalVisibleClasses = visibleLocations.reduce(
    (sum, loc) => sum + loc.classes.length,
    0
  );


  return (
    <>
      {/* <OfferPopup /> */}
      {/* Loader */}
      <div
        className={`fixed inset-0 bg-gradient-to-br from-almond-light to-almond-light z-[100] flex items-center justify-center transition-transform duration-1000 ${
          isLoading ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="text-center">
          <h1
            className="text-3xl md:text-4xl font-bold text-matcha mt-6"
            style={{
              fontFamily: "'Cinzel Decorative', 'Playfair Display', serif",
            }}
          >
            Satvik Yoga Studio
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="bg-transparent min-h-screen scroll-smooth"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Fixed Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg px-4 md:px-8 py-3 md:py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-2 md:gap-4">
              <img
                src={logo3}
                className="h-8 md:h-12 w-auto rounded-full"
                alt="Saatvik Yoga"
              />
              <h1
                className="text-lg  md:text-2xl text-matcha font-bold block"
                style={{
                  fontFamily: "'Cinzel Decorative', 'Inter', sans-serif",
                }}
              >
                Satvik Yoga Studio
              </h1>
            </div>

            {/* Right Side - Navigation + Book Now */}
            <div className="flex items-center gap-6">
              {/* Navigation - Desktop */}
              <nav className="hidden lg:flex items-center gap-6">
                {navItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleNavClick(item.href)}
                    className={`flex items-center gap-2 transition-all duration-300 font-medium ${
                      activeSection === item.href.substring(1)
                        ? "text-matcha border-b-2 border-matcha"
                        : "text-gray-600 hover:text-pistache"
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>

              {/* Book Now Button */}
              <button
                onClick={() => handleNavClick("#contact")}
                className="hidden lg:block bg-gradient-to-r from-matcha to-matcha text-white px-4 md:px-8 py-2 md:py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Book Now
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsNavExpanded(!isNavExpanded)}
                className="lg:hidden text-matcha text-2xl"
              >
                ☰
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isNavExpanded && (
            <nav className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleNavClick(item.href)}
                  className={`flex items-center gap-3 transition-all duration-300 font-medium w-full py-3 px-4 rounded-lg ${
                    activeSection === item.href.substring(1)
                      ? "text-matcha bg-almond"
                      : "text-gray-600 hover:text-pistache hover:bg-almond-light"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          )}
        </header>

        {/* Page Content */}
        <div className="transition-all duration-300 pt-16 md:pt-20">
          {/* Hero Section */}
          <section
            id="home"
            className="min-h-screen flex items-center justify-center relative -mt-16 md:-mt-20 pt-16 md:pt-20"
          >
            {/* Mobile Background Image */}
            <div
              className="absolute inset-0 md:hidden"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3)), url(${yoga1})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>

            {/* Desktop Background */}
            <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-almond-light via-almond-light to-white"></div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <h2
                    className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight font-bold text-white md:text-carob"
                    style={{ fontFamily: "'Dancing Script', cursive" }}
                  >
                    Find Your Inner Balance
                  </h2>
                  <p
                    className="text-lg md:text-xl lg:text-2xl mb-8 text-white md:text-matcha leading-relaxed"
                    style={{ fontFamily: "'Lora', serif" }}
                  >
                    Discover peace, strength, and mindfulness through authentic
                    yoga practices in our serene studio
                  </p>
                  <button
                    onClick={() => handleNavClick("#contact")}
                    className="bg-gradient-to-r from-matcha to-matcha text-white px-6 md:px-10 py-3 md:py-4 text-lg md:text-xl font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Start Your Journey
                  </button>
                </div>

                {/* Image - Desktop only with curved frame */}
                <div className="hidden md:flex w-auto flex-1 justify-center md:justify-end relative">
                  <div className="relative w-full max-w-md md:max-w-lg">
                    <div
                      className="w-full aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl"
                      style={{
                        clipPath:
                          "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)",
                        boxShadow:
                          "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 10px 20px -5px rgba(0, 0, 0, 0.15)",
                      }}
                    >
                      <img
                        src={yoga1}
                        alt="Yoga Practice"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Decorative Dots - Bottom Left */}

                    {/* Decorative element */}
                    <div className="absolute -z-10 top-8 -right-8 w-full h-full bg-chai-light rounded-[3rem] opacity-40"></div>
                  </div>
                  <div className="absolute bottom-8 -right-24 flex flex-col gap-4 z-10">
                    <div className="w-8 h-8 rounded-full bg-[#809671] shadow-lg"></div>
                    <div className="w-8 h-8 rounded-full bg-[#8A96A0] shadow-lg"></div>
                    <div className="w-8 h-8 rounded-full bg-[#5B4232] shadow-lg"></div>
                    <div className="w-8 h-8 rounded-full bg-[#2B2B2B] shadow-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section
            id="services"
            className="py-16 md:py-24 bg-gradient-to-b from-white via-almond-light to-white- relative pt-12 md:pt-10"
          >
            <div className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="flex items-center justify-center gap-4 mb-12 md:mb-16 scroll-animate">
                {/* Left decorations */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div
                    className="w-16 h-1 bg-gradient-to-r from-transparent to-matcha"
                    style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
                  ></div>
                </div>

                <h3
                  className="text-3xl md:text-4xl lg:text-6xl text-center text-matcha font-bold"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Yoga Forms
                </h3>

                {/* Right decorations */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-16 h-1 bg-gradient-to-l from-transparent to-matcha"
                    style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                  ></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                </div>
              </div>

              {/* Container with Tabs and Content */}
              <div className="bg-gradient-to-br  max-h-5xl from-almond-light to-almond-light rounded-3xl shadow-2xl overflow-hidden max-w-7xl mx-auto scroll-animate">
                {/* Services Navigation Tabs - Inside Container */}
                <div className="bg-black/50 backdrop-blur-sm px-0 py-0 border-b border-matcha">
                  <div
                    ref={serviceTabsRef}
                    className="flex overflow-x-auto scrollbar-hide scroll-smooth"
                  >
                    {services.map((service, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSelectedService(index);
                          if (serviceTabsRef.current && isMobile) {
                            const button =
                              serviceTabsRef.current.children[index];
                            button?.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "center",
                            });
                          }
                        }}
                        className={`flex-shrink-0 md:flex-1 flex items-center justify-center gap-2 px-3 md:px-4 py-3 md:py-4 font-semibold transition-all duration-300 text-xs md:text-sm lg:text-base whitespace-nowrap border-r border-matcha last:border-r-0 ${
                          selectedService === index
                            ? "bg-gradient-to-r from-matcha to-matcha text-white shadow-lg"
                            : "bg-white text-matcha hover:bg-almond"
                        }`}
                      >
                        <span className="text-base md:text-lg lg:text-xl">
                          {service.icon}
                        </span>
                        <span>{service.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Service Detail with Transitions */}
                <div className="grid grid-cols-1  max-h-5xl lg:grid-cols-5 gap-0">
                  {/* Image Section */}
                  <div className="lg:col-span-2 relative h-56 md:h-96 lg:h-full overflow-hidden">
                    <img
                      key={selectedService}
                      src={services[selectedService].image}
                      alt={services[selectedService].name}
                      className="w-full h-full object-cover transition-all duration-500 ease-in-out transform hover:scale-105"
                      style={{
                        animation: "fadeIn 0.5s ease-in-out",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <div className="text-6xl md:text-7xl mb-2 animate-bounce-slow">
                        {services[selectedService].icon}
                      </div>
                    </div>

                    {/* Navigation Arrows - Mobile Only */}
                    <div className="lg:hidden absolute inset-0 flex items-center justify-between px-4">
                      <button
                        onClick={() => {
                          const newIndex =
                            selectedService === 0
                              ? services.length - 1
                              : selectedService - 1;
                          setSelectedService(newIndex);
                          if (serviceTabsRef.current) {
                            const button =
                              serviceTabsRef.current.children[newIndex];
                            button?.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "center",
                            });
                          }
                        }}
                        className="bg-white/80 hover:bg-white text-matcha rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
                      >
                        <FaChevronLeft className="text-xl" />
                      </button>
                      <button
                        onClick={() => {
                          const newIndex =
                            selectedService === services.length - 1
                              ? 0
                              : selectedService + 1;
                          setSelectedService(newIndex);
                          if (serviceTabsRef.current) {
                            const button =
                              serviceTabsRef.current.children[newIndex];
                            button?.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "center",
                            });
                          }
                        }}
                        className="bg-white/80 hover:bg-white text-matcha rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
                      >
                        <FaChevronRight className="text-xl" />
                      </button>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="lg:col-span-3 p-5 md:p-8 lg:p-12 bg-white">
                    <div
                      key={`content-${selectedService}`}
                      className="transition-all duration-500 ease-in-out"
                      style={{
                        animation: "slideInRight 0.5s ease-in-out",
                      }}
                    >
                      <div className="flex items-center justify-between mb-4 md:mb-6">
                        <h4
                          className="text-2xl md:text-3xl lg:text-4xl text-matcha font-bold"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {services[selectedService].name}
                        </h4>
                      </div>

                      <p className="text-gray-700 leading-relaxed mb-6 text-sm md:text-lg">
                        {services[selectedService].fullDesc}
                      </p>

                      {/* Benefits */}
                      <div className="mb-6">
                        <h5 className="text-base md:text-xl font-semibold text-matcha mb-4">
                          Key Benefits:
                        </h5>
                        <ul className="space-y-2">
                          {services[selectedService].benefits.map(
                            (benefit, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-gray-600 text-sm md:text-base"
                              >
                                <span className="text-pistache mt-1">✓</span>
                                <span>{benefit}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CSS Animation Styles */}
            <style jsx>{`
              @keyframes fadeIn {
                from {
                  opacity: 0;
                }
                to {
                  opacity: 1;
                }
              }

              @keyframes slideInRight {
                from {
                  opacity: 0;
                  transform: translateX(30px);
                }
                to {
                  opacity: 1;
                  transform: translateX(0);
                }
              }

              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }

              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}</style>
          </section>

          {/* Special Services Section */}
          <section
            id="special-services"
            className="py-16 md:py-24 bg-gradient-to-b from-white via-almond-light to-almond-light relative pt-12 md:pt-10"
          >
            <div className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="flex items-center justify-center gap-4 mb-12 md:mb-16 scroll-animate">
                {/* Left decorations */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div
                    className="w-16 h-1 bg-gradient-to-r from-transparent to-matcha"
                    style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
                  ></div>
                </div>

                <h3
                  className="text-3xl md:text-4xl lg:text-5xl text-center text-matcha font-bold"
                  style={{ fontFamily: "'Dancing Script', serif" }}
                >
                  Other Offerings
                </h3>

                {/* Right decorations */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-16 h-1 bg-gradient-to-l from-transparent to-pistache"
                    style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                  ></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                </div>
              </div>

              {/* Container with Tabs and Content */}
              <div
                className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-7xl 
            mx-auto scroll-animate"
              >
                {/* Services Navigation Tabs - Inside Container */}
                <div className="bg-gradient-to-r from-almond-light to-almond-light backdrop-blur-sm px-0 py-0  border-b border-matcha">
                  <div
                    ref={specialServiceTabsRef}
                    className="flex overflow-x-auto scrollbar-hide scroll-smooth"
                  >
                    {specialServices.map((service, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSelectedSpecialService(index);
                          if (specialServiceTabsRef.current && isMobile) {
                            const button =
                              specialServiceTabsRef.current.children[index];
                            button?.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "center",
                            });
                          }
                        }}
                        className={`flex-shrink-0 md:flex-1 flex items-center justify-center gap-2 px-3 md:px-4 py-3 md:py-4 font-semibold transition-all duration-300 text-xs md:text-sm lg:text-base whitespace-nowrap border-r border-matcha last:border-r-0 ${
                          selectedSpecialService === index
                            ? "bg-gradient-to-r from-matcha to-matcha text-white shadow-lg"
                            : "bg-white text-matcha hover:bg-almond"
                        }`}
                      >
                        <span className="text-base md:text-lg lg:text-xl">
                          {service.icon}
                        </span>
                        <span>{service.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Service Detail */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Image Section */}
                  <div className="relative h-56 md:h-96 lg:h-full overflow-hidden">
                    <img
                      key={selectedSpecialService}
                      src={specialServices[selectedSpecialService].image}
                      alt={specialServices[selectedSpecialService].name}
                      className="w-full h-full object-cover transition-all duration-500 ease-in-out transform hover:scale-105"
                      style={{
                        animation: "fadeIn 0.5s ease-in-out",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <div className="text-6xl md:text-7xl mb-2">
                        {specialServices[selectedSpecialService].icon}
                      </div>
                    </div>

                    {/* Navigation Arrows - Mobile Only */}
                    <div className="lg:hidden absolute inset-0 flex items-center justify-between px-4">
                      <button
                        onClick={() => {
                          const newIndex =
                            selectedSpecialService === 0
                              ? specialServices.length - 1
                              : selectedSpecialService - 1;
                          setSelectedSpecialService(newIndex);
                          if (specialServiceTabsRef.current) {
                            const button =
                              specialServiceTabsRef.current.children[newIndex];
                            button?.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "center",
                            });
                          }
                        }}
                        className="bg-white/80 hover:bg-white text-matcha rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
                      >
                        <FaChevronLeft className="text-xl" />
                      </button>
                      <button
                        onClick={() => {
                          const newIndex =
                            selectedSpecialService ===
                            specialServices.length - 1
                              ? 0
                              : selectedSpecialService + 1;
                          setSelectedSpecialService(newIndex);
                          if (specialServiceTabsRef.current) {
                            const button =
                              specialServiceTabsRef.current.children[newIndex];
                            button?.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "center",
                            });
                          }
                        }}
                        className="bg-white/80 hover:bg-white text-matcha rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
                      >
                        <FaChevronRight className="text-xl" />
                      </button>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 md:p-8 lg:p-12 bg-gradient-to-b from-white to-white">
                    <div
                      key={`special-content-${selectedSpecialService}`}
                      className="transition-all duration-500 ease-in-out"
                      style={{
                        animation: "slideInRight 0.5s ease-in-out",
                      }}
                    >
                      <h4
                        className="text-2xl md:text-3xl lg:text-4xl text-matcha mb-4 md:mb-6 font-bold"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {specialServices[selectedSpecialService].name}
                      </h4>

                      <p className="text-gray-700 leading-relaxed mb-6 text-sm md:text-lg">
                        {specialServices[selectedSpecialService].fullDesc}
                      </p>

                      {/* Benefits */}
                      <div className="mb-6">
                        <h5 className="text-base md:text-xl font-semibold text-matcha mb-4">
                          Key Benefits:
                        </h5>
                        <ul className="space-y-2">
                          {specialServices[selectedSpecialService].benefits.map(
                            (benefit, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-gray-600 text-sm md:text-base"
                              >
                                <span className="text-pistache mt-1">✓</span>
                                <span>{benefit}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      {/* CTA Button */}
                      <button className="bg-gradient-to-r from-matcha to-matcha text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                        Book This Service
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About Me Section */}
          <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-almond-light via-white to-almond-light relative -b-[100px]  ">
            <div className=" mx-auto px-4 md:px-8  border-black">
              <div className="flex items-center justify-center gap-4 mb-12 md:mb-16 scroll-animate">
                {/* Left decorations */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div
                    className="w-16 h-1 bg-gradient-to-r from-transparent to-pistache"
                    style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
                  ></div>
                </div>

                <h3
                  className="text-3xl md:text-4xl lg:text-6xl text-center text-matcha font-bold"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  About Me
                </h3>

                {/* Right decorations */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-16 h-1 bg-gradient-to-l from-transparent to-pistache"
                    style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                  ></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                </div>
              </div>

              <div className="relative">
                {/* Mobile: Overlapping Image & Content */}
                <div className="md:hidden relative scroll-animate">
                  <div className="relative mb-8">
                    <img
                      src={yoga2}
                      alt="Meenakshi - Yoga Instructor"
                      className="w-full h-80 object-cover rounded-3xl shadow-xl"
                    />
                  </div>
                  <div className="bg-white p-6 rounded-3xl shadow-xl -mt-16 mx-4 relative z-10">
                    <div className="space-y-4 text-gray-700 leading-relaxed text-sm">
                      <p>
                        Hello and welcome! I'm{" "}
                        <span className="font-semibold text-matcha">
                          Meenakshi
                        </span>{" "}
                        — a RYT 500-hour certified yoga teacher whose journey
                        began in a completely different world: Electrical
                        Engineering. After earning my degree and working in a
                        structured, logic-driven field, I began to feel a quiet
                        pull toward something that spoke to my heart — something
                        more connected, balanced, and fulfilling.
                      </p>
                      <p>
                        Yoga entered my life as a way to find calm and clarity
                        amidst a busy routine, but over time it became so much
                        more. It opened a doorway to self-awareness, healing,
                        and a deeper connection with life itself. What started
                        as a personal exploration soon turned into a lifelong
                        calling.
                      </p>
                      {showFullAbout && (
                        <>
                          <p>
                            To understand yoga and the human body more deeply, I
                            trained in various forms of yoga — including Hatha,
                            Ashtanga, and restorative practices — each offering
                            its own wisdom about movement, breath, and
                            alignment. Along the way, I also trained in
                            Ayurvedic cleansing and healing practices, learning
                            how ancient wisdom supports the body's natural
                            balance and renewal.
                          </p>
                          <p>
                            Transitioning from engineering to yoga wasn't an
                            easy decision, but it was the most authentic one.
                            Today, I bring both structure and sensitivity into
                            my classes — creating a space where everyone,
                            regardless of experience, can move, breathe, and
                            reconnect with themselves on a deeper level.
                          </p>
                        </>
                      )}
                      <button
                        onClick={() => setShowFullAbout(!showFullAbout)}
                        className="bg-gradient-to-r from-matcha to-matcha text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-lg mt-4"
                      >
                        {showFullAbout ? "Read Less" : "Read More"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Desktop: Image Left, Content Right */}
                <div className="hidden md:flex gap-8 items-center justify-between w-full pt-8">
                  <div className="w-2/5 relative flex justify-start scroll-animate">
                    <div className="relative w-full max-w-lg ml-24  border-black ">
                      {/* Decorative element (move this before image and use -z-10) */}
                      <div className="absolute -z-0 top-8 -left-8 w-full h-full bg-chai-light rounded-[3rem] opacity-40"></div>

                      {/* Color dots */}
                      <div className="absolute bottom-8 -left-24 flex flex-col gap-4 z-10">
                        <div className="w-8 h-8 rounded-full bg-[#F7C282] shadow-lg"></div>
                        <div className="w-8 h-8 rounded-full bg-[#8A96A0] shadow-lg"></div>
                        <div className="w-8 h-8 rounded-full bg-[#5B4232] shadow-lg"></div>
                        <div className="w-8 h-8 rounded-full bg-[#2B2B2B] shadow-lg"></div>
                      </div>

                      {/* Image */}
                      <div
                        className="w-full aspect-[3/4] rounded-[3rem] overflow-hidden relative z-10"
                        style={{
                          clipPath:
                            "polygon(0 0, 100% 0, 100% 100%, 15% 100%, 0 85%)",
                          boxShadow:
                            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 10px 20px -5px rgba(0, 0, 0, 0.15)",
                        }}
                      >
                        <img
                          src={yoga2}
                          alt="Meenakshi - Yoga Instructor"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="w-3/5 bg-white p-8 lg:p-12 rounded-3xl shadow-xl scroll-animate">
                    <div className="space-y-6 text-gray-700 leading-relaxed text-base lg:text-lg">
                      <p>
                        Hello and welcome! I'm{" "}
                        <span className="font-semibold text-matcha">
                          Meenakshi
                        </span>{" "}
                        — a RYT 500-hour certified yoga teacher whose journey
                        began in a completely different world: Electrical
                        Engineering. After earning my degree and working in a
                        structured, logic-driven field, I began to feel a quiet
                        pull toward something that spoke to my heart — something
                        more connected, balanced, and fulfilling.
                      </p>
                      <p>
                        Yoga entered my life as a way to find calm and clarity
                        amidst a busy routine, but over time it became so much
                        more. It opened a doorway to self-awareness, healing,
                        and a deeper connection with life itself. What started
                        as a personal exploration soon turned into a lifelong
                        calling.
                      </p>
                      <p>
                        To understand yoga and the human body more deeply, I
                        trained in various forms of yoga — including Hatha,
                        Ashtanga, and restorative practices — each offering its
                        own wisdom about movement, breath, and alignment. Along
                        the way, I also trained in Ayurvedic cleansing and
                        healing practices, learning how ancient wisdom supports
                        the body's natural balance and renewal.
                      </p>
                      <p>
                        Transitioning from engineering to yoga wasn't an easy
                        decision, but it was the most authentic one. Today, I
                        bring both structure and sensitivity into my classes —
                        creating a space where everyone, regardless of
                        experience, can move, breathe, and reconnect with
                        themselves on a deeper level.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Schedule Section */}
          <section
            id="schedule"
            className="py-16 md:py-24 bg-gradient-to-b from-almond-light via-white to-almond-light relative"
          >
            <div className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="flex items-center justify-center gap-4 mb-12 md:mb-16 scroll-animate">
                {/* Left decorations */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div
                    className="w-16 h-1 bg-gradient-to-r from-transparent to-matcha"
                    style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
                  ></div>
                </div>

                <h3
                  className="text-3xl md:text-4xl lg:text-6xl text-center text-matcha font-bold"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Weekly Schedule
                </h3>

                {/* Right decorations */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-16 h-1 bg-gradient-to-l from-transparent to-matcha"
                    style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                  ></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                </div>
              </div>

              <p
                className="text-center text-gray-600 max-w-2xl mx-auto -mt-6 md:-mt-10 mb-8 md:mb-10 text-sm md:text-base px-2 scroll-animate"
                style={{ fontFamily: "'Lora', serif" }}
              >
                Join me at my home studio in Parkwijk, at partner studios across
                Almere, or online from wherever you are.
              </p>

              {/* Location Filter */}
              <div className="-mx-4 md:mx-0 mb-8 md:mb-12">
                <div
                  className="flex md:flex-wrap md:justify-center gap-2 md:gap-3 overflow-x-auto px-4 md:px-0 pb-2 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  role="tablist"
                  aria-label="Filter schedule by location"
                >
                  {[{ id: "all", shortName: "All locations", dot: "bg-matcha" }, ...scheduleLocations].map((loc) => {
                    const active = scheduleFilter === loc.id;
                    return (
                      <button
                        key={loc.id}
                        role="tab"
                        aria-selected={active}
                        onClick={() => setScheduleFilter(loc.id)}
                        className={`snap-start shrink-0 flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full border text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                          active
                            ? "bg-matcha text-white border-matcha shadow-md"
                            : "bg-white text-gray-700 border-[#e2d5c8] hover:border-matcha hover:text-matcha"
                        }`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full ${loc.dot} ${active ? "ring-2 ring-white/70" : ""}`}></span>
                        {loc.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Large Desktop: Full Week Grid */}
              <div className="hidden xl:grid grid-cols-7 gap-3 max-w-7xl mx-auto">
                {weeklySchedule.map((day) => (
                  <div
                    key={day.day}
                    className={`flex flex-col rounded-3xl border p-3 transition-all duration-300 ${
                      day.classes.length > 0
                        ? "bg-white border-[#e2d5c8] shadow-[0_4px_20px_-4px_rgba(210,195,175,0.4)] hover:shadow-[0_8px_30px_-4px_rgba(210,195,175,0.6)]"
                        : "bg-white/40 border-gray-100"
                    }`}
                  >
                    <div className="text-center mb-3 border-b border-matcha/10 pb-3">
                      <h4 className="text-2xl font-semibold text-matcha tracking-wide" style={{ fontFamily: "'Lora', serif" }}>
                        {day.shortDay}
                      </h4>
                      <span className="text-xs text-gray-500 font-medium">{day.day}</span>
                    </div>
                    <div className="flex-1 flex flex-col gap-2.5">
                      {day.classes.length > 0 ? (
                        day.classes.map((cls, idx) => (
                          <div key={idx} className={`p-3 rounded-2xl border shadow-sm flex flex-col gap-1 ${cls.location.card}`}>
                            <span className="text-sm font-bold tabular-nums">{cls.start}–{cls.end}</span>
                            <span className="font-semibold text-sm leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                              {cls.name}
                            </span>
                            <span className={`flex items-center gap-1 text-[11px] leading-tight mt-1 ${cls.location.cardMuted}`}>
                              <FaMapMarkerAlt className="shrink-0 text-[10px]" />
                              {cls.location.shortName}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-400 text-sm italic opacity-60 py-6">
                          Rest Day
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile / Tablet / Small Desktop: Day Cards */}
              <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-5xl mx-auto">
                {weeklySchedule
                  .filter((day) => day.classes.length > 0)
                  .map((day) => (
                    <div
                      key={day.day}
                      className="bg-white rounded-3xl border border-[#e2d5c8] shadow-[0_4px_20px_-4px_rgba(210,195,175,0.4)] p-4 sm:p-5 flex gap-4"
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl bg-matcha flex flex-col items-center justify-center text-white shadow-md shadow-matcha/30">
                        <span className="text-base sm:text-lg font-bold leading-none" style={{ fontFamily: "'Lora', serif" }}>
                          {day.shortDay}
                        </span>
                        <span className="text-[10px] opacity-80 mt-1">
                          {day.classes.length} class{day.classes.length > 1 ? "es" : ""}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col gap-2.5">
                        {day.classes.map((cls, idx) => (
                          <div key={idx} className={`px-3.5 py-3 rounded-2xl border ${cls.location.card}`}>
                            <div className="flex items-baseline justify-between gap-2 flex-wrap">
                              <span className="font-semibold text-sm sm:text-base leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                                {cls.name}
                              </span>
                              <span className="text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap">
                                {cls.start}–{cls.end}
                              </span>
                            </div>
                            <span className={`flex items-center gap-1 text-xs mt-1.5 ${cls.location.cardMuted}`}>
                              <FaMapMarkerAlt className="shrink-0 text-[10px]" />
                              <span className="truncate">{cls.location.name}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>

              {totalVisibleClasses === 0 && (
                <p className="text-center text-gray-500 italic py-8">No classes at this location right now.</p>
              )}

              {/* Locations & Booking */}
              <div className="mt-14 md:mt-20">
                <h4
                  className="text-2xl md:text-3xl text-center text-matcha font-semibold mb-6 md:mb-10"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                  Where to find me &amp; how to book
                </h4>
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mx-auto ${
                    visibleLocations.length === 1
                      ? "sm:grid-cols-1 max-w-md"
                      : "xl:grid-cols-4 max-w-7xl"
                  }`}
                >
                  {visibleLocations.map((loc) => (
                    <div
                      key={loc.id}
                      className="relative bg-[#Fdfbf7] rounded-3xl border border-[#e2d5c8] p-5 md:p-6 flex flex-col shadow-[0_4px_20px_-4px_rgba(210,195,175,0.4)] hover:shadow-[0_8px_30px_-4px_rgba(210,195,175,0.6)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                    >
                      <div className={`absolute top-0 left-0 right-0 h-1.5 ${loc.dot}`}></div>
                      <h5 className="text-lg md:text-xl font-semibold text-matcha mt-1 leading-snug" style={{ fontFamily: "'Lora', serif" }}>
                        {loc.name}
                      </h5>
                      <p className="flex items-start gap-1.5 text-sm text-gray-500 mt-1">
                        <FaMapMarkerAlt className="shrink-0 mt-0.5 text-xs" />
                        {loc.address}
                      </p>
                      <ul className="mt-4 mb-5 space-y-2 flex-1">
                        {loc.classes.map((c, idx) => (
                          <li key={idx} className="flex items-baseline justify-between gap-3 text-sm border-b border-dashed border-[#e2d5c8] pb-2 last:border-0">
                            <span className="text-gray-700">
                              <span className="font-semibold text-carob">{c.day.slice(0, 3)}</span>{" "}
                              {c.name}
                            </span>
                            <span className="tabular-nums text-gray-600 whitespace-nowrap">
                              {c.start}–{c.end}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={loc.bookingHref}
                        {...(loc.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={`text-center px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.02] shadow-md ${
                          loc.external
                            ? "bg-white text-matcha border-2 border-matcha hover:bg-matcha hover:text-white"
                            : "bg-matcha text-white hover:bg-matcha-dark"
                        }`}
                      >
                        {loc.bookingLabel}
                        {loc.external && <span aria-hidden="true"> ↗</span>}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Pricing Section */}
          <section
            id="pricing"
            className="py-16 md:py-24 bg-gradient-to-b from-almond-light to-white relative"
          >
            <div className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="flex items-center justify-center gap-4 mb-12 md:mb-16 scroll-animate">
                {/* Left decorations */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div
                    className="w-16 h-1 bg-gradient-to-r from-transparent to-pistache"
                    style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
                  ></div>
                </div>

                <h3
                  className="text-3xl md:text-4xl lg:text-6xl text-center text-matcha font-bold"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Pricing
                </h3>

                {/* Right decorations */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-16 h-1 bg-gradient-to-l from-transparent to-pistache"
                    style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                  ></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-5 md:gap-6 max-w-7xl mx-auto items-center">
                {/* Once a Week */}
                <div className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)] relative bg-[#Fdfbf7] p-6 md:p-8 border border-[#e2d5c8] shadow-[0_4px_20px_-4px_rgba(210,195,175,0.4)] transition-all duration-500 hover:shadow-[0_8px_30px_-4px_rgba(210,195,175,0.6)] scroll-animate group hover:-translate-y-2">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  
                  <div className="text-center relative z-10">
                    <h4 className="text-xl md:text-2xl font-semibold text-matcha mb-2 md:mb-3 tracking-wide" style={{ fontFamily: "'Lora', serif" }}>
                      Once a Week
                    </h4>
                    <div className="w-10 h-[1px] bg-matcha/30 mx-auto mb-4 md:mb-6"></div>
                    <div className="flex items-start justify-center gap-1 mb-1">
                      <span className="text-base md:text-lg font-medium text-carob mt-1 md:mt-2">€</span>
                      <span className="text-5xl md:text-6xl font-light text-carob tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>40</span>
                    </div>
                    <div className="text-[#a09080] text-xs md:text-sm mb-6 md:mb-8 italic" style={{ fontFamily: "'Lora', serif" }}>per month</div>
                    
                    <ul className="space-y-3 md:space-y-4 text-left mb-6 md:mb-8">
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">All yoga styles included</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Flexible scheduling</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Twice a Week (Most Popular) */}
                <div className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)] relative bg-matcha p-6 md:p-8 shadow-[0_8px_30px_rgba(91,112,82,0.3)] scroll-animate transform md:scale-105 z-10 transition-all duration-500 hover:shadow-[0_12px_40px_rgba(91,112,82,0.4)] hover:-translate-y-2">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-pistache text-white px-4 md:px-5 py-1 md:py-1.5 text-[10px] md:text-xs tracking-widest uppercase font-semibold border border-white/20 shadow-md whitespace-nowrap" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Most Popular
                    </span>
                  </div>
                  
                  <div className="absolute top-2 left-2 right-2 bottom-2 border border-white/20 pointer-events-none"></div>
                  
                  <div className="text-center relative z-10 pt-4">
                    <h4 className="text-xl md:text-2xl font-semibold text-white mb-2 md:mb-3 tracking-wide" style={{ fontFamily: "'Lora', serif" }}>
                      Twice a Week
                    </h4>
                    <div className="w-10 h-[1px] bg-white/40 mx-auto mb-4 md:mb-6"></div>
                    <div className="flex items-start justify-center gap-1 mb-1">
                      <span className="text-base md:text-lg font-medium text-[#e8f0e4] mt-1 md:mt-2">€</span>
                      <span className="text-5xl md:text-6xl font-light text-white tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>60</span>
                    </div>
                    <div className="text-[#e8f0e4]/80 text-xs md:text-sm mb-6 md:mb-8 italic" style={{ fontFamily: "'Lora', serif" }}>per month</div>
                    
                    <ul className="space-y-3 md:space-y-4 text-left mb-6 md:mb-8">
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/70 mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-white/90 text-sm leading-snug">All yoga styles included</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/70 mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-white/90 text-sm leading-snug">Priority booking</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/70 mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-white/90 text-sm leading-snug">Best overall value</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Drop-in */}
                <div className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)] relative bg-[#Fdfbf7] p-6 md:p-8 border border-[#e2d5c8] shadow-[0_4px_20px_-4px_rgba(210,195,175,0.4)] transition-all duration-500 hover:shadow-[0_8px_30px_-4px_rgba(210,195,175,0.6)] scroll-animate group hover:-translate-y-2">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  
                  <div className="text-center relative z-10">
                    <h4 className="text-xl md:text-2xl font-semibold text-matcha mb-2 md:mb-3 tracking-wide" style={{ fontFamily: "'Lora', serif" }}>
                      Drop-in
                    </h4>
                    <div className="w-10 h-[1px] bg-matcha/30 mx-auto mb-4 md:mb-6"></div>
                    <div className="flex items-start justify-center gap-1 mb-1">
                      <span className="text-base md:text-lg font-medium text-carob mt-1 md:mt-2">€</span>
                      <span className="text-5xl md:text-6xl font-light text-carob tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>13</span>
                    </div>
                    <div className="text-[#a09080] text-xs md:text-sm mb-6 md:mb-8 italic" style={{ fontFamily: "'Lora', serif" }}>per class</div>
                    
                    <ul className="space-y-3 md:space-y-4 text-left mb-6 md:mb-8">
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Pay per class</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">No commitment</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Perfect for trying out</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 8 Lesson Bundle */}
                <div className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)] relative bg-[#Fdfbf7] p-6 md:p-8 border border-[#e2d5c8] shadow-[0_4px_20px_-4px_rgba(210,195,175,0.4)] transition-all duration-500 hover:shadow-[0_8px_30px_-4px_rgba(210,195,175,0.6)] scroll-animate group hover:-translate-y-2">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  
                  <div className="text-center relative z-10">
                    <h4 className="text-xl md:text-2xl font-semibold text-matcha mb-2 md:mb-3 tracking-wide" style={{ fontFamily: "'Lora', serif" }}>
                      8 Lesson Bundle
                    </h4>
                    <div className="w-10 h-[1px] bg-matcha/30 mx-auto mb-4 md:mb-6"></div>
                    <div className="flex items-start justify-center gap-1 mb-1">
                      <span className="text-base md:text-lg font-medium text-carob mt-1 md:mt-2">€</span>
                      <span className="text-5xl md:text-6xl font-light text-carob tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>90</span>
                    </div>
                    <div className="text-[#a09080] text-xs md:text-sm mb-6 md:mb-8 italic" style={{ fontFamily: "'Lora', serif" }}>for 8 classes</div>
                    
                    <ul className="space-y-3 md:space-y-4 text-left mb-6 md:mb-8">
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Valid for 90 days</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Just €11.25 per class</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Save €14 vs. drop-in</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Online Classes */}
                <div className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)] relative bg-[#Fdfbf7] p-6 md:p-8 border border-[#e2d5c8] shadow-[0_4px_20px_-4px_rgba(210,195,175,0.4)] transition-all duration-500 hover:shadow-[0_8px_30px_-4px_rgba(210,195,175,0.6)] scroll-animate group hover:-translate-y-2">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-matcha/40 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
                  
                  <div className="text-center relative z-10">
                    <h4 className="text-xl md:text-2xl font-semibold text-matcha mb-2 md:mb-3 tracking-wide" style={{ fontFamily: "'Lora', serif" }}>
                      Online
                    </h4>
                    <div className="w-10 h-[1px] bg-matcha/30 mx-auto mb-4 md:mb-6"></div>
                    <div className="flex items-start justify-center gap-1 mb-1">
                      <span className="text-base md:text-lg font-medium text-carob mt-1 md:mt-2">€</span>
                      <span className="text-5xl md:text-6xl font-light text-carob tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>50</span>
                    </div>
                    <div className="text-[#a09080] text-xs md:text-sm mb-6 md:mb-8 italic" style={{ fontFamily: "'Lora', serif" }}>per month</div>
                    
                    <ul className="space-y-3 md:space-y-4 text-left mb-6 md:mb-8">
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Practice from home</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Access to community</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-pistache mt-1.5 md:mt-2 shrink-0"></div>
                        <span className="text-[#5a4f43] text-sm leading-snug">Includes yearly retreat</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* <div className="text-center mt-12 scroll-animate">
                <button className="bg-gradient-to-r from-matcha to-pistache text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                  Start Your Journey
                </button>
              </div> */}
            </div>
          </section>

          {/* Contact Section */}
          <section
            id="contact"
            className="py-12 md:py-24 bg-gradient-to-b from-white via-almond-light to-almond-light -mt-16 md:-mt-24 pt-20 md:pt-40"
          >
            <div className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="flex items-center justify-center gap-4 mb-12 md:mb-16 scroll-animate">
                {/* Left decorations */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div
                    className="w-16 h-1 bg-gradient-to-r from-transparent to-matcha"
                    style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
                  ></div>
                </div>

                <h3 className="font-Inter text-3xl md:text-4xl lg:text-5xl text-center text-matcha font-bold"
                
                style={{
                  fontFamily: "'Dancing Script', cursive" 
                }}
                >
                  Contact Us
                </h3>

                {/* Right decorations */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-16 h-1 bg-gradient-to-l from-transparent to-matcha"
                    style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                  ></div>
                  <div className="w-3 h-3 rounded-full bg-matcha"></div>
                  <div className="w-2 h-2 rounded-full bg-matcha"></div>
                </div>
              </div>

              {/* Grid Layout for Desktop - Form and Location side by side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Contact Form */}
                <form
                  onSubmit={handleContactSubmit}
                  className="bg-white p-5 md:p-12 rounded-3xl shadow-2xl border-2 border-almond scroll-animate"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                    <div>
                      <label className="block text-matcha font-semibold mb-1 md:mb-2 text-sm md:text-base">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={contactFormData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your name"
                        className="w-full p-3 md:p-4 border-2 border-matcha rounded-xl text-sm md:text-lg focus:outline-none focus:border-pistache transition-all duration-300 hover:border-carob"
                      />
                    </div>
                    <div>
                      <label className="block text-matcha font-semibold mb-1 md:mb-2 text-sm md:text-base">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={contactFormData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        className="w-full p-3 md:p-4 border-2 border-matcha rounded-xl text-sm md:text-lg focus:outline-none focus:border-pistache transition-all duration-300 hover:border-carob"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                    <div>
                      <label className="block text-matcha font-semibold mb-1 md:mb-2 text-sm md:text-base">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="number"
                        required
                        value={contactFormData.number}
                        onChange={handleInputChange}
                        placeholder="+31-612345678"
                        className="w-full p-3 md:p-4 border-2 border-matcha rounded-xl text-sm md:text-lg focus:outline-none focus:border-pistache transition-all duration-300 hover:border-carob"
                      />
                    </div>
                    <div>
                      <label className="block text-matcha font-semibold mb-1 md:mb-2 text-sm md:text-base">
                        Category *
                      </label>
                      <div className="relative">
                        <select
                          name="category"
                          required
                          value={contactFormData.category}
                          onChange={handleInputChange}
                          className="w-full p-3 md:p-4 border-2 border-matcha rounded-xl text-sm md:text-lg focus:outline-none focus:border-pistache transition-all duration-300 hover:border-carob bg-gradient-to-r from-white to-almond-light appearance-none cursor-pointer pr-10 font-medium text-gray-700 shadow-sm hover:shadow-md"
                          style={{
                            backgroundImage: "none",
                          }}
                        >
                          <option
                            value=""
                            className="bg-white text-gray-400 hover:bg-almond"
                          >
                            Select a category
                          </option>
                          <option
                            value="booking"
                            className="bg-white text-gray-700 py-2 hover:bg-almond"
                          >
                            Booking
                          </option>
                          <option
                            value="enquiry"
                            className="bg-white text-gray-700 py-2 hover:bg-almond"
                          >
                            Enquiry
                          </option>
                          <option
                            value="feedback"
                            className="bg-white text-gray-700 py-2 hover:bg-almond"
                          >
                            Feedback
                          </option>
                          <option
                            value="other"
                            className="bg-white text-gray-700 py-2 hover:bg-almond"
                          >
                            Other
                          </option>
                        </select>
                        <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                          <svg
                            className="w-4 h-4 md:w-5 md:h-5 text-pistache"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2.5"
                              d="M19 9l-7 7-7-7"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6 md:mb-8">
                    <label className="block text-matcha font-semibold mb-1 md:mb-2 text-sm md:text-base">
                      Your Message *
                    </label>
                    <textarea
                      name="query"
                      required
                      value={contactFormData.query}
                      onChange={handleInputChange}
                      placeholder="Tell us how we can help you..."
                      rows="4"
                      className="w-full p-3 md:p-4 border-2 border-matcha rounded-xl text-sm md:text-lg resize-vertical focus:outline-none focus:border-carob transition-all duration-300 hover:border-carob"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-matcha to-matcha text-white px-8 md:px-14 py-3 md:py-5 rounded-full text-base md:text-xl font-semibold mx-auto block transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-2xl hover:from-pistache hover:to-pistache disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>

                {/* Location Section - Desktop Side Panel, Hidden on Mobile */}
                <div className="hidden lg:block space-y-6 scroll-animate">
                  {/* Address Card */}
                  <div className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl border-2 border-almond">
                    <h4 className="font-serif text-xl md:text-2xl text-matcha mb-4 font-semibold">
                      Studio Address
                    </h4>
                    <p className="text-gray-700 leading-relaxed mb-4 text-base md:text-lg">
                      Buurtcentrum Parkwijk
                      <br />
                      Haagbeukweg 42
                      <br />
                      1326 CP Almere, Netherlands
                    </p>
                    <p className="text-gray-700 mb-6 text-base md:text-lg">
                      Email:{" "}
                      <a href="mailto:info.satvikyoga@gmail.com" className="text-matcha hover:underline break-all">
                        info.satvikyoga@gmail.com
                      </a>
                    </p>
                    <p className="text-gray-700 mb-6 text-base md:text-lg">
                      Phone : +31 6 44518699
                    </p>

                    <button
                      onClick={() =>
                        window.open(
                          "https://maps.app.goo.gl/7kLB4qGCPoa8upFW9",
                          "_blank"
                        )
                      }
                      className="bg-gradient-to-r from-matcha to-matcha text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2 w-fit"
                    >
                      <FaMapMarkerAlt className="text-lg" />
                      Get Directions
                    </button>
                  </div>

                  {/* Map */}
                  <div
                    onClick={() =>
                      window.open(
                        "https://maps.app.goo.gl/7kLB4qGCPoa8upFW9",
                        "_blank"
                      )
                    }
                    className="bg-almond rounded-3xl h-64 md:h-80 overflow-hidden cursor-pointer relative group transition-all duration-300 hover:shadow-2xl"
                  >
                    <iframe
                     title="map1"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2435.7373477875467!2d5.2433118!3d52.37518240000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c617aa8574d9ab%3A0x49a3629fa05263ac!2sCommunity%20Center%20Parkwijk!5e0!3m2!1sen!2sin!4v1762385517166!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-3xl"
                    ></iframe>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded-3xl flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl">
                        <span className="text-matcha font-semibold flex items-center gap-2">
                          <FaMapMarkerAlt />
                          Click to Open in Google Maps
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Success Popup */}
              {showContactPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                  <div
                    className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl max-w-md mx-4 text-center transform transition-all duration-300 scale-100"
                    style={{ animation: "slideInRight 0.3s ease-in-out" }}
                  >
                    <div className="w-20 h-20 bg-pistache rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg
                        className="w-10 h-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                    </div>
                    <h4 className="text-2xl md:text-3xl font-bold text-matcha mb-4">
                      Thank You!
                    </h4>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      Your query has been registered successfully. We will
                      contact you shortly.
                    </p>
                    <button
                      onClick={() => setShowContactPopup(false)}
                      className="mt-6 bg-gradient-to-r from-matcha to-pistache text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Location Section - Mobile Only */}
          <section
            id="location"
            className="py-20 md:py-28 bg-gradient-to-b md:hidden from-almond-light via-almond-light to-white"
          >
            <div className="max-w-7xl mx-auto px-4 md:px-10">
              {/* Heading */}
              <div className="flex items-center justify-center gap-4 mb-14 md:mb-20 scroll-animate">
                {/* Left decorations */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-pistache"></div>
                  <div className="w-3 h-3 rounded-full bg-pistache"></div>
                  <div
                    className="w-16 h-[2px] bg-gradient-to-r from-transparent to-pistache"
                    style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
                  ></div>
                </div>

                <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-center text-matcha font-bold tracking-wide">
                  Location
                </h3>

                {/* Right decorations */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-16 h-[2px] bg-gradient-to-l from-transparent to-pistache"
                    style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                  ></div>
                  <div className="w-3 h-3 rounded-full bg-pistache"></div>
                  <div className="w-2 h-2 rounded-full bg-pistache"></div>
                </div>
              </div>

              {/* Grid layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
                {/* Address card */}
                <div className="scroll-animate">
                  <div className="bg-white border border-almond p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.12)] transition-all duration-300">
                    <h4 className="font-serif text-2xl md:text-3xl text-matcha mb-5 font-semibold">
                      Studio Address
                    </h4>
                    <p className="text-gray-700 leading-relaxed mb-4 text-base md:text-lg">
                      Buurtcentrum Parkwijk
                      <br />
                      Haagbeukweg 42
                      <br />
                      1326 CP Almere, Netherlands
                    </p>
                    <p className="text-gray-700 mb-6 text-base md:text-lg">
                      Phone: +31 6 44518699
                      <br />
                      Email:{" "}
                      <a href="mailto:info.satvikyoga@gmail.com" className="text-matcha hover:underline break-all">
                        info.satvikyoga@gmail.com
                      </a>
                    </p>

                    <button
                      onClick={() =>
                        window.open(
                          "https://maps.app.goo.gl/7kLB4qGCPoa8upFW9",
                          "_blank"
                        )
                      }
                      className="bg-gradient-to-r from-matcha to-pistache text-white px-7 md:px-10 py-3.5 md:py-4 rounded-full text-base md:text-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2 w-fit"
                    >
                      <FaMapMarkerAlt className="text-lg" />
                      Get Directions
                    </button>
                  </div>
                </div>

                {/* Map section */}
                <div
                  onClick={() =>
                    window.open(
                      "https://maps.app.goo.gl/7kLB4qGCPoa8upFW9",
                      "_blank"
                    )
                  }
                  className="bg-almond rounded-3xl h-72 md:h-[28rem] overflow-hidden cursor-pointer relative group transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] scroll-animate"
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2429.1234567890123!2d5.2134263!3d52.3951229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c619e1e1e1e1e1%3A0x1e1e1e1e1e1e1e1e!2sBuurtcentrum%20Parkwijk!5e0!3m2!1sen!2snl!4v1234567890123!5m2!1sen!2snl"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-3xl"
                    title="map2"
                  ></iframe>

                  {/* Overlay hover effect */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 rounded-3xl flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-md px-7 py-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl">
                      <span className="text-matcha font-semibold flex items-center gap-2">
                        <FaMapMarkerAlt />
                        Open in Google Maps
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
