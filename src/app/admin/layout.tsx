import { requireAdmin } from "@/components/auth/requireAdmin";
import AdminLayout from "@/components/layouts/AdminLayout";

export default async function Admin({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireAdmin();
  return <AdminLayout>{children}</AdminLayout>;
}
