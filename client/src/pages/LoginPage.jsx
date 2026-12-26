import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthPanel from '../components/AuthPanel.jsx';
import { ErrorMessage } from '../components/Feedback.jsx';
import Field from '../components/Field.jsx';
import { useForm } from '../components/useForm.js';
import { useAuth } from '../context/AuthContext.jsx';
import { validateLogin } from '../utils/validation.js';

export default function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const form = useForm({ email: '', password: '' }, validateLogin, login);

  if (user) return <Navigate to={location.state?.from ?? '/dashboard'} replace />;

  return (
    <AuthPanel title="Log in">
      <form onSubmit={form.handleSubmit} noValidate>
        <ErrorMessage>{form.message}</ErrorMessage>
        <Field label="Email" type="email" autoComplete="email" {...form.bind('email')} />
        <Field label="Password" type="password" autoComplete="current-password" {...form.bind('password')} />
        <button className="btn" disabled={form.saving}>Log in</button>
      </form>
      <p className="mt-6">New here? <Link to="/register">Create an account</Link></p>
    </AuthPanel>
  );
}
