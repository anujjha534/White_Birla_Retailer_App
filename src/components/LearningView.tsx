import React from 'react';
import { BookOpen, ArrowLeft, Play, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LearningView: React.FC = () => {
  const { setActiveTab, addToast } = useApp();

  const courses = [
    {
      id: 1,
      title: 'Birla White Wall Care Putty - Application Guide',
      duration: '8 mins',
      points: 200,
      level: 'Beginner',
      completed: true,
      desc: 'Master the surface preparation, mixing ratio, and trowel application techniques.'
    },
    {
      id: 2,
      title: 'Excel Putty & Waterproofing Solutions',
      duration: '12 mins',
      points: 350,
      level: 'Intermediate',
      completed: false,
      desc: 'Learn high-flexibility putty application for extreme weather and exterior walls.'
    },
    {
      id: 3,
      title: 'Levelplast & Wall Seal Advanced Coating',
      duration: '15 mins',
      points: 500,
      level: 'Advanced',
      completed: false,
      desc: 'Prevent efflorescence, dampness, and surface cracks with double-coat technology.'
    }
  ];

  return (
    <div className="space-y-4 pb-6 animate-fade-in w-full max-w-full">
      {/* Header Bar */}
      <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl shadow-xs border border-slate-200">
        <button
          onClick={() => setActiveTab('more')}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          title="Back to More"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h2 className="text-sm font-black text-slate-900">Birla White Learning Hub</h2>
          <p className="text-[11px] text-slate-500">Watch technical videos & earn reward points</p>
        </div>
      </div>

      {/* Progress Card */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-4 text-white shadow-md border border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">Retailer Training Certification</span>
            <h3 className="text-sm font-black text-white mt-0.5">Certified Birla White Technical Expert</h3>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-black">
            <Award className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-slate-300 mb-1 font-semibold">
            <span>Course Progress</span>
            <span className="text-amber-400">1 of 3 Completed</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-amber-400 w-1/3 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Course List */}
      <div className="space-y-3">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-extrabold ${
                  course.completed ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {course.level} • {course.duration}
                </span>
                <h4 className="text-xs font-extrabold text-slate-900 mt-1.5">{course.title}</h4>
              </div>
              <div className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded-lg text-xs font-black shrink-0 border border-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                <span>+{course.points} PTS</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{course.desc}</p>

            <button
              onClick={() => addToast(`Starting course: ${course.title}`, 'info')}
              className={`w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                course.completed
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
              }`}
            >
              {course.completed ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Completed (Review Module)</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-white" />
                  <span>Watch Tutorial Video</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
