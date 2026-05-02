import { ArrowRight, Check, Play, Star, Users, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button, Card, Badge } from '@/src/components/ui/Primitives';

const fadeInUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.15, ease: 'easeOut' }
};

export const LandingPage = () => {
  return (
    <div className="flex flex-col gap-32 pb-32">
      {/* Hero Section */}
      <section className="relative px-4 pt-20 md:pt-32 max-w-5xl mx-auto text-center space-y-8">
        <motion.div {...fadeInUp}>
          <Badge variant="accent" className="mb-4">v2.0 is now live</Badge>
          <h1 className="text-4xl md:text-6xl font-sans font-bold tracking-tight text-[#0F0F0F] leading-[1.1]">
            Master the art of <br className="hidden md:block" /> software craftsmanship.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-[#666666] max-w-2xl mx-auto leading-relaxed">
            A high-performance learning platform designed for engineers, designers, and creative leads. Learn from industry leaders through structured paths.
          </p>
        </motion.div>

        <motion.div 
          {...fadeInUp} 
          transition={{ delay: 0.1, duration: 0.15 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link to="/courses">
            <Button size="lg" className="w-full sm:w-auto px-8 group">
              Start Learning <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto px-8">
            View Catalog
          </Button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.2, duration: 0.15 }}
          className="pt-16 px-2"
        >
          <div className="relative rounded-2xl border border-[#E5E5E5] bg-white shadow-2xl p-2 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent pointer-events-none" />
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000" 
              alt="Nexus Platform Dashboard" 
              className="rounded-xl w-full object-cover aspect-video shadow-inner grayscale-[0.2]"
            />
          </div>
        </motion.div>
      </section>

      {/* Social Proof */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-[#A3A3A3] mb-12">Trusted by teams at</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 opacity-40 grayscale items-center justify-items-center">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-6" alt="Logo" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" className="h-6" alt="Logo" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" className="h-6" alt="Logo" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg" className="h-6" alt="Logo" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg" className="h-6" alt="Logo" />
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 w-full space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Level up your stack</h2>
            <p className="text-[#666666] max-w-md">Our courses are built for professionals who want to skip the basics and master the edge cases.</p>
          </div>
          <Link to="/courses">
            <Button variant="ghost">Browse All Courses <ArrowRight className="ml-2 w-4 h-4" /></Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "System Design for Billion-Scale Apps",
              category: "Engineering",
              rating: 4.9,
              students: "1.2k",
              image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800"
            },
            {
              title: "Advanced Product Design with Figma",
              category: "Design",
              rating: 4.8,
              students: "2.4k",
              image: "https://images.unsplash.com/photo-1541462608141-ad43d274f467?auto=format&fit=crop&q=80&w=800"
            },
            {
              title: "The CTO Handbook: High Performance Teams",
              category: "Leadership",
              rating: 5.0,
              students: "850",
              image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800"
            }
          ].map((course, i) => (
            <Card key={i} className="group cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={course.image} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" alt="" />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <Badge>{course.category}</Badge>
                  <div className="flex items-center gap-1 text-xs font-bold">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    {course.rating}
                  </div>
                </div>
                <h3 className="text-lg font-bold leading-tight group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                <div className="flex items-center gap-4 text-xs text-[#666666] font-medium pt-2 border-t border-[#F3F3F3]">
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {course.students} students
                  </div>
                  <div className="flex items-center gap-1">
                    <Play className="w-3.5 h-3.5" /> 24 lessons
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 w-full pt-12">
        <div className="bg-[#0F0F0F] rounded-[32px] p-8 md:p-20 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 relative z-10">
              <h2 className="text-4xl font-bold tracking-tight leading-tight">One simple price for <br /> limitless growth.</h2>
              <ul className="space-y-6">
                {[
                  "Access to 50+ professional courses",
                  "Private Discord for senior engineers",
                  "Direct feedback from industry veterans",
                  "Downloadable resources & asset packs",
                  "Certificates of Excellence"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[#A3A3A3] text-sm">
                    <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10">
              <Card className="bg-white text-[#0F0F0F] p-10 space-y-8 border-0 shadow-2xl scale-105">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#A3A3A3]">Annual Membership</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold font-sans tracking-tight">$490</span>
                    <span className="text-[#666666] font-medium">/year</span>
                  </div>
                </div>
                <Button className="w-full py-6 text-md font-bold" size="lg">Join Nexus LMS</Button>
                <div className="flex justify-center flex-col items-center gap-2">
                    <p className="text-xs text-[#666666] font-medium italic">"The ROI on this membership was 100x after my first week."</p>
                    <div className="flex items-center gap-2">
                        <img src="https://i.pravatar.cc/24?u=1" className="w-6 h-6 rounded-full" alt="" />
                        <span className="text-[10px] font-bold uppercase text-[#A3A3A3]">Senior Eng at Vercel</span>
                    </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
