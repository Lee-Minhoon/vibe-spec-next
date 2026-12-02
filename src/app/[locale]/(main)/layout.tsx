export default function MainLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <main className="page-width flex flex-1 flex-col gap-4 p-4">
      {children}
    </main>
  );
}
