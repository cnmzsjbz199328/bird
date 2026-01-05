
import React from 'react';
import { Bird } from '../types';

interface BirdDetailViewProps {
  bird: Bird;
  onBack: () => void;
}

const BirdDetailView: React.FC<BirdDetailViewProps> = ({ bird, onBack }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-slate-500 hover:text-sky-600 transition-colors font-medium group"
      >
        <i className="fas fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
        Back to Encyclopedia
      </button>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="relative h-64 md:h-96 w-full bg-slate-200 overflow-hidden">
          {bird.imageUrl ? (
            <img 
              src={bird.imageUrl} 
              alt={bird.commonName} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400">
              <i className="fas fa-image text-5xl"></i>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              {bird.commonName}
            </h2>
            <p className="text-sky-200 text-lg md:text-xl italic font-serif">
              {bird.scientificName}
            </p>
          </div>
          <div className="absolute top-6 right-6 px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white text-sm font-semibold">
            {bird.conservationStatus}
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                  <i className="fas fa-info-circle text-sky-600"></i> Overview
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {bird.description}
                </p>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Habitat & Environment</h4>
                  <p className="text-slate-700 font-medium leading-snug">{bird.habitat}</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Diet & Foraging</h4>
                  <p className="text-slate-700 font-medium leading-snug">{bird.diet}</p>
                </div>
              </div>

              <section>
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <i className="fas fa-lightbulb text-amber-500"></i> Observations
                </h3>
                <ul className="space-y-4">
                  {bird.funFacts.map((fact, idx) => (
                    <li key={idx} className="flex gap-4 items-start bg-amber-50/30 p-4 rounded-xl border border-amber-100/50">
                      <span className="w-8 h-8 rounded-lg bg-amber-100 flex-shrink-0 flex items-center justify-center text-amber-700 font-bold text-sm">
                        {idx + 1}
                      </span>
                      <p className="text-slate-700 leading-relaxed">{fact}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="space-y-6">
              <div className="bg-sky-900 text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
                <i className="fas fa-feather-alt absolute top-[-10px] right-[-10px] text-8xl opacity-10"></i>
                <h3 className="text-lg font-bold mb-6 border-b border-white/20 pb-2">Classification</h3>
                <div className="space-y-5">
                  <div>
                    <p className="text-sky-300 text-xs font-bold uppercase tracking-widest">Order</p>
                    <p className="text-xl font-serif">{bird.order}</p>
                  </div>
                  <div>
                    <p className="text-sky-300 text-xs font-bold uppercase tracking-widest">Family</p>
                    <p className="text-xl font-serif">{bird.family}</p>
                  </div>
                  <div>
                    <p className="text-sky-300 text-xs font-bold uppercase tracking-widest">Wingspan</p>
                    <p className="text-xl font-serif">{bird.wingspan}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                 <p className="text-sm font-medium text-slate-500 italic mb-2">Verified Professional Photography</p>
                 <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                   <div className="w-full h-full bg-sky-600"></div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BirdDetailView;
