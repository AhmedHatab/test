'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  BookOpenIcon, 
  AcademicCapIcon, 
  ChartBarIcon, 
  ClockIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ArrowTrendingUpIcon,
  UserGroupIcon,
  DocumentTextIcon
} from 'lucide-react';

// Mock data for the dashboard
const mockCourses = [
  {
    id: 1,
    title: 'Introduction to React',
    students: 120,
    progress: 75,
    status: 'published',
    date: '2023-05-15',
    lessons: 12
  },
  {
    id: 2,
    title: 'Advanced JavaScript Concepts',
    students: 85,
    progress: 45,
    status: 'draft',
    date: '2023-06-20',
    lessons: 8
  },
  {
    id: 3,
    title: 'Next.js Fundamentals',
    students: 200,
    progress: 90,
    status: 'published',
    date: '2023-04-10',
    lessons: 15
  },
  {
    id: 4,
    title: 'UI/UX Design Principles',
    students: 60,
    progress: 30,
    status: 'published',
    date: '2023-07-05',
    lessons: 10
  }
];

const mockStats = {
  totalCourses: 12,
  totalStudents: 842,
  totalEnrollments: 1240,
  avgCompletionRate: 72
};

const InstructorDashboard = () => {
  const { language, isRTL } = useLanguage();
  const [courses, setCourses] = useState(mockCourses);
  const [stats] = useState(mockStats);

  const statCards = [
    {
      title: language === 'en' ? 'Total Courses' : 'إجمالي الدورات',
      value: stats.totalCourses,
      icon: BookOpenIcon,
      color: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
    },
    {
      title: language === 'en' ? 'Total Students' : 'إجمالي الطلاب',
      value: stats.totalStudents,
      icon: AcademicCapIcon,
      color: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300'
    },
    {
      title: language === 'en' ? 'Enrollments' : 'التسجيلات',
      value: stats.totalEnrollments,
      icon: UserGroupIcon,
      color: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300'
    },
    {
      title: language === 'en' ? 'Avg. Completion' : 'متوسط الإنجاز',
      value: `${stats.avgCompletionRate}%`,
      icon: ArrowTrendingUpIcon,
      color: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {language === 'en' ? 'Instructor Dashboard' : 'لوحة تحكم المدرب'}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {language === 'en' ? 'Welcome back! Here\'s what\'s happening with your courses.' : 'مرحباً بعودتك! إليك ما يحدث مع دوراتك.'}
          </p>
        </div>
        <button className="flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
          <PlusIcon className="h-4 w-4 ltr-mr-2 rtl-ml-2" />
          <span>{language === 'en' ? 'Create Course' : 'إنشاء دورة'}</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div 
            key={index} 
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex items-center"
          >
            <div className={`p-3 rounded-full ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div className="ltr-ml-4 rtl-mr-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.title}
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Courses Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">
            {language === 'en' ? 'Recent Courses' : 'الدورات الحديثة'}
          </h2>
          <div className="mt-3 sm:mt-0">
            <button className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              {language === 'en' ? 'View all' : 'عرض الكل'}
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {language === 'en' ? 'Course' : 'الدورة'}
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {language === 'en' ? 'Students' : 'الطلاب'}
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {language === 'en' ? 'Progress' : 'التقدم'}
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {language === 'en' ? 'Status' : 'الحالة'}
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {language === 'en' ? 'Actions' : 'الإجراءات'}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-gray-750">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-md flex items-center justify-center">
                        <DocumentTextIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="ltr-ml-4 rtl-mr-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {course.title}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {course.lessons} {language === 'en' ? 'lessons' : 'دروس'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{course.students}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {language === 'en' ? 'enrolled' : 'مسجلين'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">{course.progress}%</div>
                    <div className="mt-1 w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      course.status === 'published' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' 
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'
                    }`}>
                      {course.status === 'published' 
                        ? (language === 'en' ? 'Published' : 'منشور') 
                        : (language === 'en' ? 'Draft' : 'مسودة')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 space-x-2 ltr-flex rtl-flex-row-reverse">
                    <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                      <EyeIcon className="h-4 w-4" />
                    </button>
                    <button className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Deadlines */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            {language === 'en' ? 'Upcoming Deadlines' : 'المواعيد النهائية القادمة'}
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start">
              <ClockIcon className="h-5 w-5 text-yellow-500 ltr-mt-0.5 rtl-mt-0.5 ltr-mr-2 rtl-ml-2" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {language === 'en' ? 'React Course Quiz' : 'اختبار دورة React'}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {language === 'en' ? 'Due in 2 days' : 'مستحق بعد يومين'}
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <ClockIcon className="h-5 w-5 text-yellow-500 ltr-mt-0.5 rtl-mt-0.5 ltr-mr-2 rtl-ml-2" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {language === 'en' ? 'JavaScript Assignment' : 'مهمة JavaScript'}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {language === 'en' ? 'Due in 5 days' : 'مستحق بعد 5 أيام'}
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <ClockIcon className="h-5 w-5 text-yellow-500 ltr-mt-0.5 rtl-mt-0.5 ltr-mr-2 rtl-ml-2" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {language === 'en' ? 'Course Review' : 'مراجعة الدورة'}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {language === 'en' ? 'Due in 1 week' : 'مستحق بعد أسبوع'}
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Performance Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            {language === 'en' ? 'Performance Overview' : 'نظرة عامة على الأداء'}
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {language === 'en' ? 'Student Engagement' : 'مشاركة الطالب'}
                </span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">84%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '84%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {language === 'en' ? 'Course Completion' : 'إنهاء الدورة'}
                </span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">72%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {language === 'en' ? 'Assignment Submissions' : 'تقديمات المهام'}
                </span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">65%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;