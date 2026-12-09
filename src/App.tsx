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
  AlertCircle,
  Gauge,
  Handshake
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
  type CaseStudy,
  type TeamMember
} from './data/siteData';
import { ConcreteGridBackground } from './components/ConcreteGridBackground';
import { ConcreteVolumeCalculator } from './components/ConcreteVolumeCalculator';
import { LuxuryProjectGallery } from './components/LuxuryProjectGallery';
import { HomeProjectsShowcase } from './components/HomeProjectsShowcase';
import { HeroProjectCardStack } from './components/HeroProjectCardStack';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SmoothScrollProvider,
  ScrollProgressIndicator,
  ArchitecturalPreloader,
  MaskedTextReveal,
  ArchitecturalDivider,
  MagneticCursor,
  ARCHITECTURAL_EASE,
} from './components/ArchitecturalMotion';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(null);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [selectedTeamMember, setSelectedTeamMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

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
      case 'Building2': return <Building2 className="w-6 h-6 text-[#B45309]" />;
      case 'Layers': return <Layers className="w-6 h-6 text-[#B45309]" />;
      case 'Grid': return <Grid className="w-6 h-6 text-[#B45309]" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-[#B45309]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#B45309]" />;
      case 'HardHat': return <HardHat className="w-6 h-6 text-[#B45309]" />;
      case 'AlertTriangle': return <AlertTriangle className="w-6 h-6 text-[#B45309]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#B45309]" />;
      default: return <Building2 className="w-6 h-6 text-[#B45309]" />;
    }
  };

  return (
    <SmoothScrollProvider>
      <ScrollProgressIndicator />
      <ArchitecturalPreloader />
      <MagneticCursor />
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[250] bg-[#18181B]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close full-screen image"
              className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-[#FAF7F2] text-[#18181B] hover:bg-[#B45309] hover:text-white flex items-center justify-center shadow-xl transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
              src={lightboxImage}
              alt="Full-screen project photograph"
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-xl shadow-2xl border border-[#E5DEC9]/20 cursor-default"
            />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#3F3F46] selection:bg-[#B45309] selection:text-white relative overflow-x-clip">
      {/* Dynamic Animated Canvas Grid Background */}
      <ConcreteGridBackground />

      {/* Main Clean Sticky Navigation */}
      <nav aria-label="Main Navigation" className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DEC9] transition-all duration-200 shadow-sm">
        <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-4 sm:gap-6">
          {/* Logo brand mark: ZNB logo enlarged + prominent bold branding */}
          <button 
            onClick={() => navigateTo('home', '/')} 
            className="flex items-center gap-3 sm:gap-4 cursor-pointer group shrink-0 text-left focus:outline-none border-none bg-transparent p-0"
          >
            <img 
              src="/assets/znb-logo.jpg" 
              alt="ZNB Construction Ltd Logo" 
              className="h-12 sm:h-14 md:h-16 w-auto rounded-lg border-2 border-[#18181B] shadow-md group-hover:scale-105 transition-transform bg-white object-contain" 
            />
            <div className="flex flex-col justify-center">
              <span className="font-black text-[#18181B] text-sm sm:text-base md:text-lg lg:text-xl tracking-tight uppercase leading-none whitespace-nowrap">
                ZNB CONSTRUCTION LTD
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-[13px] font-bold text-[#18181B] whitespace-nowrap shrink-0">
            <button 
              onClick={() => navigateTo('home', '/')} 
              className={`hover:text-[#B45309] transition py-1 cursor-pointer ${currentRoute === 'home' ? 'text-[#B45309] border-b-2 border-[#B45309]' : ''}`}
            >
              Home
            </button>
            {/* About Dropdown */}
            <div className="relative group py-2">
              <button 
                onClick={() => navigateTo('about', '/about')} 
                className={`flex items-center gap-1 hover:text-[#B45309] transition py-1 cursor-pointer ${currentRoute === 'about' || currentRoute === 'team' ? 'text-[#B45309] border-b-2 border-[#B45309]' : ''}`}
              >
                <span>About</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#645E55] group-hover:rotate-180 transition-transform duration-200" />
              </button>
              {/* Invisible bridge to prevent mouse leaving hover area */}
              <div className="absolute top-full left-0 pt-1 hidden group-hover:block z-50">
                <div className="w-52 bg-[#FFFFFF] rounded-xl shadow-[0_8px_24px_rgba(28,25,23,0.08)] border border-[#E5DEC9] p-2 flex flex-col gap-1">
                  <button
                    onClick={() => navigateTo('about', '/about')}
                    className="text-left text-xs py-2 px-3 rounded-lg text-[#18181B] hover:bg-[#F2ECE1] hover:text-[#B45309] transition cursor-pointer font-medium"
                  >
                    Company Overview
                  </button>
                  <button
                    onClick={() => navigateTo('team', '/team')}
                    className="text-left text-xs py-2 px-3 rounded-lg text-[#18181B] hover:bg-[#F2ECE1] hover:text-[#B45309] transition cursor-pointer font-medium"
                  >
                    Our Management Team
                  </button>
                </div>
              </div>
            </div>

            {/* Services Dropdown */}
            <div className="relative group py-2">
              <button 
                onClick={() => navigateTo('services', '/services')}
                className={`flex items-center gap-1 hover:text-[#B45309] transition py-1 cursor-pointer ${currentRoute.startsWith('service') ? 'text-[#B45309] border-b-2 border-[#B45309]' : ''}`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#645E55] group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {/* Invisible bridge to prevent mouse leaving hover area */}
              <div className="absolute top-full left-0 pt-1 hidden group-hover:block z-50">
                <div className="w-72 bg-[#FFFFFF] rounded-xl shadow-[0_8px_24px_rgba(28,25,23,0.08)] border border-[#E5DEC9] p-2 flex flex-col gap-1">
                  {SERVICES_DATA.map(s => (
                    <button
                      key={s.id}
                      onClick={() => openService(s.slug)}
                      className="text-left text-xs py-2 px-3 rounded-lg text-[#18181B] hover:bg-[#F2ECE1] hover:text-[#B45309] transition flex items-center justify-between cursor-pointer font-medium"
                    >
                      <span>{s.title}</span>
                      {s.id === 'full-slipform-packages' && (
                        <span className="text-[9px] bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] px-1.5 py-0.5 rounded font-mono-tech font-bold uppercase">
                          Principal
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => navigateTo('projects', '/projects')} 
              className={`hover:text-[#B45309] transition py-1 cursor-pointer ${currentRoute.startsWith('project') ? 'text-[#B45309] border-b-2 border-[#B45309]' : ''}`}
            >
              Projects
            </button>
            <button 
              onClick={() => navigateTo('careers', '/careers')} 
              className={`hover:text-[#B45309] transition py-1 cursor-pointer ${currentRoute === 'careers' ? 'text-[#B45309] border-b-2 border-[#B45309]' : ''}`}
            >
              Careers
            </button>
            <button 
              onClick={() => navigateTo('contact', '/contact')} 
              className={`hover:text-[#B45309] transition py-1 cursor-pointer ${currentRoute === 'contact' ? 'text-[#B45309] border-b-2 border-[#B45309]' : ''}`}
            >
              Contact
            </button>
          </div>

          {/* Action CTAs (Desktop) */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => navigateTo('contact', '/contact')}
              className="hidden sm:inline-flex items-center justify-center bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold uppercase tracking-wider py-2.5 px-5 rounded-lg transition-all shadow-md cursor-pointer whitespace-nowrap"
            >
              SEND US YOUR ENQUIRY
            </button>
            <a 
              href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`}
              className="hidden md:flex text-xs font-bold py-2.5 px-3 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] hover:bg-[#F2ECE1] text-[#18181B] transition-all whitespace-nowrap items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#B45309]" />
              <span className="font-mono-tech">{COMPANY_PROFILE.contact.office}</span>
            </a>

            {/* Mobile / Tablet Menu Button with bright blue text label matching reference */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="lg:hidden flex items-center gap-1.5 px-3 py-2 text-[#18181B] hover:text-[#B45309] rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] transition-colors cursor-pointer text-xs font-mono-tech font-bold uppercase tracking-wider"
              aria-label="Toggle navigation"
            >
              <span>Menu</span>
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet menu drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5DEC9] px-6 py-6 flex flex-col gap-4 text-base font-semibold shadow-2xl bg-[#FAF7F2] text-[#18181B]">
            <button onClick={() => navigateTo('home', '/')} className="text-left py-2 border-b border-[#E5DEC9] text-[#18181B] font-bold">Home</button>
            <button onClick={() => navigateTo('about', '/about')} className="text-left py-2 border-b border-[#E5DEC9]">About Us</button>
            <button onClick={() => navigateTo('team', '/team')} className="text-left py-2 pl-4 text-sm text-[#645E55] border-b border-[#E5DEC9]">↳ Our Management Team</button>
            <div>
              <button 
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)} 
                className="w-full text-left py-2 flex items-center justify-between border-b border-[#E5DEC9]"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesDropdownOpen && (
                <div className="pl-4 py-2 flex flex-col gap-2 text-sm text-[#645E55]">
                  {SERVICES_DATA.map(s => (
                    <button key={s.id} onClick={() => openService(s.slug)} className="text-left py-1 hover:text-[#B45309]">
                      • {s.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => navigateTo('projects', '/projects')} className="text-left py-2 border-b border-[#E5DEC9]">Projects</button>
            <button onClick={() => navigateTo('careers', '/careers')} className="text-left py-2 border-b border-[#E5DEC9]">Careers</button>
            <button onClick={() => navigateTo('contact', '/contact')} className="text-left py-2 border-b border-[#E5DEC9]">Contact</button>
            <div className="pt-3 flex flex-col gap-3">
              <button 
                onClick={() => navigateTo('contact', '/contact')} 
                className="w-full py-3.5 bg-[#B45309] hover:bg-[#92400E] text-white font-bold rounded-lg text-xs uppercase tracking-wider shadow-lg"
              >
                SEND US YOUR ENQUIRY
              </button>
              <button 
                onClick={() => navigateTo('projects', '/projects')} 
                className="w-full py-3.5 bg-[#FFFFFF] border border-[#18181B] text-[#18181B] font-bold rounded-lg text-xs uppercase tracking-wider"
              >
                EXPLORE OUR PROJECTS
              </button>
              <a 
                href={`tel:${COMPANY_PROFILE.contact.office}`} 
                className="w-full py-3 border border-[#E5DEC9] bg-[#FFFFFF] text-[#18181B] rounded-lg flex items-center justify-center gap-2 text-xs font-mono-tech"
              >
                <Phone className="w-4 h-4 text-[#B45309]" /> Call {COMPANY_PROFILE.contact.office}
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Main Dynamic View Content with Architectural Route Transition */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentRoute}-${selectedProjectSlug || ''}-${selectedServiceSlug || ''}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
          >
        {/* VIEW: HOME — REDESIGNED ARCHITECTURAL & INDUSTRIAL CONCEPT */}
        {currentRoute === 'home' && (
          <div className="bg-[#FAF7F2] text-[#18181B]">
            {/* 1. EXACT HERO STRUCTURE (DESKTOP: TWO-COLUMN 60/40 COMPOSITION | MOBILE: ORDERED STREAM) */}
            
            {/* DESKTOP HERO (lg: and above) */}
            <section className="hidden lg:block relative min-h-[82vh] xl:min-h-[86vh] border-b border-[#E5DEC9] bg-[#FAF7F2] overflow-hidden">
              <div className="w-full h-full min-h-[82vh] xl:min-h-[86vh] flex">
                {/* Left side — approximately 60% width: Interactive Project Cards Stack & Real Site Photography */}
                <div className="relative w-[58%] xl:w-[60%] 2xl:w-[62%] h-auto min-h-[82vh] xl:min-h-[86vh] overflow-hidden bg-[#F2ECE1] flex flex-col justify-end">
                  <HeroProjectCardStack onSelectProject={openProject} />
                </div>

                {/* Right side — approximately 40% width on solid charcoal/near-black background */}
                <div className="w-[42%] xl:w-[40%] 2xl:w-[38%] bg-[#FAF7F2] border-l border-[#E5DEC9] flex flex-col justify-center px-10 xl:px-14 2xl:px-16 py-16 xl:py-20 z-20">
                  <div className="max-w-xl">
                    {/* Eyebrow */}
                    <MaskedTextReveal delay={0.05}>
                      <span className="text-[#B45309] font-mono-tech text-xs xl:text-sm uppercase tracking-widest font-bold block mb-4">
                        SLIPFORM & REINFORCED CONCRETE SPECIALISTS
                      </span>
                    </MaskedTextReveal>

                    {/* Main headline: Confident, architectural, minimal */}
                    <MaskedTextReveal delay={0.14} as="h1" className="text-4xl xl:text-5xl 2xl:text-6xl font-extrabold text-[#18181B] tracking-tight leading-[1.08] mb-6 uppercase">
                      From the core up.
                    </MaskedTextReveal>

                    <ArchitecturalDivider className="mb-6" />

                    {/* Supporting description */}
                    <MaskedTextReveal delay={0.22}>
                      <p className="text-[#3F3F46] text-sm xl:text-base 2xl:text-lg leading-relaxed mb-10 font-normal">
                        Full slipform packages, reinforced concrete works, and concrete placing and finishing across the UK.
                      </p>
                    </MaskedTextReveal>

                    {/* Vertically arranged action CTAs matching reference */}
                    <div className="flex flex-col gap-4 w-full max-w-md">
                      {/* Primary CTA */}
                      <button 
                        onClick={() => navigateTo('contact', '/contact')}
                        className="w-full bg-[#18181B] hover:bg-[#B45309] text-white font-bold py-4 px-8 rounded-lg shadow-xl hover:shadow-[rgba(180,83,9,0.2)] transition-all duration-200 flex items-center justify-between uppercase tracking-wider text-xs xl:text-sm cursor-pointer"
                      >
                        <span>SEND US YOUR ENQUIRY</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      {/* Secondary CTA */}
                      <button 
                        onClick={() => navigateTo('projects', '/projects')}
                        className="w-full bg-[#FFFFFF] hover:bg-[#FAF7F2] text-[#18181B] hover:text-[#B45309] font-bold py-4 px-8 rounded-lg border-2 border-[#18181B] hover:border-[#B45309] shadow-sm transition-all duration-200 flex items-center justify-between uppercase tracking-wider text-xs xl:text-sm cursor-pointer"
                      >
                        <span>EXPLORE OUR PROJECTS</span>
                        <ArrowRight className="w-4 h-4 text-[#645E55]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* MOBILE & TABLET HERO (< lg: viewport, strictly ordered per design reference with Interactive Project Card Stack) */}
            <section className="lg:hidden bg-[#FAF7F2] border-b border-[#E5DEC9] pt-8 pb-12 px-4 sm:px-6">
              <div className="max-w-xl md:max-w-3xl mx-auto flex flex-col">
                {/* 1. Small blue eyebrow text */}
                <span className="text-[#B45309] font-mono-tech text-[11px] sm:text-xs uppercase tracking-widest font-bold mb-3 block">
                  SLIPFORM & REINFORCED CONCRETE SPECIALISTS
                </span>

                {/* 2. Main headline */}
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-tight mb-4 uppercase">
                  From the core up.
                </h1>

                {/* 3. Supporting description */}
                <p className="text-[#3F3F46] text-sm sm:text-base leading-relaxed mb-7 font-normal">
                  Full slipform packages, reinforced concrete works, and concrete placing and finishing across the UK.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 w-full mb-8">
                  {/* 4. Full-width primary CTA */}
                <button 
                  onClick={() => navigateTo('contact', '/contact')}
                  className="w-full sm:flex-1 bg-[#18181B] hover:bg-[#B45309] text-white font-bold py-3.5 sm:py-4 px-6 rounded-lg shadow-xl transition-all duration-200 flex items-center justify-center gap-2 uppercase tracking-wider text-xs sm:text-sm cursor-pointer"
                >
                  <span>SEND US YOUR ENQUIRY</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* 5. Full-width secondary CTA */}
                <button 
                  onClick={() => navigateTo('projects', '/projects')}
                  className="w-full sm:flex-1 bg-[#FFFFFF] hover:bg-[#FAF7F2] text-[#18181B] hover:text-[#B45309] font-bold py-3.5 sm:py-4 px-6 rounded-lg border-2 border-[#18181B] hover:border-[#B45309] shadow-sm transition-all duration-200 flex items-center justify-center gap-2 uppercase tracking-wider text-xs sm:text-sm cursor-pointer"
                >
                  <span>EXPLORE OUR PROJECTS</span>
                  <ArrowRight className="w-4 h-4 text-[#645E55]" />
                </button>
                </div>

                {/* 6. Interactive Project Cards Stack for Mobile */}
                <div className="rounded-xl overflow-hidden border border-[#E5DEC9] shadow-md bg-[#FAF7F2]">
                  <HeroProjectCardStack onSelectProject={openProject} />
                </div>
              </div>
            </section>


            {/* 2. COMPACT CREDIBILITY STRIP */}
            <section className="py-8 sm:py-10 bg-[#F2ECE1] border-b border-[#E5DEC9]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6">
                  {/* Top Row: Heritage Badge & Partners Heading */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E2D9C8] shadow-xs w-fit">
                      <span className="font-mono-tech font-extrabold text-[#B45309] text-base">2013</span>
                      <div>
                        <span className="block text-xs font-bold text-[#18181B] uppercase tracking-wider">Established Heritage</span>
                        <span className="block text-[10px] text-[#645E55] font-mono-tech">13+ Years Delivering UK Schemes</span>
                      </div>
                    </div>

                    <span className="text-xs font-mono-tech uppercase tracking-widest text-[#645E55] font-bold">
                      Tier-1 Contractor Partners
                    </span>
                  </div>

                  {/* Verified Client Logo Grid — Large & Fully Visible */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 w-full">
                    {CLIENT_LOGOS.map((client, idx) => (
                      <div 
                        key={idx}
                        className="h-16 sm:h-20 px-4 bg-[#FFFFFF] rounded-xl border border-[#E2D9C8] hover:border-[#B45309] flex items-center justify-center shadow-sm transition-all hover:-translate-y-0.5"
                        title={client.name}
                      >
                        <img 
                          src={client.image} 
                          alt={client.name} 
                          className="h-9 sm:h-11 max-w-full w-auto object-contain opacity-95 hover:opacity-100 transition-opacity filter contrast-125"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 3. MAIN SERVICES SECTION (STRONG VISUAL HIERARCHY FOR 3 LEADING SERVICES) */}
            <section className="py-20 sm:py-28 bg-[#FAF7F2] border-b border-[#E5DEC9]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mb-14">
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-[#B45309] font-bold block mb-2">
                    Core Capabilities
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] uppercase tracking-tight">
                    Specialist Concrete Services
                  </h2>
                  <p className="text-[#645E55] text-base sm:text-lg mt-3">
                    Full-package concrete contracting delivered by seasoned site teams and dedicated supervisory leadership across the UK.
                  </p>
                </div>

                {/* 3 Primary Services: Full Slipform Packages, Reinforced Concrete Works, Concrete Placing & Finishing */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-14">
                  {/* 1. FULL SLIPFORM PACKAGES */}
                  <div 
                    onClick={() => openService('full-slipform-packages')}
                    className="group bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-[0_4px_20px_rgba(28,25,23,0.06)]"
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src="/assets/page_1_asset_3.jpg" 
                          alt="Full Slipform Packages" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                        <span className="absolute top-4 left-4 bg-[#B45309] text-white text-[11px] font-mono-tech uppercase font-bold px-3 py-1 rounded">
                          Principal Specialist Package
                        </span>
                      </div>
                      <div className="p-7">
                        <h3 className="text-2xl font-extrabold text-[#18181B] uppercase group-hover:text-[#B45309] transition mb-3">
                          Full Slipform Packages
                        </h3>
                        <p className="text-[#3F3F46] text-sm leading-relaxed mb-6">
                          Complete turnkey slipform packages for high-rise vertical cores and towers: hydraulic rig assembly, reinforcement fixing, continuous concrete placing, laser plumb monitoring and dismantling.
                        </p>
                        <ul className="space-y-2 text-xs text-[#3F3F46] font-mono-tech">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> Turnkey core engineering & supervision
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> Continuous hydraulic climbing operations
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> Integrated trailing platform finishing
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="p-7 pt-4 border-t border-[#E5DEC9]/80 flex items-center justify-between text-xs font-bold text-[#B45309] group-hover:text-[#B45309]">
                      <span>VIEW SLIPFORM SCOPE</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* 2. REINFORCED CONCRETE WORKS */}
                  <div 
                    onClick={() => openService('reinforced-concrete-frames')}
                    className="group bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-[0_4px_20px_rgba(28,25,23,0.06)] hover:shadow-blue-900/20"
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src="/assets/page_3_asset_1.jpg" 
                          alt="Reinforced Concrete Works" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                        <span className="absolute top-4 left-4 bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] text-[11px] font-mono-tech uppercase font-bold px-3 py-1 rounded">
                          Structural RC Frames
                        </span>
                      </div>
                      <div className="p-7">
                        <h3 className="text-2xl font-extrabold text-[#18181B] uppercase group-hover:text-[#B45309] transition mb-3">
                          Reinforced Concrete Works
                        </h3>
                        <p className="text-[#3F3F46] text-sm leading-relaxed mb-6">
                          Multi-storey reinforced concrete superstructure frames, foundation rafts, heavy transfer slabs, columns, shear walls, and post-tensioned suspended slabs delivered to exact tolerances.
                        </p>
                        <ul className="space-y-2 text-xs text-[#3F3F46] font-mono-tech">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> Substructure rafts & transfer slabs
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> In-situ columns & structural shear walls
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> Post-tensioned suspended floor slabs
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="p-7 pt-4 border-t border-[#E5DEC9]/80 flex items-center justify-between text-xs font-bold text-[#B45309] group-hover:text-[#B45309]">
                      <span>VIEW RC SCOPE</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* 3. CONCRETE PLACING & FINISHING */}
                  <div 
                    onClick={() => openService('concrete-placing-and-finishing')}
                    className="group bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-lg hover:shadow-blue-900/20"
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src="/assets/float-1.jpg" 
                          alt="Concrete Placing and Finishing" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                        <span className="absolute top-4 left-4 bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] text-[11px] font-mono-tech uppercase font-bold px-3 py-1 rounded">
                          Specialist Finishing
                        </span>
                      </div>
                      <div className="p-7">
                        <h3 className="text-2xl font-extrabold text-[#18181B] uppercase group-hover:text-[#B45309] transition mb-3">
                          Concrete Placing & Finishing
                        </h3>
                        <p className="text-[#3F3F46] text-sm leading-relaxed mb-6">
                          Specialist placing, compaction, power floating, easy floating, skip floating, tamping, and textured brushed finishes for commercial floor slabs, yards, and infrastructure.
                        </p>
                        <ul className="space-y-2 text-xs text-[#3F3F46] font-mono-tech">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> Ride-on & pedestrian power floating
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> Laser screeding & poker compaction
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" /> External yards, brushed & tamped surfaces
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="p-7 pt-4 border-t border-[#E5DEC9]/80 flex items-center justify-between text-xs font-bold text-[#B45309] group-hover:text-[#B45309]">
                      <span>VIEW FINISHING SCOPE</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Clear Access to Supporting Services */}
                <div className="p-6 sm:p-8 rounded-xl bg-[#F2ECE1] border border-[#E5DEC9]">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 pb-6 border-b border-[#E5DEC9]">
                    <div>
                      <h4 className="text-[#18181B] uppercase">Supporting Specialist Trade Packages</h4>
                      <p className="text-xs sm:text-sm text-[#645E55] mt-1">Available as standalone packages or integrated into full turnkey deliveries.</p>
                    </div>
                    <button 
                      onClick={() => navigateTo('services', '/services')}
                      className="text-xs font-mono-tech text-[#B45309] hover:text-[#B45309] font-bold uppercase tracking-wider flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
                    >
                      View All 8 Services <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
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
                        className="p-3.5 rounded-lg bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#E5DEC9] text-left transition group cursor-pointer"
                      >
                        <span className="block text-xs font-bold text-[#18181B] group-hover:text-[#B45309] transition">{item.title}</span>
                        <span className="block text-[11px] text-[#645E55] mt-0.5">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 4. FEATURED PROJECTS SECTION (INTERACTIVE MULTI-LAYOUT SHOWCASE: BENTO, EDITORIAL CARDS & SCROLL DECK) */}
            <HomeProjectsShowcase 
              onSelectProject={openProject}
              onViewAllProjects={() => navigateTo('projects', '/projects')}
            />

            {/* 5. SHORT COMPANY INTRODUCTION */}
            <section className="py-20 sm:py-28 bg-[#FAF7F2] border-b border-[#E5DEC9]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div className="lg:col-span-7">
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-[#B45309] font-bold block mb-2">
                    About ZNB Construction
                  </span>
                  <h2 className="text-[#18181B] uppercase tracking-tight mb-6">
                    Specialist Concrete Contractors Established in 2013
                  </h2>
                  <div className="space-y-4 text-[#3F3F46] text-sm sm:text-base leading-relaxed">
                    <p className="font-medium text-[#18181B] text-base sm:text-lg">
                      Established in Manchester in 2013, ZNB Construction Ltd provides specialist reinforced concrete and full slipform solutions across the UK construction and infrastructure sectors.
                    </p>
                    <p>
                      We specialise in turnkey vertical slipform packages, multi-storey reinforced concrete frames, and precision concrete placing and finishing. Working closely with principal contractors, our experienced leadership and site teams ensure coordinated, safe execution on constrained high-rise sites.
                    </p>
                    <p>
                      With full CHAS SSIP accreditation and 100% CSCS-certified site operatives, we deliver complex structural packages safely, efficiently, and to rigorous engineering tolerances.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#E5DEC9]">
                    <div>
                      <span className="block text-2xl sm:text-3xl font-extrabold text-[#B45309] font-mono-tech">2013</span>
                      <span className="text-xs text-[#645E55] block mt-1">Established Heritage</span>
                    </div>
                    <div>
                      <span className="block text-2xl sm:text-3xl font-extrabold text-[#B45309] font-mono-tech">100%</span>
                      <span className="text-xs text-[#645E55] block mt-1">CSCS Compliant Workforce</span>
                    </div>
                    <div>
                      <span className="block text-2xl sm:text-3xl font-extrabold text-[#B45309] font-mono-tech">SSIP</span>
                      <span className="text-xs text-[#645E55] block mt-1">CHAS Accredited Contractor</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-xl overflow-hidden border border-[#E5DEC9] shadow-2xl relative">
                    <img 
                      src="/assets/About-1.jpg" 
                      alt="ZNB Site Leadership on Complex Scheme" 
                      className="w-full h-80 sm:h-96 md:h-[440px] object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d14]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-xs uppercase font-mono-tech tracking-wider text-[#B45309] font-bold block mb-1">UK Wide Delivery</span>
                      <span className="text-sm font-bold text-white">Full-package capability on high-rise residential & commercial developments.</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. VERIFIED TESTIMONIALS */}
            <section className="py-20 sm:py-24 bg-[#F2ECE1] border-b border-[#E5DEC9]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mb-14">
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-[#B45309] font-bold block mb-2">
                    Client References
                  </span>
                  <h2 className="text-[#18181B] uppercase tracking-tight">
                    Verified Contractor Feedback
                  </h2>
                  <p className="text-[#645E55] text-sm sm:text-base mt-2">
                    Direct feedback from contracts managers and directors on delivered construction packages.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {TESTIMONIALS_DATA.map((t) => (
                    <div key={t.id} className="bg-[#FFFFFF] p-7 rounded-xl border border-[#E5DEC9] flex flex-col justify-between">
                      <p className="text-xs sm:text-sm text-[#3F3F46] italic mb-6 leading-relaxed">
                        "{t.quote}"
                      </p>
                      <div className="pt-4 border-t border-[#E5DEC9]">
                        <h4 className="text-[#18181B] text-sm">{t.author}</h4>
                        <span className="text-xs text-[#B45309] font-medium block mt-0.5">{t.title}</span>
                        <span className="text-xs text-[#645E55] block">{t.company}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. VISUALLY PROMINENT TENDER ENQUIRY SECTION */}
            <section className="py-20 sm:py-28 bg-gradient-to-b from-[#F2ECE1] to-[#FAF7F2] text-[#3F3F46] border-b border-[#E5DEC9]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="p-8 sm:p-12 md:p-16 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] shadow-2xl relative overflow-hidden">
                  <div className="max-w-3xl">
                    <span className="text-xs font-mono-tech uppercase tracking-widest text-[#B45309] font-bold block mb-3">
                      Commercial & Tender Enquiries
                    </span>
                    <h2 className="text-[#18181B] uppercase tracking-tight mb-4">
                      Tender Enquiries & Project Discussion
                    </h2>
                    <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed mb-8">
                      Our Manchester estimating team reviews drawings and bills of quantities for Full Slipform Packages, Reinforced Concrete Works, and specialist concrete finishing packages across the UK.
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      <button 
                        onClick={() => navigateTo('contact', '/contact')}
                        className="bg-[#B45309] hover:bg-[#92400E] text-white shadow-sm font-bold py-4 px-8 rounded-lg shadow-xl hover:shadow-blue-600/30 transition-all duration-200 uppercase tracking-wider text-xs sm:text-sm cursor-pointer"
                      >
                        DISCUSS YOUR PROJECT
                      </button>
                      <button 
                        onClick={() => navigateTo('contact', '/contact')}
                        className="bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#18181B] hover:text-[#B45309] border border-[#E5DEC9] font-bold py-4 px-8 rounded-lg transition-all duration-200 uppercase tracking-wider text-xs sm:text-sm cursor-pointer"
                      >
                        SEND US YOUR ENQUIRY
                      </button>
                      <a 
                        href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`} 
                        className="flex items-center gap-2 text-[#3F3F46] hover:text-[#18181B] text-sm font-mono-tech py-4 px-4"
                      >
                        <Phone className="w-4 h-4 text-[#B45309]" />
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
          <div className="py-20 sm:py-24 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <span className="text-xs font-mono-tech uppercase tracking-widest text-[#B45309] font-bold block mb-2">Company Heritage</span>
                <h1 className="text-[#18181B] mb-6 uppercase tracking-tight">About ZNB Construction Ltd</h1>
                <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed">
                  Established in Manchester in 2013, delivering specialist construction works throughout the United Kingdom.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
                <div className="lg:col-span-7 space-y-6 text-[#3F3F46] leading-relaxed text-base">
                  <div className="bg-[#FFFFFF] p-8 border border-[#E5DEC9] rounded-2xl shadow-xl">
                    <h3 className="text-[#18181B] mb-4 uppercase">Established Heritage & Nationwide Scope</h3>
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

                  <div className="bg-[#FFFFFF] p-8 border border-[#E5DEC9] rounded-2xl shadow-xl">
                    <h3 className="text-[#18181B] mb-3 uppercase">Our Core Specialist Package Scope</h3>
                    <p className="mb-4 text-[#3F3F46]">
                      We offer complete packages covering:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#18181B] font-semibold mb-4">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#B45309]" /> Full Slipform Packages
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#B45309]" /> Reinforced Concrete Works
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#B45309]" /> Formwork and Shuttering
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#B45309]" /> Reinforcement Fixing
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#B45309]" /> Concrete Placing & Finishing
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#B45309]" /> Skilled Site Operatives
                      </li>
                    </ul>
                    <p className="text-sm text-[#645E55]">
                      Our experienced management and site teams work closely with contractors to deliver safe, well-coordinated works, with a strong focus on quality, reliability, and meeting project programmes.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-2xl overflow-hidden border border-[#E5DEC9] shadow-xl">
                    <img src="/assets/About-2.jpg" alt="ZNB Operatives at Work" className="w-full h-80 object-cover" />
                  </div>
                  <div className="bg-[#FFFFFF] p-8 border border-[#E5DEC9] rounded-2xl space-y-4 shadow-xl">
                    <h4 className="text-[#18181B] text-xl mb-2 uppercase">Our Mission & Vision</h4>
                    <p className="text-xs text-[#3F3F46] leading-relaxed">
                      <strong className="text-[#18181B] block mb-1">Mission:</strong> {COMPANY_PROFILE.mission}
                    </p>
                    <div className="pt-3 border-t border-[#E5DEC9]">
                      <p className="text-xs text-[#3F3F46] leading-relaxed">
                        <strong className="text-[#18181B] block mb-1">Vision:</strong> {COMPANY_PROFILE.vision}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Values */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="bg-[#FFFFFF] p-7 border border-[#E5DEC9] rounded-2xl shadow-lg">
                  <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 flex items-center justify-center text-[#B45309] mb-4">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h4 className="text-[#18181B] mb-2 uppercase">Safety Paramount</h4>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Full CSCS vetting, SSIP CHAS compliance, and systematic risk assessments to protect our team and partners.
                  </p>
                </div>
                <div className="bg-[#FFFFFF] p-7 border border-[#E5DEC9] rounded-2xl shadow-lg">
                  <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 flex items-center justify-center text-[#B45309] mb-4">
                    <Gauge className="w-6 h-6" />
                  </div>
                  <h4 className="text-[#18181B] mb-2 uppercase">Working Smarter</h4>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Leveraging modern boom pumps, laser levelling, and seasoned coordination to optimize cycle time and finish.
                  </p>
                </div>
                <div className="bg-[#FFFFFF] p-7 border border-[#E5DEC9] rounded-2xl shadow-lg">
                  <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 flex items-center justify-center text-[#B45309] mb-4">
                    <Handshake className="w-6 h-6" />
                  </div>
                  <h4 className="text-[#18181B] mb-2 uppercase">Family Values</h4>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Honesty, mutual respect, and long-standing partnership with main contractors built over a decade of trust.
                  </p>
                </div>
              </div>

              {/* Direct Link to Leadership Team under About */}
              <div className="bg-[#FAF7F2] text-[#18181B] p-8 sm:p-10 rounded-2xl border border-[#E5DEC9] flex flex-col md:flex-row items-center justify-between gap-6 mb-16 shadow-xl">
                <div>
                  <span className="text-xs font-mono-tech uppercase text-[#B45309] font-bold tracking-wider block mb-1">Company Leadership</span>
                  <h3 className="text-2xl font-extrabold text-[#18181B] uppercase">Meet Our Management Team</h3>
                  <p className="text-sm text-[#3F3F46] mt-1 max-w-xl">
                    Discover the site experience and commercial governance guiding our high-rise slipform and structural RC schemes.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('team', '/team')}
                  className="bg-[#B45309] hover:bg-[#92400E] text-white shadow-sm font-bold py-3.5 px-7 rounded-lg text-xs uppercase tracking-wider whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer shadow-lg"
                >
                  View Management Team <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: OUR TEAM */}
        {currentRoute === 'team' && (
          <div className="py-20 sm:py-24 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <span className="text-xs font-mono-tech uppercase tracking-widest text-[#B45309] font-bold block mb-2">Leadership & Experience</span>
                <h1 className="text-[#18181B] mb-4 uppercase tracking-tight">Our Management Team</h1>
                <p className="text-base sm:text-lg text-[#3F3F46]">
                  Meet the leadership behind ZNB Construction Ltd, combining hands-on concrete craft with rigorous commercial governance.
                </p>
              </div>

              {/* Interactive Leadership Org Chart */}
              {(() => {
                const director = TEAM_DATA.find((m) => m.id === 'zobe-naheed') || TEAM_DATA[1];
                const projectManager = TEAM_DATA.find((m) => m.id === 'lucky-singh') || TEAM_DATA[0];
                const officeManager = TEAM_DATA.find((m) => m.id === 'sai-prakash') || TEAM_DATA[2];

                return (
                  <div className="max-w-3xl mx-auto mb-16 rounded-3xl bg-[#18181B] text-[#FAF7F2] p-8 sm:p-12 shadow-2xl border border-[#27272A]">
                    <div className="text-center mb-10">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA] block mb-2">
                        ZNB CONSTRUCTION LTD
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1.5">
                        Our Leadership Team
                      </h2>
                      <p className="text-xs sm:text-sm text-[#A1A1AA]">
                        Experience. Leadership. Delivery.
                      </p>
                    </div>

                    {/* Org Chart Tree */}
                    <div className="flex flex-col items-center">
                      {/* Top Node: Director */}
                      {director && (
                        <button
                          type="button"
                          onClick={() => setSelectedTeamMember(director)}
                          className="w-full max-w-[230px] rounded-xl bg-[#27272A] hover:bg-[#323238] border border-[#3F3F46] hover:border-[#B45309] p-5 text-center transition-all duration-200 cursor-pointer group shadow-lg"
                        >
                          <Building2 className="w-6 h-6 text-[#FAF7F2] mx-auto mb-2.5 group-hover:text-[#D97706] transition-colors" />
                          <div className="text-base font-bold text-white mb-0.5">Director</div>
                          <div className="text-xs text-[#D4D4D8] mb-2">{director.name}</div>
                          <div className="text-[11px] font-mono-tech text-[#A1A1AA] group-hover:text-[#D97706] transition-colors">
                            View profile +
                          </div>
                        </button>
                      )}

                      {/* Connector Lines */}
                      <div className="w-px h-7 bg-[#52525B]" />
                      <div className="w-3/4 max-w-[360px] h-px bg-[#52525B]" />
                      <div className="w-3/4 max-w-[360px] flex justify-between">
                        <div className="w-px h-7 bg-[#52525B]" />
                        <div className="w-px h-7 bg-[#52525B]" />
                      </div>

                      {/* Second Tier Nodes */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full max-w-xl">
                        {projectManager && (
                          <button
                            type="button"
                            onClick={() => setSelectedTeamMember(projectManager)}
                            className="rounded-xl bg-[#27272A] hover:bg-[#323238] border border-[#3F3F46] hover:border-[#B45309] p-5 text-center transition-all duration-200 cursor-pointer group shadow-lg"
                          >
                            <HardHat className="w-6 h-6 text-[#FAF7F2] mx-auto mb-2.5 group-hover:text-[#D97706] transition-colors" />
                            <div className="text-base font-bold text-white mb-0.5">Project Manager</div>
                            <div className="text-xs text-[#D4D4D8] mb-2">{projectManager.name}</div>
                            <div className="text-[11px] font-mono-tech text-[#A1A1AA] group-hover:text-[#D97706] transition-colors">
                              View profile +
                            </div>
                          </button>
                        )}

                        {officeManager && (
                          <button
                            type="button"
                            onClick={() => setSelectedTeamMember(officeManager)}
                            className="rounded-xl bg-[#27272A] hover:bg-[#323238] border border-[#3F3F46] hover:border-[#B45309] p-5 text-center transition-all duration-200 cursor-pointer group shadow-lg"
                          >
                            <Users className="w-6 h-6 text-[#FAF7F2] mx-auto mb-2.5 group-hover:text-[#D97706] transition-colors" />
                            <div className="text-base font-bold text-white mb-0.5">Office Manager</div>
                            <div className="text-xs text-[#D4D4D8] mb-2">{officeManager.name}</div>
                            <div className="text-[11px] font-mono-tech text-[#A1A1AA] group-hover:text-[#D97706] transition-colors">
                              View profile +
                            </div>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Team Profile Modal */}
              <AnimatePresence>
                {selectedTeamMember && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => setSelectedTeamMember(null)}
                    className="fixed inset-0 z-[240] bg-[#18181B]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
                  >
                    <motion.div
                      initial={{ scale: 0.94, opacity: 0, y: 16 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.94, opacity: 0, y: 16 }}
                      transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                      onClick={(e) => e.stopPropagation()}
                      className="relative w-full max-w-2xl bg-[#FFFFFF] border border-[#E5DEC9] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedTeamMember(null)}
                        aria-label="Close profile"
                        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FAF7F2] border border-[#E5DEC9] text-[#18181B] hover:bg-[#B45309] hover:text-white flex items-center justify-center transition cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <div className="h-72 sm:h-80 overflow-hidden relative bg-[#F2ECE1] flex items-center justify-center">
                        <img
                          src={selectedTeamMember.image}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30 pointer-events-none"
                        />
                        <img
                          src={selectedTeamMember.image}
                          alt={selectedTeamMember.name}
                          className="relative z-10 w-full h-full object-contain p-3"
                        />
                      </div>

                      <div className="p-6 sm:p-8">
                        <span className="text-xs uppercase tracking-wider text-[#B45309] font-bold block mb-1 font-mono-tech">
                          {selectedTeamMember.role} {selectedTeamMember.qualifications ? `• ${selectedTeamMember.qualifications}` : ''}
                        </span>
                        <h3 className="text-2xl font-extrabold text-[#18181B] uppercase mb-3">
                          {selectedTeamMember.name} {selectedTeamMember.nickname ? `("${selectedTeamMember.nickname}")` : ''}
                        </h3>
                        <p className="text-sm text-[#3F3F46] leading-relaxed mb-6">
                          {selectedTeamMember.bio}
                        </p>

                        <div className="pt-4 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-4">
                          <div className="text-xs text-[#645E55]">
                            Industry Experience:{' '}
                            <span className="font-bold text-[#B45309] font-mono-tech">
                              {selectedTeamMember.experienceYears}+ Years
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            {selectedTeamMember.email && (
                              <a
                                href={`mailto:${selectedTeamMember.email}`}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FAF7F2] hover:bg-[#B45309] text-[#18181B] hover:text-white border border-[#E5DEC9] hover:border-[#B45309] text-xs font-bold transition"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                <span>{selectedTeamMember.email}</span>
                              </a>
                            )}
                            {selectedTeamMember.linkedin && (
                              <a
                                href={selectedTeamMember.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#18181B] hover:bg-[#B45309] text-white text-xs font-bold transition"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>LinkedIn Profile</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-[#FFFFFF] p-8 sm:p-10 rounded-2xl max-w-4xl mx-auto text-center border border-[#E5DEC9] shadow-xl">
                <h3 className="text-[#18181B] uppercase mb-3">Expanding Our Workforce</h3>
                <p className="text-sm text-[#3F3F46] max-w-xl mx-auto mb-6 leading-relaxed">
                  In addition to our core leadership, ZNB deploys dedicated site supervisors, shuttering carpenters, steel fixers, and concrete finishers across projects nationwide.
                </p>
                <button onClick={() => navigateTo('careers', '/careers')} className="bg-[#B45309] hover:bg-[#92400E] text-white shadow-sm font-bold py-3.5 px-8 rounded-lg text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 mx-auto cursor-pointer">
                  Join Our Site Team <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: SERVICES OVERVIEW (ALL 8 CATEGORIES) */}
        {currentRoute === 'services' && (
          <div className="py-20 sm:py-24 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <span className="text-xs font-mono-tech uppercase tracking-widest text-[#B45309] font-bold block mb-2">Specialist Concrete Capabilities</span>
                <h1 className="text-[#18181B] mb-4 uppercase tracking-tight">Our Services</h1>
                <p className="text-base sm:text-lg text-[#3F3F46]">
                  Retaining all eight core specialist categories across vertical slipform packages, structural RC frames, and high-tolerance finishing.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {SERVICES_DATA.map((s) => (
                  <div 
                    key={s.id} 
                    className="bg-[#FFFFFF] overflow-hidden border border-[#E5DEC9] hover:border-[#E5DEC9] rounded-2xl flex flex-col justify-between group cursor-pointer shadow-xl transition-all duration-300"
                    onClick={() => openService(s.slug)}
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={s.heroImage} 
                          alt={s.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                        <div className="absolute top-4 left-4 bg-[#FFFFFF] backdrop-blur p-2.5 rounded-xl border border-[#E5DEC9] shadow-sm">
                          {getServiceIcon(s.iconName)}
                        </div>
                        {s.id === 'full-slipform-packages' && (
                          <div className="absolute top-4 right-4 bg-[#B45309] text-white text-[11px] font-mono-tech font-bold uppercase px-3 py-1 rounded-full shadow-sm">
                            Principal Specialist Service
                          </div>
                        )}
                      </div>

                      <div className="p-7">
                        <h3 className="text-[#18181B] group-hover:text-[#B45309] transition mb-3 uppercase">
                          {s.title}
                        </h3>
                        <p className="text-sm text-[#3F3F46] mb-6 leading-relaxed">
                          {s.shortDescription}
                        </p>

                        <div className="space-y-2 mb-6">
                          {s.keyFeatures.slice(0, 3).map((f, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-[#3F3F46]">
                              <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" />
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-7 pt-4 border-t border-[#E5DEC9] flex items-center justify-between text-xs font-bold text-[#B45309]">
                      <span>VIEW TECHNICAL SCOPE & PROJECTS</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Concrete Volume Calculator Section on Services Page */}
              <div className="mt-16 pt-12 border-t border-[#E5DEC9]">
                <div className="max-w-3xl mb-8">
                  <span className="text-xs uppercase font-mono-tech tracking-wider text-[#B45309] font-bold block mb-1">Estimating Tool</span>
                  <h2 className="text-[#18181B] uppercase">Concrete Volume Estimator</h2>
                  <p className="text-sm text-[#3F3F46] mt-1">Calculate approximate cubic meterage for slabs, walls, or columns and transfer directly into your project enquiry.</p>
                </div>
                <ConcreteVolumeCalculator onApplyToQuote={handleCalculatorTransfer} />
              </div>
            </div>
          </div>
        )}

        {/* VIEW: SERVICE DETAIL (INDIVIDUAL SHAREABLE URLs) */}
        {currentRoute === 'service-detail' && activeService && (
          <div className="py-16 sm:py-20 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <button 
                onClick={() => navigateTo('services', '/services')} 
                className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#B45309] hover:text-[#92400E] hover:underline mb-8 cursor-pointer font-mono-tech"
              >
                ← Back to All Services
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
                <div className="lg:col-span-8">
                  <div className="mb-3">
                    <span className="text-xs font-mono-tech uppercase tracking-wider text-[#92400E] font-bold bg-[#FEF3C7] border border-[#F59E0B]/40 px-3 py-1 rounded-full">
                      Specialist Service Category
                    </span>
                  </div>
                  <h1 className="text-[#18181B] mb-6 leading-tight uppercase">
                    {activeService.title}
                  </h1>

                  <div className="rounded-2xl overflow-hidden border border-[#E5DEC9] mb-8 shadow-xl">
                    <img 
                      src={activeService.heroImage} 
                      alt={activeService.title} 
                      className="w-full h-80 sm:h-96 object-cover" 
                    />
                  </div>

                  <div className="bg-[#FFFFFF] p-8 border border-[#E5DEC9] rounded-2xl mb-8 space-y-4 text-[#3F3F46] text-base leading-relaxed shadow-xl">
                    <h3 className="text-[#18181B] mb-2 uppercase">Service Overview & Technical Approach</h3>
                    {activeService.fullDescription.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  {/* Key Features */}
                  <div className="bg-[#FFFFFF] p-8 border border-[#E5DEC9] rounded-2xl mb-8 shadow-xl">
                    <h3 className="text-[#18181B] mb-6 uppercase">Key Scope of Works & Verified Activities</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeService.keyFeatures.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                          <span className="text-sm text-[#3F3F46]">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Details */}
                  {activeService.technicalDetails && (
                    <div className="space-y-4 mb-8">
                      {activeService.technicalDetails.map((tech, idx) => (
                        <div key={idx} className="bg-[#FFFFFF] p-6 border border-[#E5DEC9] rounded-2xl shadow-xl">
                          <h4 className="text-[#18181B] mb-2 uppercase">{tech.title}</h4>
                          <p className="text-sm text-[#3F3F46] leading-relaxed">{tech.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Service Gallery */}
                  {activeService.galleryImages.length > 0 && (
                    <div>
                      <h3 className="text-[#18181B] mb-4 uppercase">Site & Equipment Gallery</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {activeService.galleryImages.map((img, i) => (
                          <div key={i} className="h-44 rounded-xl overflow-hidden border border-[#E5DEC9]">
                            <img src={img} alt="Gallery item" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E5DEC9] shadow-xl">
                    <h4 className="text-[#18181B] mb-3 uppercase">Request a Package Quote</h4>
                    <p className="text-xs text-[#3F3F46] mb-6 leading-relaxed">
                      Speak directly with our estimating team regarding tender prices, lead times, and programme availability for this package.
                    </p>
                    <button 
                      onClick={() => {
                        setQuoteService(activeService.title);
                        navigateTo('contact', '/contact');
                      }} 
                      className="w-full bg-[#B45309] hover:bg-[#92400E] text-white shadow-sm font-bold py-3.5 px-4 rounded-lg text-xs uppercase tracking-wider mb-3 cursor-pointer shadow-lg"
                    >
                      Enquire for this Service
                    </button>
                    <a href={`tel:${COMPANY_PROFILE.contact.office}`} className="w-full bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#18181B] border border-[#E5DEC9] font-bold py-3 px-4 rounded-lg text-xs uppercase tracking-wider flex items-center justify-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#B45309]" /> Call Estimating
                    </a>
                  </div>

                  <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E5DEC9] shadow-xl">
                    <h4 className="text-[#18181B] uppercase tracking-wider mb-3 font-mono-tech">All Services</h4>
                    <div className="flex flex-col gap-1.5">
                      {SERVICES_DATA.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => openService(s.slug)}
                          className={`text-left text-xs py-2 px-3 rounded-lg transition cursor-pointer ${s.slug === activeService.slug ? 'bg-[#B45309] text-white font-bold' : 'text-[#3F3F46] hover:bg-[#F2ECE1] hover:text-[#B45309]'}`}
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
          <div className="py-16 sm:py-20 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <button 
                onClick={() => navigateTo('projects', '/projects')} 
                className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#B45309] hover:text-[#92400E] hover:underline mb-8 cursor-pointer font-mono"
              >
                ← Back to All Case Studies
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#92400E] bg-[#FEF3C7] border border-[#F59E0B]/40 px-2.5 py-1 rounded-full font-semibold">{activeProject.sector}</span>
                    <span className="text-xs text-[#645E55]">|</span>
                    <span className="text-xs text-[#3F3F46] font-semibold font-mono">{activeProject.location}</span>
                  </div>

                  <h1 className="text-[#18181B] mb-6 leading-tight">
                    {activeProject.title}
                  </h1>

                  <div className="rounded-2xl overflow-hidden border border-[#E5DEC9] mb-8 shadow-xl">
                    <img 
                      src={activeProject.heroImage} 
                      alt={activeProject.title} 
                      className="w-full h-80 sm:h-96 object-cover" 
                    />
                  </div>

                  <div className="rounded-2xl bg-[#FFFFFF] p-8 border border-[#E5DEC9] mb-8 space-y-3 shadow-lg">
                    <h3 className="text-[#18181B] mb-3">Project Overview</h3>
                    <p className="text-base text-[#3F3F46] leading-relaxed whitespace-pre-line">
                      {activeProject.summary}
                    </p>
                    {activeProject.value && (
                      <p className="text-sm text-[#B45309] font-bold pt-2 font-mono">
                        Contract Value / Development Scale: {activeProject.value}
                      </p>
                    )}
                    {activeProject.duration && (
                      <p className="text-sm text-[#645E55] font-mono">
                        Delivery Duration: {activeProject.duration}
                      </p>
                    )}
                  </div>

                  {/* Confirmed ZNB Scope of Works */}
                  <div className="rounded-2xl bg-[#FFFFFF] p-8 border border-[#E5DEC9] mb-8 shadow-lg">
                    <h3 className="text-[#18181B] mb-6">Confirmed ZNB Scope of Works</h3>
                    <div className="space-y-3">
                      {activeProject.scopeOfWorks.map((scope, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                          <span className="text-sm text-[#3F3F46]">{scope}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Metrics Table */}
                  <div className="rounded-2xl bg-[#FFFFFF] p-8 border border-[#E5DEC9] mb-8 shadow-lg">
                    <h3 className="text-[#18181B] mb-6">Key Engineering & Project Facts</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {activeProject.technicalMetrics.map((metric, idx) => (
                        <div key={idx} className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9]">
                          <span className="block text-xs uppercase text-[#645E55] font-bold mb-1 font-mono">{metric.label}</span>
                          <span className="text-base font-extrabold text-[#B45309] font-mono-tech">{metric.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Gallery */}
                  {activeProject.galleryImages.length > 0 && (
                    <div>
                      <h3 className="text-[#18181B] mb-4">Project Photography</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {activeProject.galleryImages.map((img, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setLightboxImage(img)}
                            data-cursor="EXPAND"
                            className="group relative h-44 rounded-xl overflow-hidden border border-[#E5DEC9] hover:border-[#B45309] bg-[#FAF7F2] cursor-pointer transition-all duration-200 hover:shadow-lg focus:outline-none"
                          >
                            <img
                              src={img}
                              alt={`${activeProject.title} photo ${i + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="rounded-2xl bg-[#FFFFFF] p-6 border border-[#E5DEC9] shadow-xl">
                    <h4 className="text-[#18181B] mb-3">Discuss Similar Projects</h4>
                    <p className="text-xs text-[#645E55] mb-6 leading-relaxed">
                      Looking to achieve similar speed and structural tolerances for your upcoming RC frame or slipform scheme?
                    </p>
                    <button 
                      onClick={() => navigateTo('contact', '/contact')} 
                      className="btn-amber w-full py-3 text-xs uppercase tracking-wider font-bold mb-3"
                    >
                      Discuss Your Project
                    </button>
                    <a href={`tel:${COMPANY_PROFILE.contact.office}`} className="btn-secondary w-full py-3 text-xs flex items-center justify-center gap-2 bg-[#FAF7F2] text-[#18181B] border-[#E5DEC9] hover:bg-[#F2ECE1]">
                      <Phone className="w-3.5 h-3.5 text-[#B45309]" /> {COMPANY_PROFILE.contact.office}
                    </a>
                  </div>

                  <div className="rounded-2xl bg-[#FFFFFF] p-6 border border-[#E5DEC9] shadow-xl">
                    <h4 className="text-[#18181B] uppercase tracking-wider mb-3 font-mono">Related Projects</h4>
                    <div className="flex flex-col gap-1.5">
                      {PROJECTS_DATA.filter(p => p.id !== activeProject.id).slice(0, 5).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => openProject(p.id)}
                          className="text-left text-xs py-2 px-3 rounded-lg text-[#3F3F46] hover:bg-[#FAF7F2] transition flex items-center justify-between cursor-pointer"
                        >
                          <span className="truncate pr-2">{p.title}</span>
                          <span className="text-[10px] text-[#B45309] font-bold shrink-0 font-mono">{p.status}</span>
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
          <div className="py-20 sm:py-24 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-semibold mb-3">Accreditation & Compliance</span>
                <h1 className="text-[#18181B] mb-4">Health & Safety</h1>
                <p className="text-base sm:text-lg text-[#3F3F46]">
                  Uncompromising commitment to workforce wellbeing, CDM regulations, method statements, and SSIP accreditation.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FFFFFF] p-8 sm:p-10 border border-[#E5DEC9] mb-12 space-y-4 text-[#3F3F46] leading-relaxed text-base shadow-xl">
                <h3 className="text-[#18181B] mb-3">Our Safety Philosophy & Operative Standards</h3>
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
              <div className="rounded-2xl bg-[#FFFFFF] p-8 sm:p-10 border border-[#E5DEC9] mb-12 shadow-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-[#E5DEC9]">
                  <div>
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-semibold mb-2">Verified Documentation</span>
                    <h3 className="text-[#18181B]">CHAS Accreditation & Compliance</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] px-3.5 py-1.5 rounded-full font-bold font-mono">
                      Membership No.: {COMPANY_PROFILE.accreditations.chasMembershipNo}
                    </span>
                    <span className="text-xs bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40 px-3.5 py-1.5 rounded-full font-bold font-mono">
                      SSIP Approved [CDM]
                    </span>
                    <span className="text-xs bg-[#FAF7F2] text-[#3F3F46] border border-[#E5DEC9] px-3.5 py-1.5 rounded-full font-semibold font-mono">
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
                      className="group relative block rounded-xl overflow-hidden border border-[#E5DEC9] shadow-md hover:shadow-2xl transition-all duration-200"
                    >
                      <img 
                        src={COMPANY_PROFILE.accreditations.chasPreviewImage} 
                        alt="CHAS Certificate of Accreditation ZNB Construction Ltd" 
                        className="w-full max-w-[340px] h-auto object-contain transition-transform duration-200 group-hover:scale-102"
                      />
                      <div className="absolute inset-0 bg-[#FAF7F2]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                        <span className="btn-amber text-xs py-2 px-4 shadow-lg flex items-center gap-1.5">
                          <ExternalLink className="w-3.5 h-3.5" /> View Full PDF
                        </span>
                      </div>
                    </a>
                    <span className="text-[11px] text-[#645E55] mt-2 font-mono-tech">
                      Certificate ID: {COMPANY_PROFILE.accreditations.chasCertNumber.slice(0, 16)}...
                    </span>
                  </div>

                  {/* Certificate Audit Details & Download */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <ShieldCheck className="w-7 h-7 text-[#065F46] shrink-0" />
                        <div>
                          <h4 className="text-[#18181B] text-lg">CHAS SSIP Standard Accreditation</h4>
                          <span className="text-xs text-[#645E55] font-medium font-mono">Stage 1 Safety Schemes in Procurement [CDM Core Criteria]</span>
                        </div>
                      </div>
                      <p className="text-sm text-[#3F3F46] leading-relaxed mt-3">
                        ZNB Construction Ltd has been awarded official certification after demonstrating compliance with CHAS standards in line with the requirements of SSIP Core Criteria and UK Health & Safety Legislation.
                      </p>
                    </div>

                    {/* Meta specs list */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] text-xs">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-[#645E55] font-mono">Status</span>
                        <span className="font-bold text-[#065F46] flex items-center gap-1 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Certified
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-[#645E55] font-mono">Valid Until</span>
                        <span className="font-bold text-[#18181B] font-mono-tech mt-0.5 block">{COMPANY_PROFILE.accreditations.chasValidUntil}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-[#645E55] font-mono">Membership No.</span>
                        <span className="font-bold text-[#18181B] font-mono-tech mt-0.5 block">{COMPANY_PROFILE.accreditations.chasMembershipNo}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-[#645E55] font-mono">Issue Date</span>
                        <span className="font-medium text-[#3F3F46] font-mono-tech mt-0.5 block">{COMPANY_PROFILE.accreditations.chasDateOfIssue}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="block text-[10px] uppercase font-bold text-[#645E55] font-mono">Verification Source</span>
                        <span className="font-medium text-[#3F3F46] mt-0.5 block">SSIP Portal & Veriforce ONE</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <a 
                        href={COMPANY_PROFILE.accreditations.chasCertPath} 
                        target="_blank" 
                        rel="noreferrer"
                        className="btn-amber text-xs py-3 px-5 flex items-center justify-center gap-2"
                      >
                        <FileText className="w-4 h-4" /> Download CHAS Certificate (PDF)
                      </a>
                      <a 
                        href="https://www.ssipportal.org.uk/" 
                        target="_blank" 
                        rel="noreferrer"
                        className="btn-secondary text-xs py-3 px-4 flex items-center justify-center gap-2 bg-[#FAF7F2] text-[#18181B] border-[#E5DEC9] hover:bg-[#F2ECE1]"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#B45309]" /> Verify on SSIP Portal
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
          <div id="careers-page-top" className="py-20 sm:py-24 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Hero Header */}
              <div className="max-w-3xl mx-auto mb-14 text-center">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-bold mb-3">Work With ZNB Construction Ltd</span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] mb-4 uppercase tracking-tight">Careers & Site Operatives</h1>
                <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed">
                  Join our nationwide concrete and vertical slipform teams. Since 2013, we have built a reputation for retaining the UK’s best shuttering carpenters, steel fixers, concrete finishers, and site supervisors on landmark Tier-1 projects.
                </p>
              </div>

              {/* Why Work With ZNB — 4 Key Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
                <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E2D9C8] shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 flex items-center justify-center text-[#B45309] mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-extrabold text-[#18181B] uppercase mb-1.5">Nationwide UK Sites</h4>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Long-term continuity across active high-rise slipform and RC frame packages in London, Manchester, Birmingham, Liverpool, and Glasgow.
                  </p>
                </div>

                <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E2D9C8] shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 flex items-center justify-center text-[#B45309] mb-4">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-extrabold text-[#18181B] uppercase mb-1.5">Prompt Weekly Pay</h4>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Competitive day rates and structured price-work packages with reliable weekly CIS & PAYE payment runs every Friday.
                  </p>
                </div>

                <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E2D9C8] shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 flex items-center justify-center text-[#B45309] mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-extrabold text-[#18181B] uppercase mb-1.5">Safety-First Culture</h4>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    CHAS SSIP accredited sites, full PPE & safety briefings, and experienced site supervisors who prioritise operative welfare.
                  </p>
                </div>

                <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E2D9C8] shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 flex items-center justify-center text-[#B45309] mb-4">
                    <HardHat className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-extrabold text-[#18181B] uppercase mb-1.5">Training & Progression</h4>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Ongoing support for NVQ Level 2/3 trade qualifications, SSSTS/SMSTS supervisor tickets, and CPCS/NPORS plant certification.
                  </p>
                </div>
              </div>

              {/* Editorial Workforce Banner */}
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2D9C8] overflow-hidden shadow-md mb-16 grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 h-64 lg:h-full min-h-[260px] bg-[#F2ECE1]">
                  <img
                    src="/assets/site-operative.jpg"
                    alt="ZNB Site Operatives on Commercial Concrete Pour"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-bold">
                    Family-Run Values • Tier-1 Standards
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] uppercase tracking-tight">
                    Built on Mutual Respect & Craftsmanship
                  </h2>
                  <p className="text-sm text-[#3F3F46] leading-relaxed">
                    Whether you are an individual CSCS-carded operative or an experienced concrete gang looking for steady programme work, ZNB offers direct engagement without agency layers. Our Manchester resourcing team coordinates mobilisations, site inductions, and accommodation support where required for travelling gangs.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono">
                    <span className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-[#18181B] font-semibold">100% CSCS-Carded Workforce</span>
                    <span className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-[#18181B] font-semibold">Direct CIS / PAYE Engagement</span>
                    <span className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-[#18181B] font-semibold">Individual Operatives & Gangs Welcome</span>
                  </div>
                </div>
              </div>

              <div id="operative-registration-form" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
                {/* Operative Registration Form */}
                <div className="lg:col-span-7 lg:sticky lg:top-28">
                  <div className="rounded-2xl bg-[#FFFFFF] p-8 sm:p-10 border border-[#E5DEC9] shadow-xl">
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-semibold mb-2">Trade Operative Registration</span>
                    <h2 className="text-[#18181B] mb-2">Register for Site Operative Work</h2>
                    <p className="text-xs text-[#645E55] mb-6 leading-relaxed">
                      We recruit concrete finishers, steel fixers, shuttering carpenters, pump operators, and site supervisors across the UK.
                    </p>

                    {careerSuccessMsg ? (
                      <div className="p-8 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-center">
                        <CheckCircle2 className="w-12 h-12 text-[#065F46] mx-auto mb-3" />
                        <h4 className="text-[#18181B]">Registration Successfully Logged!</h4>
                        <p className="text-xs text-[#3F3F46] max-w-md mx-auto mb-4">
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
                          className="btn-amber text-xs py-2.5 px-5"
                        >
                          Submit Another Registration
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleCareerSubmit} className="space-y-4">
                        {careerErrorMsg && (
                          <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{careerErrorMsg}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Full Name *</label>
                            <input 
                              required 
                              type="text" 
                              value={careerFullName}
                              onChange={(e) => setCareerFullName(e.target.value)}
                              placeholder="e.g. John Davies" 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-xl p-3 text-sm placeholder-[#645E55] focus:border-[#B45309] focus:bg-[#FAF7F2] focus:outline-none" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Telephone Number *</label>
                            <input 
                              required 
                              type="tel" 
                              value={careerPhone}
                              onChange={(e) => setCareerPhone(e.target.value)}
                              placeholder="07..." 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-xl p-3 text-sm placeholder-[#645E55] focus:border-[#B45309] focus:bg-[#FAF7F2] focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Email Address *</label>
                            <input 
                              required 
                              type="email" 
                              value={careerEmail}
                              onChange={(e) => setCareerEmail(e.target.value)}
                              placeholder="john@example.co.uk" 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-xl p-3 text-sm placeholder-[#645E55] focus:border-[#B45309] focus:bg-[#FAF7F2] focus:outline-none" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Primary Trade / Position *</label>
                            <select 
                              value={careerTrade}
                              onChange={(e) => setCareerTrade(e.target.value)}
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-xl p-3 text-sm focus:border-[#B45309] focus:bg-[#FAF7F2] focus:outline-none"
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
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">CSCS Card Status</label>
                            <select 
                              value={careerCscs}
                              onChange={(e) => setCareerCscs(e.target.value)}
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-xl p-3 text-sm focus:border-[#B45309] focus:bg-[#FAF7F2] focus:outline-none"
                            >
                              <option>CSCS Blue / Skilled Worker</option>
                              <option>CSCS Gold / Supervisor</option>
                              <option>CSCS Green / Labourer</option>
                              <option>CPCS / NPORS Plant Operator</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Relevant Experience</label>
                            <input 
                              type="text" 
                              value={careerExperience}
                              onChange={(e) => setCareerExperience(e.target.value)}
                              placeholder="e.g. 5 Years on commercial slabs" 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-xl p-3 text-sm placeholder-[#645E55] focus:border-[#B45309] focus:bg-[#FAF7F2] focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Upload CV / Certifications (PDF, Word)</label>
                          <input 
                            type="file" 
                            onChange={(e) => handleFileUpload(e, 'career')}
                            accept=".pdf,.doc,.docx"
                            className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-xl p-2.5 text-xs file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#B45309] file:text-white hover:file:bg-[#92400E]" 
                          />
                          {careerFile && (
                            <span className="block text-[11px] text-[#065F46] font-semibold mt-1 font-mono">
                              ✓ {careerFile.name} ({(careerFile.size / 1024).toFixed(0)} KB) attached
                            </span>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Availability, Transport & Message</label>
                          <textarea 
                            rows={3} 
                            value={careerMessage}
                            onChange={(e) => setCareerMessage(e.target.value)}
                            placeholder="Tell us your location, notice period, transport, and recent projects..." 
                            className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-xl p-3 text-sm placeholder-[#645E55] focus:border-[#B45309] focus:bg-[#FAF7F2] focus:outline-none" 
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
                  <div>
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-semibold mb-1">Active Trade Requirements</span>
                    <h3 className="text-[#18181B]">Ongoing Workforce Needs</h3>
                  </div>

                  {JOB_LISTINGS.map((job) => (
                    <div key={job.id} className="rounded-2xl bg-[#FFFFFF] p-7 border border-[#E5DEC9] shadow-lg">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="text-[#18181B] font-bold">{job.title}</h4>
                        <span className="text-[10px] bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40 px-2 py-0.5 rounded font-mono font-bold shrink-0">
                          {job.employmentType}
                        </span>
                      </div>
                      <div className="text-xs text-[#B45309] font-bold mb-3 font-mono">
                        {job.salary} • {job.training}
                      </div>

                      <div className="text-xs text-[#3F3F46] mb-3 space-y-1">
                        <strong className="text-[#18181B] block font-mono">Key Requirements:</strong>
                        <ul className="list-disc pl-4 space-y-0.5 text-[#3F3F46]">
                          {job.requirements.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="text-xs text-[#3F3F46] space-y-1 mb-4">
                        <strong className="text-[#18181B] block font-mono">Key Responsibilities:</strong>
                        <ul className="list-disc pl-4 space-y-0.5 text-[#3F3F46]">
                          {job.responsibilities.slice(0, 3).map((resp, i) => (
                            <li key={i}>{resp}</li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (job.id === 'concrete-finishers') setCareerTrade('Concrete Finisher / Power Float');
                          else if (job.id === 'steel-fixers') setCareerTrade('Steel Fixer (Reinforcement)');
                          else if (job.id === 'shuttering-carpenters') setCareerTrade('Shuttering Carpenter (Formwork)');
                          else if (job.id === 'construction-supervisor') setCareerTrade('Site Supervisor (SSSTS / SMSTS)');
                          document.getElementById('operative-registration-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full py-2.5 px-4 rounded-lg bg-[#FAF7F2] hover:bg-[#B45309] text-[#18181B] hover:text-white border border-[#E5DEC9] hover:border-[#B45309] text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Apply for this Trade <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3-Step Mobilisation Process */}
              <div className="rounded-2xl bg-[#F2ECE1] border border-[#E5DEC9] p-8 sm:p-10 mb-12">
                <div className="max-w-2xl mb-8">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#B45309] font-bold block mb-2">Fast-Track Mobilisation</span>
                  <h3 className="text-2xl font-extrabold text-[#18181B] uppercase">How Our Site Recruitment Works</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-[#FFFFFF] p-6 rounded-xl border border-[#E2D9C8]">
                    <span className="font-mono font-extrabold text-xl text-[#B45309] block mb-2">01</span>
                    <h4 className="text-sm font-bold text-[#18181B] uppercase mb-1.5">Submit Your Details</h4>
                    <p className="text-xs text-[#3F3F46] leading-relaxed">
                      Complete the operative registration form with your primary trade, CSCS/CPCS card status, and current location.
                    </p>
                  </div>

                  <div className="bg-[#FFFFFF] p-6 rounded-xl border border-[#E2D9C8]">
                    <span className="font-mono font-extrabold text-xl text-[#B45309] block mb-2">02</span>
                    <h4 className="text-sm font-bold text-[#18181B] uppercase mb-1.5">Vetting & Site Matching</h4>
                    <p className="text-xs text-[#3F3F46] leading-relaxed">
                      Our Manchester site resourcing coordinator reviews your credentials and matches you to active UK packages within 24–48 hours.
                    </p>
                  </div>

                  <div className="bg-[#FFFFFF] p-6 rounded-xl border border-[#E2D9C8]">
                    <span className="font-mono font-extrabold text-xl text-[#B45309] block mb-2">03</span>
                    <h4 className="text-sm font-bold text-[#18181B] uppercase mb-1.5">Induction & Start On Site</h4>
                    <p className="text-xs text-[#3F3F46] leading-relaxed">
                      Receive confirmed start dates, RAMS briefing, and site induction details directly from our contracts management team.
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Resourcing Helpline */}
              <div className="rounded-2xl bg-[#EDE5D5] border border-[#DFD5C0] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#B45309] font-bold block mb-1">Direct Workforce Enquiries</span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#18181B] uppercase">Available for Immediate Start?</h3>
                  <p className="text-sm text-[#3F3F46] mt-1 max-w-xl">
                    Call our Manchester office directly to speak with our site resourcing team about current slipform and RC frame starts.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`}
                    className="bg-[#18181B] hover:bg-[#B45309] text-white font-bold py-3.5 px-6 rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 transition shadow-sm"
                  >
                    <Phone className="w-4 h-4" /> Call {COMPANY_PROFILE.contact.office}
                  </a>
                  <a
                    href={`mailto:${COMPANY_PROFILE.contact.primaryEmail}`}
                    className="bg-[#FFFFFF] hover:bg-[#FAF7F2] text-[#18181B] border border-[#E2D9C8] font-bold py-3.5 px-6 rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 transition"
                  >
                    <Mail className="w-4 h-4 text-[#B45309]" /> {COMPANY_PROFILE.contact.primaryEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: CONTACT (EXACT DETAILS + FUNCTIONAL QUOTATION SUBMISSION) */}
        {currentRoute === 'contact' && (
          <div className="py-20 sm:py-24 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto mb-16 text-center">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-semibold mb-3">Get In Touch</span>
                <h1 className="text-[#18181B] mb-4">Contact & Quotations</h1>
                <p className="text-base sm:text-lg text-[#3F3F46]">
                  Submit tender drawings, request package estimates, or reach our operational management team.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
                {/* Contact Information Cards (Exact Verified Details) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-2xl bg-[#FFFFFF] p-7 border border-[#E5DEC9] space-y-4 shadow-xl">
                    <h3 className="text-[#18181B] mb-2">{COMPANY_PROFILE.contact.company}</h3>
                    
                    <div className="flex items-start gap-3 text-sm text-[#3F3F46]">
                      <MapPin className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#18181B]">Head Office Address:</strong>
                        <p className="mt-0.5 text-[#3F3F46]">
                          {COMPANY_PROFILE.contact.address.line1},<br />
                          {COMPANY_PROFILE.contact.address.city},<br />
                          {COMPANY_PROFILE.contact.address.postcode}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-[#3F3F46] pt-3 border-t border-[#E5DEC9]">
                      <Phone className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <div>
                          <strong className="text-[#645E55] block text-xs uppercase tracking-wider font-mono">Main Office:</strong>
                          <a 
                            href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`} 
                            className="hover:text-[#B45309] font-bold text-base text-[#18181B] inline-block font-mono"
                          >
                            {COMPANY_PROFILE.contact.office}
                          </a>
                        </div>
                        <div>
                          <strong className="text-[#645E55] block text-xs uppercase tracking-wider font-mono">Direct Mobile:</strong>
                          <a 
                            href={`tel:${COMPANY_PROFILE.contact.mobile.replace(/\s+/g, '')}`} 
                            className="hover:text-[#B45309] font-bold text-base text-[#18181B] inline-block font-mono"
                          >
                            {COMPANY_PROFILE.contact.mobile}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-[#3F3F46] pt-3 border-t border-[#E5DEC9]">
                      <Mail className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        <strong className="text-[#645E55] block text-xs uppercase tracking-wider font-mono">Email Addresses:</strong>
                        {COMPANY_PROFILE.contact.emails.map((em, idx) => (
                          <div key={idx} className="text-xs">
                            <a 
                              href={`mailto:${em.address}`} 
                              className="font-bold text-[#18181B] hover:text-[#B45309] underline block text-sm"
                            >
                              {em.address}
                            </a>
                            <span className="text-[11px] text-[#645E55]">{em.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-[#3F3F46] pt-3 border-t border-[#E5DEC9]">
                      <Clock className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#18181B]">Working Hours:</strong>
                        <p className="text-[#3F3F46]">Monday – Friday: 07:00 – 18:00</p>
                        <p className="text-xs text-[#645E55] mt-0.5">24/7 Shift Cover for Active Slipform Climbing Packages</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FFFFFF] p-6 border border-[#E5DEC9] shadow-xl">
                    <h4 className="text-[#18181B] text-sm mb-2">Connect on LinkedIn</h4>
                    <p className="text-xs text-[#645E55] mb-4">Follow live core slips, active crane operations, and milestones.</p>
                    <a 
                      href={COMPANY_PROFILE.contact.linkedin} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn-secondary w-full py-2.5 text-xs flex items-center justify-center gap-2 bg-[#FAF7F2] text-[#18181B] border-[#E5DEC9] hover:bg-[#F2ECE1]"
                    >
                      <svg className="w-4 h-4 fill-current text-[#B45309]" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                      <span>ZNB Construction LinkedIn</span>
                    </a>
                  </div>
                </div>

                {/* Quotation & Enquiry Form with Real Backend Transmission */}
                <div className="lg:col-span-7">
                  <div className="rounded-2xl bg-[#FFFFFF] p-8 border border-[#E5DEC9] shadow-xl">
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-semibold mb-2">Commercial & Technical Tenders</span>
                    <h2 className="text-[#18181B] mb-2">Request a Quote / Discuss Your Project</h2>
                    <p className="text-xs text-[#645E55] mb-6">
                      Upload project schedules, drawings, or bill of quantities for our estimating team.
                    </p>

                    {quoteSuccessMsg ? (
                      <div className="p-8 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-center">
                        <CheckCircle2 className="w-12 h-12 text-[#065F46] mx-auto mb-3" />
                        <h4 className="text-[#18181B]">Quotation Request Logged!</h4>
                        <p className="text-sm text-[#3F3F46] max-w-md mx-auto mb-4">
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
                          className="btn-amber text-xs mt-2 py-2.5 px-6"
                        >
                          Send Another Enquiry
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleQuoteSubmit} className="space-y-4">
                        {quoteErrorMsg && (
                          <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{quoteErrorMsg}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Your Name *</label>
                            <input 
                              required 
                              type="text" 
                              value={quoteName}
                              onChange={(e) => setQuoteName(e.target.value)}
                              placeholder="e.g. John Smith" 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-lg p-3 text-sm text-[#18181B] placeholder-[#645E55] focus:border-[#B45309] focus:outline-none" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Company Name *</label>
                            <input 
                              required 
                              type="text" 
                              value={quoteCompany}
                              onChange={(e) => setQuoteCompany(e.target.value)}
                              placeholder="e.g. Main Contracting Ltd" 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-lg p-3 text-sm text-[#18181B] placeholder-[#645E55] focus:border-[#B45309] focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Email Address *</label>
                            <input 
                              required 
                              type="email" 
                              value={quoteEmail}
                              onChange={(e) => setQuoteEmail(e.target.value)}
                              placeholder="john@contractor.co.uk" 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-lg p-3 text-sm text-[#18181B] placeholder-[#645E55] focus:border-[#B45309] focus:outline-none" 
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Telephone Number *</label>
                            <input 
                              required 
                              type="tel" 
                              value={quotePhone}
                              onChange={(e) => setQuotePhone(e.target.value)}
                              placeholder="0161 ... or 07..." 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-lg p-3 text-sm text-[#18181B] placeholder-[#645E55] focus:border-[#B45309] focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Required Service Package *</label>
                            <select 
                              value={quoteService}
                              onChange={(e) => setQuoteService(e.target.value)}
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-lg p-3 text-sm text-[#18181B] focus:border-[#B45309] focus:outline-none"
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
                            <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Project Location *</label>
                            <input 
                              required 
                              type="text" 
                              value={quoteLocation}
                              onChange={(e) => setQuoteLocation(e.target.value)}
                              placeholder="e.g. Manchester, London, Leeds" 
                              className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-lg p-3 text-sm text-[#18181B] placeholder-[#645E55] focus:border-[#B45309] focus:outline-none" 
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Attach Project Drawings / BoQ (PDF, DWG, ZIP up to 25MB)</label>
                          <input 
                            type="file" 
                            onChange={(e) => handleFileUpload(e, 'quote')}
                            accept=".pdf,.dwg,.zip,.docx,.xlsx"
                            className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-lg p-2 text-xs text-[#3F3F46] file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#B45309] file:text-white hover:file:bg-[#2563eb]" 
                          />
                          {quoteFile && (
                            <span className="block text-[11px] text-[#065F46] font-semibold mt-1 font-mono">
                              ✓ {quoteFile.name} ({(quoteFile.size / 1024).toFixed(0)} KB) attached
                            </span>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs uppercase font-bold text-[#3F3F46] mb-1 font-mono">Project Scope & Programme Details *</label>
                          <textarea 
                            required 
                            rows={4} 
                            value={quoteScopeMessage}
                            onChange={(e) => setQuoteScopeMessage(e.target.value)}
                            placeholder="Please provide details of concrete volume, slab depths, core heights, anticipated start dates, or specific programme requirements..." 
                            className="w-full bg-[#FFFFFF] border border-[#E5DEC9] text-[#18181B] rounded-lg p-3 text-sm text-[#18181B] placeholder-[#645E55] focus:border-[#B45309] focus:outline-none" 
                          />
                        </div>

                        <div className="flex items-start gap-2 pt-2">
                          <input 
                            required 
                            type="checkbox" 
                            id="consent" 
                            checked={quoteConsent}
                            onChange={(e) => setQuoteConsent(e.target.checked)}
                            className="mt-1 rounded border-[#E5DEC9] bg-[#FAF7F2] text-[#2F6FDE] focus:ring-0" 
                          />
                          <label htmlFor="consent" className="text-xs text-[#645E55]">
                            I consent to ZNB Construction Ltd storing and processing my details to reply to this commercial tender in accordance with the Privacy Policy.
                          </label>
                        </div>

                        <button 
                          type="submit" 
                          disabled={quoteSubmitting}
                          className="btn-amber w-full py-4 text-sm uppercase tracking-wider font-bold cursor-pointer disabled:opacity-50"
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
          <div className="py-20 sm:py-24 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-[#18181B] mb-6">Privacy Policy</h1>
              <div className="rounded-2xl bg-[#FFFFFF] p-8 border border-[#E5DEC9] space-y-4 text-sm text-[#3F3F46] leading-relaxed shadow-xl">
                <p><strong className="text-[#18181B]">Last Updated: November 2026</strong></p>
                <p>
                  ZNB Construction Ltd ("we", "us", or "our"), registered in England & Wales and operating from 32 Mersey Bank Avenue, Manchester, M21 7NN, is committed to protecting the privacy and personal data of our website visitors, clients, and operative applicants.
                </p>
                <h3 className="text-[#18181B] pt-2">1. Data We Collect</h3>
                <p>
                  When you submit a quotation request or register as a site operative, we collect relevant contact information including your name, company name, telephone number, email address, project location, and attached tender documents or CVs.
                </p>
                <h3 className="text-[#18181B] pt-2">2. How We Use Your Data</h3>
                <p>
                  Your information is used strictly to prepare commercial pricing, assess project feasibility, process employment/operative registrations, and communicate with you regarding your enquiry. We never sell or license personal data to third parties.
                </p>
                <h3 className="text-[#18181B] pt-2">3. Storage and Security</h3>
                <p>
                  All form submissions are transmitted securely via encrypted HTTPS channels. We implement strict technical safeguards to ensure that documents and commercial drawings are protected against unauthorized access.
                </p>
                <h3 className="text-[#18181B] pt-2">4. Your Rights</h3>
                <p>
                  Under UK GDPR and the Data Protection Act 2018, you have the right to request access to, rectification of, or erasure of your personal data. To exercise these rights, email enquiries@znbconstruction.co.uk.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: COOKIE POLICY */}
        {currentRoute === 'cookie-policy' && (
          <div className="py-20 sm:py-24 bg-[#FAF7F2] text-[#18181B]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-[#18181B] mb-6">Cookie Policy</h1>
              <div className="rounded-2xl bg-[#FFFFFF] p-8 border border-[#E5DEC9] space-y-4 text-sm text-[#3F3F46] leading-relaxed shadow-xl">
                <p><strong className="text-[#18181B]">Last Updated: November 2026</strong></p>
                <p>
                  This Cookie Policy explains how ZNB Construction Ltd uses cookies and similar technologies on znbconstruction.co.uk.
                </p>
                <h3 className="text-[#18181B] pt-2">1. What Are Cookies?</h3>
                <p>
                  Cookies are small text files placed on your device to ensure core website functionality, enable smooth page routing, and improve performance.
                </p>
                <h3 className="text-[#18181B] pt-2">2. Essential Cookies</h3>
                <p>
                  We only utilize technical session cookies strictly necessary to maintain your browser session, process quotation requests, and manage secure file uploads.
                </p>
                <h3 className="text-[#18181B] pt-2">3. Managing Cookies</h3>
                <p>
                  You can control or disable cookies through your web browser settings. Disabling essential cookies may impact certain interactive features such as the concrete volume estimator.
                </p>
              </div>
            </div>
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Comprehensive Refined Footer */}
      <footer className="bg-[#EAE2D3] border-t border-[#D6CCB8] pt-16 pb-12 text-[#3F3F46] text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3.5 sm:gap-4 mb-4">
              <img src="/assets/znb-logo.jpg" alt="ZNB Logo" className="h-14 w-auto rounded-lg border border-[#E5DEC9] shadow-sm" />
              <div>
                <span className="block font-extrabold text-[#18181B] text-xl tracking-tight">ZNB CONSTRUCTION LTD</span>
              </div>
            </div>
            <p className="text-sm text-[#3F3F46] leading-relaxed mb-6 max-w-sm">
              Established in Manchester in 2013, delivering full slipform packages, reinforced concrete works, formwork, reinforcement fixing, concrete placing and finishing, and skilled site operatives nationwide.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href={COMPANY_PROFILE.accreditations.chasCertPath} 
                target="_blank" 
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-xs text-[#065F46] font-bold hover:border-emerald-500/50 transition flex items-center gap-1.5"
                title="View Verified CHAS SSIP Certificate"
              >
                <ShieldCheck className="w-4 h-4 text-[#065F46]" /> CHAS SSIP 170693 (2027)
              </a>
              <span className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-xs text-[#3F3F46] font-semibold">
                Family-Run Business
              </span>
            </div>
          </div>

          {/* All 8 Specialist Services */}
          <div>
            <h4 className="text-[#18181B] font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-[#D6CCB8] pb-2">Specialist Services</h4>
            <ul className="space-y-2.5">
              {SERVICES_DATA.map(s => (
                <li key={s.id}>
                  <button onClick={() => openService(s.slug)} className="hover:text-[#B45309] transition text-left text-[#3F3F46] text-xs sm:text-sm cursor-pointer font-medium">
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#18181B] font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-[#D6CCB8] pb-2">Navigation</h4>
            <ul className="space-y-2.5">
              <li><button onClick={() => navigateTo('about', '/about')} className="hover:text-[#B45309] transition text-[#3F3F46] text-xs sm:text-sm cursor-pointer font-medium">About Us</button></li>
              <li><button onClick={() => navigateTo('team', '/team')} className="hover:text-[#B45309] transition text-[#3F3F46] text-xs sm:text-sm cursor-pointer font-medium">Our Management Team</button></li>
              <li><button onClick={() => navigateTo('projects', '/projects')} className="hover:text-[#B45309] transition text-[#3F3F46] text-xs sm:text-sm cursor-pointer font-medium">Case Studies Archive</button></li>
              <li><button onClick={() => navigateTo('health-safety', '/health-and-safety')} className="hover:text-[#B45309] transition text-[#3F3F46] text-xs sm:text-sm cursor-pointer font-medium">Health & Safety</button></li>
              <li><button onClick={() => navigateTo('careers', '/careers')} className="hover:text-[#B45309] transition text-[#3F3F46] text-xs sm:text-sm cursor-pointer font-medium">Careers & Operatives</button></li>
              <li><button onClick={() => navigateTo('contact', '/contact')} className="hover:text-[#B45309] transition text-[#3F3F46] text-xs sm:text-sm cursor-pointer font-medium">Contact & Quotations</button></li>
            </ul>
          </div>

          {/* Head Office Details */}
          <div>
            <h4 className="text-[#18181B] font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-[#D6CCB8] pb-2">Head Office</h4>
            <address className="not-italic space-y-2 text-[#3F3F46] text-xs sm:text-sm">
              <p className="font-semibold text-[#18181B]">{COMPANY_PROFILE.contact.company}</p>
              <p>{COMPANY_PROFILE.contact.address.line1}</p>
              <p>{COMPANY_PROFILE.contact.address.city}, {COMPANY_PROFILE.contact.address.postcode}</p>
              <p className="pt-2 text-[#18181B] font-bold">
                Office: <a href={`tel:${COMPANY_PROFILE.contact.office.replace(/\s+/g, '')}`} className="text-[#B45309] hover:underline">{COMPANY_PROFILE.contact.office}</a>
              </p>
              <p className="text-[#18181B] font-bold">
                Mobile: <a href={`tel:${COMPANY_PROFILE.contact.mobile.replace(/\s+/g, '')}`} className="text-[#B45309] hover:underline">{COMPANY_PROFILE.contact.mobile}</a>
              </p>
              <p className="text-[#B45309] font-semibold pt-1">
                Email: <a href={`mailto:${COMPANY_PROFILE.contact.primaryEmail}`} className="hover:underline">{COMPANY_PROFILE.contact.primaryEmail}</a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar with Privacy, Cookies, Copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#D6CCB8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#645E55]">
          <p>© {new Date().getFullYear()} ZNB Construction Ltd. All rights reserved. Registered in England & Wales.</p>
          <div className="flex items-center gap-6">
            <a href={COMPANY_PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#B45309] font-medium">
              LinkedIn
            </a>
            <button onClick={() => navigateTo('health-safety', '/health-and-safety')} className="hover:text-[#B45309] cursor-pointer font-medium">
              HSE Compliance
            </button>
            <button onClick={() => navigateTo('privacy-policy', '/privacy-policy')} className="hover:text-[#B45309] cursor-pointer font-medium">
              Privacy Policy
            </button>
            <button onClick={() => navigateTo('cookie-policy', '/cookie-policy')} className="hover:text-[#B45309] cursor-pointer font-medium">
              Cookie Policy
            </button>
          </div>
        </div>
      </footer>
    </div>
    </SmoothScrollProvider>
  );
}

export default App;
