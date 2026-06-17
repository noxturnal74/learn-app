'use client'

import { useState } from 'react'
import { BookOpen, Play, Star, Clock, Users, Award, ChevronRight, Zap, GraduationCap, Search, CheckCircle, HelpCircle, X } from 'lucide-react'

interface Course {
  id: number
  title: string
  instructor: string
  level: string
  duration: string
  students: number
  rating: number
  price: number
  image: string
  progress: number
  enrolled: boolean
}

export default function LearnAppPage() {
  const [activeTab, setActiveTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedQuizCourseId, setSelectedQuizCourseId] = useState<number | null>(null)
  const [quizStep, setQuizStep] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, title: 'Mastering Portrait Photography', instructor: 'Alex Chen', level: 'Intermediate', duration: '8h 30m', students: 12847, rating: 4.9, price: 79, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80', progress: 65, enrolled: true },
    { id: 2, title: 'Landscape Photography Complete Guide', instructor: 'Sarah Kim', level: 'Beginner', duration: '12h', students: 28930, rating: 4.8, price: 89, image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80', progress: 30, enrolled: true },
    { id: 3, title: 'Wedding Photography Business Masterclass', instructor: 'Marco Silva', level: 'Advanced', duration: '15h 45m', students: 6523, rating: 5.0, price: 129, image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80', progress: 0, enrolled: false },
    { id: 4, title: 'Adobe Lightroom Post-Processing Bundle', instructor: 'Yuki Tanaka', level: 'All Levels', duration: '10h 20m', students: 45290, rating: 4.7, price: 59, image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&auto=format&fit=crop&q=80', progress: 0, enrolled: false },
  ])

  const quizQuestions = [
    {
      question: "Which camera setting controls the depth of field?",
      options: ["Aperture (f-stop)", "Shutter Speed", "ISO", "White Balance"],
      correct: "Aperture (f-stop)"
    },
    {
      question: "What rule states that an image should be divided into 9 equal parts?",
      options: ["Rule of Thirds", "Golden Ratio", "Leading Lines", "Rule of Half"],
      correct: "Rule of Thirds"
    }
  ]

  const handleEnrollClick = (id: number) => {
    setSelectedQuizCourseId(id)
    setQuizStep(0)
    setSelectedAnswer(null)
  }

  const handleAnswerSubmit = () => {
    if (selectedAnswer === quizQuestions[quizStep].correct) {
      if (quizStep + 1 < quizQuestions.length) {
        setQuizStep(quizStep + 1)
        setSelectedAnswer(null)
      } else {
        // Quiz completed successfully
        setCourses(prev => prev.map(c => c.id === selectedQuizCourseId ? { ...c, enrolled: true, progress: 5 } : c))
        setSelectedQuizCourseId(null)
        alert("Congratulations! You passed the entry quiz and have been enrolled in the course!")
      }
    } else {
      alert("Incorrect answer! Review your photography basics and try again.")
      setSelectedQuizCourseId(null)
    }
  }

  const enrolledCount = courses.filter(c => c.enrolled).length
  const completedCount = courses.filter(c => c.progress === 100).length
  const totalHours = courses.filter(c => c.enrolled).reduce((acc, curr) => acc + (curr.progress > 0 ? 5 : 0), 24)

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    if (!matchesSearch) return false
    
    if (activeTab === 'All') return true
    if (activeTab === 'My Courses') return c.enrolled
    return c.level === activeTab
  })

  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000] text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur-md shadow-sm p-4 sticky top-0 z-20 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-[#FF2D55] flex items-center justify-center shadow-lg shadow-orange-500/20">
              <GraduationCap className="text-white animate-pulse" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-[#000000] dark:text-[#FFFFFF]">PhotoLearn</h1>
              <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mt-1">Photography Academy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-1.5 border border-transparent focus-within:border-orange-500/50 transition-all">
              <Search className="text-gray-400 mr-2" size={16} />
              <input 
                type="text" 
                placeholder="Search courses..." 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm w-36 sm:w-48 focus:outline-none"
              />
            </div>
            <button 
              onClick={() => setActiveTab(activeTab === 'My Courses' ? 'All' : 'My Courses')}
              className="text-[#FF6B35] hover:underline text-sm font-semibold"
            >
              {activeTab === 'My Courses' ? 'Browse Catalog' : 'My Courses'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Continuing lesson Banner */}
        <section className="bg-gradient-to-br from-[#FF6B35] to-[#FF2D55] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm w-fit">
              <Zap size={14} className="fill-white" /> Continue Learning
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Mastering Portrait Photography</h2>
            <div className="flex items-center gap-4 max-w-md">
              <div className="h-2 flex-1 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{width: '65%'}}></div>
              </div>
              <span className="text-sm font-bold">65%</span>
            </div>
            <button className="bg-white text-[#FF6B35] font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-gray-50 active:scale-95 transition-all shadow-md shadow-orange-950/20">
              <Play size={16} className="fill-[#FF6B35]" /> Continue Lesson 7
            </button>
          </div>
          <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center pr-10 pointer-events-none">
            <GraduationCap size={200} />
          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Hours Learned', value: `${totalHours}h`, icon: <Clock size={20} />, color: 'text-[#FF6B35]', bg: 'bg-orange-50 dark:bg-orange-950/20' },
            { label: 'Courses Enrolled', value: `${enrolledCount}`, icon: <BookOpen size={20} />, color: 'text-[#007AFF]', bg: 'bg-blue-50 dark:bg-blue-950/20' },
            { label: 'Certificates Won', value: `${completedCount}`, icon: <Award size={20} />, color: 'text-[#34C759]', bg: 'bg-green-50 dark:bg-green-950/20' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-[#1C1C1E] rounded-2xl shadow-sm p-4 text-center border border-gray-100 dark:border-gray-800/80">
              <div className={`flex justify-center mb-2 ${stat.color}`}>{stat.icon}</div>
              <div className={`text-2xl font-black ${stat.color}`}>{stat.value}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Categories / Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {['All', 'Beginner', 'Intermediate', 'Advanced', 'My Courses'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                activeTab === tab 
                  ? 'bg-[#FF6B35] text-white shadow-md shadow-orange-500/20' 
                  : 'bg-white dark:bg-[#1C1C1E] text-gray-505 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* In Progress Courses */}
        {courses.filter(c => c.enrolled && c.progress < 100).length > 0 && activeTab !== 'Beginner' && activeTab !== 'Advanced' && (
          <section className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800/80">
            <h3 className="text-lg font-bold mb-4 text-[#000000] dark:text-[#FFFFFF]">In Progress</h3>
            <div className="space-y-4">
              {courses.filter(c => c.enrolled && c.progress < 100).map((course) => (
                <div key={course.id} className="flex items-center gap-4 bg-gray-50 dark:bg-gray-850 p-4 rounded-2xl">
                  <img src={course.image} alt={course.title} className="w-14 h-14 object-cover rounded-xl shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-extrabold text-sm text-[#000000] dark:text-[#FFFFFF] truncate">{course.title}</h4>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="h-2 flex-1 bg-gray-200 dark:bg-gray-750 rounded-full overflow-hidden">
                        <div className="h-full bg-[#FF6B35] rounded-full" style={{width: `${course.progress}%`}}></div>
                      </div>
                      <span className="text-xs font-bold text-gray-500 shrink-0">{course.progress}%</span>
                    </div>
                  </div>
                  <button className="p-3 bg-[#FF6B35] rounded-xl text-white hover:bg-[#FF4500] transition-colors shrink-0 shadow-md shadow-orange-500/10">
                    <Play size={16} className="fill-white" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Popular / Filtered Courses Grid */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-[#000000] dark:text-[#FFFFFF]">Explore Academy Courses</h3>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-white dark:bg-[#1C1C1E] px-3 py-1.5 rounded-full border border-gray-100 dark:border-gray-800">
              Showing {filteredCourses.length} courses
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.map((course) => (
              <div 
                key={course.id} 
                className="bg-white dark:bg-[#1C1C1E] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800/80 group flex flex-col justify-between"
              >
                {/* Course Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img src={course.image} alt={course.title} className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500" />
                  <span className={`absolute top-4 left-4 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg ${
                    course.level === 'Beginner' 
                      ? 'bg-green-500 text-white' 
                      : course.level === 'Advanced' 
                        ? 'bg-red-500 text-white' 
                        : 'bg-blue-500 text-white'
                  }`}>
                    {course.level}
                  </span>
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md text-amber-400 font-bold text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                    <Star size={12} className="fill-current" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                {/* Course Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="font-extrabold text-base text-[#000000] dark:text-[#FFFFFF] leading-snug group-hover:text-[#FF6B35] transition-colors duration-300">
                      {course.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">Instructor: {course.instructor}</p>
                    
                    <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 mt-3 pt-3 border-t border-gray-100 dark:border-gray-850">
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={12} />
                        <span>{course.students.toLocaleString()} students</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800/80">
                    <span className="text-xl font-black text-[#000000] dark:text-[#FFFFFF]">${course.price}</span>
                    {course.enrolled ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B35] bg-orange-50 dark:bg-orange-950/20 px-3 py-2 rounded-xl">
                        <CheckCircle size={14} /> Enrolled
                      </span>
                    ) : (
                      <button 
                        onClick={() => handleEnrollClick(course.id)}
                        className="bg-[#FF6B35] hover:bg-[#FF4500] text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-orange-500/10 active:scale-95"
                      >
                        Enroll Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Production-Grade Quiz Modal */}
      {selectedQuizCourseId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#1C1C1E] border border-gray-100 dark:border-gray-800 rounded-3xl p-6 w-full max-w-md shadow-2xl relative space-y-4">
            <button 
              onClick={() => setSelectedQuizCourseId(null)}
              className="absolute top-4 right-4 p-2 bg-gray-900 rounded-full text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>
            <div className="flex items-center gap-2 text-[#FF6B35] border-b border-gray-100 dark:border-gray-850 pb-3">
              <HelpCircle size={22} />
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Course Entry Quiz</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                <span>QUESTION {quizStep + 1} OF {quizQuestions.length}</span>
                <span>PASS SCORE: 100%</span>
              </div>
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                {quizQuestions[quizStep].question}
              </p>
              
              <div className="space-y-2.5">
                {quizQuestions[quizStep].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedAnswer(opt)}
                    className={`w-full text-left p-3.5 rounded-2xl text-xs font-semibold border transition-all ${
                      selectedAnswer === opt 
                        ? 'border-[#FF6B35] bg-[#FF6B35]/10 text-white font-bold shadow-md shadow-orange-500/5' 
                        : 'border-transparent bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleAnswerSubmit}
              disabled={!selectedAnswer}
              className="w-full bg-[#FF6B35] hover:bg-[#FF4500] text-white font-bold py-3.5 rounded-2xl transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
