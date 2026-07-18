import NavbarAdmin1 from "@/components/pageComponent/navbar/navbar-admin1";
import type { Metadata } from "next";
import NavbarAdmin from "@/components/dashboard/menu/navbar";
import NavbarDashboard from "@/components/pageComponent/navbar/navDash";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "ISL Futsal",
  description: "Inspire Student League",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  if (session?.user.role !== "admin") {
    redirect("/notFound");
  }
  return (
    <div>
      <NavbarDashboard />
      <div className="h-20 laptop:h-10"></div>
      {/* <div className="laptop:hidden mt-2">
        <NavbarAdmin1 />
      </div> */}
      <br className="mt-14" />
      <div className="laptop:flex laptop:w-full laptop:mt-20">
        <div className="hidden laptop:block laptop:w-[20%] laptop:bg-stone-100 laptop:p-5 laptop:max-h-screen laptop:overflow-scroll">
          <NavbarAdmin />
        </div>
        <div className="laptop:w-[80%]">{children}</div>
      </div>
    </div>
  );
}
