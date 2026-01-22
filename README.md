# Professional Learning Management System (LMS)

A modern, responsive Learning Management System built with Next.js 14, featuring multi-role support, internationalization (Arabic/English), and dark mode.

## 🚀 Features

- **Multi-Role System**: Support for Admin, Instructor, and Student roles
- **Internationalization**: Full support for Arabic (RTL) and English (LTR) languages
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Dark Mode**: Toggle between light and dark themes
- **Modern UI**: Clean, professional interface similar to Udemy/Coursera
- **Progress Tracking**: Visual progress indicators for students

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom theme
- **Icons**: Lucide React
- **State Management**: React Context API
- **Internationalization**: Custom language context with RTL support
- **Components**: Custom-built UI components

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with language direction support
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles and Tailwind configuration
├── components/             # Reusable UI components
│   ├── Navbar.tsx          # Navigation bar with language switcher
│   └── InstructorDashboard.tsx # Instructor dashboard UI
├── contexts/               # React context providers
│   └── LanguageContext.tsx # Language and RTL/LTR management
├── i18n/                   # Internationalization settings
│   └── settings.ts         # Language configuration
├── lib/                    # Utility functions
├── stores/                 # State management (Zustand if needed)
├── types/                  # TypeScript type definitions
├── locales/                # Translation files
└── styles/                 # Additional CSS/Sass files
```

## 🌍 Internationalization (i18n)

The application supports both English (LTR) and Arabic (RTL) languages with automatic direction adjustment:

- **Language Switching**: Toggle between English and Arabic
- **RTL Support**: Automatic layout flipping for Arabic
- **Direction-Aware Styling**: Custom CSS classes that adapt to text direction
- **Dynamic Content**: All UI elements translate based on selected language

## 🎨 UI/UX Highlights

- **Professional Dashboard**: Clean instructor dashboard with statistics
- **Responsive Layouts**: Adapts to mobile, tablet, and desktop screens
- **Visual Progress Tracking**: Progress bars and completion metrics
- **Intuitive Navigation**: Clear navigation with role-based access
- **Accessibility**: Proper ARIA labels and semantic HTML

## 🏗 Core Components

### Navigation Bar (`Navbar.tsx`)
- Language toggle with automatic RTL/LTR switching
- Dark/light mode toggle
- User profile dropdown
- Responsive mobile menu
- Role-based navigation items

### Instructor Dashboard (`InstructorDashboard.tsx`)
- Course statistics cards
- Recent courses table with progress tracking
- Upcoming deadlines
- Performance overview charts
- Action buttons for course management

## 📊 Dashboard Features

- **Statistics Cards**: Total courses, students, enrollments, and completion rates
- **Course Management**: Table view of courses with status indicators
- **Progress Tracking**: Visual progress bars for each course
- **Deadline Management**: Upcoming assignment deadlines
- **Performance Metrics**: Engagement and completion rate visualizations

## 🎯 Multi-Role System

- **Admin**: System-wide control and user management
- **Instructor**: Course creation, student management, and analytics
- **Student**: Course consumption and progress tracking

## 🌙 Dark Mode

- Smooth transitions between light and dark themes
- Consistent color scheme across all components
- System preference detection
- Manual toggle option

## 📱 Responsive Design

- Mobile-first approach with progressive enhancement
- Responsive tables and cards
- Adaptive navigation patterns
- Touch-friendly interfaces

## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Configuration

The application uses a modular architecture that allows easy extension:

- Add new languages in `src/i18n/settings.ts`
- Create role-specific dashboards by extending the component pattern
- Customize themes in `src/app/globals.css`
- Extend the navigation in `src/components/Navbar.tsx`