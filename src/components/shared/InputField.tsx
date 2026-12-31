import {
  type FieldErrors,
  type FieldValues,
  type Path,
  type UseFormRegister,
} from 'react-hook-form'

interface InputFieldProps<T extends FieldValues> {
  label: string
  id: Path<T>
  type: string
  errors: FieldErrors<T>
  register: UseFormRegister<T>
  required?: boolean
  message: string
  className?: string
  min?: number
  placeholder?: string
}

const InputField = <T extends FieldValues>({
  label,
  id,
  type,
  errors,
  register,
  required,
  message,
  className,
  min,
  placeholder,
}: InputFieldProps<T>) => {
  const errorMessage = (
    errors as Record<string, { message?: unknown } | undefined>
  )[id]?.message
  const fieldError = typeof errorMessage === 'string' ? errorMessage : undefined

  return (
    <div className="flex flex-col gap-1 w-full">
      <label
        htmlFor={id}
        className={`${className ?? ''} font-semibold text-sm text-slate-800`}
      >
        {label}
      </label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        className={`${className ?? ''} px-2 py-2 border outline-hidden bg-transparent text-slate-800 rounded-md ${
          fieldError ? 'border-red-500' : 'border-slate-700'
        }`}
        {...register(id, {
          required: { value: required ?? false, message },
          minLength: min
            ? { value: min, message: `Minimum ${min} character is required` }
            : undefined,
          pattern:
            type === 'email'
              ? {
                  value: /^[a-zA-Z0-9]+@(?:[a-zA-Z0-9]+\.)+com+$/,
                  message: 'Invalid email',
                }
              : type === 'url'
                ? {
                    value:
                      /^(https?:\/\/)?(([a-zA-Z0-9\u00a1-\uffff-]+\.)+[a-zA-Z\u00a1-\uffff]{2,})(:\d{2,5})?(\/[^\s]*)?$/,
                    message: 'Please enter a valid url',
                  }
                : undefined,
        })}
      />

      {fieldError && (
        <p className="text-sm font-semibold text-red-600 mt-0">{fieldError}</p>
      )}
    </div>
  )
}

export default InputField
