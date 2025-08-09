import React, { useState, useMemo } from 'react';
import { tournaments } from '../../data/tournamentData';

const Calendar = ({ filters }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);

  // Filter tournaments based on filters
  const filteredTournaments = useMemo(() => {
    return tournaments.filter(tournament => {
      const startDate = new Date(tournament.start_date);
      const endDate = new Date(tournament.end_date);
      
      // Filter by sport
      if (filters.sport && filters.sport !== 'All' && tournament.sport !== filters.sport) {
        return false;
      }
      
      // Filter by level
      if (filters.level && filters.level !== 'All' && tournament.level !== filters.level) {
        return false;
      }
      
      // Filter by search term
      if (filters.search && !tournament.tournament_name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [filters]);

  // Get days in month
  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];

    // Add empty cells for days before first day of month
    for (let i = 0; i < firstDay; i++) {
      days.push({ day: null, hasEvent: false, tournaments: [] });
    }

    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const dateStr = date.toISOString().split('T')[0];
      
      // Check if there are tournaments on this day
      const dayTournaments = filteredTournaments.filter(tournament => {
        const startDate = new Date(tournament.start_date);
        const endDate = new Date(tournament.end_date);
        return date >= startDate && date <= endDate;
      });

      days.push({
        day,
        hasEvent: dayTournaments.length > 0,
        tournaments: dayTournaments,
      });
    }

    return days;
  }, [currentMonth, currentYear, filteredTournaments]);

  // Handle month navigation
  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDate(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDate(null);
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-gray-800">Tournament Calendar</h2>
        <div className="flex items-center">
          <button 
            onClick={prevMonth} 
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="mx-4 font-medium">
            {monthNames[currentMonth]} {currentYear}
          </span>
          <button 
            onClick={nextMonth} 
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Week days */}
        {weekDays.map((day, index) => (
          <div key={index} className="text-center text-gray-500 text-sm py-2">
            {day}
          </div>
        ))}

        {/* Calendar days */}
        {calendarDays.map((day, index) => (
          <div 
            key={index} 
            onClick={() => day.day && setSelectedDate(day.day === selectedDate ? null : day.day)}
            className={`
              border rounded-md p-2 min-h-[80px] cursor-pointer
              ${!day.day ? 'bg-gray-50 border-gray-100' : 'hover:bg-gray-50'}
              ${day.hasEvent ? 'border-indigo-200' : 'border-gray-100'}
              ${selectedDate === day.day ? 'bg-indigo-50 border-indigo-300' : ''}
            `}
          >
            {day.day && (
              <>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium">{day.day}</span>
                  {day.hasEvent && (
                    <span className="bg-indigo-500 rounded-full h-2 w-2"></span>
                  )}
                </div>
                {day.tournaments.slice(0, 2).map((tournament, idx) => (
                  <div key={idx} className="text-xs px-1 py-0.5 bg-indigo-100 text-indigo-800 rounded mb-1 truncate">
                    {tournament.tournament_name}
                  </div>
                ))}
                {day.tournaments.length > 2 && (
                  <div className="text-xs text-gray-500 mt-0.5">+{day.tournaments.length - 2} more</div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* Selected day events */}
      {selectedDate && (
        <div className="mt-4 border-t pt-4">
          <h3 className="font-medium mb-2">
            Events on {monthNames[currentMonth]} {selectedDate}, {currentYear}
          </h3>
          <div className="space-y-2">
            {calendarDays
              .find(day => day.day === selectedDate)
              ?.tournaments.map((tournament, index) => (
                <div key={index} className="p-2 border rounded-md hover:bg-gray-50">
                  <div className="flex justify-between">
                    <span className="font-medium text-indigo-700">{tournament.tournament_name}</span>
                    <span className="text-sm text-gray-500">{tournament.sport}</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{tournament.summary}</div>
                  <div className="mt-2 flex justify-between items-center">
                    <span className="text-xs bg-gray-200 rounded-full px-2 py-0.5">{tournament.level}</span>
                    <a href={tournament.official_url} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-600 hover:underline">
                      Official website
                    </a>
                  </div>
                </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;