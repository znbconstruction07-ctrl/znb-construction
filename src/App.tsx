import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronDown, 
  ShieldCheck, 
  ArrowRight, 
  ExternalLink, 
  Clock, 
  Layers, 
  Wrench, 
  Sparkles, 
  Grid, 
  AlertTriangle, 
  Users, 
  CheckCircle2, 
  FileText, 
  Send,
  HardHat,
  AlertCircle
} from 'lucide-react';
import { 
  COMPANY_PROFILE, 
  SERVICES_DATA, 
  PROJECTS_DATA, 
  TEAM_DATA, 
  TESTIMONIALS_DATA, 
  CLIENT_LOGOS, 
  JOB_LISTINGS,
  type ServiceItem,
  type CaseStudy
} from './data/siteData';
import { ConcreteGridBackground } from './components/ConcreteGridBackground';
import { ConcreteVolumeCalculator } from './components/ConcreteVolumeCalculator';
import { LuxuryProjectGallery } from './components/LuxuryProjectGallery';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(null);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  // Quote form state
  const [quoteScopeMessage, setQuoteScopeMessage] = useState<string>('');
  const [quoteName, setQuoteName] = useState<string>('');
  const [quoteCompany, setQuoteCompany] = useState<string>('');
  const [quoteEmail, setQuoteEmail] = useState<string>('');
  const [quotePhone, setQuotePhone] = useState<string>('');
  const [quoteService, setQuoteService] = useState<string>('Full Slipform Packages');
  const [quoteLocation, setQuoteLocation] = useState<string>('');
  const [quoteConsent, setQuoteConsent] = useState<boolean>(false);
  const [quoteFile, setQuoteFile] = useState<{ name: string; size: number; base64?: string } | null>(null);
  const [quoteSubmitting, setQuoteSubmitting] = useState<boolean>(false);
  const [quoteSuccessMsg, setQuoteSuccessMsg] = useState<string | null>(null);
  const [quoteErrorMsg, setQuoteErrorMsg] = useState<string | null>(null);

  // Careers form state
  const [careerFullName, setCareerFullName] = useState<string>('');
  const [careerPhone, setCareerPhone] = useState<string>('');
  const [careerEmail, setCareerEmail] = useState<string>('');
  const [careerTrade, setCareerTrade] = useState<string>('Concrete Finisher / Power Float');
  const [careerCscs, setCareerCscs] = useState<string>('CSCS Blue / Skilled Worker');
  const [careerExperience, setCareerExperience] = useState<string>('');
  const [careerMessage, setCareerMessage] = useState<string>('');
  const [careerFile, setCareerFile] = useState<{ name: string; size: number; base64?: string } | null>(null);
  const [careerSubmitting, setCareerSubmitting] = useState<boolean>(false);
  const [careerSuccessMsg, setCareerSuccessMsg] = useState<string | null>(null);
  const [careerErrorMsg, setCareerErrorMsg] = useState<string | null>(null);

  // Parse path on initial load & popstate (Browser Back/Forward)
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.replace(/\/+$/, '') || '/';
      
      if (path === '/' || path === '') {
        setCurrentRoute('home');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Home | Specialist Concrete & Slipform Contractors UK', 'Manchester-based specialist contractor delivering full slipform packages, reinforced concrete works, formwork, reinforcement fixing, concrete placing and finishing nationwide.');
      } else if (path === '/about') {
        setCurrentRoute('about');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('About Us | ZNB Construction Ltd', 'Established in Manchester in 2013, ZNB Construction Ltd delivers specialist concrete and full slipform packages throughout the UK.');
      } else if (path === '/team') {
        setCurrentRoute('team');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Our Management Team | ZNB Construction Ltd', 'Meet the experienced management team directing ZNB Construction Ltd across high-rise slipform and RC frame contracts nationwide.');
      } else if (path === '/services') {
        setCurrentRoute('services');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Specialist Services | ZNB Construction Ltd', 'Full slipform packages, reinforced concrete frames, formwork, steel fixing, concrete finishing, groundworks, repairs and skilled labour supply.');
      } else if (path.startsWith('/services/')) {
        const slug = path.replace('/services/', '');
        const matched = SERVICES_DATA.find(s => s.slug === slug);
        if (matched) {
          setCurrentRoute('service-detail');
          setSelectedServiceSlug(slug);
          setSelectedProjectSlug(null);
          updateMeta(`${matched.title} | Specialist Services | ZNB Construction Ltd`, matched.shortDescription);
        } else {
          setCurrentRoute('services');
        }
      } else if (path === '/projects') {
        setCurrentRoute('projects');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Case Studies & Projects | ZNB Construction Ltd', 'Explore verified high-rise slipform cores and RC frame schemes delivered across London, Manchester, and throughout the UK.');
      } else if (path.startsWith('/projects/')) {
        const id = path.replace('/projects/', '');
        const matched = PROJECTS_DATA.find(p => p.id === id);
        if (matched) {
          setCurrentRoute('project-detail');
          setSelectedProjectSlug(id);
          setSelectedServiceSlug(null);
          updateMeta(`${matched.title} | Case Study | ZNB Construction Ltd`, matched.summary);
        } else {
          setCurrentRoute('projects');
        }
      } else if (path === '/health-and-safety' || path === '/health-safety') {
        setCurrentRoute('health-safety');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Health & Safety Policy | CHAS SSIP Accredited | ZNB Construction Ltd', 'Uncompromising commitment to workforce safety, CDM compliance, and verified CHAS SSIP accreditation.');
      } else if (path === '/careers') {
        setCurrentRoute('careers');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Careers & Site Operatives | ZNB Construction Ltd', 'Join our nationwide site workforce: concrete finishers, steel fixers, shuttering carpenters, and site supervisors.');
      } else if (path === '/contact') {
        setCurrentRoute('contact');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Contact & Quotation Requests | ZNB Construction Ltd', 'Request tender estimates, submit project drawings, or reach our operational management team in Manchester.');
      } else if (path === '/privacy-policy') {
        setCurrentRoute('privacy-policy');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Privacy Policy | ZNB Construction Ltd', 'Information on how ZNB Construction Ltd processes, stores, and protects commercial enquiry and operative data.');
      } else if (path === '/cookie-policy') {
        setCurrentRoute('cookie-policy');
        setSelectedServiceSlug(null);
        setSelectedProjectSlug(null);
        updateMeta('Cookie Policy | ZNB Construction Ltd', 'Details on how essential cookies and anonymous analytics are managed on znbconstruction.co.uk.');
      } else {
        // Fallback to home
        setCurrentRoute('home');
      }
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const updateMeta = (title: string, description: string) => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  };

  const navigateTo = (route: string, urlPath?: string) => {
    setCurrentRoute(route);
    setSelectedServiceSlug(null);
    setSelectedProjectSlug(null);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const targetUrl = urlPath || (route === 'home' ? '/' : `/${route}`);
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }

    // Explicitly update title and meta tags when navigating
    switch (route) {
      case 'home':
        updateMeta('Home | Specialist Concrete & Slipform Contractors UK', 'ZNB Construction delivers specialist slipform packages, reinforced concrete works and concrete placing and finishing for complex construction projects across the UK.');
        break;
      case 'about':
        updateMeta('About Us | ZNB Construction Ltd', 'Established in Manchester in 2013, ZNB Construction Ltd delivers specialist concrete and full slipform packages throughout the UK.');
        break;
      case 'team':
        updateMeta('Our Management Team | ZNB Construction Ltd', 'Meet the experienced management team directing ZNB Construction Ltd across high-rise slipform and RC frame contracts nationwide.');
        break;
      case 'services':
        updateMeta('Specialist Services | ZNB Construction Ltd', 'Full slipform packages, reinforced concrete works, formwork, steel fixing, concrete placing and finishing, groundworks, repairs and skilled labour supply.');
        break;
      case 'projects':
        updateMeta('Case Studies & Projects | ZNB Construction Ltd', 'Explore verified high-rise slipform cores and RC frame schemes delivered across London, Manchester, and throughout the UK.');
        break;
      case 'health-safety':
        updateMeta('Health & Safety Policy | CHAS SSIP Accredited | ZNB Construction Ltd', 'Uncompromising commitment to workforce safety, CDM compliance, and verified CHAS SSIP accreditation.');
        break;
      case 'careers':
        updateMeta('Careers & Site Operatives | ZNB Construction Ltd', 'Join our nationwide site workforce: concrete finishers, steel fixers, shuttering carpenters, and site supervisors.');
        break;
      case 'contact':
        updateMeta('Contact & Tender Enquiries | ZNB Construction Ltd', 'Discuss your project, submit drawings, or send tender estimates to ZNB Construction Ltd in Manchester.');
        break;
      case 'privacy-policy':
        updateMeta('Privacy Policy | ZNB Construction Ltd', 'Information on how ZNB Construction Ltd processes, stores, and protects commercial enquiry and operative data.');
        break;
      case 'cookie-policy':
        updateMeta('Cookie Policy | ZNB Construction Ltd', 'Details on how essential cookies and anonymous analytics are managed on znbconstruction.co.uk.');
        break;
      default:
        break;
    }
  };

  const openService = (slug: string) => {
    setSelectedServiceSlug(slug);
    setCurrentRoute('service-detail');
    setSelectedProjectSlug(null);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const targetUrl = `/services/${slug}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    const matched = SERVICES_DATA.find(s => s.slug === slug);
    if (matched) {
      updateMeta(`${matched.title} | Specialist Services | ZNB Construction Ltd`, matched.shortDescription);
    }
  };

  const openProject = (id: string) => {
    setSelectedProjectSlug(id);
    setCurrentRoute('project-detail');
    setSelectedServiceSlug(null);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const targetUrl = `/projects/${id}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    const matched = PROJECTS_DATA.find(p => p.id === id);
    if (matched) {
      updateMeta(`${matched.title} | Case Study | ZNB Construction Ltd`, matched.summary);
    }
  };

  const handleCalculatorTransfer = (calcScope: string) => {
    setQuoteScopeMessage(calcScope);
    navigateTo('contact', '/contact');
  };

  // File to base64 helper for form uploads
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'quote' | 'career') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      alert('File size exceeds 25MB limit. Please upload a smaller document.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string)?.split(',')[1] || '';
      const filePayload = { name: file.name, size: file.size, base64: base64String };
      if (target === 'quote') setQuoteFile(filePayload);
      else setCareerFile(filePayload);
    };
    reader.readAsDataURL(file);
  };

  // Submit quote to real backend endpoint
  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitting(true);
    setQuoteErrorMsg(null);
    setQuoteSuccessMsg(null);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: quoteName,
          company: quoteCompany,
          email: quoteEmail,
          phone: quotePhone,
          service: quoteService,
          location: quoteLocation,
          message: quoteScopeMessage,
          consent: quoteConsent,
          fileName: quoteFile?.name,
          fileSize: quoteFile?.size,
          fileData: quoteFile?.base64,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setQuoteSuccessMsg(`Enquiry received successfully! Reference: ${data.reference || 'ZNB-Q'}. Our estimating department will review your drawings and respond within 24 hours.`);
      } else {
        setQuoteErrorMsg(data.error || 'Failed to submit quote request. Please call our office on 0161 914 6621 directly.');
      }
    } catch {
      setQuoteErrorMsg('Network error connecting to the submission server. Please email enquiries@znbconstruction.co.uk or call 0161 914 6621 directly.');
    } finally {
      setQuoteSubmitting(false);
    }
  };

  // Submit operative career form to real backend endpoint
  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCareerSubmitting(true);
    setCareerErrorMsg(null);
    setCareerSuccessMsg(null);

    try {
      const response = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: careerFullName,
          phone: careerPhone,
          email: careerEmail,
          trade: careerTrade,
          cscsStatus: careerCscs,
          experience: careerExperience,
          location: careerMessage,
          fileName: careerFile?.name,
          fileSize: careerFile?.size,
          fileData: careerFile?.base64,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setCareerSuccessMsg(`Operative application received! Reference: ${data.reference || 'ZNB-OP'}. Our site recruitment manager will contact you regarding upcoming assignments.`);
      } else {
        setCareerErrorMsg(data.error || 'Failed to submit registration. Please contact our head office directly.');
      }
    } catch {
      setCareerErrorMsg('Network error connecting to the recruitment portal. Please try again or telephone our office.');
    } finally {
      setCareerSubmitting(false);
    }
  };

  const activeService: ServiceItem = SERVICES_DATA.find(s => s.slug === selectedServiceSlug) || SERVICES_DATA[0];
  const activeProject: CaseStudy = PROJECTS_DATA.find(p => p.id === selectedProjectSlug) || PROJECTS_DATA[0];

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Building2': return <Building2 className="w-6 h-6 text-[#29295d]" />;
      case 'Layers': return <Layers className="w-6 h-6 text-[#29295d]" />;
      case 'Grid': return <Grid className="w-6 h-6 text-[#29295d]" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-[#29295d]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#29295d]" />;
      case 'HardHat': return <HardHat className="w-6 h-6 text-[#29295d]" />;
      case 'AlertTriangle': return <AlertTriangle className="w-6 h-6 text-[#29295d]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#29295d]" />;
      default: return <Building2 className="w-6 h-6 text-[#29295d]" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-[#29295d] selection:text-white relative overflow-x-clip">
      {/* Dynamic Animated Canvas Grid Background */}
      <ConcreteGridBackground />

      {/* Main Clean Sticky Navigation */}
      <nav aria-label="Main Navigation" className="sticky top-0 z-50 bg-white/98 backdrop-blur-md border-b border-slate-200 transition-all duration-200 shadow-xs">
        <div className="w-full max-w-[1520px] mx-auto px-3 sm:px-5 lg:px-6 h-18 sm:h-20 flex items-center justify-between gap-2 lg:gap-3 xl:gap-5">
          {/* Logo brand mark */}
          <button 
            onClick={() => navigateTo('home', '/')} 
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group shrink-0 text-left focus:outline-none border-none bg-transparent p-0"
          >
            <img 
              src="/assets/znb-logo.jpg" 
              alt="ZNB Construction Ltd Logo" 
              className="h-9 sm:h-10 w-auto rounded border border-slate-200 shadow-xs group-hover:scale-105 transition-transform" 
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-950 text-xs sm:text-sm tracking-tight uppercase leading-none whitespace-nowrap">
                ZNB CONSTRUCTION LTD
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#29295d] font-bold uppercase tracking-wider mt-0.5 whitespace-nowrap">
                Specialist Concrete & Slipform
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-4 2xl:gap-5 text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 whitespace-nowrap shrink-0">
            <button 
              onClick={() => navigateTo('home', '/')} 
              className={`hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute === 'home' ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
            >
              Home
            </button>
            <div className="relative group">
              <button 
                onClick={() => navigateTo('about', '/about')} 
                className={`flex items-center gap-1 hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute === 'about' || currentRoute === 'team' ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
              >
                <span>About</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 p-2 hidden group-hover:flex flex-col gap-1 z-50">
                <button
                  onClick={() => navigateTo('about', '/about')}
                  className="text-left text-xs py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-[#29295d] transition cursor-pointer"
                >
                  Company Overview
                </button>
                <button
                  onClick={() => navigateTo('team', '/team')}
                  className="text-left text-xs py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-[#29295d] transition cursor-pointer"
                >
                  Our Management Team
                </button>
              </div>
            </div>

            {/* Services Dropdown */}
            <div className="relative group">
              <button 
                onClick={() => navigateTo('services', '/services')}
                className={`flex items-center gap-1 hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute.startsWith('service') ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-2 hidden group-hover:flex flex-col gap-1 z-50">
                {SERVICES_DATA.map(s => (
                  <button
                    key={s.id}
                    onClick={() => openService(s.slug)}
                    className="text-left text-xs py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-[#29295d] transition flex items-center justify-between cursor-pointer"
                  >
                    <span>{s.title}</span>
                    {s.id === 'full-slipform-packages' && (
                      <span className="text-[9px] bg-blue-100 text-blue-900 px-1.5 py-0.5 rounded font-mono-tech font-bold uppercase">
                        Principal
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={() => navigateTo('projects', '/projects')} 
              className={`hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute.startsWith('project') ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
            >
              Projects
            </button>
            <button 
              onClick={() => navigateTo('careers', '/careers')} 
              className={`hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute === 'careers' ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
            >
              Careers
            </button>
            <button 
              onClick={() => navigateTo('contact', '/contact')} 
              className={`hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute === 'contact' ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
            >
              Contact
            </button>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button 
              onClick={() => navigateTo('contact', '/contact')}
              className="btn-primary text-[11px] xl:text-xs uppercase tracking-wider py-2 xl:py-2.5 px-3 sm:px-4 xl:px-5 font-bold shadow-xs whitespace-nowrap cursor-pointer"
            >
              DISCUSS YOUR PROJECT
            </button>
            <a 
              href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`}
              className="btn-secondary hidden sm:flex text-[11px] xl:text-xs font-bold py-2 xl:py-2.5 px-2 sm:px-3 whitespace-nowrap items-center gap-1 xl:gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#29295d]" />
              <span>{COMPANY_PROFILE.contact.office}</span>
            </a>

            {/* Mobile hamburger toggle ONLY for tablets and mobile devices (< 1024px) */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="lg:hidden p-2 text-slate-700 hover:text-slate-950 focus:outline-none cursor-pointer rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet menu drawer (only below lg: 1024px) */}
        {mobileMenuOpen && (
          <div className="lg:hidden glass-panel border-t border-slate-200 px-6 py-6 flex flex-col gap-4 text-base font-semibold shadow-2xl bg-white/98">
            <button onClick={() => navigateTo('home', '/')} className="text-left py-2 border-b border-slate-100">Home</button>
            <button onClick={() => navigateTo('about', '/about')} className="text-left py-2 border-b border-slate-100">About Us</button>
            <button onClick={() => navigateTo('team', '/team')} className="text-left py-2 pl-4 text-sm text-slate-600 border-b border-slate-100">↳ Our Management Team</button>
            <div>
              <button 
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)} 
                className="w-full text-left py-2 flex items-center justify-between border-b border-slate-100"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesDropdownOpen && (
                <div className="pl-4 py-2 flex flex-col gap-2 text-sm text-slate-600">
                  {SERVICES_DATA.map(s => (
                    <button key={s.id} onClick={() => openService(s.slug)} className="text-left py-1 hover:text-[#29295d]">
                      • {s.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => navigateTo('projects', '/projects')} className="text-left py-2 border-b border-slate-100">Projects</button>
            <button onClick={() => navigateTo('careers', '/careers')} className="text-left py-2 border-b border-slate-100">Careers</button>
            <button onClick={() => navigateTo('contact', '/contact')} className="text-left py-2 border-b border-slate-100">Contact</button>
            <div className="pt-2 flex flex-col gap-3">
              <button onClick={() => navigateTo('contact', '/contact')} className="btn-primary w-full py-3">DISCUSS YOUR PROJECT</button>
              <a href={`tel:${COMPANY_PROFILE.contact.office}`} className="btn-secondary w-full py-3 flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> Call {COMPANY_PROFILE.contact.office}
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Main Dynamic View Content */}
      <main className="flex-grow">
        {/* VIEW: HOME */}
        {/* VIEW: HOME — REDESIGNED ARCHITECTURAL & INDUSTRIAL CONCEPT */}
        {currentRoute === 'home' && (
          <div className="bg-[#0b0d14] text-slate-100">
            {/* 1. POWERFUL HERO SECTION (PHOTOGRAPHY-LED, REPLACING SCROLL ANIMATION) */}
            <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden border-b border-slate-800 bg-[#0b0d14]">
              {/* Genuine ZNB High-Rise Reinforced Concrete Project Photograph */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ 
                  backgroundImage: `url('/assets/page_1_asset_3.jpg')`,
                  filter: 'brightness(0.55) contrast(1.15)',
                }}
              />
              {/* Architectural Dark Gradient Overlays for Razor-Sharp Text Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d14] via-[#0b0d14]/70 to-[#0b0d14]/50 z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d14]/90 via-[#0b0d14]/60 to-transparent z-10" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative z-20 w-full">
                <div className="max-w-3xl">
                  {/* Verified Credential Tag */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-900/90 border border-slate-700/80 text-blue-400 font-mono-tech text-xs tracking-wider uppercase mb-6 backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span>Specialist Concrete Contractor • Manchester & UK-Wide</span>
                  </div>

                  {/* Confirmed High-Impact Headline */}
                  <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.08] uppercase">
                    Specialist Concrete Construction. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-slate-200">
                      Delivered with Expertise.
                    </span>
                  </h1>

                  {/* Clear, Straightforward Supporting Copy */}
                  <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-10 max-w-2xl font-normal leading-relaxed">
                    ZNB Construction delivers specialist slipform packages, reinforced concrete works and concrete placing and finishing for complex construction schemes across the UK.
                  </p>

                  {/* Dual Action CTAs */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button 
                      onClick={() => navigateTo('contact', '/contact')}
                      className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-lg shadow-xl hover:shadow-blue-600/30 transition-all duration-200 flex items-center gap-2 uppercase tracking-wider text-xs sm:text-sm cursor-pointer"
                    >
                      DISCUSS YOUR PROJECT <ArrowRight className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => navigateTo('contact', '/contact')}
                      className="bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-bold py-4 px-8 rounded-lg border border-slate-700 hover:border-slate-500 shadow-lg transition-all duration-200 flex items-center gap-2 uppercase tracking-wider text-xs sm:text-sm cursor-pointer backdrop-blur-md"
                    >
                      SEND US YOUR TENDER
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. COMPACT CREDIBILITY STRIP */}
            <section className="py-6 sm:py-8 bg-[#0e121d] border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                  {/* Accreditations & Credentials */}
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0">
                    <a 
                      href={COMPANY_PROFILE.accreditations.chasCertPath} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-slate-900/80 border border-slate-700 hover:border-blue-500 transition group cursor-pointer"
                      title="View Verified CHAS SSIP Certificate"
                    >
                      <ShieldCheck className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                      <div>
                        <span className="block text-xs font-bold text-white uppercase tracking-wider">CHAS SSIP Approved</span>
                        <span className="block text-[10px] text-slate-400 font-mono-tech">Contractor [CDM] • Valid to 2027</span>
                      </div>
                    </a>

                    <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-slate-900/80 border border-slate-700">
                      <span className="font-mono-tech font-extrabold text-blue-400 text-sm">2013</span>
                      <div>
                        <span className="block text-xs font-bold text-white uppercase tracking-wider">Established Heritage</span>
                        <span className="block text-[10px] text-slate-400 font-mono-tech">13+ Years Delivering UK Schemes</span>
                      </div>
                    </div>
                  </div>

                  {/* Verified Client Logo Strip */}
                  <div className="flex items-center gap-3 overflow-x-auto max-w-full py-1">
                    <span className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 shrink-0 hidden xl:inline">
                      Tier-1 Contractor Partners:
                    </span>
                    <div className="flex items-center gap-3">
                      {CLIENT_LOGOS.slice(0, 7).map((client, idx) => (
                        <div 
                          key={idx}
                          className="h-10 px-3 bg-slate-900/90 rounded border border-slate-800 flex items-center justify-center shrink-0"
                          title={client.name}
                        >
                          <img 
                            src={client.image} 
                            alt={client.name} 
                            className="h-6 w-auto object-contain opacity-75 hover:opacity-100 transition-opacity"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. MAIN SERVICES SECTION (STRONG VISUAL HIERARCHY FOR 3 LEADING SERVICES) */}
            <section className="py-20 sm:py-28 bg-[#0b0d14] border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mb-14">
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-400 font-semibold block mb-2">
                    Core Capabilities
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
                    Specialist Concrete Services
                  </h2>
                  <p className="text-slate-400 text-base sm:text-lg mt-3">
                    Full-package concrete contracting delivered by seasoned site teams and dedicated supervisory leadership across the UK.
                  </p>
                </div>

                {/* 3 Primary Services: Full Slipform Packages, Reinforced Concrete Works, Concrete Placing & Finishing */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14">
                  {/* 1. FULL SLIPFORM PACKAGES */}
                  <div 
                    onClick={() => openService('full-slipform-packages')}
                    className="group bg-[#111624] border border-slate-800 hover:border-blue-500/60 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-lg hover:shadow-blue-900/20"
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src="/assets/page_1_asset_3.jpg" 
                          alt="Full Slipform Packages" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                        <span className="absolute top-4 left-4 bg-blue-600 text-white text-[11px] font-mono-tech uppercase font-bold px-3 py-1 rounded">
                          Principal Specialist Package
                        </span>
                      </div>
                      <div className="p-7">
                        <h3 className="text-2xl font-extrabold text-white uppercase group-hover:text-blue-400 transition mb-3">
                          Full Slipform Packages
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed mb-6">
                          Complete turnkey slipform packages for high-rise vertical cores and towers: hydraulic rig assembly, reinforcement fixing, continuous concrete placing, laser plumb monitoring and dismantling.
                        </p>
                        <ul className="space-y-2 text-xs text-slate-300 font-mono-tech">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Turnkey core engineering & supervision
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Continuous hydraulic climbing operations
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Integrated trailing platform finishing
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="p-7 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-blue-400 group-hover:text-blue-300">
                      <span>VIEW SLIPFORM SCOPE</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* 2. REINFORCED CONCRETE WORKS */}
                  <div 
                    onClick={() => openService('reinforced-concrete-frames')}
                    className="group bg-[#111624] border border-slate-800 hover:border-blue-500/60 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-lg hover:shadow-blue-900/20"
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src="/assets/page_3_asset_1.jpg" 
                          alt="Reinforced Concrete Works" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                        <span className="absolute top-4 left-4 bg-slate-900/90 border border-slate-700 text-slate-200 text-[11px] font-mono-tech uppercase font-bold px-3 py-1 rounded">
                          Turnkey Structures
                        </span>
                      </div>
                      <div className="p-7">
                        <h3 className="text-2xl font-extrabold text-white uppercase group-hover:text-blue-400 transition mb-3">
                          Reinforced Concrete Works
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed mb-6">
                          Multi-storey reinforced concrete superstructure frames, foundation rafts, heavy transfer slabs, columns, shear walls, and post-tensioned suspended slabs delivered to exact tolerances.
                        </p>
                        <ul className="space-y-2 text-xs text-slate-300 font-mono-tech">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Substructure rafts & transfer slabs
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> In-situ columns & structural shear walls
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Post-tensioned suspended floor slabs
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="p-7 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-blue-400 group-hover:text-blue-300">
                      <span>VIEW RC SCOPE</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* 3. CONCRETE PLACING & FINISHING */}
                  <div 
                    onClick={() => openService('concrete-placing-and-finishing')}
                    className="group bg-[#111624] border border-slate-800 hover:border-blue-500/60 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-lg hover:shadow-blue-900/20"
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src="/assets/float-1.jpg" 
                          alt="Concrete Placing and Finishing" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                        <span className="absolute top-4 left-4 bg-slate-900/90 border border-slate-700 text-slate-200 text-[11px] font-mono-tech uppercase font-bold px-3 py-1 rounded">
                          Specialist Finishing
                        </span>
                      </div>
                      <div className="p-7">
                        <h3 className="text-2xl font-extrabold text-white uppercase group-hover:text-blue-400 transition mb-3">
                          Concrete Placing & Finishing
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed mb-6">
                          Specialist placing, compaction, power floating, easy floating, skip floating, tamping, and textured brushed finishes for commercial floor slabs, yards, and infrastructure.
                        </p>
                        <ul className="space-y-2 text-xs text-slate-300 font-mono-tech">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Ride-on & pedestrian power floating
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Laser screeding & poker compaction
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> External yards, brushed & tamped surfaces
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="p-7 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-blue-400 group-hover:text-blue-300">
                      <span>VIEW FINISHING SCOPE</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Clear Access to Supporting Services */}
                <div className="p-6 sm:p-8 rounded-xl bg-[#0e121d] border border-slate-800">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 pb-6 border-b border-slate-800">
                    <div>
                      <h4 className="text-lg font-bold text-white uppercase">Supporting Specialist Trade Packages</h4>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1">Available as standalone packages or integrated into full turnkey deliveries.</p>
                    </div>
                    <button 
                      onClick={() => navigateTo('services', '/services')}
                      className="text-xs font-mono-tech text-blue-400 hover:text-blue-300 font-bold uppercase tracking-wider flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
                    >
                      View All 8 Services <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {[
                      { slug: 'formwork-and-shuttering', title: 'Formwork & Shuttering', desc: 'Proprietary systems & timber shuttering' },
                      { slug: 'steel-fixing', title: 'Steel Fixing', desc: 'Prefabricated cages & high-yield rebar fixing' },
                      { slug: 'groundworks-and-foundations', title: 'Groundworks & Foundations', desc: 'Piling mats, deep drainage & ground beams' },
                      { slug: 'concrete-repairs-and-making-good', title: 'Concrete Repairs', desc: 'Patching, making good & structural repairs' },
                      { slug: 'skilled-labour-and-operative-supply', title: 'Skilled Operative Supply', desc: 'CSCS-certified trade labour nationwide' },
                    ].map((item, idx) => (
                      <button 
                        key={idx}
                        onClick={() => openService(item.slug)}
                        className="p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-slate-600 text-left transition group cursor-pointer"
                      >
                        <span className="block text-xs font-bold text-slate-200 group-hover:text-blue-400 transition">{item.title}</span>
                        <span className="block text-[11px] text-slate-400 mt-0.5">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 4. FEATURED PROJECTS SECTION (IMAGE-LED, ACTUAL VERIFIED SCHEMES) */}
            <section className="py-20 sm:py-28 bg-[#0e121d] border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
                  <div>
                    <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-400 font-semibold block mb-2">
                      Verified Track Record
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
                      Featured Projects
                    </h2>
                    <p className="text-slate-400 text-base sm:text-lg mt-3">
                      Large-scale concrete structures and vertical slipform packages delivered across the UK.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigateTo('projects', '/projects')} 
                    className="bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-bold text-xs py-3.5 px-6 rounded-lg uppercase tracking-wider flex items-center gap-2 self-start md:self-auto cursor-pointer"
                  >
                    View All Case Studies ({PROJECTS_DATA.length}) <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    PROJECTS_DATA.find(p => p.id === 'watkin-road-wembley') || PROJECTS_DATA[0],
                    PROJECTS_DATA.find(p => p.id === 'india-street-glasgow') || PROJECTS_DATA[1],
                    PROJECTS_DATA.find(p => p.id === 'rockingham-street-london') || PROJECTS_DATA[2],
                  ].map((proj) => (
                    <div 
                      key={proj.id} 
                      className="group bg-[#111624] border border-slate-800 hover:border-slate-600 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-lg"
                      onClick={() => openProject(proj.id)}
                    >
                      <div>
                        <div className="relative h-72 overflow-hidden">
                          <img 
                            src={proj.heroImage} 
                            alt={proj.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/20 to-transparent" />
                          <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur px-3 py-1 rounded text-xs font-semibold text-white border border-slate-700">
                            {proj.location}
                          </div>
                          <div className={`absolute top-4 right-4 text-xs font-mono-tech font-bold uppercase px-3 py-1 rounded ${
                            proj.status === 'Current' 
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          }`}>
                            {proj.status}
                          </div>
                        </div>

                        <div className="p-7">
                          {proj.client && (
                            <span className="text-[11px] font-mono-tech uppercase tracking-wider text-blue-400 font-semibold block mb-1.5">
                              Client: {proj.client}
                            </span>
                          )}
                          <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition mb-3">
                            {proj.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 mb-6 leading-relaxed">
                            {proj.summary}
                          </p>

                          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-lg bg-slate-900/80 border border-slate-800">
                            {proj.technicalMetrics.slice(0, 2).map((m, i) => (
                              <div key={i}>
                                <span className="block text-[10px] uppercase font-bold text-slate-400">{m.label}</span>
                                <span className="text-xs font-bold text-white font-mono-tech">{m.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-7 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-blue-400 group-hover:text-blue-300">
                        <span>VIEW PROJECT DETAILS</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. SHORT COMPANY INTRODUCTION */}
            <section className="py-20 sm:py-28 bg-[#0b0d14] border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div className="lg:col-span-7">
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-400 font-semibold block mb-2">
                    About ZNB Construction
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight mb-6">
                    Specialist Concrete Contractors Established in 2013
                  </h2>
                  <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                    <p className="font-medium text-white text-base sm:text-lg">
                      Established in Manchester in 2013, ZNB Construction Ltd provides specialist reinforced concrete and full slipform solutions across the UK construction and infrastructure sectors.
                    </p>
                    <p>
                      We specialise in turnkey vertical slipform packages, multi-storey reinforced concrete frames, and precision concrete placing and finishing. Working closely with principal contractors, our experienced leadership and site teams ensure coordinated, safe execution on constrained high-rise sites.
                    </p>
                    <p>
                      With full CHAS SSIP accreditation and 100% CSCS-certified site operatives, we deliver complex structural packages safely, efficiently, and to rigorous engineering tolerances.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-800">
                    <div>
                      <span className="block text-2xl sm:text-3xl font-extrabold text-white font-mono-tech">2013</span>
                      <span className="text-xs text-slate-400 block mt-1">Established Heritage</span>
                    </div>
                    <div>
                      <span className="block text-2xl sm:text-3xl font-extrabold text-white font-mono-tech">100%</span>
                      <span className="text-xs text-slate-400 block mt-1">CSCS Compliant Workforce</span>
                    </div>
                    <div>
                      <span className="block text-2xl sm:text-3xl font-extrabold text-white font-mono-tech">SSIP</span>
                      <span className="text-xs text-slate-400 block mt-1">CHAS Accredited Contractor</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-xl overflow-hidden border border-slate-800 shadow-2xl relative">
                    <img 
                      src="/assets/About-1.jpg" 
                      alt="ZNB Site Leadership on Complex Scheme" 
                      className="w-full h-80 sm:h-96 md:h-[440px] object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d14]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-xs uppercase font-mono-tech tracking-wider text-blue-400 font-bold block mb-1">UK Wide Delivery</span>
                      <span className="text-sm font-bold text-white">Full-package capability on high-rise residential & commercial developments.</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. VERIFIED TESTIMONIALS */}
            <section className="py-20 sm:py-24 bg-[#0e121d] border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mb-14">
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-400 font-semibold block mb-2">
                    Client References
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight">
                    Verified Contractor Feedback
                  </h2>
                  <p className="text-slate-400 text-sm sm:text-base mt-2">
                    Direct feedback from contracts managers and directors on delivered construction packages.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {TESTIMONIALS_DATA.map((t) => (
                    <div key={t.id} className="bg-[#111624] p-7 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <p className="text-xs sm:text-sm text-slate-300 italic mb-6 leading-relaxed">
                        "{t.quote}"
                      </p>
                      <div className="pt-4 border-t border-slate-800">
                        <h4 className="font-bold text-white text-sm">{t.author}</h4>
                        <span className="text-xs text-blue-400 font-medium block mt-0.5">{t.title}</span>
                        <span className="text-xs text-slate-400 block">{t.company}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. VISUALLY PROMINENT TENDER ENQUIRY SECTION */}
            <section className="py-20 sm:py-28 bg-gradient-to-b from-[#111624] via-[#0e121d] to-[#0b0d14] text-white border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="p-8 sm:p-12 md:p-16 rounded-2xl bg-[#0b0d14] border border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="max-w-3xl">
                    <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-400 font-bold block mb-3">
                      Commercial & Tender Enquiries
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
                      Tender Enquiries & Project Discussion
                    </h2>
                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
                      Our Manchester estimating team reviews drawings and bills of quantities for Full Slipform Packages, Reinforced Concrete Works, and specialist concrete finishing packages across the UK.
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      <button 
                        onClick={() => navigateTo('contact', '/contact')}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-lg shadow-xl hover:shadow-blue-600/30 transition-all duration-200 uppercase tracking-wider text-xs sm:text-sm cursor-pointer"
                      >
                        DISCUSS YOUR PROJECT
                      </button>
                      <button 
                        onClick={() => navigateTo('contact', '/contact')}
                        className="bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-bold py-4 px-8 rounded-lg transition-all duration-200 uppercase tracking-wider text-xs sm:text-sm cursor-pointer"
                      >
                        SEND US YOUR TENDER
                      </button>
                      <a 
                        href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`} 
                        className="flex items-center gap-2 text-slate-300 hover:text-white text-sm font-mono-tech py-4 px-4"
                      >
                        <Phone className="w-4 h-4 text-blue-400" />
                        <span>{COMPANY_PROFILE.contact.office}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}


        {/* VIEW: ABOUT US */}
        {currentRoute === 'about' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <div className="badge-amber mb-3">Company Heritage</div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 mb-6">About ZNB Construction Ltd</h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Established in Manchester in 2013, delivering specialist construction works throughout the United Kingdom.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
                <div className="lg:col-span-7 space-y-6 text-slate-600 leading-relaxed text-base">
                  <div className="card-clean bg-white p-8 border border-slate-200">
                    <h3 className="text-2xl font-bold text-slate-950 mb-4">Established Heritage & Nationwide Scope</h3>
                    <p className="mb-4">
                      {COMPANY_PROFILE.description}
                    </p>
                    <p className="mb-4">
                      {COMPANY_PROFILE.aboutOverview}
                    </p>
                    <p>
                      {COMPANY_PROFILE.familyAndSafety}
                    </p>
                  </div>

                  <div className="card-clean bg-white p-8 border border-slate-200">
                    <h3 className="text-xl font-bold text-[#1e1e4a] mb-3">Our Core Specialist Package Scope</h3>
                    <p className="mb-4">
                      We offer complete packages covering:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-800 font-semibold mb-4">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#29295d]" /> Full Slipform Packages
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#29295d]" /> Reinforced Concrete Works
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#29295d]" /> Formwork and Shuttering
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#29295d]" /> Reinforcement Fixing
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#29295d]" /> Concrete Placing & Finishing
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#29295d]" /> Skilled Site Operatives
                      </li>
                    </ul>
                    <p className="text-sm">
                      Our experienced management and site teams work closely with contractors to deliver safe, well-coordinated works, with a strong focus on quality, reliability, and meeting project programmes.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
                    <img src="/assets/About-2.jpg" alt="ZNB Operatives at Work" className="w-full h-80 object-cover" />
                  </div>
                  <div className="card-clean bg-white p-8 border border-slate-200 space-y-4">
                    <h4 className="font-bold text-slate-950 text-xl mb-2">Our Mission & Vision</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-900 block mb-1">Mission:</strong> {COMPANY_PROFILE.mission}
                    </p>
                    <div className="pt-3 border-t border-slate-100">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <strong className="text-slate-900 block mb-1">Vision:</strong> {COMPANY_PROFILE.vision}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Values */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="card-clean bg-white p-7 border border-slate-200">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#29295d] mb-4">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg text-slate-950 mb-2">Safety Paramount</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Full CSCS vetting, SSIP CHAS compliance, and systematic risk assessments to protect our team and partners.
                  </p>
                </div>
                <div className="card-clean bg-white p-7 border border-slate-200">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#29295d] mb-4">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg text-slate-950 mb-2">Working Smarter</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Leveraging modern boom pumps, laser levelling, and seasoned coordination to optimize cycle time and finish.
                  </p>
                </div>
                <div className="card-clean bg-white p-7 border border-slate-200">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#29295d] mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg text-slate-950 mb-2">Family Values</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Honesty, mutual respect, and long-standing partnership with main contractors built over a decade of trust.
                  </p>
                </div>
              </div>

              {/* Direct Link to Leadership Team under About */}
              <div className="card-clean bg-slate-900 text-white p-8 sm:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
                <div>
                  <span className="text-xs font-mono-tech uppercase text-blue-300 font-bold tracking-wider block mb-1">Company Leadership</span>
                  <h3 className="text-2xl font-extrabold text-white">Meet Our Management Team</h3>
                  <p className="text-sm text-slate-300 mt-1 max-w-xl">
                    Discover the site experience and commercial governance guiding our high-rise slipform and structural RC schemes.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('team', '/team')}
                  className="btn-amber py-3.5 px-7 text-xs font-bold whitespace-nowrap shrink-0"
                >
                  View Management Team <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: OUR TEAM */}
        {currentRoute === 'team' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <div className="badge-amber mb-3">Leadership & Experience</div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 mb-4">Our Management Team</h1>
                <p className="text-base sm:text-lg text-slate-600">
                  Meet the leadership behind ZNB Construction Ltd, combining hands-on concrete craft with rigorous commercial governance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
                {TEAM_DATA.map((member) => (
                  <div key={member.id} className="card-clean bg-white overflow-hidden border border-slate-200 flex flex-col">
                    <div className="h-80 overflow-hidden relative">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover object-top" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-6 right-6">
                        <span className="text-xs uppercase tracking-wider text-[#60a5fa] font-bold block mb-1">
                          {member.role} {member.qualifications ? `• ${member.qualifications}` : ''}
                        </span>
                        <h3 className="text-2xl font-bold text-white">
                          {member.name} {member.nickname ? `("${member.nickname}")` : ''}
                        </h3>
                      </div>
                    </div>

                    <div className="p-8 flex-grow flex flex-col justify-between">
                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {member.bio}
                      </p>
                      <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                        <span>Industry Experience</span>
                        <span className="font-bold text-[#29295d] font-mono-tech">{member.experienceYears}+ Years</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card-clean bg-white p-8 sm:p-10 rounded-2xl max-w-4xl mx-auto text-center border border-slate-200 shadow-sm">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">Expanding Our Workforce</h3>
                <p className="text-sm text-slate-600 max-w-xl mx-auto mb-6 leading-relaxed">
                  In addition to our core leadership, ZNB deploys dedicated site supervisors, shuttering carpenters, steel fixers, and concrete finishers across projects nationwide.
                </p>
                <button onClick={() => navigateTo('careers', '/careers')} className="btn-amber text-sm font-bold py-3 px-6">
                  Join Our Site Team <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: SERVICES OVERVIEW (ALL 8 CATEGORIES) */}
        {currentRoute === 'services' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <div className="badge-amber mb-3">Specialist Concrete Capabilities</div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 mb-4">Our Services</h1>
                <p className="text-base sm:text-lg text-slate-600">
                  Retaining all eight core specialist categories across vertical slipform packages, structural RC frames, and high-tolerance finishing.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {SERVICES_DATA.map((s) => (
                  <div 
                    key={s.id} 
                    className="card-clean bg-white overflow-hidden border border-slate-200 flex flex-col justify-between group cursor-pointer"
                    onClick={() => openService(s.slug)}
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={s.heroImage} 
                          alt={s.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur p-2.5 rounded-xl border border-slate-200 shadow-sm">
                          {getServiceIcon(s.iconName)}
                        </div>
                        {s.id === 'full-slipform-packages' && (
                          <div className="absolute top-4 right-4 bg-[#2563eb] text-white text-[11px] font-mono-tech font-bold uppercase px-3 py-1 rounded-full shadow-sm">
                            Principal Specialist Service
                          </div>
                        )}
                      </div>

                      <div className="p-7">
                        <h3 className="text-2xl font-bold text-slate-900 group-hover:text-[#29295d] transition mb-3">
                          {s.title}
                        </h3>
                        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                          {s.shortDescription}
                        </p>

                        <div className="space-y-2 mb-6">
                          {s.keyFeatures.slice(0, 3).map((f, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-[#29295d] shrink-0" />
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-7 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#29295d]">
                      <span>View Technical Scope & Projects</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Concrete Volume Calculator Section on Services Page */}
              <div className="mt-16 pt-12 border-t border-slate-200">
                <div className="max-w-3xl mb-8">
                  <span className="text-xs uppercase font-mono-tech tracking-wider text-[#29295d] font-bold block mb-1">Estimating Tool</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">Concrete Volume Estimator</h2>
                  <p className="text-sm text-slate-600 mt-1">Calculate approximate cubic meterage for slabs, walls, or columns and transfer directly into your project enquiry.</p>
                </div>
                <ConcreteVolumeCalculator onApplyToQuote={handleCalculatorTransfer} />
              </div>
            </div>
          </div>
        )}

        {/* VIEW: SERVICE DETAIL (INDIVIDUAL SHAREABLE URLs) */}
        {currentRoute === 'service-detail' && activeService && (
          <div className="py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <button 
                onClick={() => navigateTo('services', '/services')} 
                className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#29295d] hover:text-[#1e1e4a] hover:underline mb-8 cursor-pointer"
              >
                ← Back to All Services
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
                <div className="lg:col-span-8">
                  <div className="badge-amber mb-3">Specialist Service Category</div>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 mb-6 leading-tight">
                    {activeService.title}
                  </h1>

                  <div className="rounded-2xl overflow-hidden border border-slate-200 mb-8 shadow-xl">
                    <img 
                      src={activeService.heroImage} 
                      alt={activeService.title} 
                      className="w-full h-80 sm:h-96 object-cover" 
                    />
                  </div>

                  <div className="card-clean bg-white p-8 border border-slate-200 mb-8 space-y-4 text-slate-700 text-base leading-relaxed">
                    <h3 className="text-xl font-bold text-slate-950 mb-2">Service Overview & Technical Approach</h3>
                    {activeService.fullDescription.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  {/* Key Features */}
                  <div className="card-clean bg-white p-8 border border-slate-200 mb-8">
                    <h3 className="text-xl font-bold text-slate-950 mb-6">Key Scope of Works & Verified Activities</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeService.keyFeatures.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#29295d] shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Details */}
                  {activeService.technicalDetails && (
                    <div className="space-y-4 mb-8">
                      {activeService.technicalDetails.map((tech, idx) => (
                        <div key={idx} className="card-clean bg-white p-6 border border-slate-200">
                          <h4 className="text-lg font-bold text-slate-950 mb-2">{tech.title}</h4>
                          <p className="text-sm text-slate-600 leading-relaxed">{tech.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Service Gallery */}
                  {activeService.galleryImages.length > 0 && (
                    <div>
                      <h3 className="text-xl font-bold text-slate-950 mb-4">Site & Equipment Gallery</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {activeService.galleryImages.map((img, i) => (
                          <div key={i} className="h-44 rounded-xl overflow-hidden border border-slate-200">
                            <img src={img} alt="Gallery item" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="card-clean bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="text-lg font-bold text-slate-950 mb-3">Request a Package Quote</h4>
                    <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                      Speak directly with our estimating team regarding tender prices, lead times, and programme availability for this package.
                    </p>
                    <button 
                      onClick={() => {
                        setQuoteService(activeService.title);
                        navigateTo('contact', '/contact');
                      }} 
                      className="btn-amber w-full py-3 text-xs uppercase tracking-wider font-bold mb-3"
                    >
                      Enquire for this Service
                    </button>
                    <a href={`tel:${COMPANY_PROFILE.contact.office}`} className="btn-secondary w-full py-3 text-xs flex items-center justify-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#29295d]" /> Call Estimating
                    </a>
                  </div>

                  <div className="card-clean bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">All Services</h4>
                    <div className="flex flex-col gap-1.5">
                      {SERVICES_DATA.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => openService(s.slug)}
                          className={`text-left text-xs py-2 px-3 rounded-lg transition cursor-pointer ${s.slug === activeService.slug ? 'bg-[#29295d] text-white font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
                        >
                          {s.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: PROJECTS OVERVIEW */}
        {currentRoute === 'projects' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <LuxuryProjectGallery onSelectProject={openProject} />
            </div>
          </div>
        )}

        {/* VIEW: PROJECT DETAIL (INDIVIDUAL SHAREABLE URLs) */}
        {currentRoute === 'project-detail' && activeProject && (
          <div className="py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <button 
                onClick={() => navigateTo('projects', '/projects')} 
                className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#29295d] hover:text-[#1e1e4a] hover:underline mb-8 cursor-pointer"
              >
                ← Back to All Case Studies
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="badge-amber">{activeProject.sector}</span>
                    <span className="text-xs text-slate-400">|</span>
                    <span className="text-xs text-slate-700 font-semibold">{activeProject.location}</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 mb-6 leading-tight">
                    {activeProject.title}
                  </h1>

                  <div className="rounded-2xl overflow-hidden border border-slate-200 mb-8 shadow-xl">
                    <img 
                      src={activeProject.heroImage} 
                      alt={activeProject.title} 
                      className="w-full h-80 sm:h-96 object-cover" 
                    />
                  </div>

                  <div className="card-clean bg-white p-8 border border-slate-200 mb-8 space-y-3">
                    <h3 className="text-xl font-bold text-slate-950 mb-3">Project Overview</h3>
                    <p className="text-base text-slate-700 leading-relaxed whitespace-pre-line">
                      {activeProject.summary}
                    </p>
                    {activeProject.value && (
                      <p className="text-sm text-[#1e1e4a] font-bold pt-2">
                        Contract Value / Development Scale: {activeProject.value}
                      </p>
                    )}
                    {activeProject.duration && (
                      <p className="text-sm text-slate-600">
                        Delivery Duration: {activeProject.duration}
                      </p>
                    )}
                  </div>

                  {/* Confirmed ZNB Scope of Works */}
                  <div className="card-clean bg-white p-8 border border-slate-200 mb-8">
                    <h3 className="text-xl font-bold text-slate-950 mb-6">Confirmed ZNB Scope of Works</h3>
                    <div className="space-y-3">
                      {activeProject.scopeOfWorks.map((scope, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#29295d] shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700">{scope}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Metrics Table */}
                  <div className="card-clean bg-white p-8 border border-slate-200 mb-8">
                    <h3 className="text-xl font-bold text-slate-950 mb-6">Key Engineering & Project Facts</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {activeProject.technicalMetrics.map((metric, idx) => (
                        <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                          <span className="block text-xs uppercase text-slate-500 font-bold mb-1">{metric.label}</span>
                          <span className="text-base font-extrabold text-[#1e1e4a] font-mono-tech">{metric.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Gallery */}
                  {activeProject.galleryImages.length > 0 && (
                    <div>
                      <h3 className="text-xl font-bold text-slate-950 mb-4">Project Photography</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {activeProject.galleryImages.map((img, i) => (
                          <div key={i} className="h-44 rounded-xl overflow-hidden border border-slate-200">
                            <img src={img} alt="Project detail" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="card-clean bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="text-lg font-bold text-slate-950 mb-3">Discuss Similar Projects</h4>
                    <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                      Looking to achieve similar speed and structural tolerances for your upcoming RC frame or slipform scheme?
                    </p>
                    <button 
                      onClick={() => navigateTo('contact', '/contact')} 
                      className="btn-amber w-full py-3 text-xs uppercase tracking-wider font-bold mb-3"
                    >
                      Discuss Your Project
                    </button>
                    <a href={`tel:${COMPANY_PROFILE.contact.office}`} className="btn-secondary w-full py-3 text-xs flex items-center justify-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#29295d]" /> {COMPANY_PROFILE.contact.office}
                    </a>
                  </div>

                  <div className="card-clean bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Related Projects</h4>
                    <div className="flex flex-col gap-1.5">
                      {PROJECTS_DATA.filter(p => p.id !== activeProject.id).slice(0, 5).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => openProject(p.id)}
                          className="text-left text-xs py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-50 transition flex items-center justify-between cursor-pointer"
                        >
                          <span className="truncate pr-2">{p.title}</span>
                          <span className="text-[10px] text-[#1e1e4a] font-bold shrink-0">{p.status}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: HEALTH & SAFETY (ONLY VERIFIED ACCREDITATIONS & WORKING CERTIFICATES) */}
        {currentRoute === 'health-safety' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <div className="badge-amber mb-3">Accreditation & Compliance</div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 mb-4">Health & Safety</h1>
                <p className="text-base sm:text-lg text-slate-600">
                  Uncompromising commitment to workforce wellbeing, CDM regulations, method statements, and SSIP accreditation.
                </p>
              </div>

              <div className="card-clean bg-white p-8 sm:p-10 border border-slate-200 mb-12 space-y-4 text-slate-700 leading-relaxed text-base">
                <h3 className="text-2xl font-bold text-slate-950 mb-3">Our Safety Philosophy & Operative Standards</h3>
                <p>
                  ZNB Construction Ltd takes the safety of our workers and all onsite personnel extremely seriously. All of our operatives are fully safety trained and use the required PPE when working on site, including high-visibility clothing, safety helmets, eye protection, and steel toe-capped boots.
                </p>
                <p>
                  As an employer, our duty of care is paramount. Because much of our work is conducted at height across vertical slipform decks and climbing platforms, our staff receive dedicated working-at-height training alongside manual handling and plant awareness certifications.
                </p>
                <p>
                  Method statements and task-specific risk assessments (RAMS) are produced for every operation. We work in full alignment with the latest Health and Safety Executive (HSE) regulations and Tier-1 site induction protocols.
                </p>
              </div>

              {/* Verified Accreditations & Genuine Certificates */}
              <div className="card-clean bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 mb-12 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-slate-200">
                  <div>
                    <span className="badge-amber mb-2">Verified Documentation</span>
                    <h3 className="text-2xl font-bold text-slate-950">CHAS Accreditation & Compliance</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full font-bold">
                      Membership No.: {COMPANY_PROFILE.accreditations.chasMembershipNo}
                    </span>
                    <span className="text-xs bg-blue-50 text-[#1e1e4a] border border-blue-200 px-3.5 py-1.5 rounded-full font-bold">
                      SSIP Approved [CDM]
                    </span>
                    <span className="text-xs bg-slate-100 text-slate-700 border border-slate-200 px-3.5 py-1.5 rounded-full font-semibold">
                      Valid Until: {COMPANY_PROFILE.accreditations.chasValidUntil}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
                  {/* Certificate Interactive Preview */}
                  <div className="lg:col-span-5 flex flex-col items-center">
                    <a 
                      href={COMPANY_PROFILE.accreditations.chasCertPath} 
                      target="_blank" 
                      rel="noreferrer"
                      className="group relative block rounded-xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all duration-200"
                    >
                      <img 
                        src={COMPANY_PROFILE.accreditations.chasPreviewImage} 
                        alt="CHAS Certificate of Accreditation ZNB Construction Ltd" 
                        className="w-full max-w-[340px] h-auto object-contain transition-transform duration-200 group-hover:scale-102"
                      />
                      <div className="absolute inset-0 bg-[#29295d]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="btn-primary text-xs py-2 px-4 shadow-lg flex items-center gap-1.5">
                          <ExternalLink className="w-3.5 h-3.5" /> View Full PDF
                        </span>
                      </div>
                    </a>
                    <span className="text-[11px] text-slate-400 mt-2 font-mono-tech">
                      Certificate ID: {COMPANY_PROFILE.accreditations.chasCertNumber.slice(0, 16)}...
                    </span>
                  </div>

                  {/* Certificate Audit Details & Download */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <ShieldCheck className="w-7 h-7 text-emerald-600 shrink-0" />
                        <div>
                          <h4 className="font-extrabold text-slate-950 text-lg">CHAS SSIP Standard Accreditation</h4>
                          <span className="text-xs text-slate-500 font-medium">Stage 1 Safety Schemes in Procurement [CDM Core Criteria]</span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed mt-3">
                        ZNB Construction Ltd has been awarded official certification after demonstrating compliance with CHAS standards in line with the requirements of SSIP Core Criteria and UK Health & Safety Legislation.
                      </p>
                    </div>

                    {/* Meta specs list */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Status</span>
                        <span className="font-bold text-emerald-700 flex items-center gap-1 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Certified
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Valid Until</span>
                        <span className="font-bold text-slate-900 font-mono-tech mt-0.5 block">{COMPANY_PROFILE.accreditations.chasValidUntil}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Membership No.</span>
                        <span className="font-bold text-slate-900 font-mono-tech mt-0.5 block">{COMPANY_PROFILE.accreditations.chasMembershipNo}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Issue Date</span>
                        <span className="font-medium text-slate-700 font-mono-tech mt-0.5 block">{COMPANY_PROFILE.accreditations.chasDateOfIssue}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Verification Source</span>
                        <span className="font-medium text-slate-700 mt-0.5 block">SSIP Portal & Veriforce ONE</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <a 
                        href={COMPANY_PROFILE.accreditations.chasCertPath} 
                        target="_blank" 
                        rel="noreferrer"
                        className="btn-primary text-xs py-3 px-5 flex items-center justify-center gap-2"
                      >
                        <FileText className="w-4 h-4" /> Download CHAS Certificate (PDF)
                      </a>
                      <a 
                        href="https://www.ssipportal.org.uk/" 
                        target="_blank" 
                        rel="noreferrer"
                        className="btn-secondary text-xs py-3 px-4 flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#29295d]" /> Verify on SSIP Portal
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: CAREERS (FUNCTIONAL ENDPOINT INTEGRATION) */}
        {currentRoute === 'careers' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <div className="badge-amber mb-3">Work With ZNB</div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 mb-4">Careers & Operatives</h1>
                <p className="text-base sm:text-lg text-slate-600">
                  Join our nationwide concrete and slipform teams. We are continuously recruiting skilled trade operatives for active UK packages.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
                {/* Operative Registration Form */}
                <div className="lg:col-span-7">
                  <div className="card-clean bg-white p-8 sm:p-10 border border-slate-200">
                    <div className="badge-amber mb-2">Trade Operative Registration</div>
                    <h2 className="text-2xl font-bold text-slate-950 mb-2">Register for Site Operative Work</h2>
                    <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                      We recruit concrete finishers, steel fixers, shuttering carpenters, pump operators, and site supervisors across the UK.
                    </p>

                    {careerSuccessMsg ? (
                      <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-center">
                        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                        <h4 className="font-bold text-lg mb-1">Registration Successfully Logged!</h4>
                        <p className="text-xs text-slate-700 max-w-md mx-auto mb-4">
                          {careerSuccessMsg}
                        </p>
                        <button 
                          onClick={() => {
                            setCareerSuccessMsg(null);
                            setCareerFullName('');
                            setCareerPhone('');
                            setCareerEmail('');
                            setCareerExperience('');
                            setCareerMessage('');
                            setCareerFile(null);
                          }} 
                          className="btn-secondary text-xs py-2.5 px-5"
                        >
                          Submit Another Registration
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleCareerSubmit} className="space-y-4">
                        {careerErrorMsg && (
                          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{careerErrorMsg}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-600 mb-1">Full Name *</label>
                            <input 
                              required 
                              type="text" 
                              value={careerFullName}
                              onChange={(e) => setCareerFullName(e.target.value)}
                              placeholder="e.g. John Davies" 
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 focus:border-[#29295d] focus:bg-white focus:outline-none" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-600 mb-1">Telephone Number *</label>
                            <input 
                              required 
                              type="tel" 
                              value={careerPhone}
                              onChange={(e) => setCareerPhone(e.target.value)}
                              placeholder="07..." 
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 focus:border-[#29295d] focus:bg-white focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-600 mb-1">Email Address *</label>
                            <input 
                              required 
                              type="email" 
                              value={careerEmail}
                              onChange={(e) => setCareerEmail(e.target.value)}
                              placeholder="john@example.co.uk" 
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 focus:border-[#29295d] focus:bg-white focus:outline-none" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-600 mb-1">Primary Trade / Position *</label>
                            <select 
                              value={careerTrade}
                              onChange={(e) => setCareerTrade(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 focus:border-[#29295d] focus:bg-white focus:outline-none"
                            >
                              <option>Concrete Finisher / Power Float</option>
                              <option>Steel Fixer (Reinforcement)</option>
                              <option>Shuttering Carpenter (Formwork)</option>
                              <option>Site Supervisor (SSSTS / SMSTS)</option>
                              <option>Boom Pump / Plant Operator</option>
                              <option>General Substructure Operative</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-600 mb-1">CSCS Card Status</label>
                            <select 
                              value={careerCscs}
                              onChange={(e) => setCareerCscs(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 focus:border-[#29295d] focus:bg-white focus:outline-none"
                            >
                              <option>CSCS Blue / Skilled Worker</option>
                              <option>CSCS Gold / Supervisor</option>
                              <option>CSCS Green / Labourer</option>
                              <option>CPCS / NPORS Plant Operator</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-600 mb-1">Relevant Experience</label>
                            <input 
                              type="text" 
                              value={careerExperience}
                              onChange={(e) => setCareerExperience(e.target.value)}
                              placeholder="e.g. 5 Years on commercial slabs" 
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 focus:border-[#29295d] focus:bg-white focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs uppercase font-bold text-slate-600 mb-1">Upload CV / Certifications (PDF, Word)</label>
                          <input 
                            type="file" 
                            onChange={(e) => handleFileUpload(e, 'career')}
                            accept=".pdf,.doc,.docx"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-900 file:text-white hover:file:bg-slate-800" 
                          />
                          {careerFile && (
                            <span className="block text-[11px] text-emerald-700 font-semibold mt-1">
                              ✓ {careerFile.name} ({(careerFile.size / 1024).toFixed(0)} KB) attached
                            </span>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs uppercase font-bold text-slate-600 mb-1">Availability, Transport & Message</label>
                          <textarea 
                            rows={3} 
                            value={careerMessage}
                            onChange={(e) => setCareerMessage(e.target.value)}
                            placeholder="Tell us your location, notice period, transport, and recent projects..." 
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 focus:border-[#29295d] focus:bg-white focus:outline-none" 
                          />
                        </div>

                        <button 
                          type="submit" 
                          disabled={careerSubmitting}
                          className="btn-amber w-full py-4 text-sm uppercase tracking-wider font-bold cursor-pointer disabled:opacity-50"
                        >
                          {careerSubmitting ? 'Transmitting Registration...' : 'Submit Operative Registration'}
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Active Construction Trade Roles */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="badge-amber mb-2">Active Trade Requirements</div>
                  <h3 className="text-xl font-bold text-slate-950 mb-4">Ongoing Workforce Needs</h3>

                  {JOB_LISTINGS.map((job) => (
                    <div key={job.id} className="card-clean bg-white p-7 border border-slate-200">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="font-bold text-base text-slate-900">{job.title}</h4>
                        <span className="text-[10px] bg-slate-100 text-slate-800 border border-slate-200 px-2 py-0.5 rounded font-bold">
                          {job.employmentType}
                        </span>
                      </div>
                      <div className="text-xs text-[#1e1e4a] font-bold mb-3">
                        {job.salary} • {job.training}
                      </div>

                      <div className="text-xs text-slate-600 mb-3 space-y-1">
                        <strong className="text-slate-800">Key Requirements:</strong>
                        <ul className="list-disc pl-4 space-y-0.5 text-slate-600">
                          {job.requirements.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="text-xs text-slate-600 space-y-1">
                        <strong className="text-slate-800">Key Responsibilities:</strong>
                        <ul className="list-disc pl-4 space-y-0.5 text-slate-600">
                          {job.responsibilities.slice(0, 3).map((resp, i) => (
                            <li key={i}>{resp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: CONTACT (EXACT DETAILS + FUNCTIONAL QUOTATION SUBMISSION) */}
        {currentRoute === 'contact' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <div className="badge-amber mb-3">Get In Touch</div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 mb-4">Contact & Quotations</h1>
                <p className="text-base sm:text-lg text-slate-600">
                  Submit tender drawings, request package estimates, or reach our operational management team.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
                {/* Contact Information Cards (Exact Verified Details) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="card-clean bg-white p-7 border border-slate-200 space-y-4 shadow-sm">
                    <h3 className="text-xl font-bold text-slate-950 mb-2">{COMPANY_PROFILE.contact.company}</h3>
                    
                    <div className="flex items-start gap-3 text-sm text-slate-700">
                      <MapPin className="w-5 h-5 text-[#29295d] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900">Head Office Address:</strong>
                        <p className="mt-0.5">
                          {COMPANY_PROFILE.contact.address.line1},<br />
                          {COMPANY_PROFILE.contact.address.city},<br />
                          {COMPANY_PROFILE.contact.address.postcode}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-slate-700 pt-2 border-t border-slate-100">
                      <Phone className="w-5 h-5 text-[#29295d] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <div>
                          <strong className="text-slate-900 block text-xs uppercase tracking-wider text-slate-500">Main Office:</strong>
                          <a 
                            href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`} 
                            className="hover:text-[#29295d] font-bold text-base text-slate-950 inline-block"
                          >
                            {COMPANY_PROFILE.contact.office}
                          </a>
                        </div>
                        <div>
                          <strong className="text-slate-900 block text-xs uppercase tracking-wider text-slate-500">Direct Mobile:</strong>
                          <a 
                            href={`tel:${COMPANY_PROFILE.contact.mobile.replace(/\s+/g, '')}`} 
                            className="hover:text-[#29295d] font-bold text-base text-slate-950 inline-block"
                          >
                            {COMPANY_PROFILE.contact.mobile}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-slate-700 pt-2 border-t border-slate-100">
                      <Mail className="w-5 h-5 text-[#29295d] shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        <strong className="text-slate-900 block text-xs uppercase tracking-wider text-slate-500">Email Addresses:</strong>
                        {COMPANY_PROFILE.contact.emails.map((em, idx) => (
                          <div key={idx} className="text-xs">
                            <a 
                              href={`mailto:${em.address}`} 
                              className="font-bold text-slate-950 hover:text-[#29295d] underline block text-sm"
                            >
                              {em.address}
                            </a>
                            <span className="text-[11px] text-slate-500">{em.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-slate-700 pt-2 border-t border-slate-100">
                      <Clock className="w-5 h-5 text-[#29295d] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900">Working Hours:</strong>
                        <p>Monday – Friday: 07:00 – 18:00</p>
                        <p className="text-xs text-slate-500 mt-0.5">24/7 Shift Cover for Active Slipform Climbing Packages</p>
                      </div>
                    </div>
                  </div>

                  <div className="card-clean bg-white p-6 border border-slate-200">
                    <h4 className="font-bold text-slate-950 text-sm mb-2">Connect on LinkedIn</h4>
                    <p className="text-xs text-slate-500 mb-4">Follow live core slips, active crane operations, and milestones.</p>
                    <a 
                      href={COMPANY_PROFILE.contact.linkedin} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn-secondary w-full py-2.5 text-xs flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4 fill-current text-[#29295d]" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                      <span>ZNB Construction LinkedIn</span>
                    </a>
                  </div>
                </div>

                {/* Quotation & Enquiry Form with Real Backend Transmission */}
                <div className="lg:col-span-7">
                  <div className="card-clean bg-white p-8 border border-slate-200">
                    <div className="badge-amber mb-2">Commercial & Technical Tenders</div>
                    <h2 className="text-2xl font-bold text-slate-950 mb-2">Request a Quote / Discuss Your Project</h2>
                    <p className="text-xs text-slate-600 mb-6">
                      Upload project schedules, drawings, or bill of quantities for our estimating team.
                    </p>

                    {quoteSuccessMsg ? (
                      <div className="p-8 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-center">
                        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                        <h4 className="font-bold text-xl mb-2">Quotation Request Logged!</h4>
                        <p className="text-sm text-slate-700 max-w-md mx-auto mb-4">
                          {quoteSuccessMsg}
                        </p>
                        <button 
                          onClick={() => {
                            setQuoteSuccessMsg(null);
                            setQuoteName('');
                            setQuoteCompany('');
                            setQuoteEmail('');
                            setQuotePhone('');
                            setQuoteLocation('');
                            setQuoteScopeMessage('');
                            setQuoteFile(null);
                          }} 
                          className="btn-secondary text-xs mt-2 py-2.5 px-6"
                        >
                          Send Another Enquiry
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleQuoteSubmit} className="space-y-4">
                        {quoteErrorMsg && (
                          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{quoteErrorMsg}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-500 mb-1">Your Name *</label>
                            <input 
                              required 
                              type="text" 
                              value={quoteName}
                              onChange={(e) => setQuoteName(e.target.value)}
                              placeholder="e.g. John Smith" 
                              className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 focus:border-[#29295d] focus:outline-none" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-500 mb-1">Company Name *</label>
                            <input 
                              required 
                              type="text" 
                              value={quoteCompany}
                              onChange={(e) => setQuoteCompany(e.target.value)}
                              placeholder="e.g. Main Contracting Ltd" 
                              className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 focus:border-[#29295d] focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-500 mb-1">Email Address *</label>
                            <input 
                              required 
                              type="email" 
                              value={quoteEmail}
                              onChange={(e) => setQuoteEmail(e.target.value)}
                              placeholder="john@contractor.co.uk" 
                              className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 focus:border-[#29295d] focus:outline-none" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-500 mb-1">Telephone Number *</label>
                            <input 
                              required 
                              type="tel" 
                              value={quotePhone}
                              onChange={(e) => setQuotePhone(e.target.value)}
                              placeholder="0161 ... or 07..." 
                              className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 focus:border-[#29295d] focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-500 mb-1">Required Service Package *</label>
                            <select 
                              value={quoteService}
                              onChange={(e) => setQuoteService(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 focus:border-[#29295d] focus:outline-none"
                            >
                              <option>Full Slipform Packages</option>
                              <option>Reinforced Concrete Frames</option>
                              <option>Formwork and Shuttering</option>
                              <option>Steel Fixing</option>
                              <option>Concrete Placing and Finishing</option>
                              <option>Groundworks and Foundations</option>
                              <option>Concrete Repairs and Making Good</option>
                              <option>Skilled Labour and Operative Supply</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-slate-500 mb-1">Project Location *</label>
                            <input 
                              required 
                              type="text" 
                              value={quoteLocation}
                              onChange={(e) => setQuoteLocation(e.target.value)}
                              placeholder="e.g. Manchester, London, Leeds" 
                              className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 focus:border-[#29295d] focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs uppercase font-bold text-slate-500 mb-1">Attach Project Drawings / BoQ (PDF, DWG, ZIP up to 25MB)</label>
                          <input 
                            type="file" 
                            onChange={(e) => handleFileUpload(e, 'quote')}
                            accept=".pdf,.dwg,.zip,.docx,.xlsx"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#29295d] file:text-white hover:file:bg-[#1e1e4a]" 
                          />
                          {quoteFile && (
                            <span className="block text-[11px] text-emerald-700 font-semibold mt-1">
                              ✓ {quoteFile.name} ({(quoteFile.size / 1024).toFixed(0)} KB) attached
                            </span>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs uppercase font-bold text-slate-500 mb-1">Project Scope & Programme Details *</label>
                          <textarea 
                            required 
                            rows={4} 
                            value={quoteScopeMessage}
                            onChange={(e) => setQuoteScopeMessage(e.target.value)}
                            placeholder="Please provide details of concrete volume, slab depths, core heights, anticipated start dates, or specific programme requirements..." 
                            className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 focus:border-[#29295d] focus:outline-none" 
                          />
                        </div>

                        <div className="flex items-start gap-2 pt-2">
                          <input 
                            required 
                            type="checkbox" 
                            id="consent" 
                            checked={quoteConsent}
                            onChange={(e) => setQuoteConsent(e.target.checked)}
                            className="mt-1 rounded border-slate-300 text-[#29295d] focus:ring-0" 
                          />
                          <label htmlFor="consent" className="text-xs text-slate-500">
                            I consent to ZNB Construction Ltd storing and processing my details to reply to this commercial tender in accordance with the Privacy Policy.
                          </label>
                        </div>

                        <button 
                          type="submit" 
                          disabled={quoteSubmitting}
                          className="btn-primary w-full py-4 text-sm uppercase tracking-wider font-bold cursor-pointer disabled:opacity-50"
                        >
                          {quoteSubmitting ? 'Transmitting Tender Details...' : 'Submit Quotation Request'} <Send className="w-4 h-4 ml-2" />
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: PRIVACY POLICY */}
        {currentRoute === 'privacy-policy' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-6">Privacy Policy</h1>
              <div className="card-clean bg-white p-8 border border-slate-200 space-y-4 text-sm text-slate-600 leading-relaxed">
                <p><strong>Last Updated: November 2026</strong></p>
                <p>
                  ZNB Construction Ltd ("we", "us", or "our"), registered in England & Wales and operating from 32 Mersey Bank Avenue, Manchester, M21 7NN, is committed to protecting the privacy and personal data of our website visitors, clients, and operative applicants.
                </p>
                <h3 className="text-lg font-bold text-slate-900 pt-2">1. Data We Collect</h3>
                <p>
                  When you submit a quotation request or register as a site operative, we collect relevant contact information including your name, company name, telephone number, email address, project location, and attached tender documents or CVs.
                </p>
                <h3 className="text-lg font-bold text-slate-900 pt-2">2. How We Use Your Data</h3>
                <p>
                  Your information is used strictly to prepare commercial pricing, assess project feasibility, process employment/operative registrations, and communicate with you regarding your enquiry. We never sell or license personal data to third parties.
                </p>
                <h3 className="text-lg font-bold text-slate-900 pt-2">3. Storage and Security</h3>
                <p>
                  All form submissions are transmitted securely via encrypted HTTPS channels. We implement strict technical safeguards to ensure that documents and commercial drawings are protected against unauthorized access.
                </p>
                <h3 className="text-lg font-bold text-slate-900 pt-2">4. Your Rights</h3>
                <p>
                  Under UK GDPR and the Data Protection Act 2018, you have the right to request access to, rectification of, or erasure of your personal data. To exercise these rights, email enquiries@znbconstruction.co.uk.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: COOKIE POLICY */}
        {currentRoute === 'cookie-policy' && (
          <div className="py-20 sm:py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-6">Cookie Policy</h1>
              <div className="card-clean bg-white p-8 border border-slate-200 space-y-4 text-sm text-slate-600 leading-relaxed">
                <p><strong>Last Updated: November 2026</strong></p>
                <p>
                  This Cookie Policy explains how ZNB Construction Ltd uses cookies and similar technologies on znbconstruction.co.uk.
                </p>
                <h3 className="text-lg font-bold text-slate-900 pt-2">1. What Are Cookies?</h3>
                <p>
                  Cookies are small text files placed on your device to ensure core website functionality, enable smooth page routing, and improve performance.
                </p>
                <h3 className="text-lg font-bold text-slate-900 pt-2">2. Essential Cookies</h3>
                <p>
                  We utilize essential technical session cookies that are necessary for the operation of the site, including maintaining quote calculator states and route navigations.
                </p>
                <h3 className="text-lg font-bold text-slate-900 pt-2">3. Managing Cookies</h3>
                <p>
                  You can control or disable cookies through your web browser settings. Disabling essential cookies may impact certain interactive features such as the concrete volume estimator.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Comprehensive Refined Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 text-slate-300 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3.5 sm:gap-4 mb-4">
              <img src="/assets/znb-logo.jpg" alt="ZNB Logo" className="h-14 w-auto rounded-lg border border-slate-700 shadow-sm" />
              <div>
                <span className="block font-extrabold text-white text-xl tracking-tight">ZNB CONSTRUCTION LTD</span>
                <span className="block text-xs uppercase text-[#60a5fa] tracking-widest font-bold mt-1">Specialist Concrete & Slipform • Est. 2013</span>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-6 max-w-sm">
              Established in Manchester in 2013, delivering full slipform packages, reinforced concrete works, formwork, reinforcement fixing, concrete placing and finishing, and skilled site operatives nationwide.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href={COMPANY_PROFILE.accreditations.chasCertPath} 
                target="_blank" 
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-bold hover:border-emerald-500/50 transition flex items-center gap-1.5"
                title="View Verified CHAS SSIP Certificate"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> CHAS SSIP 170693 (2027)
              </a>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-semibold">
                Family-Run Business
              </span>
            </div>
          </div>

          {/* All 8 Specialist Services */}
          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Specialist Services</h4>
            <ul className="space-y-2.5">
              {SERVICES_DATA.map(s => (
                <li key={s.id}>
                  <button onClick={() => openService(s.slug)} className="hover:text-white transition text-left text-slate-300 text-xs sm:text-sm cursor-pointer font-medium">
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Navigation</h4>
            <ul className="space-y-2.5">
              <li><button onClick={() => navigateTo('about', '/about')} className="hover:text-white transition text-slate-300 text-xs sm:text-sm cursor-pointer font-medium">About Us</button></li>
              <li><button onClick={() => navigateTo('team', '/team')} className="hover:text-white transition text-slate-300 text-xs sm:text-sm cursor-pointer font-medium">Our Management Team</button></li>
              <li><button onClick={() => navigateTo('projects', '/projects')} className="hover:text-white transition text-slate-300 text-xs sm:text-sm cursor-pointer font-medium">Case Studies Archive</button></li>
              <li><button onClick={() => navigateTo('health-safety', '/health-and-safety')} className="hover:text-white transition text-slate-300 text-xs sm:text-sm cursor-pointer font-medium">Health & Safety</button></li>
              <li><button onClick={() => navigateTo('careers', '/careers')} className="hover:text-white transition text-slate-300 text-xs sm:text-sm cursor-pointer font-medium">Careers & Operatives</button></li>
              <li><button onClick={() => navigateTo('contact', '/contact')} className="hover:text-white transition text-slate-300 text-xs sm:text-sm cursor-pointer font-medium">Contact & Quotations</button></li>
            </ul>
          </div>

          {/* Head Office Details */}
          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Head Office</h4>
            <address className="not-italic space-y-2 text-slate-300 text-xs sm:text-sm">
              <p className="font-semibold text-white">{COMPANY_PROFILE.contact.company}</p>
              <p>{COMPANY_PROFILE.contact.address.line1}</p>
              <p>{COMPANY_PROFILE.contact.address.city}, {COMPANY_PROFILE.contact.address.postcode}</p>
              <p className="pt-2 text-white font-bold">
                Office: <a href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`} className="text-blue-400 hover:underline">{COMPANY_PROFILE.contact.office}</a>
              </p>
              <p className="text-white font-bold">
                Mobile: <a href={`tel:${COMPANY_PROFILE.contact.mobile.replace(/\s+/g, '')}`} className="text-blue-400 hover:underline">{COMPANY_PROFILE.contact.mobile}</a>
              </p>
              <p className="text-blue-400 font-semibold pt-1">
                Email: <a href={`mailto:${COMPANY_PROFILE.contact.primaryEmail}`} className="hover:underline">{COMPANY_PROFILE.contact.primaryEmail}</a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar with Privacy, Cookies, Copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ZNB Construction Ltd. All rights reserved. Registered in England & Wales.</p>
          <div className="flex items-center gap-6">
            <a href={COMPANY_PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-white font-medium">
              LinkedIn
            </a>
            <button onClick={() => navigateTo('health-safety', '/health-and-safety')} className="hover:text-white cursor-pointer font-medium">
              HSE Compliance
            </button>
            <button onClick={() => navigateTo('privacy-policy', '/privacy-policy')} className="hover:text-white cursor-pointer font-medium">
              Privacy Policy
            </button>
            <button onClick={() => navigateTo('cookie-policy', '/cookie-policy')} className="hover:text-white cursor-pointer font-medium">
              Cookie Policy
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
