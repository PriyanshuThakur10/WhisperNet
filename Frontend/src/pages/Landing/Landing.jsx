import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LucideMessageSquare, 
  LucideUsers, 
  LucideZap, 
  LucideLock, 
  LucideArrowRight, 
  LucideCheckCircle2, 
  LucideMail, 
  LucidePhone, 
  LucideMapPin, 
  LucideSend,
  LucideGlobe,
  LucideMenu,
  LucideX
} from 'lucide-react';
import { useAuth } from '@/hooks/context/useAuth';

export const Landing = () => {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000); // clear after 5s
    }, 1200);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const isLoggedIn = auth?.user && auth?.token;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-slack-medium selection:text-white overflow-x-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-slack-medium/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-900 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slack to-indigo-600 flex items-center justify-center shadow-lg shadow-slack/20">
                <LucideMessageSquare className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slack-medium bg-clip-text text-transparent">
                WhisperNet
              </span>
            </div>

            {/* Desktop Navigation links */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('features')} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</button>
              <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">About</button>
              <button onClick={() => scrollToSection('contact')} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Contact Us</button>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-4">
              {isLoggedIn ? (
                <button
                  onClick={() => navigate('/home')}
                  className="group relative px-5 py-2.5 rounded-xl bg-gradient-to-r from-slack to-slack-medium text-white text-sm font-semibold shadow-lg shadow-slack/20 hover:shadow-slack/35 transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-1.5"
                >
                  Go to Dashboard
                  <LucideArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              ) : (
                <>
                  <Link
                    to="/auth/signin"
                    className="text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/auth/signup"
                    className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-semibold hover:bg-slate-800 transition-colors shadow-inner"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none"
              >
                {mobileMenuOpen ? <LucideX className="w-6 h-6" /> : <LucideMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950 border-b border-slate-900 animate-in fade-in-50 slide-in-from-top-5 duration-200">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              <button
                onClick={() => scrollToSection('features')}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-400 hover:text-white hover:bg-slate-900"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-400 hover:text-white hover:bg-slate-900"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-400 hover:text-white hover:bg-slate-900"
              >
                Contact Us
              </button>
              
              <div className="pt-4 pb-2 border-t border-slate-900 flex flex-col gap-2 px-3">
                {isLoggedIn ? (
                  <button
                    onClick={() => navigate('/home')}
                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-slack to-slack-medium text-white text-center font-semibold text-sm shadow-md"
                  >
                    Go to Dashboard
                  </button>
                ) : (
                  <>
                    <Link
                      to="/auth/signin"
                      className="w-full py-2 rounded-lg text-slate-300 text-center font-medium text-base hover:bg-slate-900 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/auth/signup"
                      className="w-full py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-white text-center font-semibold text-sm hover:bg-slate-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-24 md:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col text-center lg:text-left">
            <div className="inline-flex self-center lg:self-start items-center gap-1.5 px-3 py-1.5 rounded-full bg-slack/10 border border-slack-medium/20 text-xs font-semibold text-slack-medium mb-6">
              <LucideZap className="w-3.5 h-3.5" />
              <span>Real-Time Team Sync Redefined</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Connect, Collaborate, & <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-slack-medium via-indigo-400 to-slack bg-clip-text text-transparent">
                Whisper Securely.
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              WhisperNet organizes all your team discussions, workspace files, and payment configurations into one central, lag-free communication hub. Fast, secure, and built for remote operations.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {isLoggedIn ? (
                <button
                  onClick={() => navigate('/home')}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-slack to-slack-medium text-white font-bold hover:shadow-lg hover:shadow-slack/25 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Enter Your Workspace
                  <LucideArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <>
                  <Link
                    to="/auth/signup"
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-slack to-slack-medium text-white font-bold hover:shadow-lg hover:shadow-slack/25 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    Get Started Free
                    <LucideArrowRight className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={() => scrollToSection('features')}
                    className="px-8 py-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold hover:bg-slate-800 hover:text-white transition-all duration-200"
                  >
                    Explore Features
                  </button>
                </>
              )}
            </div>
          </div>
          
          {/* Mock Dashboard Illustration / Glass Card */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 animate-in fade-in-50 slide-in-from-right-10 duration-700">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-slack to-indigo-500 rounded-3xl blur-xl opacity-35" />
            <div className="relative bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-sm">
              {/* App Mock Window Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-xs text-slate-500 font-mono tracking-wider">whispernet.app</div>
                <div className="w-8" />
              </div>
              
              {/* Mock Sidebar + Workspace View */}
              <div className="grid grid-cols-12 gap-4 pt-4 h-64 text-left">
                {/* Mock Sidebar */}
                <div className="col-span-4 border-r border-slate-800/50 pr-2 space-y-3">
                  <div className="h-6 bg-slate-800/80 rounded-md flex items-center px-2 text-[10px] font-bold text-slate-300">
                    🌐 Whisper Workspace
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-4 bg-slack/20 rounded px-1.5 flex items-center text-[9px] text-slack-medium font-medium">
                      # general
                    </div>
                    <div className="h-4 hover:bg-slate-800/40 rounded px-1.5 flex items-center text-[9px] text-slate-400">
                      # announcements
                    </div>
                    <div className="h-4 hover:bg-slate-800/40 rounded px-1.5 flex items-center text-[9px] text-slate-400">
                      # tech-talk
                    </div>
                  </div>
                  <div className="pt-2">
                    <div className="text-[8px] text-slate-600 font-bold tracking-wider uppercase mb-1">Direct Messages</div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <span className="text-[9px] text-slate-400">Sarah Connor</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <span className="text-[9px] text-slate-400">John Doe</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Mock Main Chat */}
                <div className="col-span-8 flex flex-col justify-between pl-1">
                  <div className="space-y-3 overflow-y-auto max-h-[170px] pr-1">
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded bg-slack flex items-center justify-center text-[9px] font-bold text-white">SC</div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold text-slate-300">Sarah Connor</span>
                          <span className="text-[8px] text-slate-600">12:34 PM</span>
                        </div>
                        <p className="text-[9px] text-slate-400 mt-0.5">Welcome everyone! Our real-time pipeline is fully configured.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded bg-indigo-600 flex items-center justify-center text-[9px] font-bold text-white">JD</div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold text-slate-300">John Doe</span>
                          <span className="text-[8px] text-slate-600">12:35 PM</span>
                        </div>
                        <p className="text-[9px] text-slate-400 mt-0.5">WhisperNet feels incredibly responsive! Instant websocket push works.</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Mock Input */}
                  <div className="mt-2 bg-slate-950 border border-slate-800 rounded-lg p-1.5 flex items-center justify-between">
                    <span className="text-[9px] text-slate-600">Message #general...</span>
                    <LucideSend className="w-3.5 h-3.5 text-slack-medium" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-900/40 border-y border-slate-900 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Everything Your Team Needs in One Place
            </h2>
            <p className="mt-4 text-slate-400 leading-relaxed text-base">
              A comprehensive set of tools designed to remove friction, build alignment, and accelerate project momentum.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="group relative bg-slate-950 p-6 rounded-2xl border border-slate-850 hover:border-slack/50 transition-all duration-300 hover:shadow-xl hover:shadow-slack/5">
              <div className="w-12 h-12 rounded-xl bg-slack/10 border border-slack-medium/20 flex items-center justify-center text-slack-medium mb-5 transition-transform duration-300 group-hover:scale-110">
                <LucideMessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-200">Real-time WebSockets</h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Connect and push chats instantaneously. Powered by unified socket controller architecture on Node/Express server.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-slate-950 p-6 rounded-2xl border border-slate-850 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5 transition-transform duration-300 group-hover:scale-110">
                <LucideUsers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-200">Flexible Workspaces</h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Create separate workspace contexts for different companies or teams. Join instantly with clean link redirection.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-slate-950 p-6 rounded-2xl border border-slate-850 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 transition-transform duration-300 group-hover:scale-110">
                <LucideLock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-200">Secure Access Control</h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Password hashing via bcrypt and robust verification workflows using active background message-queue delivery.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group relative bg-slate-950 p-6 rounded-2xl border border-slate-850 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-5 transition-transform duration-300 group-hover:scale-110">
                <LucideZap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-200">Premium Integrations</h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Unlock specialized workspaces or payment layers natively backed by integrated Razorpay APIs and Mongoose tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-slack to-indigo-600 rounded-3xl blur-lg opacity-25" />
            <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8 overflow-hidden">
              <div className="space-y-6">
                <div>
                  <h4 className="text-3xl font-extrabold text-white">99.99%</h4>
                  <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Websocket Uptime</p>
                </div>
                <div className="h-px bg-slate-850" />
                <div>
                  <h4 className="text-3xl font-extrabold text-white">&lt; 50ms</h4>
                  <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Message Sync Latency</p>
                </div>
                <div className="h-px bg-slate-850" />
                <div>
                  <h4 className="text-3xl font-extrabold text-white">2048-bit</h4>
                  <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Encryption Standards</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
              <LucideGlobe className="w-3.5 h-3.5" />
              <span>Built for Remote Teams</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Bridging the gap between speed, convenience, and absolute security.
            </h2>
            
            <p className="text-slate-400 leading-relaxed">
              WhisperNet was engineered as a response to complex, bloated teamwork workspaces. We believe that direct, channelized messaging should be lightning-fast without compromising safety.
            </p>
            
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <LucideCheckCircle2 className="w-5 h-5 text-emerald-450 shrink-0" />
                <span className="text-sm font-medium text-slate-200">Decoupled Express APIs and isolated queue workers for maximum throughput</span>
              </div>
              <div className="flex items-center gap-3">
                <LucideCheckCircle2 className="w-5 h-5 text-emerald-450 shrink-0" />
                <span className="text-sm font-medium text-slate-200">Dynamic UI interfaces responsive to desktop, tablet, and mobile views</span>
              </div>
              <div className="flex items-center gap-3">
                <LucideCheckCircle2 className="w-5 h-5 text-emerald-450 shrink-0" />
                <span className="text-sm font-medium text-slate-200">Real-time socket rooms matching specific Workspace configurations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900/40 border-t border-slate-900 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact Details Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slack/10 border border-slack-medium/20 text-xs font-semibold text-slack-medium mb-6">
                  <LucideMail className="w-3.5 h-3.5" />
                  <span>Get In Touch</span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Let's hear from you.
                </h2>
                
                <p className="mt-4 text-slate-400 leading-relaxed max-w-sm">
                  Have questions about our custom payment workspaces or socket-server architecture? Drop a note and we will reply as soon as possible.
                </p>
              </div>
              
              <div className="mt-8 space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-slack/55 transition-colors">
                    <LucideMail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Email Us</p>
                    <a href="mailto:support@whispernet.app" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">support@whispernet.app</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-indigo-500/55 transition-colors">
                    <LucidePhone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Call Us</p>
                    <a href="tel:+18005550199" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">+1 (800) 555-0199</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-emerald-500/55 transition-colors">
                    <LucideMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Our Headquarters</p>
                    <p className="text-sm font-medium text-slate-300">100 Silicon Boulevard, Ste 400, San Francisco, CA</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Interactive Contact Form */}
            <div className="lg:col-span-7 relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-slack to-indigo-600 rounded-2xl blur-lg opacity-15" />
              <div className="relative bg-slate-950 border border-slate-850 rounded-2xl p-6 sm:p-10 shadow-2xl">
                
                {submitSuccess ? (
                  <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in-50 zoom-in-95 duration-300">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                      <LucideCheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Message Transmitted!</h3>
                    <p className="mt-3 text-slate-400 max-w-sm">
                      We have received your inquiries successfully. One of our WhisperNet technicians will contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-slate-900/50 border border-slate-800 focus:border-slack focus:ring-1 focus:ring-slack rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-650 transition-all outline-none"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-slate-900/50 border border-slate-800 focus:border-slack focus:ring-1 focus:ring-slack rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-650 transition-all outline-none"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Message</label>
                      <textarea
                        name="message"
                        id="message"
                        required
                        rows="4"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Write your suggestions or inquiries here..."
                        className="w-full bg-slate-900/50 border border-slate-800 focus:border-slack focus:ring-1 focus:ring-slack rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-650 transition-all outline-none resize-none"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-slack to-slack-medium text-white font-bold text-sm shadow-lg shadow-slack/25 hover:shadow-slack/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <LucideSend className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
                
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-slack to-indigo-600 flex items-center justify-center">
              <LucideMessageSquare className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight text-slate-200">
              WhisperNet
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-xs text-slate-500 font-medium">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-slate-300 transition-colors">Back to top</button>
            <button onClick={() => scrollToSection('features')} className="hover:text-slate-300 transition-colors">Features</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-slate-300 transition-colors">About</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-slate-300 transition-colors">Contact Us</button>
          </div>
          
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} WhisperNet Inc. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
};
