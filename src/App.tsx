/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  Heart, 
  MessageCircle, 
  Users, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Facebook,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  Cloud,
  Leaf
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const ParallaxBackground = () => {
  const { scrollYProgress } = useScroll();
  
  // Different speeds for different layers
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
      {/* Layer 1: Slow moving large blobs */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-[10%] left-[5%] w-64 h-64 bg-warm-accent/5 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-[60%] right-[10%] w-96 h-96 bg-warm-accent/5 rounded-full blur-3xl"
      />

      {/* Layer 2: Medium speed icons */}
      <motion.div 
        style={{ y: y2, rotate: rotate1 }}
        className="absolute top-[20%] right-[15%] text-warm-accent/10"
      >
        <Leaf size={120} />
      </motion.div>
      <motion.div 
        style={{ y: y2, rotate: rotate2 }}
        className="absolute top-[80%] left-[10%] text-warm-accent/10"
      >
        <Heart size={80} />
      </motion.div>

      {/* Layer 3: Fast moving small sparkles */}
      <motion.div 
        style={{ y: y3 }}
        className="absolute top-[40%] left-[20%] text-warm-accent/20"
      >
        <Sparkles size={40} />
      </motion.div>
      <motion.div 
        style={{ y: y3 }}
        className="absolute top-[15%] left-[80%] text-warm-accent/20"
      >
        <Cloud size={60} />
      </motion.div>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Про мене", href: "#about" },
    { name: "Послуги", href: "#services" },
    { name: "Мій підхід", href: "#approach" },
    { name: "Контакти", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-warm-bg/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-semibold tracking-tight text-warm-accent">
          Галина Євгенівна
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.filter(link => link.name !== "Контакти").map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-warm-accent transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-warm-accent text-white px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
            Контакти
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-warm-accent" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-warm-bg shadow-xl py-6 px-6 flex flex-col gap-4 border-t border-warm-accent/10"
        >
          {navLinks.filter(link => link.name !== "Контакти").map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-warm-accent text-white px-6 py-3 rounded-xl text-center font-medium">
            Контакти
          </a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 100]);
  const yImage = useTransform(scrollY, [0, 500], [0, -50]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-warm-accent/5 -z-10 rounded-l-[100px] hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          style={{ y: yText }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-warm-accent font-medium tracking-widest uppercase text-xs mb-4">
            Приватна психологічна практика
          </span>
          <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-6 text-warm-text">
            Шлях до вашої <br />
            <span className="italic text-warm-accent">внутрішньої гармонії</span>
          </h1>
          <p className="text-lg text-warm-muted mb-8 max-w-lg leading-relaxed">
            Допомагаю знайти відповіді на складні запитання, подолати тривогу та вибудувати здорові стосунки з собою та світом.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-warm-accent text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:shadow-lg transition-all">
              Записатись на сеанс <ArrowRight size={18} />
            </a>
            <a href="#services" className="border border-warm-accent text-warm-accent px-8 py-4 rounded-full font-medium hover:bg-warm-accent/5 transition-all">
              Мої послуги
            </a>
          </div>
        </motion.div>

        <motion.div
          style={{ y: yImage }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl relative z-10">
            <img 
              src="https://picsum.photos/seed/psychologist/800/1000" 
              alt="Галина Євгенівна - Психолог" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-warm-accent/20 rounded-full blur-3xl -z-10" />
          <div className="absolute -top-6 -right-6 w-48 h-48 bg-warm-accent/10 rounded-full blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-warm-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Професійний підхід та емпатія</h2>
            <div className="space-y-6 text-warm-muted leading-relaxed">
              <p>
                Мене звати Галина Євгенівна, я практикуючий психолог з понад 30-річним досвідом. Моя місія — створити безпечний простір, де ви зможете бути собою, досліджувати свої почуття та знаходити ресурси для змін.
              </p>
              <p>
                Я спеціалізуюсь на когнітивно-поведінковій терапії та гештальт-підході, що дозволяє працювати як з конкретними симптомами, так і з глибинними особистісними запитами.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <h4 className="text-warm-accent font-serif text-3xl mb-1">30+</h4>
                  <p className="text-xs uppercase tracking-wider font-medium">Років практики</p>
                </div>
                <div>
                  <h4 className="text-warm-accent font-serif text-3xl mb-1">500+</h4>
                  <p className="text-xs uppercase tracking-wider font-medium">Задоволених клієнтів</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative p-8">
              <div className="absolute inset-0 border-2 border-warm-accent/20 rounded-[40px] rotate-3" />
              <div className="relative aspect-square rounded-[32px] overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&h=800&q=80" 
                  alt="Спокій та ментальне полегшення" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <MessageCircle className="text-warm-accent" size={32} />,
      title: "Індивідуальна консультація",
      desc: "Робота з особистими запитами: тривога, депресія, пошук себе, професійне вигорання.",
      price: "від 800 грн"
    },
    {
      icon: <Users className="text-warm-accent" size={32} />,
      title: "Парна терапія",
      desc: "Допомога у вирішенні конфліктів, покращення комунікації та відновлення довіри у стосунках.",
      price: "від 1200 грн"
    },
    {
      icon: <Heart className="text-warm-accent" size={32} />,
      title: "Підтримка під час кризи",
      desc: "Допомога у складні життєві періоди: втрата, розлучення, різкі зміни в житті.",
      price: "від 1000 грн"
    },
    {
      icon: <Calendar className="text-warm-accent" size={32} />,
      title: "Групові сесії",
      desc: "Тематичні групи підтримки, де можна отримати досвід взаємодії та підтримку однодумців.",
      price: "від 500 грн"
    }
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Як я можу вам допомогти</h2>
          <p className="text-warm-muted max-w-2xl mx-auto">
            Кожен запит унікальний, тому я підбираю методику індивідуально під ваші потреби та цілі.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-warm-card p-8 rounded-[32px] shadow-sm border border-warm-accent/5 hover:shadow-xl transition-all"
            >
              <div className="mb-6">{s.icon}</div>
              <h3 className="text-xl font-serif mb-3">{s.title}</h3>
              <p className="text-sm text-warm-muted mb-6 leading-relaxed">{s.desc}</p>
              <p className="text-warm-accent font-medium text-sm">{s.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Approach = () => {
  const steps = [
    "Повна конфіденційність та безпека",
    "Безоціночне прийняття кожного клієнта",
    "Науково обґрунтовані методики",
    "Фокус на ваших внутрішніх ресурсах",
    "Гнучкий графік (онлайн та офлайн)"
  ];

  return (
    <section id="approach" className="py-24 bg-warm-accent text-white rounded-[60px] mx-6 mb-24 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Мій підхід до роботи</h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              Терапія — це не просто розмови. Це спільна робота над покращенням якості вашого життя. Я вірю, що кожна людина має достатньо сил для змін, потрібно лише допомогти їх знайти.
            </p>
            <div className="space-y-4">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-white/60" />
                  <span className="font-medium">{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-10 rounded-[40px] border border-white/20">
            <h3 className="text-2xl font-serif mb-6">Запитання, з якими я працюю:</h3>
            <ul className="space-y-4 text-white/90">
              <li className="pb-4 border-b border-white/10 italic">"Чому я відчуваю постійну тривогу?"</li>
              <li className="pb-4 border-b border-white/10 italic">"Як вибудувати кордони з близькими?"</li>
              <li className="pb-4 border-b border-white/10 italic">"Де знайти сили рухатись далі?"</li>
              <li className="italic">"Як перестати критикувати себе?"</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Зв'яжіться зі мною</h2>
            <p className="text-warm-muted mb-12">
              Ви можете написати мені у месенджери або заповнити форму зворотного зв'язку. Я відповім вам протягом кількох годин.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-warm-accent/10 p-3 rounded-2xl text-warm-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-warm-muted mb-1">Телефон / Viber / Telegram</p>
                  <a href="tel:+380975009430" className="text-xl font-serif hover:text-warm-accent transition-colors">+38 (097) 500-94-30</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-warm-accent/10 p-3 rounded-2xl text-warm-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-warm-muted mb-1">Електронна пошта</p>
                  <a href="mailto:Alina62M@gmail.com" className="text-xl font-serif hover:text-warm-accent transition-colors">alina62m@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-warm-accent/10 p-3 rounded-2xl text-warm-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-warm-muted mb-1">Адреса кабінету</p>
                  <p className="text-xl font-serif">Львівська область, м. Пустомити</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              <a href="https://www.instagram.com/galina_mykhalchyshyn" className="bg-warm-card p-4 rounded-2xl shadow-sm hover:shadow-md transition-all text-warm-accent">
                <Instagram size={24} />
              </a>
              <a href="https://www.facebook.com/halyna.mykhalchyshyn.2025" className="bg-warm-card p-4 rounded-2xl shadow-sm hover:shadow-md transition-all text-warm-accent">
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-auto lg:h-full rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/therapy-nature/800/800" 
              alt="Спокій та гармонія" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-warm-accent/10 mix-blend-multiply" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-warm-accent/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-warm-muted">
          © {new Date().getFullYear()} Галина Євгенівна. Всі права захищені.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-xs uppercase tracking-widest font-bold text-warm-muted hover:text-warm-accent transition-colors">Політика конфіденційності</a>
          <a href="#" className="text-xs uppercase tracking-widest font-bold text-warm-muted hover:text-warm-accent transition-colors">Публічна оферта</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-warm-accent selection:text-white relative">
      <ParallaxBackground />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Approach />
      <Contact />
      <Footer />
    </div>
  );
}
