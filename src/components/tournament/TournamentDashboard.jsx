import React, { useState, useEffect, useMemo } from 'react';
import Calendar from './Calendar';
import TournamentList from './TournamentList';
import FilterPanel from './FilterPanel';
import ExportData from './ExportData';
import TournamentStats from './TournamentStats';
import { tournaments } from '../../data/tournamentData';

const TournamentDashboard = () => {
  const [viewMode, setViewMode] = useState('calendar'); // 'calendar', 'list', or 'stats'
  const [filters, setFilters] = useState({
    sport: 'All',
    level: 'All',
    search: '',
  });

  // Filter tournaments based on current filters
  const filteredTournaments = useMemo(() => {
    return tournaments.filter(tournament => {
      // Filter by sport
      if (filters.sport && filters.sport !== 'All' && tournament.sport !== filters.sport) {
        return false;
      }
      
      // Filter by level
      if (filters.level && filters.level !== 'All' && tournament.level !== filters.level) {
        return false;
      }
      
      // Filter by search term
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        return (
          tournament.tournament_name.toLowerCase().includes(searchLower) ||
          tournament.sport.toLowerCase().includes(searchLower) ||
          tournament.level.toLowerCase().includes(searchLower) ||
          tournament.summary.toLowerCase().includes(searchLower)
        );
      }
      
      return true;
    });
  }, [filters]);

  // Count tournaments in current view
  const tournamentCount = filteredTournaments.length;

  // Get upcoming tournaments (next 30 days)
  const upcomingTournaments = useMemo(() => {
    const today = new Date();
    const thirtyDaysFromNow = new Date(today);
    thirtyDaysFromNow.setDate(today.getDate() + 30);
    
    return filteredTournaments.filter(tournament => {
      const startDate = new Date(tournament.start_date);
      return startDate >= today && startDate <= thirtyDaysFromNow;
    });
  }, [filteredTournaments]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Sports Tournament Calendar</h1>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-500">Total Tournaments</h3>
          <p className="text-2xl font-bold text-gray-800 mt-2">{tournaments.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-500">Filtered Results</h3>
          <p className="text-2xl font-bold text-gray-800 mt-2">{tournamentCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-500">Upcoming (30 days)</h3>
          <p className="text-2xl font-bold text-gray-800 mt-2">{upcomingTournaments.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-gray-500">Sports Covered</h3>
          <p className="text-2xl font-bold text-gray-800 mt-2">12</p>
        </div>
      </div>

      {/* Filters Panel */}
      <FilterPanel filters={filters} setFilters={setFilters} />

      {/* View Controls */}
      <div className="flex justify-between items-center">
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button
            type="button"
            onClick={() => setViewMode('calendar')}
            className={`px-4 py-2 text-sm font-medium rounded-l-md focus:z-10 focus:outline-none ${
              viewMode === 'calendar'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Calendar View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 text-sm font-medium focus:z-10 focus:outline-none ${
              viewMode === 'list'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            List View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('stats')}
            className={`px-4 py-2 text-sm font-medium rounded-r-md focus:z-10 focus:outline-none ${
              viewMode === 'stats'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Statistics
          </button>
        </div>

        <ExportData filteredData={filteredTournaments} />
      </div>

      {/* View Content */}
      <div className="mt-6">
        {viewMode === 'calendar' && <Calendar filters={filters} />}
        {viewMode === 'list' && <TournamentList filters={filters} />}
        {viewMode === 'stats' && <TournamentStats />}
      </div>
    </div>
  );
};

export default TournamentDashboard;