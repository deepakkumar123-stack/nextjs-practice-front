import Avatar from "@/components/ui/avatar";
import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navLink = [
    { title: "Home", href: "/" },
    { title: "Login", href: "/auth/login" },
    { title: "Register", href: "/auth/register" },
    { title: "Dashboard", href: "/dashboard" },
  ];

  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-red-100 shadow m-2 p-2  rounded-md ">
          <div className="container mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="text-xl font-bold text-blue-600">My App</h1>
            <nav className="space-x-4 flex items-center">
              {navLink.map((navl) => {
                return (
                  <Link
                    href={navl.href}
                    className="text-gray-700 hover:text-blue-600"
                    key={navl.title}
                  >
                    {navl.title}
                  </Link>
                );
              })}
              <Avatar src="https://i.pravatar.cc/100?img=1" size="sm" />
            </nav>
          </div>
        </header>

        {/* Page content */}
        <main className="  mx-auto px-2">{children}</main>
      </body>
    </html>
  );
}
