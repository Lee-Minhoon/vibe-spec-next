export default function AuthLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      {children}
    </main>
  );
}
