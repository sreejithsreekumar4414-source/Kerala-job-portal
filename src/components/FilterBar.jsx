// FilterBar Component
// Day 10 Final Project - Sreejith Sreekumar

import { LOCATIONS, JOB_TYPES, EXPERIENCE_LEVELS } from '../constants/constants';

function FilterBar({ filters, onFilterChange, onReset }) {
  return (
    <div className="filter-bar">
      <select
        value={filters.location}
        onChange={(e) => onFilterChange('location', e.target.value)}
        className="filter-select"
      >
        {LOCATIONS.map(location => (
          <option key={location} value={location}>{location}</option>
        ))}
      </select>

      <select
        value={filters.type}
        onChange={(e) => onFilterChange('type', e.target.value)}
        className="filter-select"
      >
        {JOB_TYPES.map(type => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>

      <select
        value={filters.experience}
        onChange={(e) => onFilterChange('experience', e.target.value)}
        className="filter-select"
      >
        {EXPERIENCE_LEVELS.map(level => (
          <option key={level} value={level}>{level}</option>
        ))}
      </select>

      <button onClick={onReset} className="reset-btn">
        Reset Filters
      </button>
    </div>
  );
}

export default FilterBar;
