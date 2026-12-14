import { useState } from 'react'

export default function PasswordField({
  autoComplete,
  id,
  label,
  minLength,
  onChange,
  placeholder,
  required = true,
  value,
}) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="grid gap-[7px]">
      <label className="text-[13px] font-bold text-[#302521]" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          autoComplete={autoComplete}
          className="min-h-[46px] w-full rounded-[9px] border border-[#e9e1d8] bg-white px-[13px] pr-12 text-sm text-[#302521] placeholder:text-[#a69e96] transition focus:border-[#a24f48] focus:outline-none focus:ring-4 focus:ring-[#a24f48]/10"
          id={id}
          minLength={minLength}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          type={isVisible ? 'text' : 'password'}
          value={value}
        />
        <button
          aria-label={`${isVisible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          aria-pressed={isVisible}
          className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-transparent p-0 text-[#82756e] transition hover:text-[#843e39]"
          onClick={() => setIsVisible((visible) => !visible)}
          type="button"
        >
          <svg
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
            className="h-5 w-5"
            viewBox="0 0 24 24"
          >
            {isVisible ? (
              <>
                <path d="M3 3l18 18" />
                <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                <path d="M9.9 5.2A10.8 10.8 0 0112 5c6.2 0 9.5 7 9.5 7a15.7 15.7 0 01-3.1 3.9" />
                <path d="M6.2 6.2A15.7 15.7 0 002.5 12s3.3 7 9.5 7a10.7 10.7 0 004.1-.8" />
              </>
            ) : (
              <>
                <path d="M2.5 12s3.3-7 9.5-7 9.5 7 9.5 7-3.3 7-9.5 7-9.5-7-9.5-7z" />
                <circle cx="12" cy="12" r="2.5" />
              </>
            )}
          </svg>
        </button>
      </div>
    </div>
  )
}
