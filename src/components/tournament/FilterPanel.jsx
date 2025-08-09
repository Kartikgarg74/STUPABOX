import React from 'react';
import { sports, competitionLevels } from '../../data/tournamentData';

const FilterPanel = ({ filters, setFilters }) => {
  const handleSportChange = (e) => {
    setFilters({
      ...filters,
      sport: e.target.value,
    });
  };

  const handleLevelChange = (e) => {
    setFilters({
      ...filters,
      level: e.target.value,
    });
  };

  const handleSearchChange = (e) => {
    setFilters({
      ...filters,
      search: e.target.value,
    });
  };

  const clearFilters = () => {
    setFilters({
      sport: 'All',
      level: 'All',
      search: '',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <h2 className="text-lg font-medium text-gray-800 mb-4">Filter Tournaments</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Sport Filter */}
        <div>
          <label htmlFor="sport-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Sport
          </label>
          <select
            id="sport-filter"
            value={filters.sport}
            onChange={handleSportChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="All">All Sports</option>
            {sports.map((sport) => (
              <option key={sport} value={sport}>
                {sport}
              </option>
            ))}
          </select>
        </div>

        {/* Level Filter */}
        <div>
          <label htmlFor="level-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Competition Level
          </label>
          <select
            id="level-filter"
            value={filters.level}
            onChange={handleLevelChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="All">All Levels</option>
            {competitionLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {/* Search Filter */}
        <div>
          <label htmlFor="search-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <div className="relative rounded-md shadow-sm">
            <input
              type="text"
              id="search-filter"
              value={filters.search}
              onChange={handleSearchChange}
              placeholder="Search tournaments..."
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Clear Filters Button */}
      <div className="mt-4 flex justify-end">
        <button
          onClick={clearFilters}
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;