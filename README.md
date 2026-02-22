# 🌴 Kerala Job Portal - Final Project

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)
![Status](https://img.shields.io/badge/Status-Complete-success)

A complete, responsive job portal application for Kerala built with React - combining all skills from 10-day internship.

**Developer:** Sreejith Sreekumar  
**Project:** Day 10 - Final Mini Project  
**Duration:** 10-Day React Internship  
**Date:** February 2026

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Screenshots](#screenshots)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Skills Demonstrated](#skills-demonstrated)
- [Future Enhancements](#future-enhancements)
- [License](#license)

---

## 🎯 About

This is my final project for a 10-day React internship program. It combines everything I learned:
- HTML/CSS/JavaScript fundamentals (Day 1)
- Advanced JavaScript & ES6 (Day 2)
- React setup & configuration (Day 3)
- Components & Props (Day 4)
- State & Events (Day 5)
- Lists & Dynamic Rendering (Day 6)
- useEffect & API Integration (Day 7)
- Clean Architecture & Services (Day 8)
- Git Workflow & Documentation (Day 9)
- **Final Integration (Day 10)** ← This Project

---

## ✨ Features

### Core Features
- 🏠 **Homepage** - Professional landing page with hero section
- 💼 **Job Listings** - Browse 12 Kerala-based job opportunities
- 🔍 **Search** - Real-time search by job title
- 🗂️ **Filters** - Filter by location, job type, and experience
- 📱 **Responsive** - Works perfectly on mobile, tablet, and desktop
- 🎨 **Modern UI** - Clean, professional design with smooth animations

### Technical Features
- ⚡ **Fast Loading** - Optimized with Vite
- 🔄 **API Integration** - Mock API with realistic data
- 🧩 **Component-Based** - Reusable, maintainable components
- 📐 **Clean Architecture** - Services, Constants, Components separation
- 🎯 **State Management** - Efficient useState implementation
- 🔧 **Error Handling** - Loading and error states

---

## 📸 Screenshots

### Homepage
Beautiful hero section with gradient background and call-to-action

### Job Listings
Grid layout with job cards showing:
- Job title and company
- Location (Kochi, Trivandrum, Calicut, Thrissur)
- Experience requirement
- Salary range
- Job type badge

### Search & Filter
Real-time search and multiple filter options

---

## 🛠️ Technologies

### Frontend
- **React 18.2.0** - UI library
- **JavaScript ES6+** - Modern JavaScript
- **CSS3** - Styling with animations
- **Vite 5.0.8** - Build tool & dev server

### Tools
- **Git** - Version control
- **GitHub** - Code hosting
- **npm** - Package management

---

## 🏗️ Architecture

### Clean Architecture Pattern

```
├── Components Layer (UI)
├── Pages Layer (Views)
├── Services Layer (Business Logic)
└── Constants Layer (Configuration)
```

### Data Flow

```
User Action → Component → Service → State Update → Re-render
```

---

## 📦 Installation

### Prerequisites
- Node.js v16 or higher
- npm or yarn
- Git

### Steps

1. **Clone Repository**
```bash
git clone https://github.com/sreejithsreekumar4414-source/kerala-job-portal.git
cd kerala-job-portal
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start Development Server**
```bash
npm run dev
```

4. **Open Browser**
```
http://localhost:5173
```

### Build for Production
```bash
npm run build
npm run preview
```

---

## 🚀 Usage

### Search Jobs
1. Type job title in search bar
2. Results filter in real-time
3. Click "Clear" to reset

### Filter Jobs
1. Select location from dropdown
2. Select job type
3. Select experience level
4. Click "Reset" to clear filters

### Apply to Job
1. Click "Apply Now" on any job card
2. (Mock alert - in real app would redirect)

---

## 📁 Project Structure

```
kerala-job-portal/
├── public/
│   └── (static assets)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Hero.jsx            # Hero section
│   │   ├── SearchBar.jsx       # Search component
│   │   ├── FilterBar.jsx       # Filter options
│   │   ├── JobCard.jsx         # Individual job card
│   │   ├── JobList.jsx         # Job grid container
│   │   ├── Footer.jsx          # Page footer
│   │   └── Loader.jsx          # Loading spinner
│   ├── pages/
│   │   └── HomePage.jsx        # Main page
│   ├── services/
│   │   └── jobService.js       # Job data & logic
│   ├── constants/
│   │   └── constants.js        # App constants & data
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Global styles
│   └── main.jsx                # Entry point
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🎓 Skills Demonstrated

### HTML/CSS/JavaScript (Day 1)
✅ Semantic HTML structure  
✅ Responsive CSS with Flexbox & Grid  
✅ Modern JavaScript ES6+  
✅ DOM manipulation  

### Advanced JavaScript (Day 2)
✅ Arrow functions  
✅ Array methods (map, filter, reduce)  
✅ Destructuring  
✅ Template literals  
✅ Async operations  

### React Fundamentals (Days 3-7)
✅ Component creation  
✅ Props passing  
✅ useState hook  
✅ useEffect hook  
✅ Event handling  
✅ Conditional rendering  
✅ List rendering with keys  

### Architecture (Days 8-9)
✅ Services layer  
✅ Constants management  
✅ Component composition  
✅ Clean code organization  
✅ Git workflow  
✅ Professional documentation  

---

## 🌟 Key Features Breakdown

### 1. Search Functionality
- Real-time filtering
- Case-insensitive search
- Clear button
- Smooth UX

### 2. Multi-Filter System
- Location filter (5 Kerala cities)
- Job type filter (4 types)
- Experience filter (4 levels)
- Combinable filters
- Reset option

### 3. Responsive Design
- Mobile-first approach
- Breakpoints: 768px, 1024px
- Touch-friendly interface
- Flexible grid layout

### 4. Professional UI
- Gradient hero section
- Card hover effects
- Smooth transitions
- Modern color scheme
- Clean typography

---

## 🔮 Future Enhancements

### Phase 1 (Next Steps)
- [ ] Real API integration
- [ ] User authentication
- [ ] Job application form
- [ ] Save favorite jobs

### Phase 2 (Advanced)
- [ ] Employer dashboard
- [ ] Chat system
- [ ] Email notifications
- [ ] Advanced search filters

### Phase 3 (Production)
- [ ] Payment integration
- [ ] Analytics dashboard
- [ ] Mobile app
- [ ] AI-powered recommendations

---

## 📊 Project Stats

- **Lines of Code:** ~1000+
- **Components:** 8
- **Pages:** 1
- **Services:** 1
- **Jobs Listed:** 12 Kerala companies
- **Development Time:** 10 days

---

## 🤝 Contributing

This is a learning project, but suggestions are welcome!

### How to Contribute
1. Fork the repository
2. Create feature branch
3. Commit changes with clear messages
4. Push to branch
5. Open Pull Request

---

## 📝 License

This project is created for educational purposes.

---

## 👤 Author

**Sreejith Sreekumar**

- GitHub: [@sreejithsreekumar4414-source](https://github.com/sreejithsreekumar4414-source)
- Project: Day 10/70 - React Internship Final Project
- Location: Kerala, India

---

## 🙏 Acknowledgments

- React Documentation
- Vite Documentation
- Kerala Tech Community
- Internship Mentors

---

## 📈 Internship Progress

```
Days Completed: 10/70 (14.3%)
[█████████░░░░░░░░░░░]

Week 1 ✅
✅ Day 1 - HTML/CSS/JS
✅ Day 2 - Advanced JS
✅ Day 3 - React Setup
✅ Day 4 - Components
✅ Day 5 - State & Events
✅ Day 6 - Lists
✅ Day 7 - useEffect
Week 2 ✅
✅ Day 8 - Architecture
✅ Day 9 - Git Workflow
✅ Day 10 - Final Project
```

---

## 🎯 What I Learned

This project taught me:
- How to build a complete React application
- Professional code organization
- Clean architecture principles
- Responsive design implementation
- Git workflow best practices
- Technical documentation writing

---

## 📧 Contact

For any questions or feedback:
- Open an issue on GitHub
- Reach out through GitHub profile

---

**Made with ❤️ in Kerala**

*This project represents 10 days of intensive React learning and practice.*
