'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { submitNewsletter } from '@/actions/contact';

interface Props {
  placeholder?: string;
}

export default function NewsletterFooterForm({ placeholder = 'Deine E-Mail-Adresse' }: Props) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const formData = new FormData();
    formData.set('email', email);

    startTransition(async () => {
      const res = await submitNewsletter(formData);
      if (res.error) {
        setError(res.error);
      } else {
        router.push('/thank-you');
      }
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          disabled={isPending}
          className="w-full px-4 py-3 rounded-md bg-white text-stone-900 placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A51C] disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isPending}
          className="bg-[#F4A51C] hover:bg-[#D98E0E] text-stone-950 font-bold text-sm px-6 py-2.5 rounded-md transition flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {isPending ? (
            <svg className="w-4 h-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          ) : null}
          <span>Registrieren</span>
        </button>
      </form>
      {error && (
        <p className="mt-2 text-xs text-red-300 font-medium">{error}</p>
      )}
    </div>
  );
}
