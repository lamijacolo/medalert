import { useState } from 'react';

/**
 * Keeps the values of a form.
 * `validate` returns messages for wrong fields. `onSubmit` runs only when there are none.
 */
export function useForm(initialValues, validate, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  function showErrors(form, fieldErrors) {
    setErrors(fieldErrors);
    const firstWrong = [...form.elements].find((element) => fieldErrors[element.name]);
    firstWrong?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setMessage('');

    const fieldErrors = validate(values);
    showErrors(form, fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSaving(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setMessage(error.message);
      showErrors(form, error.fields ?? {});
    } finally {
      setSaving(false);
    }
  }

  function setValue(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  /** Connects one control with the form: <Field {...bind('name')} /> */
  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => setValue(name, event.target.value),
  });

  return { values, setValues, setValue, message, saving, handleSubmit, bind };
}
