# Week 1 Assessment Projects - Frontend & Backend Tracks

A comprehensive implementation of both Frontend and Backend Week 1 assessments with clean architecture, enhanced features, and professional documentation.

## Project Overview

This repository contains complete implementations of:
- **Frontend Track**: Personal Profile Page Development using React
- **Backend Track**: Node.js Fundamentals & JSON Data Handling

Both projects demonstrate foundational web development skills with modern best practices, clean architecture, and enhanced functionality beyond basic requirements.

## Project Structure

\`\`\`
├── app/                          # Next.js app directory
│   ├── page.tsx                 # Main landing page
│   ├── frontend/page.tsx        # Frontend project showcase
│   ├── backend/page.tsx         # Backend project demo
│   ├── layout.tsx               # Root layout with fonts
│   └── globals.css              # Global styles and design system
├── frontend/                     # Frontend Track Implementation
│   └── components/
│       └── Profile.tsx          # Main profile component
├── backend/                      # Backend Track Implementation
│   ├── components/
│   │   └── BackendDemo.tsx      # Interactive demo component
│   ├── scripts/
│   │   ├── generateData.js      # Generate sample user data
│   │   ├── readData.js          # Read and display users
│   │   └── addUser.js           # Add new user functionality
│   ├── utils/
│   │   ├── validation.js        # Data validation utilities
│   │   └── fileHandler.js       # File operation utilities
│   ├── data/
│   │   └── users.json           # JSON data storage
│   └── package.json             # Backend project configuration
├── components/ui/               # Shared UI components (shadcn/ui)
└── README.md                    # This file
\`\`\`

## Technologies Used

### Frontend Track
- **React 18**: Modern React with hooks and functional components
- **Next.js 14**: App Router, server components, and optimizations
- **TypeScript**: Type-safe development
- **Tailwind CSS v4**: Utility-first styling with custom design system
- **Lucide React**: Professional icon library
- **shadcn/ui**: High-quality component library

### Backend Track
- **Node.js**: JavaScript runtime environment
- **File System (fs)**: Built-in module for file operations
- **JSON**: Data interchange format
- **ES6+ JavaScript**: Modern JavaScript features

## How to Run the Projects

### Prerequisites
- Node.js (version 18.0.0 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Clone and navigate to the project**:
   \`\`\`bash
   git clone <repository-url>
   cd week-1-assessments
   \`\`\`

2. **Install dependencies**:
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run the development server**:
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**:
   Navigate to `http://localhost:3000` to see the main landing page with links to both projects.

### Backend Scripts (Node.js)

Navigate to the backend directory and run individual scripts:

\`\`\`bash
cd backend

# Generate sample user data
node scripts/generateData.js

# Read and display all users
node scripts/readData.js

# Add a new user to the dataset
node scripts/addUser.js
\`\`\`

## Frontend Track Features

### ✅ Core Requirements Met
- **Semantic HTML**: Proper use of header, main, section, footer elements
- **React Component**: Clean Profile component with proper structure
- **CSS Styling**: Professional design with Flexbox layouts
- **Responsive Design**: Mobile-first approach with multiple breakpoints
- **Interactive Features**: Dark/light mode toggle and dynamic greeting
- **Documentation**: Comprehensive code comments and README

### 🚀 Enhanced Features
- **Modern Design System**: Custom color palette with emerald/teal theme
- **Typography**: Professional font pairing (Geist Sans + Manrope)
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Performance**: Optimized images and lazy loading
- **Skills Visualization**: Interactive progress bars
- **Project Showcase**: Professional project cards with technology badges

## Backend Track Features

### ✅ Core Requirements Met
- **File System Operations**: Complete CRUD operations on JSON files
- **JSON Handling**: Proper parsing and stringification
- **Error Handling**: Comprehensive error management
- **Asynchronous Programming**: Callback-based file operations
- **Data Validation**: User input validation and integrity checks
- **Documentation**: Detailed code comments and usage instructions

### 🚀 Enhanced Features
- **Modular Architecture**: Separate utilities for validation and file handling
- **Advanced Error Handling**: Specific error messages and recovery suggestions
- **Data Validation**: Email format validation and duplicate checking
- **Backup System**: Automatic file backup before modifications
- **Statistics**: Data analysis and reporting features
- **Interactive Demo**: Web-based interface to simulate script execution

## Key Concepts Demonstrated

### Frontend Development
1. **Component Architecture**: Modular, reusable React components
2. **State Management**: useState and useEffect hooks
3. **Responsive Design**: Mobile-first CSS with Tailwind utilities
4. **User Experience**: Interactive elements and smooth animations
5. **Accessibility**: Semantic HTML and ARIA compliance
6. **Performance**: Optimized rendering and asset loading

### Backend Development
1. **File System Operations**: Reading, writing, and modifying files
2. **JSON Data Management**: Parsing, validation, and serialization
3. **Error Handling**: Graceful error recovery and user feedback
4. **Asynchronous Programming**: Non-blocking I/O operations
5. **Data Validation**: Input sanitization and integrity checks
6. **Modular Design**: Reusable utility functions and clean architecture

## Sample Data Structure

\`\`\`javascript
{
  "id": 1,
  "firstName": "Alice",
  "lastName": "Smith",
  "email": "alice.smith@example.com",
  "age": 30,
  "department": "Engineering",
  "joinDate": "2023-01-15",
  "skills": ["JavaScript", "React", "Node.js"]
}
\`\`\`


## Challenges Overcome

1. **Clean Architecture**: Implemented proper separation of concerns with modular components
2. **Design System**: Created cohesive visual identity with professional color palette
3. **Error Handling**: Comprehensive error management with user-friendly messages
4. **Responsive Design**: Ensured optimal experience across all device sizes
5. **Performance Optimization**: Implemented efficient rendering and asset loading
6. **Accessibility**: Achieved WCAG compliance with proper semantic structure

