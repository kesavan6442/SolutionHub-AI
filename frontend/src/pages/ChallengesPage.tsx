import { useState, useEffect, useMemo } from 'react';
import { fetchChallengesApi } from '../services/api';
import FilterBar from '../components/common/FilterBar';
import ChallengeCard from '../components/ChallengeCard';
import LoadingState from '../components/common/LoadingState';
import EmptyState from '../components/common/EmptyState';
import { Grid, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'priority' | 'confidence'>('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(9);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchChallengesApi({ category, priority, search })
      .then((data: any) => {
        if (isMounted) {
          setChallenges(data || []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, [category, priority, search]);

  const sortedChallenges = useMemo(() => {
    const list = [...challenges];
    if (sortBy === 'priority') {
      const priorityOrder: Record<string, number> = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      list.sort((a, b) => (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0));
    } else if (sortBy === 'confidence') {
      list.sort((a, b) => (b.feasibilityScore || 0) - (a.feasibilityScore || 0));
    }
    return list;
  }, [challenges, sortBy]);

  const paginatedChallenges = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedChallenges.slice(start, start + itemsPerPage);
  }, [sortedChallenges, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(sortedChallenges.length / itemsPerPage) || 1;

  return (
    <div className="py-8 min-h-screen bg-transparent">
      <div className="page-shell">
        <div className="pt-2 pb-8">
          <div className="max-w-4xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-600 mb-3">
              SOCIETAL CHALLENGES MARKETPLACE
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-[4rem] font-black text-slate-900 tracking-[-0.06em] leading-[0.96]">
              Explore challenges across India.
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[760px]">
              Real-world problems reported by citizens, classified by ChallengeIQ AI,
              and waiting for university-led solution projects.
            </p>
          </div>
        </div>

        <FilterBar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          priority={priority}
          setPriority={setPriority}
        />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 px-1">
          <div className="text-xs text-slate-600 font-medium flex items-center gap-2">
            <Grid size={15} className="text-slate-500" />
            <span><strong className="text-slate-900 font-bold">{sortedChallenges.length}</strong> challenges found</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="text-slate-500 font-medium">Sort by:</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSortBy('newest')}
                className={`pb-0.5 border-b-2 transition-colors ${
                  sortBy === 'newest' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Newest
              </button>
              <button
                onClick={() => setSortBy('priority')}
                className={`pb-0.5 border-b-2 transition-colors ${
                  sortBy === 'priority' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Priority
              </button>
              <button
                onClick={() => setSortBy('confidence')}
                className={`pb-0.5 border-b-2 transition-colors flex items-center gap-1 ${
                  sortBy === 'confidence' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>AI confidence</span>
                <ChevronDown size={12} />
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingState message="Fetching AI-analyzed societal challenges..." count={6} />
        ) : sortedChallenges.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch mb-10">
              {paginatedChallenges.map(challenge => (
                <ChallengeCard key={challenge.id || challenge._id} challenge={challenge} />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
              <div className="hidden sm:block text-xs text-slate-500 font-medium">
                Page {currentPage} of {totalPages}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>

                {[...Array(totalPages)].map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
                        currentPage === pageNum
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                <span>Show</span>
                <select
                  value={itemsPerPage}
                  onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                  className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-800 focus:border-indigo-600 outline-none cursor-pointer"
                >
                  <option value={6}>6</option>
                  <option value={9}>9</option>
                  <option value={12}>12</option>
                </select>
                <span>per page</span>
              </div>
            </div>
          </>
        ) : (
          <EmptyState
            icon="bi-exclamation-triangle"
            title="No Challenges Found"
            description="No societal challenges match your current search or category filters."
            actionText="Report New Challenge"
            actionLink="/report"
          />
        )}
      </div>
    </div>
  );
}
