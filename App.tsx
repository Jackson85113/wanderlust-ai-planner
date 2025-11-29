import React, { useState } from 'react';
import { TripForm } from './components/TripForm';
import { Itinerary } from './components/Itinerary';
import { AdvisorChat } from './components/AdvisorChat';
import { generateTripPlan } from './services/geminiService';
import { TripPreferences, TripPlan } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'form' | 'result'>('form');
  const [loading, setLoading] = useState(false);
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);
  const [showAdvisor, setShowAdvisor] = useState(false);

  const handleFormSubmit = async (prefs: TripPreferences) => {
    setLoading(true);
    try {
      const plan = await generateTripPlan(prefs);
      setTripPlan(plan);
      setView('result');
    } catch (error) {
      console.error("Failed to generate plan:", error);
      alert("문제가 발생했습니다. API 키를 확인하거나 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setView('form');
    setTripPlan(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative">
      {/* Navigation / Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                    <i className="fas fa-plane-departure"></i>
                </div>
                <span className="font-bold text-xl text-slate-800 tracking-tight">Wanderlust<span className="text-indigo-600">AI</span></span>
            </div>
            {view === 'result' && (
                <button 
                    onClick={() => setShowAdvisor(!showAdvisor)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${showAdvisor ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                    <i className="fas fa-comment-alt"></i>
                    {showAdvisor ? '도우미 숨기기' : '도우미에게 질문'}
                </button>
            )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {view === 'form' ? (
            <div className="flex flex-col items-center justify-center min-h-[80vh] animate-fade-in-up">
                <div className="text-center mb-10 max-w-2xl">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                        다음 여행을 위한 <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">완벽한 모험</span>
                    </h1>
                    <p className="text-lg text-slate-500">
                        AI가 만드는 스마트한 여행 일정. 원하는 곳과 취향만 알려주세요.
                    </p>
                </div>
                <TripForm onSubmit={handleFormSubmit} isLoading={loading} />
            </div>
        ) : (
            <div className="relative">
                {tripPlan && <Itinerary plan={tripPlan} onReset={handleReset} />}
                
                {/* Advisor Chat Overlay */}
                {showAdvisor && (
                   <div className="fixed bottom-4 right-4 z-50 w-full max-w-md animate-slide-up shadow-2xl">
                       <AdvisorChat />
                   </div>
                )}
            </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center text-slate-400 text-sm">
              <p>&copy; {new Date().getFullYear()} Wanderlust AI Planner</p>
              <div className="flex gap-4">
                  <i className="fab fa-twitter hover:text-indigo-500 cursor-pointer"></i>
                  <i className="fab fa-github hover:text-indigo-500 cursor-pointer"></i>
              </div>
          </div>
      </footer>
    </div>
  );
};

export default App;