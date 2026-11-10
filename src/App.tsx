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
  SECTORS_DATA,
  DELIVERY_METHODOLOGY,
  SAFETY_QUALITY_COMMITMENTS,
  type ServiceItem,
  type CaseStudy
} from './data/siteData';
import { ConcreteGridBackground } from './components/ConcreteGridBackground';
import { ConcreteVolumeCalculator } from './components/ConcreteVolumeCalculator';
import { LuxuryProjectGallery } from './components/LuxuryProjectGallery';
import { CinematicVideoScroll } from './components/CinematicVideoScroll';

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

          {/* Desktop Navigation Links - ALWAYS IN THE NAVBAR on all desktop/laptop viewports (lg: >=1024px) */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-4 2xl:gap-5 text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 whitespace-nowrap shrink-0">
            <button 
              onClick={() => navigateTo('home', '/')} 
              className={`hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute === 'home' ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => navigateTo('about', '/about')} 
              className={`hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute === 'about' ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
            >
              About Us
            </button>
            <button 
              onClick={() => navigateTo('team', '/team')} 
              className={`hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute === 'team' ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
            >
              Our Team
            </button>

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
              Projects & Case Studies
            </button>
            <button 
              onClick={() => navigateTo('health-safety', '/health-and-safety')} 
              className={`hover:text-[#29295d] transition py-1 cursor-pointer ${currentRoute === 'health-safety' ? 'text-[#29295d] border-b-2 border-[#29295d]' : ''}`}
            >
              Health & Safety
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
              className="btn-primary text-[11px] xl:text-xs uppercase tracking-wider py-2 xl:py-2.5 px-2.5 sm:px-3.5 xl:px-4 font-bold shadow-xs whitespace-nowrap cursor-pointer"
            >
              Request a Quote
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
            <button onClick={() => navigateTo('team', '/team')} className="text-left py-2 border-b border-slate-100">Our Team</button>
            <div>
              <button 
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)} 
                className="w-full text-left py-2 flex items-center justify-between border-b border-slate-100"
              >
                <span>Services (All 8 Categories)</span>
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
            <button onClick={() => navigateTo('projects', '/projects')} className="text-left py-2 border-b border-slate-100">Projects & Case Studies</button>
            <button onClick={() => navigateTo('health-safety', '/health-and-safety')} className="text-left py-2 border-b border-slate-100">Health & Safety</button>
            <button onClick={() => navigateTo('careers', '/careers')} className="text-left py-2 border-b border-slate-100">Careers</button>
            <button onClick={() => navigateTo('contact', '/contact')} className="text-left py-2 border-b border-slate-100">Contact Us</button>
            <div className="pt-2 flex flex-col gap-3">
              <button onClick={() => navigateTo('contact', '/contact')} className="btn-primary w-full py-3">Request a Quote</button>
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
        {currentRoute === 'home' && (
          <div>
            {/* Cinematic High-Quality Scroll Video Animation Sequence */}
            <CinematicVideoScroll 
              totalFrames={210} 
              onExploreClick={() => navigateTo('projects', '/projects')} 
            />

            {/* Exact Client Headline Hero Section */}
            <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-100 py-24 sm:py-32">
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ 
                  backgroundImage: `url('/assets/page_1_asset_3.jpg')`,
                  filter: 'brightness(0.95) contrast(1.02)', 
                  opacity: 0.10
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent z-10" />

              <div className="max-w-5xl mx-auto flex flex-col items-center text-center px-4 sm:px-6 lg:px-8 relative z-20">
                <div className="badge-amber mb-6">
                  <ShieldCheck className="w-4 h-4 text-[#29295d]" />
                  <span>Established in Manchester 2013 • Nationwide Delivery</span>
                </div>
                
                {/* EXACT CLIENT HEADING REQUIREMENT */}
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 mb-6 leading-[1.12] sm:leading-[1.08] max-w-4xl uppercase px-2">
                  SPECIALIST CONCRETE & <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#29295d] via-[#3b82f6] to-[#1e1e4a]">
                    SLIPFORM CONTRACTORS
                  </span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-10 max-w-2xl font-normal leading-relaxed">
                  Delivering full slipform packages, reinforced concrete works, and specialist concrete placing and finishing with micron-level tolerance for Tier-1 contractors across the UK.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 w-full max-w-md mb-14">
                  <button 
                    onClick={() => navigateTo('contact', '/contact')}
                    className="btn-primary w-full sm:w-auto py-3.5 px-8 font-bold"
                  >
                    Request a Quote <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                  <button 
                    onClick={() => navigateTo('projects', '/projects')}
                    className="btn-secondary w-full sm:w-auto py-3.5 px-7"
                  >
                    View Completed Works
                  </button>
                </div>

                {/* Metric Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 w-full max-w-4xl text-left pt-8 border-t border-slate-200">
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-slate-950 font-mono-tech">2013</span>
                    <div className="mt-2">
                      <span className="text-xs uppercase text-slate-800 font-bold tracking-wide block">Established</span>
                      <span className="text-[11px] text-slate-500">Manchester & UK-Wide</span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-slate-950 font-mono-tech">50 Floors</span>
                    <div className="mt-2">
                      <span className="text-xs uppercase text-slate-800 font-bold tracking-wide block">Full Slipform</span>
                      <span className="text-[11px] text-slate-500">Croydon & UK Cores</span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-slate-950 font-mono-tech">36,000 m³</span>
                    <div className="mt-2">
                      <span className="text-xs uppercase text-slate-800 font-bold tracking-wide block">MECD Concrete</span>
                      <span className="text-[11px] text-slate-500">4,500t rebar fixed</span>
                    </div>
                  </div>
                  <a 
                    href={COMPANY_PROFILE.accreditations.chasCertPath} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between hover:border-[#2563eb] hover:shadow-md transition group cursor-pointer text-left"
                    title="Click to view verified CHAS SSIP Certificate"
                  >
                    <div className="flex items-center justify-between">
                      <span className="block text-2xl sm:text-3xl font-extrabold text-slate-950 font-mono-tech">100% CSCS</span>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#2563eb] transition" />
                    </div>
                    <div className="mt-2">
                      <span className="text-xs uppercase text-slate-800 font-bold tracking-wide block group-hover:text-[#2563eb] transition">CHAS SSIP (2027)</span>
                      <span className="text-[11px] text-slate-500">Verified Contractor [CDM]</span>
                    </div>
                  </a>
                </div>
              </div>
            </section>

            {/* Refined Concise Value Proposition */}
            <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <div className="lg:col-span-7">
                  <div className="badge-amber mb-4">Core Specialist Capabilities</div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-6 leading-tight">
                    Full Slipform Packages & Structural Reinforced Concrete
                  </h2>
                  <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                    <p className="font-medium text-slate-900 text-base sm:text-lg">
                      ZNB Construction Ltd operates as a principal specialist contractor undertaking turnkey slipform packages and complete reinforced concrete frames for high-rise residential towers, commercial cores, and institutional infrastructure throughout the UK.
                    </p>
                    <p>
                      We coordinate the entire operation with our in-house site leadership: from hydraulic slipform rig assembly, reinforcement fixing, and continuous 24-hour concrete placement to precision laser alignment and controlled crane dismantling.
                    </p>
                    <p>
                      Our dedicated teams also provide specialist concrete placing and finishing, operating ride-on power floats and textured finishes, supported by rapid-deployment emergency teams.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-200">
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <CheckCircle2 className="w-5 h-5 text-[#29295d] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm text-slate-950">Turnkey Core Delivery</h4>
                        <p className="text-xs text-slate-600 mt-0.5">Rig build, steel, pour, laser plumb & dismantle</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <CheckCircle2 className="w-5 h-5 text-[#29295d] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm text-slate-950">First-Time Precision</h4>
                        <p className="text-xs text-slate-600 mt-0.5">Eliminating costly post-pour remedial delays</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl relative">
                    <img 
                      src="/assets/slipform-cores-watkin-jones.jpg" 
                      alt="ZNB Slipform Rig in Progress" 
                      className="w-full h-80 sm:h-96 md:h-[420px] object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 4 Key Featured Services (With Clear Link to Complete Services Page) */}
            <section className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
                  <div>
                    <div className="badge-amber mb-3">Key Services</div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950">
                      Featured Specialist Capabilities
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2">
                      Highlighting our core high-demand structural and vertical concrete packages.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigateTo('services', '/services')} 
                    className="btn-primary self-start md:self-auto text-xs py-3 px-6"
                  >
                    View All 8 Service Categories <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SERVICES_DATA.slice(0, 4).map((srv) => (
                    <div 
                      key={srv.id} 
                      className="card-clean bg-white flex flex-col justify-between group cursor-pointer"
                      onClick={() => openService(srv.slug)}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={srv.heroImage} 
                          alt={srv.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
                        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur p-2.5 rounded-xl border border-slate-200 shadow-sm">
                          {getServiceIcon(srv.iconName)}
                        </div>
                        {srv.id === 'full-slipform-packages' && (
                          <div className="absolute top-3 right-3 bg-[#2563eb] text-white text-[10px] font-mono-tech font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm">
                            Principal Package
                          </div>
                        )}
                      </div>

                      <div className="p-5 flex-grow flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-slate-950 group-hover:text-[#29295d] transition mb-2">
                            {srv.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                            {srv.shortDescription}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-[#29295d]">
                          <span>Explore Package</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 text-center">
                  <button 
                    onClick={() => navigateTo('services', '/services')}
                    className="btn-secondary text-xs py-3 px-8 font-semibold shadow-xs"
                  >
                    Explore Complete 8 Service Offerings (Including Concrete Placing, Groundworks, Repairs & Labour) →
                  </button>
                </div>
              </div>
            </section>

            {/* 3 Strongest Completed Projects with Genuine Photography */}
            <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
                  <div>
                    <div className="badge-amber mb-3">Proven Track Record</div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950">
                      Featured Completed Projects
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2">
                      Verified delivered schemes photographed on site with client attributions.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigateTo('projects', '/projects')} 
                    className="btn-secondary self-start md:self-auto text-xs py-3 px-6"
                  >
                    View All Case Studies ({PROJECTS_DATA.length}) <ArrowRight className="w-3.5 h-3.5 text-[#29295d]" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {PROJECTS_DATA.slice(0, 3).map((proj) => (
                    <div 
                      key={proj.id} 
                      className="card-clean bg-white overflow-hidden group cursor-pointer flex flex-col justify-between"
                      onClick={() => openProject(proj.id)}
                    >
                      <div className="relative h-60 overflow-hidden">
                        <img 
                          src={proj.heroImage} 
                          alt={proj.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-slate-900 text-xs font-bold px-2.5 py-1 rounded-md border border-slate-200 shadow-xs">
                          {proj.location}
                        </span>
                        <span className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-md shadow-xs bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {proj.status}
                        </span>
                      </div>

                      <div className="p-6 flex-grow flex flex-col justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#29295d] transition mb-2">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-slate-600 line-clamp-3 mb-6">
                            {proj.summary}
                          </p>

                          <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
                            {proj.technicalMetrics.slice(0, 2).map((m, i) => (
                              <div key={i}>
                                <span className="block text-[10px] uppercase font-bold text-slate-500">{m.label}</span>
                                <span className="text-xs font-extrabold text-[#29295d] font-mono-tech">{m.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-[#29295d]">
                          <span>Read Case Study</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Contractor Logos */}
            <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <span className="text-xs sm:text-sm uppercase tracking-widest text-slate-600 font-extrabold mb-8 block">
                  Trusted Partner to Major UK Tier-1 Main Contractors & Engineering Groups
                </span>
                <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
                  {CLIENT_LOGOS.map((client, idx) => (
                    <div 
                      key={idx} 
                      className="h-24 w-52 flex items-center justify-center p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#2563eb] hover:shadow-lg transition-all duration-200"
                      title={client.name}
                    >
                      <img 
                        src={client.image} 
                        alt={client.name} 
                        className="max-h-full max-w-full object-contain transition-transform duration-200 hover:scale-105" 
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Core Sectors & Market Experience (HG & GRAHAM Benchmark) */}
            <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
                  <div>
                    <div className="badge-amber mb-3">Sector Expertise</div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 uppercase tracking-tight">
                      Sectors We Transform
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                      Specialist reinforced concrete, full slipform packages, and high-tolerance placing across four core market sectors.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigateTo('projects', '/projects')} 
                    className="btn-secondary self-start md:self-auto text-xs py-3 px-6 cursor-pointer"
                  >
                    Explore Sector Portfolios <ArrowRight className="w-3.5 h-3.5 text-[#29295d]" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {SECTORS_DATA.map((sector) => (
                    <div 
                      key={sector.id} 
                      className="card-clean bg-white border border-slate-200 overflow-hidden flex flex-col justify-between group hover:border-[#2563eb] transition-all duration-300"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={sector.image} 
                          alt={sector.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <span className="text-[11px] font-mono-tech uppercase font-bold text-blue-300 block mb-1">
                            {sector.subtitle}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                            {sector.title}
                          </h3>
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                          {sector.description}
                        </p>

                        <div className="space-y-4 pt-4 border-t border-slate-100">
                          <div>
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2">
                              Notable Scheme Deliveries
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {sector.keyProjects.map((p, idx) => (
                                <span 
                                  key={idx} 
                                  className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200"
                                >
                                  {p}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 bg-slate-50 p-3 rounded-xl">
                            {sector.metrics.map((m, idx) => (
                              <div key={idx}>
                                <span className="block text-[10px] uppercase font-bold text-slate-400">{m.label}</span>
                                <span className="text-sm font-extrabold text-[#29295d] font-mono-tech">{m.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Construction Delivery Methodology (OBR Group Technical Formula Benchmark) */}
            <section className="py-20 sm:py-24 bg-white border-b border-slate-200 relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <div className="badge-amber mb-3">
                    Engineered Execution
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 uppercase tracking-tight mb-4">
                    The Turnkey Delivery Formula
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    A rigorous 3-stage methodology refined across high-rise cores, transfer structures, and 24-hour continuous concrete pours throughout the UK.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {DELIVERY_METHODOLOGY.map((pillar) => (
                    <div 
                      key={pillar.number} 
                      className="p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-[#2563eb] hover:shadow-xl transition-all duration-300"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span className="text-5xl font-extrabold font-mono-tech text-[#29295d]">
                            {pillar.number}
                          </span>
                          <span className="text-xs font-mono-tech uppercase font-bold px-2.5 py-1 rounded bg-blue-100 text-[#1e1e4a] border border-blue-200">
                            Stage {pillar.number}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 mb-2">{pillar.title}</h3>
                        <span className="text-xs font-mono-tech font-bold text-[#2563eb] block mb-4 uppercase tracking-wider">{pillar.subtitle}</span>
                        <p className="text-sm text-slate-700 leading-relaxed mb-6 font-medium">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-slate-200 space-y-2.5">
                        {pillar.points.map((pt, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 font-semibold">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Quality, Safety & Accreditation Benchmarks */}
            <section className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
                  <div>
                    <div className="badge-amber mb-3">Accreditation & Quality</div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 uppercase tracking-tight">
                      Safety & Operational Commitments
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                      Verified standards underpinning all site operations, protecting personnel and guaranteeing programme certainty.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigateTo('health-safety', '/health-and-safety')} 
                    className="btn-primary self-start md:self-auto text-xs py-3 px-6 cursor-pointer"
                  >
                    View H&S & Accreditations <ShieldCheck className="w-4 h-4 ml-1" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SAFETY_QUALITY_COMMITMENTS.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="card-clean bg-white p-7 border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] font-mono-tech uppercase font-bold px-2 py-0.5 rounded bg-blue-50 text-[#1e1e4a] border border-blue-200">
                            {item.tag}
                          </span>
                          <span className="text-2xl font-extrabold text-[#29295d] font-mono-tech">
                            {item.stat}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-slate-950 text-base mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                          {item.description}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                        <span>Metric</span>
                        <span className="text-slate-900 font-bold">{item.statLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <div className="badge-amber mb-3">Verified Client Feedback</div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-4">
                    What Our Main Contractor Partners Say
                  </h2>
                  <p className="text-sm text-slate-600">
                    Direct verified feedback from commercial tenders, project managers, and contractor directors.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {TESTIMONIALS_DATA.map((t) => (
                    <div key={t.id} className="card-clean bg-white p-7 flex flex-col justify-between">
                      <p className="text-sm text-slate-600 italic mb-6 leading-relaxed">
                        "{t.quote}"
                      </p>
                      <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-slate-950 text-sm">{t.author}</h4>
                          <span className="text-xs text-[#29295d] font-medium">{t.title} — {t.company}</span>
                        </div>
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                          {t.source === 'brochure' ? 'Brochure' : 'Website'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Concrete Estimator */}
            <section className="py-20 bg-slate-50 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ConcreteVolumeCalculator onApplyToQuote={handleCalculatorTransfer} />
              </div>
            </section>

            {/* Bottom Call to Action Bar */}
            <section className="py-20 sm:py-24 bg-gradient-to-br from-[#1e1e4a] via-[#29295d] to-[#0f172a] text-white border-b border-slate-900 shadow-2xl">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
                <div className="max-w-2xl">
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-blue-300 font-bold block mb-2">
                    Nationwide Tender Enquiries & Plant Mobilisation
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
                    Need a Quote or Have an Urgent Concrete Requirement?
                  </h3>
                  <p className="text-base text-slate-200 font-normal leading-relaxed">
                    Contact our Manchester estimating team today for Full Slipform Packages, Reinforced Concrete Frames, or rapid emergency assistance.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 shrink-0">
                  <button onClick={() => navigateTo('contact', '/contact')} className="btn-amber py-4 px-8 text-sm font-bold shadow-xl cursor-pointer">
                    Submit Project Drawings
                  </button>
                  <a href={`tel:${COMPANY_PROFILE.contact.office}`} className="btn-secondary py-4 px-7 text-sm font-bold shadow-xl flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#29295d]" /> {COMPANY_PROFILE.contact.office}
                  </a>
                  <a 
                    href={COMPANY_PROFILE.contact.linkedin} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 bg-[#0a66c2] hover:bg-[#084e96] text-white py-4 px-6 text-sm font-bold rounded-xl shadow-xl transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    <span>LinkedIn Profile</span>
                  </a>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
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
                            {em.flagNote && (
                              <span className="block text-[10px] text-amber-700 bg-amber-50 p-1.5 rounded mt-0.5 border border-amber-200">
                                ⚠ {em.flagNote}
                              </span>
                            )}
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
