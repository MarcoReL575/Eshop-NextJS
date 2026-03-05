import { getUser } from "@/src/actions/auth/getUser"
import { redirect } from "next/navigation"


export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {

    const session = await getUser()
    if(session?.profileUser.role !== 'admin') {
        redirect('/login')
    }
  return (
    <>
        {children}
    </>
  )
}