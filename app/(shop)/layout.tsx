import { getUser } from "@/src/actions/auth/getUser";
import Providers from "@/src/components/providers/Providers";
import { AlertComponent } from "@/src/components/UIApp/alerts/AlertComponent";
import Footer from "@/src/components/UIApp/footer/Footer";
import Sidebar from "@/src/components/UIApp/sidebar/Sidebar";
import TopMenu from "@/src/components/UIApp/topMenu/TopMenu";

export default async function DashboardLayout({children}: {children: React.ReactNode}) {

  const info = await getUser()

  return (
    <>
      <TopMenu />
      <Sidebar user={info?.user} profileUser={info?.profileUser} />
      <main className="p-5">
        {children}
      </main>
      <AlertComponent />
      <Footer />
    </>
  )
}