
import React, { useState, useEffect, useCallback } from 'react';
import { Bird, BirdListItem, ViewMode } from './types';
import { fetchBirdsByCategory, fetchBirdDetail, searchBirds } from './geminiService';
import BirdCard from './components/BirdCard';
import BirdDetailView from './components/BirdDetailView';
import SearchBar from './components/SearchBar';
import Sidebar from './components/Sidebar';

const CATEGORIES = [
  'Songbirds', 'Birds of Prey', 'Waterfowl', 'Tropical Birds', 'Hummingbirds', 'Owls', 'Penguins'
];

const App: React.FC = () => {
  const [currentCategory, setCurrentCategory] = useState<string>(CATEGORIES[0]);
  const [birds, setBirds] = useState<BirdListItem[]>([]);
  const [selectedBird, setSelectedBird] = useState<Bird | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.GALLERY);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const loadBirds = useCallback(async (category: string) => {
    setLoading(true);
    setViewMode(ViewMode.GALLERY);
    const results = await fetchBirdsByCategory(category);
    setBirds(results);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadBirds(currentCategory);
  }, [currentCategory, loadBirds]);

  const handleSelectBird = async (birdName: string) => {
    setLoading(true);
    setViewMode(ViewMode.LOADING);
    try {
      const detail = await fetchBirdDetail(birdName);
      if (detail) {
        setSelectedBird(detail);
        setViewMode(ViewMode.DETAIL);
      } else {
        setViewMode(ViewMode.ERROR);
      }
    } catch (error) {
      console.error("Failed to load bird detail", error);
      setViewMode(ViewMode.ERROR);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setSearchQuery(query);
    setViewMode(ViewMode.GALLERY);
    const results = await searchBirds(query);
    setBirds(results);
    setLoading(false);
  };

  const handleGoBack = () => {
    setViewMode(ViewMode.GALLERY);
    setSelectedBird(null);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      <Sidebar 
        categories={CATEGORIES} 
        activeCategory={currentCategory} 
        onSelectCategory={(cat) => {
          setCurrentCategory(cat);
          setSearchQuery('');
        }} 
      />

      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-serif font-bold text-sky-900 tracking-tight">AvianQuest</h1>
            <p className="text-slate-500 mt-1">Discover the wonder of the world's birds using real-world data.</p>
          </div>
          <SearchBar onSearch={handleSearch} />
        </header>

        {viewMode === ViewMode.LOADING && (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-sky-600 mb-4"></div>
            <p className="text-slate-600 animate-pulse">Fetching real-time avian data...</p>
          </div>
        )}

        {viewMode === ViewMode.ERROR && (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-red-100">
            <i className="fas fa-exclamation-circle text-red-500 text-5xl mb-4"></i>
            <h2 className="text-2xl font-bold text-slate-800">Connection Interrupted</h2>
            <p className="text-slate-500 mt-2">We couldn't reach the bird database. Please check your network.</p>
            <button 
              onClick={handleGoBack}
              className="mt-6 px-6 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition"
            >
              Retry
            </button>
          </div>
        )}

        {viewMode === ViewMode.GALLERY && !loading && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-slate-800">
                {searchQuery ? `Search results for "${searchQuery}"` : currentCategory}
              </h2>
              <span className="text-sm text-slate-400 font-medium">{birds.length} species found</span>
            </div>
            {birds.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {birds.map((bird, idx) => (
                  <BirdCard 
                    key={`${bird.commonName}-${idx}`} 
                    bird={bird} 
                    onClick={() => handleSelectBird(bird.commonName)} 
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-slate-500 text-lg">No birds found in this category.</p>
              </div>
            )}
          </div>
        )}

        {viewMode === ViewMode.DETAIL && selectedBird && (
          <BirdDetailView bird={selectedBird} onBack={handleGoBack} />
        )}
      </main>

      <footer className="md:hidden p-4 bg-white border-t text-center text-xs text-slate-400">
        &copy; 2024 AvianQuest Data Encyclopedia
      </footer>
    </div>
  );
};

export default App;
