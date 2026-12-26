import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import PageContainer from './components/PageContainer.jsx';
import { RequireAdmin, RequireAuth } from './components/RouteGuards.jsx';
import AdminPage from './pages/AdminPage.jsx';
import ArticleFormPage from './pages/ArticleFormPage.jsx';
import ArticlePage from './pages/ArticlePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import EducationPage from './pages/EducationPage.jsx';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import MedicineDetailPage from './pages/MedicineDetailPage.jsx';
import MedicineFormPage from './pages/MedicineFormPage.jsx';
import MedicineListPage from './pages/MedicineListPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import RemindersPage from './pages/RemindersPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        <Route element={<PageContainer />}>
          <Route path="education" element={<EducationPage />} />
          <Route path="education/:id" element={<ArticlePage />} />

          <Route element={<RequireAuth />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="medicines" element={<MedicineListPage />} />
            <Route path="medicines/new" element={<MedicineFormPage key="new" />} />
            <Route path="medicines/:id" element={<MedicineDetailPage />} />
            <Route path="medicines/:id/edit" element={<MedicineFormPage key="edit" />} />
            <Route path="reminders" element={<RemindersPage />} />
          </Route>

          <Route path="admin" element={<RequireAdmin />}>
            <Route index element={<AdminPage />} />
            <Route path="articles/new" element={<ArticleFormPage key="new" />} />
            <Route path="articles/:id/edit" element={<ArticleFormPage key="edit" />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
