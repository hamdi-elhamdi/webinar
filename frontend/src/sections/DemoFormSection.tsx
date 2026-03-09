'use client'

import { useState } from 'react'
import { submitDemoRequest } from '@/services/demoService'
import { ApiError } from '@/services/api'
import type { DemoRequest } from '@/types/demo'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

interface FormState {
  name: string
  email: string
  restaurant_name: string
  phone: string
}

const initialFormState: FormState = {
  name: '',
  email: '',
  restaurant_name: '',
  phone: '',
}

export default function DemoFormSection() {
  const [formData, setFormData] = useState<FormState>(initialFormState)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    const payload: DemoRequest = {
      name: formData.name,
      email: formData.email,
      restaurant_name: formData.restaurant_name,
      ...(formData.phone ? { phone: formData.phone } : {}),
    }

    try {
      await submitDemoRequest(payload)
      setStatus('success')
    } catch (err) {
      setStatus('error')
      if (err instanceof ApiError) {
        if (err.status === 409) {
          setErrorMessage('Cet email est déjà enregistré.')
        } else {
          setErrorMessage('Une erreur est survenue. Veuillez réessayer.')
        }
      } else {
        setErrorMessage('Une erreur est survenue. Veuillez réessayer.')
      }
    }
  }

  return (
    <section id="demo" className="bg-white py-[100px] px-4 sm:px-6 lg:px-8 border-t-4 border-[#FF8400]">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-oswald text-4xl font-bold text-[#1a1a1a] mb-3 leading-[1.15]">
            Prêt à reprendre le contrôle de votre marge ?
          </h2>
          <p className="font-geist text-base text-[#666666]">
            Rejoignez les 40+ restaurants qui ont déjà transformé leur gestion.
          </p>
        </div>

        {status === 'success' ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
            <p className="font-geist text-green-700 font-semibold text-lg">
              ✅ Demande envoyée ! Nous vous contactons sous 24h.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl flex flex-col gap-5" noValidate>
            <div>
              <label htmlFor="name" className="block font-mono text-sm font-semibold text-[#1a1a1a] mb-1.5">
                Nom complet <span className="text-[#FF8400]">*</span>
              </label>
              <input
                id="name" name="name" type="text" required
                value={formData.name} onChange={handleChange}
                placeholder="Jean Dupont" disabled={status === 'loading'}
                className="w-full font-geist px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF8400] focus:border-transparent text-sm text-[#1a1a1a] placeholder-gray-400 disabled:bg-gray-50 transition"
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-mono text-sm font-semibold text-[#1a1a1a] mb-1.5">
                Email professionnel <span className="text-[#FF8400]">*</span>
              </label>
              <input
                id="email" name="email" type="email" required
                value={formData.email} onChange={handleChange}
                placeholder="jean@monrestaurant.fr" disabled={status === 'loading'}
                className="w-full font-geist px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF8400] focus:border-transparent text-sm text-[#1a1a1a] placeholder-gray-400 disabled:bg-gray-50 transition"
              />
            </div>
            <div>
              <label htmlFor="restaurant_name" className="block font-mono text-sm font-semibold text-[#1a1a1a] mb-1.5">
                Nom du restaurant <span className="text-[#FF8400]">*</span>
              </label>
              <input
                id="restaurant_name" name="restaurant_name" type="text" required
                value={formData.restaurant_name} onChange={handleChange}
                placeholder="Le Bistrot Parisien" disabled={status === 'loading'}
                className="w-full font-geist px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF8400] focus:border-transparent text-sm text-[#1a1a1a] placeholder-gray-400 disabled:bg-gray-50 transition"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block font-mono text-sm font-semibold text-[#1a1a1a] mb-1.5">
                Téléphone <span className="font-geist text-[#666666] font-normal">(optionnel)</span>
              </label>
              <input
                id="phone" name="phone" type="tel"
                value={formData.phone} onChange={handleChange}
                placeholder="+33 6 00 00 00 00" disabled={status === 'loading'}
                className="w-full font-geist px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF8400] focus:border-transparent text-sm text-[#1a1a1a] placeholder-gray-400 disabled:bg-gray-50 transition"
              />
            </div>
            {status === 'error' && errorMessage && (
              <p role="alert" className="font-geist text-red-600 text-sm font-medium bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                {errorMessage}
              </p>
            )}
            <button
              type="submit" disabled={status === 'loading'}
              className="w-full font-mono bg-[#FF8400] hover:bg-[#e67600] disabled:bg-[#FF8400]/50 text-white font-semibold text-base px-8 py-4 rounded-2xl transition-colors disabled:cursor-not-allowed mt-2"
            >
              {status === 'loading' ? 'Envoi en cours...' : 'Demander une démo gratuite'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
