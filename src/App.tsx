import { Routes, Route, Navigate } from 'react-router-dom';
import Entry from '@/pages/Entry';
import StudentHome from '@/pages/student/StudentHome';
import PortraitPage from '@/pages/student/PortraitPage';
import QaPage from '@/pages/student/QaPage';
import GrowthAnalysisPage from '@/pages/student/GrowthAnalysisPage';
import LearningAnalysisPage from '@/pages/student/LearningAnalysisPage';
import SafetyAnalysisPage from '@/pages/student/SafetyAnalysisPage';
import StudentFillPage from '@/pages/student/FillPage';
import StudentFillFormPage from '@/pages/student/FillFormPage';
import TeacherHome from '@/pages/teacher/TeacherHome';
import TeacherPortraitPage from '@/pages/teacher/PortraitPage';
import TeacherQaPage from '@/pages/teacher/QaPage';
import TeacherFillPage from '@/pages/teacher/FillPage';
import TeacherFillFormPage from '@/pages/teacher/FillFormPage';
import MinePage from '@/pages/MinePage';
import NotificationsPage from '@/pages/NotificationsPage';
import SettingsPage from '@/pages/SettingsPage';
import HelpPage from '@/pages/HelpPage';
import ToastHost from '@/components/Toast';

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Entry />} />
        <Route path="/student/home" element={<StudentHome />} />
        <Route path="/student/portrait" element={<PortraitPage />} />
        <Route path="/student/qa" element={<QaPage />} />
        <Route path="/student/growth" element={<GrowthAnalysisPage />} />
        <Route path="/student/learning-analysis" element={<LearningAnalysisPage />} />
        <Route path="/student/safety-analysis" element={<SafetyAnalysisPage />} />
        <Route path="/student/learning" element={<StudentFillPage />} />
        <Route path="/student/learning/form" element={<StudentFillFormPage />} />
        <Route path="/teacher/home" element={<TeacherHome />} />
        <Route path="/teacher/portrait" element={<TeacherPortraitPage />} />
        <Route path="/teacher/qa" element={<TeacherQaPage />} />
        <Route path="/teacher/learning-analysis" element={<TeacherFillPage />} />
        <Route path="/teacher/learning-analysis/form" element={<TeacherFillFormPage />} />
        <Route path="/mine" element={<MinePage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastHost />
    </>
  );
}