import { useState } from 'react'

function SettingsForm() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    language: 'en',
    notifications: true,
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function validate() {
    const newErrors = {}
    if (!form.username.trim()) newErrors.username = 'Username is required'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Email is invalid'
    }
    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', padding: 20 }}>
      <h2>Settings</h2>
      {submitted && <p style={{ color: 'green' }}>Settings saved!</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 15 }}>
          <label>Username</label>
          <br />
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
          />
          {errors.username && (
            <p style={{ color: 'red', margin: 0 }}>{errors.username}</p>
          )}
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Email</label>
          <br />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p style={{ color: 'red', margin: 0 }}>{errors.email}</p>
          )}
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Language</label>
          <br />
          <select name="language" value={form.language} onChange={handleChange}>
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
          </select>
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>
            <input
              type="checkbox"
              name="notifications"
              checked={form.notifications}
              onChange={handleChange}
            />
            Enable notifications
          </label>
        </div>

        <button type="submit">Save Settings</button>
      </form>
    </div>
  )
}

export default SettingsForm
