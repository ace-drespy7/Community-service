import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Input } from '../components/Input'
import { useAppContext } from '../context/AppContext'

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { login, registerUser } = useAppContext()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    full_name: '',
    student_id: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setError('')

    if (mode === 'register') {
      if (!form.full_name || !form.student_id || !form.email || !form.password) {
        setError('Please complete all required fields.')
        return
      }

      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.')
        return
      }

      try {
        registerUser({
          full_name: form.full_name,
          student_id: form.student_id,
          email: form.email,
          password: form.password,
        })
        navigate('/sites')
      } catch (submitError) {
        setError(submitError instanceof Error ? submitError.message : 'Unable to create account.')
      }
      return
    }

    if (!form.email || !form.password) {
      setError('Email and password are required.')
      return
    }

    try {
      login(form.email, form.password)
      navigate('/my-registration')
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to log in.')
    }
  }

  return (
    <div className="mx-auto max-w-xl py-10">
      <Card className="p-6">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">{mode === 'login' ? 'Login' : 'Register'}</h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === 'register' ? (
            <>
              <Input label="Full name" value={form.full_name} onChange={(e) => handleChange('full_name', e.target.value)} />
              <Input label="Student ID" value={form.student_id} onChange={(e) => handleChange('student_id', e.target.value)} />
            </>
          ) : null}

          <Input label="Email" type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
          <Input label="Password" type="password" value={form.password} onChange={(e) => handleChange('password', e.target.value)} />

          {mode === 'register' ? (
            <Input label="Confirm password" type="password" value={form.confirmPassword} onChange={(e) => handleChange('confirmPassword', e.target.value)} />
          ) : null}

          {error ? <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div> : null}

          <Button type="submit" className="w-full">
            {mode === 'login' ? 'Login' : 'Create Account'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
