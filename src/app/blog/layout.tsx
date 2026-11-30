export default function BlogLayout({ children }:LayoutProps<"/">) {
  return (
    <section>
      <h2 style={{ padding: "1rem" }}>📝 My Blog</h2>
      {children}
    </section>
  );
}