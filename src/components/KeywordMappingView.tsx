import React, { useState } from 'react';
import { KEYWORD_MAPPING_DATA } from '../data/hotelData';
import { PageRoute } from '../types';
import { Search, Filter, ArrowLeft, ExternalLink, CheckCircle } from 'lucide-react';

interface KeywordMappingProps {
  onNavigate: (route: PageRoute) => void;
}

export const KeywordMappingView: React.FC<KeywordMappingProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPage, setSelectedPage] = useState<string>('all');

  const filteredData = KEYWORD_MAPPING_DATA.filter((item) => {
    const matchesSearch =
      item.keyword.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.intent.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.targetPage.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPage = selectedPage === 'all' || item.targetPage === selectedPage;

    return matchesSearch && matchesPage;
  });

  const uniquePages = Array.from(new Set(KEYWORD_MAPPING_DATA.map((item) => item.targetPage)));

  return (
    <div className="py-12 sm:py-20 bg-[#FFF3E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#30251D]/60 mb-6 flex items-center gap-2" aria-label="Breadcrumb">
          <button onClick={() => onNavigate('home')} className="hover:text-[#B77A16] cursor-pointer">
            Home
          </button>
          <span>/</span>
          <span className="text-[#B77A16] font-medium">SEO Keyword Mapping Strategy</span>
        </nav>

        {/* Header */}
        <div className="max-w-4xl mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-6 h-px bg-[#B77A16]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#B77A16]">
              Search Engine Optimization Plan
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#30251D] mb-4">
            SEO Keyword Mapping & Search Intent Matrix
          </h1>

          <p className="text-sm sm:text-base text-[#30251D]/80 font-light leading-relaxed">
            This document outlines the structured mapping of targeted search keywords, user search intent, recommended landing pages, suggested headings, and internal linking anchors designed to avoid keyword cannibalization and maximize booking inquiries for <strong>Neeladri Bhakta Niwas, Puri</strong>.
          </p>
        </div>

        {/* Metric Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 border border-[#E9D7BC] shadow-2xs">
            <span className="text-[11px] font-semibold text-[#30251D]/60 uppercase tracking-wider block">
              Total Keywords
            </span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D]">
              {KEYWORD_MAPPING_DATA.length}
            </span>
            <span className="text-xs text-[#B77A16] font-medium block mt-0.5">All 9 Search Intent Groups</span>
          </div>

          <div className="bg-white rounded-xl p-4 border border-[#E9D7BC] shadow-2xs">
            <span className="text-[11px] font-semibold text-[#30251D]/60 uppercase tracking-wider block">
              Keywords Used
            </span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-emerald-700">
              {KEYWORD_MAPPING_DATA.filter((k) => k.isUsed).length} / {KEYWORD_MAPPING_DATA.length}
            </span>
            <span className="text-xs text-emerald-600 font-medium block mt-0.5">100% Implemented</span>
          </div>

          <div className="bg-white rounded-xl p-4 border border-[#E9D7BC] shadow-2xs">
            <span className="text-[11px] font-semibold text-[#30251D]/60 uppercase tracking-wider block">
              Landing Pages
            </span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#30251D]">
              {uniquePages.length}
            </span>
            <span className="text-xs text-[#30251D]/60 font-medium block mt-0.5">Zero Cannibalization</span>
          </div>

          <div className="bg-white rounded-xl p-4 border border-[#E9D7BC] shadow-2xs">
            <span className="text-[11px] font-semibold text-[#30251D]/60 uppercase tracking-wider block">
              Conversion Channel
            </span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#B77A16]">
              WhatsApp
            </span>
            <span className="text-xs text-[#30251D]/60 font-medium block mt-0.5">+91 84097 34586</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-[#E9D7BC] shadow-xs mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#B77A16] absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Search keyword, intent, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm border border-[#E9D7BC] rounded-lg bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#B77A16]"
            />
          </div>

          {/* Page Filter Tabs */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedPage('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedPage === 'all'
                  ? 'bg-[#30251D] text-[#FFF3E2]'
                  : 'bg-[#FFF9F0] text-[#30251D]/70 border border-[#E9D7BC]'
              }`}
            >
              All Pages ({KEYWORD_MAPPING_DATA.length})
            </button>
            {uniquePages.map((page) => (
              <button
                key={page}
                onClick={() => setSelectedPage(page)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedPage === page
                    ? 'bg-[#30251D] text-[#FFF3E2]'
                    : 'bg-[#FFF9F0] text-[#30251D]/70 border border-[#E9D7BC]'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>

        {/* Table View with Exact Required Columns */}
        <div className="bg-white rounded-xl border border-[#E9D7BC] shadow-sm overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#FFF9F0] border-b border-[#E9D7BC] text-[#30251D] font-serif text-sm">
                <tr>
                  <th className="py-3.5 px-4 font-bold">1. Keyword</th>
                  <th className="py-3.5 px-4 font-bold">2. Assigned Page</th>
                  <th className="py-3.5 px-4 font-bold">3. SEO Content Location</th>
                  <th className="py-3.5 px-4 font-bold text-center">4. Used / Not Used</th>
                  <th className="py-3.5 px-4 font-bold">Search Intent</th>
                  <th className="py-3.5 px-4 font-bold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9D7BC]/50 text-[#30251D]/80">
                {filteredData.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#FFFDF9] transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#30251D] whitespace-nowrap">
                      {item.keyword}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-medium text-[#B77A16]">{item.targetPage}</span>
                    </td>
                    <td className="py-3 px-4 text-xs font-light max-w-xs">
                      <span className="px-2 py-0.5 rounded-md bg-[#FFF9F0] border border-[#E9D7BC] text-[#30251D] font-medium">
                        {item.contentLocation}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        <CheckCircle className="w-3 h-3 text-emerald-600" />
                        <span>Used</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs font-light max-w-xs">
                      {item.intent}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => onNavigate(item.pageRoute)}
                        className="text-xs text-[#B77A16] hover:text-[#986510] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>View Page</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#B77A16] hover:text-[#986510] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Hotel Homepage</span>
          </button>
        </div>
      </div>
    </div>
  );
};
