# GeoManager

A modern React application for managing geographical hierarchies with a clean, intuitive interface.

## Project Overview

GeoManager is a hierarchical data management application built with React and Vite. It allows users to organize and manage geographical data in a structured Country → State → City format. The application features a responsive dark theme design with smooth animations and provides full CRUD (Create, Read, Update, Delete) operations for all levels of the hierarchy.

The app demonstrates modern React patterns including:
- Component composition and prop drilling
- State management with React hooks
- Hierarchical data structures
- Responsive UI design with CSS custom properties
- Hot Module Replacement (HMR) for development

## Setup Instructions

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd myapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## Features Implemented

### Core Functionality
- **Country Management**: Add, edit, and delete countries
- **State Management**: Add, edit, and delete states within countries
- **City Management**: Add and delete cities within states
- **Hierarchical Navigation**: Expandable/collapsible views for each level
- **Data Validation**: Input trimming and confirmation dialogs for destructive actions

### User Interface
- **Dark Theme**: Modern dark color scheme with CSS custom properties
- **Responsive Design**: Works on desktop and mobile devices
- **Smooth Animations**: CSS transitions for expand/collapse actions
- **Visual Hierarchy**: Clear visual distinction between countries, states, and cities
- **Empty States**: Helpful messages when no data exists at each level
- **Statistics Display**: Live count of countries, states, and cities in the header

### Technical Features
- **React Hooks**: Uses `useState` for local state management
- **Component Architecture**: Modular component structure (App, CountryList, StateList, CityList)
- **ESLint Integration**: Code quality enforcement
- **Vite Build Tool**: Fast development and optimized production builds
- **Hot Module Replacement**: Instant updates during development

## Known Limitations

### Data Persistence
- **No Backend Storage**: All data is stored in browser memory and lost on page refresh
- **No Data Export/Import**: Cannot save or load data from external sources

### User Experience
- **Browser Prompts**: Uses `window.prompt()` and `window.confirm()` for user input, which may not work well on mobile devices
- **No Form Validation**: Limited input validation beyond basic trimming
- **No Undo Functionality**: Destructive actions cannot be reversed

### Technical Limitations
- **No Error Boundaries**: Application may crash on unexpected errors
- **No Loading States**: No visual feedback during operations
- **No Accessibility Features**: Missing ARIA labels and keyboard navigation
- **No Internationalization**: Hard-coded English text only

### Future Enhancements
Consider implementing:
- Local storage or database integration for data persistence
- Proper form components with validation
- Toast notifications for user feedback
- Error boundaries and loading states
- Accessibility improvements
- Drag-and-drop reordering
- Search and filtering capabilities
