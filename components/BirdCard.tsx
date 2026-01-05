
import React from 'react';
import { BirdListItem } from '../types';

interface BirdCardProps {
  bird: BirdListItem;
  onClick: () => void;
}

const BirdCard: React.FC<BirdCardProps> = ({ bird, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer overflow-hidden flex flex-col"
    >
      <div className="h-40 w-full bg-slate-100 overflow-hidden relative">
        {bird.imageUrl ? (
          <img 
            src={bird.imageUrl} 
            alt={bird.commonName} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-300">
            <i className="fas fa-feather text-3xl"></i>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-slate-800 group-hover:text-sky-700 transition-colors">
          {bird.commonName}
        </h3>
        <p className="text-xs font-serif italic text-slate-400 mb-3">{bird.scientificName}</p>
        
        <p className="text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
          {bird.shortDescription}
        </p>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-50">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">View Details</span>
          <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-sky-600 group-hover:text-white transition-all">
            <i className="fas fa-arrow-right text-[10px]"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BirdCard;
