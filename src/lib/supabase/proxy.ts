import { getUser } from '@/src/actions/auth/getUser'
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  // With Fluid compute, don't put this client in a global environment
  // variable. Always create a new one on each request.
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
        },
      },
    }
  )

  // 1. Obtenemos el usuario de la sesión de forma segura
  const { data: { user } } = await supabase.auth.getUser()

  const protectedRoutes = [
    '/products'
  ]
  const isProtectedRoute = protectedRoutes.some(path => request.nextUrl.pathname.startsWith(path))


  // 2. Si no hay usuario y trata de entrar a algo que no sea auth/login, redirigir
  if (!user) {
    if (isProtectedRoute) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    return supabaseResponse
  }
  
  // 3. Verificación de Rol (Solo si intenta entrar a rutas protegidas)
  if (isProtectedRoute) {
    const { data: roleData, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (error || !roleData || roleData.role !== 'admin') {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  return supabaseResponse
}