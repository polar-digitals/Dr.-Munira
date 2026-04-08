import { ArrowRight, MapPin, Phone, Star, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* HERO SECTION */}
      <section className="relative h-screen max-h-[900px] min-h-[600px] flex flex-col px-6 md:px-12 lg:px-24 pt-0 pb-8 overflow-hidden">
        {/* Hero Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-y-0 right-0 w-full md:w-4/5 lg:w-3/4">
            <div className="absolute inset-0 bg-gradient-to-r from-[#EBF1F5] from-10% via-[#EBF1F5]/80 via-50% to-transparent z-10" />
            <Image 
              src="/hero.png" 
              alt="Hero Background" 
              fill 
              className="object-cover object-center md:object-right"
              priority
            />
          </div>
        </div>

        {/* Navbar */}
        <nav className="relative z-10 flex justify-between items-center py-3 mb-4 md:mb-6">
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" alt="Dr. Munira Logo" width={24} height={24} className="w-6 h-6" />
            <span className="font-serif text-lg font-bold tracking-tight">DR. MUNIRA</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6 text-[11px] font-medium tracking-wide uppercase">
              <a href="#about" className="hover:text-[#ECB613] transition-colors">About</a>
              <a href="#services" className="hover:text-[#ECB613] transition-colors">Services</a>
              <a href="#contact" className="hover:text-[#ECB613] transition-colors">Contact</a>
            </div>
            <a href="#contact" className="hidden md:inline-flex items-center justify-center px-5 py-2 bg-[#0B0C0C] text-[#EBF1F5] rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#ECB613] hover:text-[#0B0C0C] transition-all">
              Book Appointment <ArrowRight className="ml-2 w-3 h-3" />
            </a>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex items-center h-full">
          <div className="flex flex-col items-start max-w-xl">
            {/* Trust Indicator */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-7 h-7 rounded-full bg-[#0B0C0C]/20 border-2 border-[#EBF1F5] flex items-center justify-center text-[8px]">M</div>
                ))}
                <div className="w-7 h-7 rounded-full bg-[#ECB613] border-2 border-[#EBF1F5] flex items-center justify-center text-[#0B0C0C] text-xs font-bold">+</div>
              </div>
              <div className="flex flex-col">
                <div className="flex text-[#ECB613] text-[10px]">
                  <Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" />
                </div>
                <span className="text-[9px] font-medium opacity-80">Based on 20K+ Reviews</span>
              </div>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] font-medium mb-4">
              The Art of <br />
              <span className="italic text-[#ECB613]">Perfect</span> Smiles.
            </h1>
            <p className="text-sm leading-relaxed opacity-80 mb-6 max-w-md">
              Experience world-class dental care in a calm, premium environment. We blend advanced technology with a gentle touch to give you the smile you deserve.
            </p>
            <div className="flex items-center gap-6">
              <a href="#contact" className="inline-flex items-center justify-center px-5 py-2.5 bg-[#0B0C0C] text-[#EBF1F5] rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#ECB613] hover:text-[#0B0C0C] transition-all">
                Book Appointment <ArrowRight className="ml-2 w-3 h-3" />
              </a>
              <a href="#services" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#ECB613] transition-colors flex items-center">
                What we do <ArrowRight className="ml-2 w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#0B0C0C] text-[#EBF1F5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="relative w-full aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden border border-[#EBF1F5]/10">
            <Image 
              src="/About.png" 
              alt="About Dr. Munira" 
              fill 
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] font-medium mb-8">Beyond Dentistry.</h2>
            <p className="text-sm leading-relaxed opacity-80 max-w-xl">
              At Dr. Munira Specialty Clinic, we believe that a healthy smile is the foundation of confidence. Our clinic is designed to provide a serene, stress-free experience from the moment you walk in. With a commitment to excellence and a focus on your comfort, we deliver precise, personalized care that transforms not just your teeth, but your overall well-being. Trust us to bring out your best smile with professionalism and grace.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 md:mb-32 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] font-medium mb-4">Our Expertise</h2>
              <p className="text-sm leading-relaxed opacity-80">Comprehensive dental solutions tailored to your unique needs, delivered with precision and care.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16 mb-32">
            {[
              { title: "Aesthetic Dentistry", desc: "Veneers, teeth whitening, and complete smile makeovers designed to enhance your natural beauty." },
              { title: "Restorative Care", desc: "Implants, crowns, and bridges that restore function and aesthetics with long-lasting results." },
              { title: "Orthodontics", desc: "Clear aligners and modern braces to perfectly align your teeth for a healthier, straighter smile." }
            ].map((service, i) => (
              <div key={i} className="flex flex-col border-t border-[#0B0C0C]/20 pt-8">
                <h3 className="font-serif text-2xl md:text-3xl font-medium mb-4">{service.title}</h3>
                <p className="text-sm leading-relaxed opacity-80 mb-8 flex-1">{service.desc}</p>
                <div className="w-full aspect-[4/3] bg-[#0B0C0C]/5 flex items-center justify-center border border-[#0B0C0C]/10">
                  <span className="text-xs uppercase tracking-widest opacity-40 font-medium">Service Image</span>
                </div>
              </div>
            ))}
          </div>

          {/* Transformations & Case Studies */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-4 items-center">
              <div className="aspect-[3/4] bg-[#0B0C0C]/5 flex items-center justify-center border border-[#0B0C0C]/10">
                 <span className="text-xs uppercase tracking-widest opacity-40 font-medium">Before</span>
              </div>
              <div className="aspect-[3/4] bg-[#0B0C0C]/5 flex items-center justify-center border border-[#0B0C0C]/10">
                 <span className="text-xs uppercase tracking-widest opacity-40 font-medium">After</span>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="font-serif text-3xl md:text-4xl lg:text-[2.5rem] leading-[1.1] font-medium mb-4">Transformations</h3>
              <p className="text-sm leading-relaxed opacity-80 mb-6">
                See the difference precision dentistry can make. Our case studies highlight real patient journeys, showcasing dramatic improvements in both aesthetics and oral health.
              </p>
              <ul className="space-y-3 mb-8">
                {["Complete Smile Makeover", "Full Mouth Rehabilitation", "Advanced Implant Placement"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#ECB613]" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Testimonials */}
          <div className="bg-[#EBF1F5] border border-[#0B0C0C]/10 p-12 md:p-20 text-center">
            <Star className="w-6 h-6 text-[#ECB613] mx-auto mb-6" />
            <p className="font-serif text-2xl md:text-3xl lg:text-[2.5rem] leading-[1.1] font-medium mb-6 max-w-4xl mx-auto">
              "The level of care and professionalism at Dr. Munira's clinic is unmatched. I finally have the confidence to smile freely. A truly premium experience."
            </p>
            <div className="text-[11px] font-bold uppercase tracking-widest">
              — Sarah T., Patient
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#0B0C0C] text-[#EBF1F5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] font-medium mb-6">Visit Our Clinic</h2>
            <p className="text-sm leading-relaxed opacity-80 mb-10 max-w-md">
              Ready to transform your smile? Reach out to us to schedule your private consultation.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-full bg-[#ECB613]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#ECB613]" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest mb-1 opacity-60">Location</h4>
                  <p className="text-sm font-medium">Shemkit BLDG - 1st floor<br/>Addis Ababa</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-full bg-[#ECB613]/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#ECB613]" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest mb-1 opacity-60">Phone</h4>
                  <p className="text-sm font-medium">+251 96 701 1760</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#EBF1F5] p-2 md:p-4 flex flex-col justify-center rounded-xl overflow-hidden">
            <iframe 
              src="https://maps.google.com/maps?q=Shemkit%20BLDG,%20Addis%20Ababa&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '350px' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-6 md:px-12 lg:px-24 bg-[#0B0C0C] text-[#EBF1F5] border-t border-[#EBF1F5]/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Dr. Munira Logo" width={20} height={20} className="w-5 h-5 opacity-80" />
          <span className="font-serif text-lg font-normal tracking-tight">DR. MUNIRA</span>
        </div>
        <div className="text-[11px] font-normal uppercase tracking-widest opacity-60">
          &copy; {new Date().getFullYear()} DR. MUNIRA SPECIALTY CLINIC. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </main>
  );
}
