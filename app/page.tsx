import { BookOpen, Play, Star, Clock, Users, Award, ChevronRight, Zap } from 'lucide-react'

export default function LearnAppPage() {
  const courses = [
    { id: 1, title: 'Mastering Portrait Photography', instructor: 'Alex Chen', level: 'Intermediate', duration: '8h 30m', students: 12847, rating: 4.9, price: 79, emoji: '🎭', progress: 65 },
    { id: 2, title: 'Landscape Photography Complete Guide', instructor: 'Sarah Kim', level: 'Beginner', duration: '12h', students: 28930, rating: 4.8, price: 89, emoji: '🏔️', progress: 30 },
    { id: 3, title: 'Wedding Photography Business', instructor: 'Marco Silva', level: 'Advanced', duration: '15h 45m', students: 6523, rating: 5.0, price: 129, emoji: '💍', progress: 0 },
    { id: 4, title: 'Adobe Lightroom Masterclass', instructor: 'Yuki Tanaka', level: 'All Levels', duration: '10h 20m', students: 45290, rating: 4.7, price: 59, emoji: '🎨', progress: 0 },
  ]

  const myProgress = courses.filter(c => c.progress > 0)

  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000]">
      <header className="bg-white dark:bg-[#1C1C1E] shadow-sm p-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FF6B35] flex items-center justify-center">
              <BookOpen className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-bold text-[#000000] dark:text-[#FFFFFF]">PhotoLearn</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-[#FF6B35] text-sm font-medium">My Courses</button>
            <div className="w-8 h-8 rounded-full bg-[#FF6B35] flex items-center justify-center text-white text-sm font-bold">A</div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-6">
        <section className="bg-gradient-to-br from-[#FF6B35] to-[#FF2D55] rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2"><Zap size={18} className="fill-white" /><span className="text-sm font-medium">Continue Learning</span></div>
          <h2 className="text-2xl font-bold mb-1">Mastering Portrait Photography</h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-2 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{width: '65%'}}></div>
            </div>
            <span className="text-sm font-medium">65%</span>
          </div>
          <button className="bg-white text-[#FF6B35] font-bold px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-colors">
            <Play size={16} className="fill-[#FF6B35]" /> Continue Lesson 7
          </button>
        </section>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Hours Learned', value: '24h', icon: <Clock size={20} />, color: 'text-[#FF6B35]' },
            { label: 'Courses Enrolled', value: '3', icon: <BookOpen size={20} />, color: 'text-[#007AFF]' },
            { label: 'Certificates', value: '1', icon: <Award size={20} />, color: 'text-[#34C759]' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm p-4 text-center">
              <div className={`flex justify-center mb-2 ${stat.color}`}>{stat.icon}</div>
              <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {myProgress.length > 0 && (
          <section className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-bold mb-4 text-[#000000] dark:text-[#FFFFFF]">In Progress</h3>
            <div className="space-y-4">
              {myProgress.map((course) => (
                <div key={course.id} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-2xl">{course.emoji}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-[#000000] dark:text-[#FFFFFF]">{course.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="h-1.5 flex-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-[#FF6B35] rounded-full" style={{width: `${course.progress}%`}}></div>
                      </div>
                      <span className="text-xs text-gray-500">{course.progress}%</span>
                    </div>
                  </div>
                  <button className="p-2 bg-[#FF6B35] rounded-xl text-white hover:bg-[#FF4500] transition-colors">
                    <Play size={16} className="fill-white" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-[#000000] dark:text-[#FFFFFF]">Popular Courses</h3>
          <button className="text-[#FF6B35] text-sm font-medium flex items-center gap-1">View All <ChevronRight size={16} /></button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {courses.map((course) => (
            <div key={course.id} className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all">
              <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center text-6xl">{course.emoji}</div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${course.level === 'Beginner' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : course.level === 'Advanced' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>{course.level}</span>
                  <div className="flex items-center gap-1"><Star size={12} className="text-amber-400 fill-amber-400" /><span className="text-xs text-gray-500">{course.rating}</span></div>
                </div>
                <h4 className="font-semibold text-[#000000] dark:text-[#FFFFFF] mb-1">{course.title}</h4>
                <p className="text-sm text-gray-500 mb-3">by {course.instructor}</p>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><Clock size={12} />{course.duration}</span>
                  <span className="flex items-center gap-1"><Users size={12} />{course.students.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#000000] dark:text-[#FFFFFF]">${course.price}</span>
                  <button className="bg-[#FF6B35] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#FF4500] transition-colors">Enroll Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}