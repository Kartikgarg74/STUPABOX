import React, { useState, useMemo } from 'react';
import { tournaments } from '../../data/tournamentData';

const TournamentList = ({ filters }) => {
  const [sortBy, setSortBy] = useState('start_date');
  const [sortDirection, setSortDirection] = useState('asc');
  const [expandedId, setExpandedId] = useState(null);

  // Filter and sort tournaments
  const filteredTournaments = useMemo(() => {
    let filtered = [...tournaments];

    // Apply filters
    if (filters.sport && filters.sport !== 'All') {
      filtered = filtered.filter(t => t.sport === filters.sport);
    }
    
    if (filters.level && filters.level !== 'All') {
      filtered = filtered.filter(t => t.level === filters.level);
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(t => 
        t.tournament_name.toLowerCase().includes(searchLower) ||
        t.sport.toLowerCase().includes(searchLower) ||
        t.level.toLowerCase().includes(searchLower)
      );
    }

    // Sort tournaments
    filtered.sort((a, b) => {
      let valueA, valueB;
      
      switch (sortBy) {
        case 'tournament_name':
          valueA = a.tournament_name;
          valueB = b.tournament_name;
          break;
        case 'sport':
          valueA = a.sport;
          valueB = b.sport;
          break;
        case 'level':
          valueA = a.level;
          valueB = b.level;
          break;
        case 'start_date':
        default:
          valueA = new Date(a.start_date);
          valueB = new Date(b.start_date);
          break;
      }
      
      if (sortDirection === 'asc') {
        return valueA > valueB ? 1 : -1;
      } else {
        return valueA < valueB ? 1 : -1;
      }
    });
    
    return filtered;
  }, [filters, sortBy, sortDirection]);

  // Handle sort
  const handleSort = (column) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDirection('asc');
    }
  };

  // Format date for display
  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  };

  // Handle row expansion
  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('tournament_name')}
              >
                <div className="flex items-center">
                  Tournament Name
                  {sortBy === 'tournament_name' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortDirection === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
                    </svg>
                  )}
                </div>
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('sport')}
              >
                <div className="flex items-center">
                  Sport
                  {sortBy === 'sport' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortDirection === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
                    </svg>
                  )}
                </div>
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('level')}
              >
                <div className="flex items-center">
                  Level
                  {sortBy === 'level' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortDirection === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
                    </svg>
                  )}
                </div>
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('start_date')}
              >
                <div className="flex items-center">
                  Date
                  {sortBy === 'start_date' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortDirection === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
                    </svg>
                  )}
                </div>
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredTournaments.length > 0 ? (
              filteredTournaments.map((tournament) => (
                <React.Fragment key={tournament.id}>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {tournament.tournament_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {tournament.sport}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {tournament.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(tournament.start_date)} - {formatDate(tournament.end_date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => toggleExpand(tournament.id)}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        {expandedId === tournament.id ? 'Hide Details' : 'View Details'}
                      </button>
                    </td>
                  </tr>
                  {expandedId === tournament.id && (
                    <tr>
                      <td colSpan="5" className="px-6 py-4 bg-gray-50">
                        <div className="flex flex-col md:flex-row">
                          <div className="md:w-1/4 mb-4 md:mb-0">
                            {tournament.tournament_image && (
                              <img 
                                src={tournament.tournament_image} 
                                alt={tournament.tournament_name} 
                                className="w-full h-auto max-h-48 object-contain rounded"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = "https://placehold.co/400x300?text=No+Image";
                                }}
                              />
                            )}
                          </div>
                          <div className="md:w-3/4 md:pl-6">
                            <p className="text-sm text-gray-700 mb-4">{tournament.summary}</p>
                            <div className="mb-4">
                              <h4 className="text-xs font-medium text-gray-500 uppercase mb-2">Streaming Partners</h4>
                              <div className="flex flex-wrap gap-2">
                                {tournament.streaming_partners.map((partner, idx) => (
                                  <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    {partner}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="flex justify-end">
                              <a
                                href={tournament.official_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
                              >
                                Visit Official Website
                                <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 -mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                  No tournaments found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TournamentList;