import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, ChevronDown, Play, FileText, Lock, ArrowRight, Star, Clock, Globe, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button, Card, Badge } from '@/src/components/ui/Primitives';
import { cn } from '@/src/lib/utils';

export const CourseDetail = () => {
  const { slug } = useParams();
  const [activeTab, setActiveTab] = useState('curriculum');
  const [openSections, setOpenSections] = useState<string[]>(['1']);

  const toggleSection = (id: string) => {
    setOpenSections(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  // Mock course data
  const course = {
    title: "System Design for Billion-Scale Apps",
    description: "Learn how to architect, develop, and deploy a system that services hundreds of millions of concurrent users. We cover everything from database sharding to edge caching layers.",
    price: 199,
    rating: 4.9,
    reviews: 128,
    students: "1,240+",
    duration: "18h 45m",
    lastUpdated: "March 2024",
    instructor: {
      name: "Arjun Singh",
      role: "Lead Architect at Netflix",
      bio: "Arjun has built distributed systems at scale for over 15 years. He specializes in high-availability cloud infrastructure and real-time data streaming.",
      image: "https://i.pravatar.cc/150?u=arjun"
    },
    sections: [
      {
        id: '1',
        title: "Introduction to Scale",
        lessons: [
          { id: '1-1', title: "Scalability vs Reliability", duration: "12:00", free: true },
          { id: '1-2', title: "Vertical vs Horizontal Scaling", duration: "18:00", free: false }
        ]
      },
      {
        id: '2',
        title: "Database Performance & Sharding",
        lessons: [
          { id: '2-1', title: "Indexes deep dive", duration: "24:00", free: false },
          { id: '2-2', title: "The Sharding Puzzle", duration: "32:00", free: false },
          { id: '2-3', title: "NoSQL vs RDBMS at Scale", duration: "15:00", free: false }
        ]
      }
    ]
  };

  return (
    <div className="pb-32">
      {/* Hero Header */}
      <div className="bg-[#0F0F0F] text-white py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <Badge variant="accent">Advanced Engineering</Badge>
              <div className="flex items-center gap-1 text-sm font-bold">
                 <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                 {course.rating} ({course.reviews} reviews)
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">{course.title}</h1>
            <p className="text-lg text-[#A3A3A3] leading-relaxed max-w-xl">{course.description}</p>
            <div className="flex flex-wrap gap-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-sm text-[#D4D4D4] font-medium">
                 <Clock className="w-4 h-4" /> {course.duration}
              </div>
              <div className="flex items-center gap-2 text-sm text-[#D4D4D4] font-medium">
                 <Globe className="w-4 h-4" /> English
              </div>
              <div className="flex items-center gap-2 text-sm text-[#D4D4D4] font-medium">
                 <Award className="w-4 h-4" /> Certificate
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Tabs */}
            <div className="flex border-b border-[#E5E5E5] gap-8">
              {['curriculum', 'instructor', 'reviews'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "pb-4 text-sm font-bold uppercase tracking-widest transition-all relative",
                    activeTab === tab ? "text-[#0F0F0F]" : "text-[#A3A3A3]"
                  )}
                >
                  {tab}
                  {activeTab === tab && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-[#0F0F0F]" />}
                </button>
              ))}
            </div>

            {/* Curriculum Tab Content */}
            {activeTab === 'curriculum' && (
              <div className="space-y-4">
                {course.sections.map((section) => (
                  <div key={section.id} className="border border-[#E5E5E5] rounded-xl overflow-hidden bg-white">
                    <button 
                      onClick={() => toggleSection(section.id)}
                      className="w-full px-6 py-4 flex items-center justify-between bg-[#FAFAFA] hover:bg-[#F3F3F3] transition-colors"
                    >
                      <span className="font-bold text-sm">{section.title}</span>
                      <ChevronDown className={cn("w-4 h-4 transition-transform", openSections.includes(section.id) && "rotate-180")} />
                    </button>
                    <AnimatePresence>
                      {openSections.includes(section.id) && (
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-2 space-y-1">
                            {section.lessons.map(lesson => (
                              <div key={lesson.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-[#F3F3F3] group cursor-pointer">
                                <div className="flex items-center gap-4">
                                  {lesson.free ? <Play className="w-4 h-4" /> : <Lock className="w-4 h-4 text-[#A3A3A3]" />}
                                  <span className="text-sm font-medium text-[#666666] group-hover:text-[#0F0F0F] transition-colors">
                                    {lesson.title}
                                  </span>
                                </div>
                                <div className="flex items-center gap-4">
                                   {lesson.free && <Badge variant="accent">Preview</Badge>}
                                   <span className="text-xs text-[#A3A3A3]">{lesson.duration}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}

            {/* Instructor Tab Content */}
            {activeTab === 'instructor' && (
              <div className="flex flex-col md:flex-row gap-8 items-start p-8 bg-white border border-[#E5E5E5] rounded-2xl">
                <img src={course.instructor.image} className="w-24 h-24 rounded-2xl object-cover" alt="" />
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold">{course.instructor.name}</h3>
                    <p className="text-sm font-medium text-indigo-600">{course.instructor.role}</p>
                  </div>
                  <p className="text-sm text-[#666666] leading-relaxed">{course.instructor.bio}</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar CTA */}
          <div className="relative">
            <div className="sticky top-24">
              <Card className="p-8 space-y-8 bg-white shadow-2xl scale-105 border-0">
                <div className="space-y-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold font-sans tracking-tight">${course.price}</span>
                    <span className="text-[#A3A3A3] line-through font-medium">$499</span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Limited time offer: 60% OFF</p>
                </div>

                <div className="space-y-3">
                  <Link to="/auth">
                    <Button size="lg" className="w-full py-6 font-bold shadow-xl shadow-indigo-500/10">Enroll Now</Button>
                  </Link>
                  <Button variant="secondary" className="w-full py-4 text-xs font-bold uppercase tracking-widest">Add to Wishlist</Button>
                </div>

                <ul className="space-y-4 text-sm font-medium text-[#666666] border-t border-[#F3F3F3] pt-8">
                  <li className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-green-500" /> Full lifetime access
                  </li>
                  <li className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-blue-500" /> Access on mobile and TV
                  </li>
                  <li className="flex items-center gap-3">
                    <Award className="w-4 h-4 text-yellow-500" /> Certificate of completion
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
