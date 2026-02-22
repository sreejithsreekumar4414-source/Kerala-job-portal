// Home Page
// Day 10 Final Project - Complete Integration

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import JobList from '../components/JobList';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import { filterJobs } from '../services/jobService';

function HomePage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: 'All Locations',
    type: 'All Types',
    experience: 'All Levels'
  });

  // Load jobs on mount
  useEffect(() => {
    loadJobs();
  }, []);

  // Apply filters when they change
  useEffect(() => {
    applyFilters();
  }, [filters]);

  // Simulate API call with loading
  const loadJobs = () => {
    setLoading(true);
    setTimeout(() => {
      const allJobs = filterJobs(filters);
      setJobs(allJobs);
      setLoading(false);
    }, 800);
  };

  // Apply filters
  const applyFilters = () => {
    const filtered = filterJobs(filters);
    setJobs(filtered);
  };

  // Handle search
  const handleSearch = (searchTerm) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  // Handle filter change
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  // Reset all filters
  const handleReset = () => {
    setFilters({
      search: '',
      location: 'All Locations',
      type: 'All Types',
      experience: 'All Levels'
    });
  };

  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Hero />

        <div className="content-container">
          <SearchBar onSearch={handleSearch} />
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleReset}
          />

          {loading ? (
            <Loader />
          ) : (
            <JobList jobs={jobs} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
