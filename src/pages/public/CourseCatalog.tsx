import { useState } from 'react';
import { Search, Filter, SlidersHorizontal, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, Badge, Input } from '@/src/components/ui/Primitives';
import { cn } from '@/src/lib/utils';

const CATEGORIES = ['All', 'Engineering', 'Design', 'Leadership', 'Product'];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const CourseCatalog = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLevel, setActiveLevel] = useState('All');

  const COURSES = [
    {
      id: '1',
      title: "System Design for Billion-Scale Apps",
      category: "Engineering",
      level: "Advanced",
      price: 199,
      instructor: "Arjun Singh",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800",
      slug: "system-design-billion-scale"
    },
    {
      id: '2',
      title: "Advanced Product Design with Figma",
      category: "Design",
      level: "Intermediate",
      price: 149,
      instructor: "Chloe Vance",
      image: "https://images.unsplash.com/photo-1541462608141-ad43d274f467?auto=format&fit=crop&q=80&w=800",
      slug: "advanced-product-design"
    },
    {
      id: '3',
      title: "CTO Leadership Handbook",
      category: "Leadership",
      level: "Advanced",
      price: 299,
      instructor: "David Helgason",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800",
      slug: "cto-leadership-handbook"
    },
    {
      id: '4',
      title: "Full-stack React with Next.js 14",
      category: "Engineering",
      level: "Intermediate",
      price: 129,
      instructor: "Sarah Drasner",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
      slug: "fullstack-react-nextjs"
    },
    {
      id: '5',
      title: "Typography for the Modern Web",
      category: "Design",
      level: "Beginner",
      price: 79,
      instructor: "Erik Spiekermann",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
      slug: "typography-modern-web"
    }
  ];

  const filteredCourses = COURSES.filter(c => 
    (activeCategory === 'All' || c.category === activeCategory) &&
    (activeLevel === 'All' || c.level === activeLevel) &&
    (c.title.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-32 space-y-16">
      <div className="space-y-4 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight">Access the knowledge.</h1>
        <p className="text-[#666666] leading-relaxed">
          The best engineers never stop learning. Browse our curriculum curated specifically for high-performance creative professionals.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 space-y-10 shrink-0">
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#0F0F0F]">Search</h4>
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A3A3A3] group-focus-within:text-[#0F0F0F] transition-colors" />
              <input 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search catalog..." 
                className="w-full bg-white border border-[#E5E5E5] pl-10 pr-3 py-2 text-sm rounded-md focus:border-[#0F0F0F] outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#0F0F0F]">Category</h4>
            <div className="flex flex-col gap-1.5">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "text-left px-3 py-2 text-sm rounded-md transition-colors",
                    activeCategory === cat ? "bg-[#0F0F0F] text-white font-semibold" : "text-[#666666] hover:bg-[#F3F3F3]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#0F0F0F]">Difficulty</h4>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setActiveLevel(lvl)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-full border transition-all",
                    activeLevel === lvl ? "bg-[#0F0F0F] text-white border-[#0F0F0F]" : "bg-white text-[#666666] border-[#E5E5E5] hover:border-[#0F0F0F]"
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Course Grid */}
        <div className="flex-1 space-y-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[#666666]">Showing {filteredCourses.length} courses</p>
            <div className="flex items-center gap-2 text-sm font-medium">
               <SlidersHorizontal className="w-4 h-4 mr-2" /> Sort: Newest
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <Link to={`/courses/${course.slug}`} key={course.id}>
                <Card className="group h-full flex flex-col hover:border-[#0F0F0F] transition-all">
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-300" />
                  </div>
                  <div className="p-6 flex flex-col flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                      <Badge>{course.category}</Badge>
                      <span className="text-[10px] font-bold uppercase text-[#A3A3A3]">{course.level}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-tight group-hover:text-indigo-600 transition-colors flex-1">{course.title}</h3>
                    <div className="flex items-center justify-between pt-6 border-t border-[#F3F3F3]">
                      <div className="flex items-center gap-2">
                        <img src={`https://i.pravatar.cc/150?u=${course.instructor}`} className="w-5 h-5 rounded-full" alt="" />
                        <span className="text-[10px] font-bold uppercase text-[#666666]">{course.instructor}</span>
                      </div>
                      <span className="font-bold text-[#0F0F0F]">${course.price}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="py-32 text-center space-y-4">
              <div className="w-12 h-12 bg-[#F3F3F3] rounded-full flex items-center justify-center mx-auto mb-4">
                 <Search className="w-5 h-5 text-[#A3A3A3]" />
              </div>
              <h3 className="text-lg font-bold">No results found</h3>
              <p className="text-[#666666] text-sm">Try adjusting your filters or search terms.</p>
              <Button variant="outline" onClick={() => { setSearch(''); setActiveCategory('All'); setActiveLevel('All'); }}>Clear all filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
