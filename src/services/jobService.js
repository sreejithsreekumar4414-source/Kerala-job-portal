// Job Service Layer
// Day 10 Final Project - All data operations here

import { jobsData } from '../constants/constants';

// Get all jobs
export const getAllJobs = () => {
  return jobsData;
};

// Get job by ID
export const getJobById = (id) => {
  return jobsData.find(job => job.id === id);
};

// Search jobs by title
export const searchJobs = (keyword) => {
  if (!keyword) return jobsData;
  return jobsData.filter(job =>
    job.title.toLowerCase().includes(keyword.toLowerCase())
  );
};

// Filter jobs by location
export const filterByLocation = (location) => {
  if (location === 'All Locations') return jobsData;
  return jobsData.filter(job => job.location === location);
};

// Filter jobs by type
export const filterByType = (type) => {
  if (type === 'All Types') return jobsData;
  return jobsData.filter(job => job.type === type);
};

// Filter jobs by experience
export const filterByExperience = (experience) => {
  if (experience === 'All Levels') return jobsData;
  return jobsData.filter(job => job.experience === experience);
};

// Advanced filter (multiple criteria)
export const filterJobs = (filters) => {
  let filtered = jobsData;

  // Search by title
  if (filters.search) {
    filtered = filtered.filter(job =>
      job.title.toLowerCase().includes(filters.search.toLowerCase())
    );
  }

  // Filter by location
  if (filters.location && filters.location !== 'All Locations') {
    filtered = filtered.filter(job => job.location === filters.location);
  }

  // Filter by type
  if (filters.type && filters.type !== 'All Types') {
    filtered = filtered.filter(job => job.type === filters.type);
  }

  // Filter by experience
  if (filters.experience && filters.experience !== 'All Levels') {
    filtered = filtered.filter(job => job.experience === filters.experience);
  }

  return filtered;
};
