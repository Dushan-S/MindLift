import { Link } from 'react-router-dom'
import { 
  MessageCircle, 
  Activity, 
  BookOpen, 
  Users,
  Quote,
  Flower2,
  Shield,
  Lock,
  BarChart3,
  HeartHandshake
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-16 px-margin-mobile lg:px-margin-desktop min-h-[600px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/Hero.png"
            alt="Person meditating peacefully with mountain sunrise view"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="max-w-container mx-auto relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-7 mt-16">
              <h1 className="text-[42px] leading-[52px] font-bold text-[#334d38] tracking-tight">
                You are not alone, <br />
                Hope begins with one step.
              </h1>
              <p className="text-[16px] leading-[26px] text-onsurface-variant max-w-[520px]">
                MindLift is a safe and supportive space where you can track your own emotions, keep a private journal, share experiences anonymously, and connect with people who understand your journey helping you heal and grow, one step at a time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-6 py-2 bg-primary text-white text-[14px] font-semibold rounded-xl hover:bg-primary/90 transition-all shadow-ambient hover:shadow-ambient-hover"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-6 py-2 bg-surface-container text-onsurface text-[14px] font-semibold rounded-xl hover:bg-surface-container-high transition-all"
                >
                  Sign In
                </Link>
              </div>
            </div>

            {/* Right side - empty to maintain grid layout */}
            <div></div>
          </div>
        </div>
      </section>

      {/* Support for Every Step Section */}
      <section className="py-20 px-margin-mobile lg:px-margin-desktop bg-surface-container-low">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-[38px] leading-[46px] font-bold text-[#334d38] mb-4 tracking-tight">
              Support for Every Step
            </h2>
            <p className="text-[15px] leading-[24px] text-onsurface-variant max-w-xl mx-auto">
              Explore safe tools and trusted support designed to help you reflect, connect, and move forward with hope.
            </p>
          </div>

          {/* 4-Card Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-[1100px] mx-auto">
            {/* Card 1 */}
            <div className="bg-surface rounded-[24px] p-5 shadow-sm border border-outline-variant hover:shadow-ambient transition-all group h-full flex flex-col">
              <div className="w-11 h-11 rounded-lg border-2 border-primary flex items-center justify-center mb-3.5">
                <MessageCircle className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
              <h3 className="text-[18px] leading-[26px] font-semibold text-primary mb-1">
                Anonymous Community
              </h3>
              <p className="text-[12px] leading-[17px] font-medium text-onsurface-variant mb-2.5">
                Share Without Fear
              </p>
              <p className="text-[14px] leading-[20px] text-onsurface-variant flex-grow">
                Share your thoughts, experiences, and recovery stories safely without revealing your identity.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-surface rounded-[24px] p-5 shadow-sm border border-outline-variant hover:shadow-ambient transition-all group h-full flex flex-col">
              <div className="w-11 h-11 rounded-lg border-2 border-primary flex items-center justify-center mb-3.5">
                <Activity className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
              <h3 className="text-[18px] leading-[26px] font-semibold text-primary mb-1">
                Mood & Habit Tracker
              </h3>
              <p className="text-[12px] leading-[17px] font-medium text-onsurface-variant mb-2.5">
                Understand Your Patterns
              </p>
              <p className="text-[14px] leading-[20px] text-onsurface-variant flex-grow">
                Track emotions and daily habits to discover patterns that support your healing journey.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-surface rounded-[24px] p-5 shadow-sm border border-outline-variant hover:shadow-ambient transition-all group h-full flex flex-col">
              <div className="w-11 h-11 rounded-lg border-2 border-primary flex items-center justify-center mb-3.5">
                <BookOpen className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
              <h3 className="text-[18px] leading-[26px] font-semibold text-primary mb-1">
                Private Journaling
              </h3>
              <p className="text-[12px] leading-[17px] font-medium text-onsurface-variant mb-2.5">
                Reflect Safely
              </p>
              <p className="text-[14px] leading-[20px] text-onsurface-variant flex-grow">
                Keep personal reflections in a secure space designed for clarity, growth, and emotional balance.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-surface rounded-[24px] p-5 shadow-sm border border-outline-variant hover:shadow-ambient transition-all group h-full flex flex-col">
              <div className="w-11 h-11 rounded-lg border-2 border-primary flex items-center justify-center mb-3.5">
                <Users className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
              <h3 className="text-[18px] leading-[26px] font-semibold text-primary mb-1">
                Guided Support
              </h3>
              <p className="text-[12px] leading-[17px] font-medium text-onsurface-variant mb-2.5">
                Connect With Care
              </p>
              <p className="text-[14px] leading-[20px] text-onsurface-variant flex-grow">
                Reach compassionate volunteers and verified professionals when you need someone to listen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Steps to Your Peace of Mind Section */}
      <section className="py-16 px-margin-mobile lg:px-margin-desktop bg-[#334d38]">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-14">
            <h2 className="text-[32px] leading-[40px] font-bold text-white mb-4 tracking-tight">
              Simple Steps to Your Peace of Mind
            </h2>
            <p className="text-[14px] leading-[22px] text-white/90 max-w-xl mx-auto">
              Getting started with MindLift is safe, anonymous, and takes less than a minute.
            </p>
          </div>

          {/* Steps Grid - Single Row on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {/* Step 01 */}
            <div className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 hover:border-white/40 hover:bg-white/15 transition-all duration-300">
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <Lock className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <span className="text-[11px] font-semibold tracking-wider text-white/80 group-hover:text-white transition-colors">
                  STEP 01
                </span>
              </div>
              <h3 className="text-[17px] leading-[24px] font-semibold text-white mb-2">
                Secure Account
              </h3>
              <p className="text-[13px] leading-[20px] text-white/80">
                Sign up and log in securely. Your identity is fully protected, allowing you to experience MindLift safely.
              </p>
            </div>

            {/* Step 02 */}
            <div className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 hover:border-white/40 hover:bg-white/15 transition-all duration-300">
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <span className="text-[11px] font-semibold tracking-wider text-white/80 group-hover:text-white transition-colors">
                  STEP 02
                </span>
              </div>
              <h3 className="text-[17px] leading-[24px] font-semibold text-white mb-2">
                Engage Anonymously
              </h3>
              <p className="text-[13px] leading-[20px] text-white/80">
                Share your thoughts on the community forum or comment on others' posts completely anonymously.
              </p>
            </div>

            {/* Step 03 */}
            <div className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 hover:border-white/40 hover:bg-white/15 transition-all duration-300">
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <BarChart3 className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <span className="text-[11px] font-semibold tracking-wider text-white/80 group-hover:text-white transition-colors">
                  STEP 03
                </span>
              </div>
              <h3 className="text-[17px] leading-[24px] font-semibold text-white mb-2">
                Track & Learn
              </h3>
              <p className="text-[13px] leading-[20px] text-white/80">
                Monitor your daily moods, reflect via your private journal, and read insightful expert blogs.
              </p>
            </div>

            {/* Step 04 */}
            <div className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 hover:border-white/40 hover:bg-white/15 transition-all duration-300">
              <div className="mb-4">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <HeartHandshake className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <span className="text-[11px] font-semibold tracking-wider text-white/80 group-hover:text-white transition-colors">
                  STEP 04
                </span>
              </div>
              <h3 className="text-[17px] leading-[24px] font-semibold text-white mb-2">
                Expert Support
              </h3>
              <p className="text-[13px] leading-[20px] text-white/80">
                Whenever you feel overwhelmed, easily reach out and connect with vetted professional counselors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Healing Together Section */}
      <section className="py-20 px-margin-mobile lg:px-margin-desktop bg-background">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[38px] leading-[46px] font-bold text-[#334d38] mb-4 tracking-tight">
              Healing Together, Embracing New Beginnings
            </h2>
            <p className="text-[15px] leading-[24px] text-onsurface-variant max-w-2xl mx-auto">
              Real stories from real people who conquered their darkest moments and found their light through MindLift.
            </p>
          </div>

          {/* Cards Container with Horizontal Scroll */}
          <div className="relative">
            <div className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-4 pb-4 scrollbar-hide">
              {/* Card 1 - Drug Addiction Recovery */}
              <div className="flex-none w-full md:w-[calc(33.333%-12px)] snap-start">
                <div className="bg-[#F2EBE1] rounded-xl p-5 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl text-gray-300 font-serif leading-none">"</span>
                    <span className="inline-block px-2.5 py-1 bg-white/60 text-[#334d38] text-[10px] font-semibold rounded-full">
                      Drug Addiction Recovery
                    </span>
                  </div>
                  <p className="text-[13px] leading-[21px] text-[#2C2C2C] mb-5 flex-grow">
                    I was trapped in a cycle of substance abuse for three years, feeling completely isolated. MindLift gave me a safe space to start tracking my life and eventually connect with professionals. Today, I am 18 months clean.
                  </p>
                  <div className="pt-4 border-t border-[#D4C5B0]">
                    <p className="text-[14px] font-semibold text-[#334d38] mb-0.5">Roshan Perera</p>
                    <p className="text-[11px] text-[#6B6B6B]">Recovery Journey</p>
                  </div>
                </div>
              </div>

              {/* Card 2 - Academic Stress */}
              <div className="flex-none w-full md:w-[calc(33.333%-12px)] snap-start">
                <div className="bg-[#F2EBE1] rounded-xl p-5 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl text-gray-300 font-serif leading-none">"</span>
                    <span className="inline-block px-2.5 py-1 bg-white/60 text-[#334d38] text-[10px] font-semibold rounded-full">
                      Exam & Academic Stress
                    </span>
                  </div>
                  <p className="text-[13px] leading-[21px] text-[#2C2C2C] mb-5 flex-grow">
                    The intense final-year pressure was causing me daily panic attacks. Using the daily mood tracker helped me realize my triggers, and the community gave me practical ways to manage my studies without breaking down.
                  </p>
                  <div className="pt-4 border-t border-[#D4C5B0]">
                    <p className="text-[14px] font-semibold text-[#334d38] mb-0.5">Minoli Fernando</p>
                    <p className="text-[11px] text-[#6B6B6B]">Student Success</p>
                  </div>
                </div>
              </div>

              {/* Card 3 - Clinical Depression */}
              <div className="flex-none w-full md:w-[calc(33.333%-12px)] snap-start">
                <div className="bg-[#F2EBE1] rounded-xl p-5 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl text-gray-300 font-serif leading-none">"</span>
                    <span className="inline-block px-2.5 py-1 bg-white/60 text-[#334d38] text-[10px] font-semibold rounded-full">
                      Depression Warrior
                    </span>
                  </div>
                  <p className="text-[13px] leading-[21px] text-[#2C2C2C] mb-5 flex-grow">
                    Clinical depression made it impossible to even look at my laptop. Reading the expert wellness blogs here gave me tiny, achievable daily habits. Knowing I wasn't alone kept me moving forward day by day.
                  </p>
                  <div className="pt-4 border-t border-[#D4C5B0]">
                    <p className="text-[14px] font-semibold text-[#334d38] mb-0.5">Kasun Jayasinghe</p>
                    <p className="text-[11px] text-[#6B6B6B]">Healing Path</p>
                  </div>
                </div>
              </div>

              {/* Card 4 - Corporate Burnout */}
              <div className="flex-none w-full md:w-[calc(33.333%-12px)] snap-start">
                <div className="bg-[#F2EBE1] rounded-xl p-5 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl text-gray-300 font-serif leading-none">"</span>
                    <span className="inline-block px-2.5 py-1 bg-white/60 text-[#334d38] text-[10px] font-semibold rounded-full">
                      Corporate Burnout
                    </span>
                  </div>
                  <p className="text-[13px] leading-[21px] text-[#2C2C2C] mb-5 flex-grow">
                    Work stress completely destroyed my work-life balance and mental peace. Through MindLift's 'Find Support' feature, I privately reached out to a verified career counselor. It was the best decision I ever made.
                  </p>
                  <div className="pt-4 border-t border-[#D4C5B0]">
                    <p className="text-[14px] font-semibold text-[#334d38] mb-0.5">Dilani Silva</p>
                    <p className="text-[11px] text-[#6B6B6B]">Career Wellness</p>
                  </div>
                </div>
              </div>

              {/* Card 5 - Social Anxiety */}
              <div className="flex-none w-full md:w-[calc(33.333%-12px)] snap-start">
                <div className="bg-[#F2EBE1] rounded-xl p-5 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl text-gray-300 font-serif leading-none">"</span>
                    <span className="inline-block px-2.5 py-1 bg-white/60 text-[#334d38] text-[10px] font-semibold rounded-full">
                      Anxiety Management
                    </span>
                  </div>
                  <p className="text-[13px] leading-[21px] text-[#2C2C2C] mb-5 flex-grow">
                    My social anxiety was so severe that I stopped talking to friends. The anonymous community forum allowed me to express myself safely at first, giving me the confidence to slowly rebuild my real-world relationships.
                  </p>
                  <div className="pt-4 border-t border-[#D4C5B0]">
                    <p className="text-[14px] font-semibold text-[#334d38] mb-0.5">Thisara Wijesinghe</p>
                    <p className="text-[11px] text-[#6B6B6B]">Social Healing</p>
                  </div>
                </div>
              </div>

              {/* Card 6 - PTSD & Trauma */}
              <div className="flex-none w-full md:w-[calc(33.333%-12px)] snap-start">
                <div className="bg-[#F2EBE1] rounded-xl p-5 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl text-gray-300 font-serif leading-none">"</span>
                    <span className="inline-block px-2.5 py-1 bg-white/60 text-[#334d38] text-[10px] font-semibold rounded-full">
                      PTSD & Trauma Healing
                    </span>
                  </div>
                  <p className="text-[13px] leading-[21px] text-[#2C2C2C] mb-5 flex-grow">
                    Dealing with past emotional trauma felt like carrying an anchor. The secure digital journal on MindLift became my private sanctuary to pour out my thoughts every night, letting me slowly heal at my own pace.
                  </p>
                  <div className="pt-4 border-t border-[#D4C5B0]">
                    <p className="text-[14px] font-semibold text-[#334d38] mb-0.5">Amanda Alwis</p>
                    <p className="text-[11px] text-[#6B6B6B]">Inner Peace</p>
                  </div>
                </div>
              </div>
            </div>

            {/* More Stories Button */}
            <div className="flex justify-end mt-6">
              <button 
                className="bg-[#2D4A3E] text-white px-4 py-2 rounded-full text-[13px] font-medium flex items-center gap-2 hover:bg-[#233B31] transition-all shadow-sm"
                onClick={() => {
                  const container = document.querySelector('.scroll-smooth');
                  if (container) {
                    container.scrollBy({ left: 300, behavior: 'smooth' });
                  }
                }}
              >
                More Stories
                <span className="text-base">›</span>
              </button>
            </div>
          </div>
        </div>

        {/* Custom scrollbar hide CSS */}
        <style jsx>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-margin-mobile lg:px-margin-desktop mb-16">
        <div className="max-w-container mx-auto">
          <div className="bg-primary-container rounded-xl p-12 text-center relative overflow-hidden">
            {/* Decorative Element */}
            <div className="absolute bottom-0 right-12 opacity-20">
              <Flower2 className="w-48 h-48 text-primary" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-headline-lg text-onsurface mb-4">
                Are You a Mental Health Professional?
              </h2>
              <p className="text-body-lg text-onsurface-variant mb-8">
                Help individuals on their journey toward healing and recovery by sharing your expertise in a trusted and supportive community.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-white text-body-md font-medium rounded-xl hover:bg-primary/90 transition-all shadow-ambient hover:shadow-ambient-hover"
              >
                Apply as a Professional
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-high py-8 px-margin-mobile lg:px-margin-desktop">
        <div className="max-w-container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-body-md text-onsurface font-semibold">MindLift</span>
              <span className="text-label-md text-onsurface-variant">
                © 2026 MindLift. Made with ❤️ for Mental Wellness.
              </span>
            </div>
            <div className="flex gap-6">
              <Link to="/" className="text-body-md text-onsurface-variant hover:text-primary transition-colors">
                Home
              </Link>
              <Link to="/community" className="text-body-md text-onsurface-variant hover:text-primary transition-colors">
                Community
              </Link>
              <Link to="/find-support" className="text-body-md text-onsurface-variant hover:text-primary transition-colors">
                Find Support
              </Link>
              <Link to="/user-base" className="text-body-md text-onsurface-variant hover:text-primary transition-colors">
                User Base
              </Link>
              <Link to="/privacy" className="text-body-md text-onsurface-variant hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-body-md text-onsurface-variant hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
