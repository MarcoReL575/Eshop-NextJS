'use client'
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateAccountFormSchema, type FormSchemaCreateAccount } from '@/src/interfaces/form-login-createaccount';
import { signUpNewUser } from '@/src/actions/auth/signInAction';
import { toast } from 'react-toastify';
import { Spinner } from '@/src/components/ui/spinner';
import { LogInIcon } from 'lucide-react';
import { useState } from 'react';
import { registerUser } from '@/src/actions/auth/register';

export default function NewAccount() {

  const [isLoading, setIsLoading] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormSchemaCreateAccount>({
    resolver: zodResolver(CreateAccountFormSchema)
  })

  const createUserAccount = async(formData: FormSchemaCreateAccount) => {
    setIsLoading(true)
    const response = await signUpNewUser(formData);
    console.log(response)
    setIsLoading(false)
    if(!response) return toast.error('Error al crear usuario')
    toast.success(`Bienvenido ${formData.username}`);
    reset()
  }

  return (
    <form 
      className="flex space-y-2 flex-col mx-auto h-fit mt-40 max-w-md border rounded-xl p-10 bg-black border-white text-white"
      onSubmit={handleSubmit(createUserAccount)}
    >
      <section className=''>
        <div className='flex flex-col pb-5'>
          <h1 className='text-2xl text-center'>¡Crea tu Cuenta!</h1>
          <p className='text-sm text-gray-300 text-center'>Crea una cuenta para ingresar</p>
        </div>

        <div className='flex flex-col'>
          {errors?.username?.message && <p className='text-sm text-red-400'>{errors.username.message}</p>}
          <label htmlFor="username">Nombre de usuario</label>
          <input id='username' {...register ('username')}
            className="px-5 py-1 border bg-black text-gray-200 rounded mb-5"
            type="text" 
          />
        </div>
        <div className='flex flex-col'>
          {errors?.email?.message && <p className='text-sm text-red-400'>{errors.email.message}</p>}
          <label htmlFor="email">Correo electrónico</label>
          <input id='email' {...register('email')}
            className="px-5 py-1 border bg-black text-gray-200 rounded mb-5"
            type="email" 
          />
        </div>
        <div className='flex flex-col'>
          {errors?.password?.message && <p className='text-sm text-red-400'>{errors.password.message}</p>}
          <label htmlFor="password">Contraseña</label>
          <input id='password' {...register('password')}
            className="px-5 py-1 border bg-black text-gray-200 rounded mb-5"
            type="password" 
          />
        </div>
        <div className='flex flex-col'>
          {errors?.confirmPassword?.message && <p className='text-sm text-red-400'>{errors.confirmPassword.message}</p>}
          <label htmlFor="confirmPassword">Confirmar Contraseña</label>
          <input id='confirmPassword' {...register('confirmPassword')}
            className="px-5 py-1 border bg-black text-gray-200 rounded mb-5"
            type="password" 
          />
        </div>
      </section>

      <Button className='border border-white hover:bg-gray-600 my-3' disabled={isLoading}>
        { !isLoading ? <LogInIcon size={12}/> : <Spinner data-icon="inline-start" />}
        { !isLoading ? 'Crear Cuenta' : 'Cargando...' }
      </Button>
      

      {/* divisor l ine */}
      <div className="flex items-center my-5 ">
        <div className="flex-1 border-t"></div>
        <div className="px-2">O</div>
        <div className="flex-1 border-t"></div>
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

      <div className='text-sm flex mt-4'>
        <p className='w-full text-center'>
          ¿Ya tienes una cuenta? {' '}
          <span> 
            <Link
              href="/auth/login"
              className=" fade-in border-b border-b-white">
              Iniciar Sesión
            </Link>
          </span>
        </p>
      </div>
    </form>
  );
}