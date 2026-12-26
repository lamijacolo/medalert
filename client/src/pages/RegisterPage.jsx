import { Link, Navigate } from 'react-router-dom';
import AuthPanel from '../components/AuthPanel.jsx';
import { ErrorMessage } from '../components/Feedback.jsx';
import Field from '../components/Field.jsx';
import { useForm } from '../components/useForm.js';
import { useAuth } from '../context/AuthContext.jsx';
import { validateRegister } from '../utils/validation.js';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const form = useForm({ name: '', email: '', password: '' }, validateRegister, register);

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <AuthPanel title="Create an account">
      <form onSubmit={form.handleSubmit} noValidate>
        <ErrorMessage>{form.message}</ErrorMessage>
        <Field label="Name" autoComplete="name" maxLength={80} {...form.bind('name')} />
        <Field label="Email" type="email" autoComplete="email" {...form.bind('email')} />
        <Field label="Password" type="password" autoComplete="new-password" hint="At least 8 characters." {...form.bind('password')} />
        <button className="btn" disabled={form.saving}>Create account</button>
      </form>
      <p className="mt-6">Already registered? <Link to="/login">Log in</Link></p>
    </AuthPanel>
  );
}
