import Logo from "@/components/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-10">
      <Logo size="large" />
      <div className="w-full max-w-[400px]">{children}</div>
    </main>
  );
}
