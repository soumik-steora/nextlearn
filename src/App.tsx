import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import CourseLearn from "./pages/CourseLearn";
import PracticeExamPage from "./pages/PracticeExamPage";
import ContentPlayer from "./pages/ContentPlayer";
import TestPage from "./pages/TestPage";
import TestResult from "./pages/TestResult";
import Profile from "./pages/Profile";
import Discussions from "./pages/Discussions";
import Payment from "./pages/Payment";
import Forum from "./pages/Forum";
import LicenseManagement from "./pages/LicenseManagement";
import TeacherTraining from "./pages/TeacherTraining";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import TeacherDashboard from "./pages/TeacherDashboard";
import SchoolDashboard from "./pages/SchoolDashboard";
import SchoolProfile from "./pages/SchoolProfile";
import SchoolSettings from "./pages/SchoolSettings";
import AdminDashboard from "./pages/AdminDashboard";
import AdminSettings from "./pages/AdminSettings";
import AdminCourseCreator from "./pages/AdminCourseCreator";
import AdminContentUploader from "./pages/AdminContentUploader";
import AdminQuestionBank from "./pages/AdminQuestionBank";
import AdminExamCreator from "./pages/AdminExamCreator";
import StudentPortfolio from "./pages/StudentPortfolio";
import StudentCredentials from "./pages/StudentCredentials";
import CareerPathways from "./pages/CareerPathways";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:courseId" element={<CourseDetail />} />
          <Route path="/course/:courseId/learn" element={<CourseLearn />} />
          <Route path="/course/:courseId/practice/:practiceId" element={<PracticeExamPage />} />
          <Route path="/course/:courseId/content/:contentId" element={<ContentPlayer />} />
          <Route path="/course/:courseId/test/:testId" element={<TestPage />} />
          <Route path="/test-result/:testId" element={<TestResult />} />
          <Route path="/course/:courseId/discussions" element={<Discussions />} />
          <Route path="/payment/:courseId" element={<Payment />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/portfolio" element={<StudentPortfolio />} />
          <Route path="/credentials" element={<StudentCredentials />} />
          <Route path="/career-pathways" element={<CareerPathways />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/license" element={<LicenseManagement />} />
          <Route path="/teacher-training/:courseId" element={<TeacherTraining />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          <Route path="/school-dashboard" element={<SchoolDashboard />} />
          <Route path="/school-profile" element={<SchoolProfile />} />
          <Route path="/school-settings" element={<SchoolSettings />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/course-creator" element={<AdminCourseCreator />} />
          <Route path="/admin/content-uploader" element={<AdminContentUploader />} />
          <Route path="/admin/question-bank" element={<AdminQuestionBank />} />
          <Route path="/admin/exam-creator" element={<AdminExamCreator />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
