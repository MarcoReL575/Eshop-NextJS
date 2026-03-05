'use client'
import { signIn } from '@/src/actions/auth/signInAction';
import { Button } from '@/src/components/ui/button';
import { Spinner } from '@/src/components/ui/spinner';
import { signInFormSchema, type FormSchemaSignInFormSchema } from '@/src/interfaces/form-login-createaccount';
import { zodResolver } from '@hookform/resolvers/zod';
import { LogInIcon } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

export default function LoginPage() {

  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors }, reset  } = useForm<FormSchemaSignInFormSchema>({
    resolver: zodResolver(signInFormSchema)
  })

  const signInUser = async (formData: FormSchemaSignInFormSchema) => {
    setIsLoading(true)
    const response = await signIn(formData)
    console.log(response)
    setIsLoading(false)
    if (response.success === false) return toast.error(response.message);
    toast.success(`Bienvenido ${formData.email}`);
    reset()
    redirect('/')
  }

  return (
    <section className="flex space-y-4 flex-col mx-auto h-fit mt-40 max-w-md border rounded-xl p-10 bg-black border-white text-white">
      <div className='flex flex-col space-y-0'>
        <h1 className='text-2xl text-center'>¡Bienvenido!</h1>
        <p className='text-sm text-gray-300 text-center'>Ingresa tus datos para iniciar sesión</p>
      </div>

      <form onSubmit={handleSubmit(signInUser)} action="">
        <div className="flex flex-col my-5">
          <label htmlFor="email" className={errors.email && 'text-red-400'} >{errors.email && '*'}Correo electrónico</label>
          <input id='email' {...register('email')}
            className='px-2 py-1 border bg-black text-gray-200 rounded mb-5'
            type="email"
            placeholder='name@example.com'
          />

          <label htmlFor="password" className={errors.password && 'text-red-400'}>{errors.password && '*'}Contraseña</label>
          <input id='password' {...register('password')}
           className='px-2 py-1 border bg-black text-gray-200 rounded mb-5'
            type="password"
            placeholder='pa3765*lkm'
          />
        </div>
        <div className='flex flex-col'>
          <Button className='border border-white hover:bg-gray-600' disabled={isLoading}>
            { !isLoading ? <LogInIcon size={12}/> : <Spinner data-icon="inline-start" />}
            { !isLoading ? 'Iniciar Sesión' : 'Cargando...' }
          </Button>

          {/* divisor l ine */}
          <div className="flex items-center my-5 ">
            <div className="flex-1 border-t"></div>
            <div className="px-2">O</div>
            <div className="flex-1 border-t"></div>
          </div>
        </div>

        <div className='flex w-full space-x-2 items-center justify-center gap-x-2'>
          <div
            className='w-1/2 border border-white hover:bg-gray-600 rounded-lg flex py-1 items-center justify-center gap-x-2'
          >
            <img src="/google.svg" alt="logo-google" className='size-5' />
            Google
          </div>
          <div
            className='w-1/2 border border-white hover:bg-gray-600 rounded-lg flex py-1 items-center justify-center gap-x-2'
          >
            <img src="/apple.svg" alt="logo-google" className='size-5' />
            Apple
          </div>
        </div>
      </form>

      <div className='text-sm flex'>
        <p className='w-full text-center'>
          ¿No tienes una cuenta? {' '}
          <span>
            <Link
              href="/auth/new-account"
              className=" fade-in border-b border-b-white">
              Registrate aquí
            </Link>
          </span>
        </p>
      </div>
    </section>
  );
}