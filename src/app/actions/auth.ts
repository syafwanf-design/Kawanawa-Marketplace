"use server"

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function login(prevState: { error: string } | null, formData: FormData) {
  const username = formData.get('username')
  const password = formData.get('password')

  if (username === 'admin' && password === 'kawanawa_master') {
    cookies().set('kawanawa_admin_session', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    })
    redirect('/admin')
  } else {
    return { error: 'Invalid credentials' }
  }
}

export async function logout() {
  cookies().delete('kawanawa_admin_session')
  redirect('/admin/login')
}
