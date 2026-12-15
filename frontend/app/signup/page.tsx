"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "../context/AuthContext"
import { apiFetch } from "@/utils/api"
import { Card } from "@/components/Card";

export default function SignupPage() {
  const { signUp, setToken } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await signUp(email, password)
      if (res.error) throw new Error(res.error.message || 'Sign-up failed')
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-indigo-100 via-white to-indigo-50">
      <Card>
        <h1 className="text-3xl font-bold mb-4 text-center text-white">Sign Up</h1>
        {error && <p className="text-red-300 mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md bg-white/20 p-2 text-white placeholder-gray-300"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md bg-white/20 p-2 text-white placeholder-gray-300"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-indigo-600 hover:bg-indigo-500 py-2 transition"
          >
            {loading ? "Creating…" : "Create Account"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-white">
          Already have an account?{' '}
          <a href="/login" className="underline text-indigo-300">Login</a>
        </p>
      </Card>
    </div>
  )
}
