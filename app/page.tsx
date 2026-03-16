export default function Home() {
  const sections = ["Hero", "Introduction", "Featured Work", "Testimonials"]

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Welcome</h1>
        <p className="text-lg mb-4">
          This website was generated automatically.
        </p>
        {sections.map((section) => (
          <section key={section} className="my-8">
            <h2 className="text-2xl font-semibold">{section}</h2>
          </section>
        ))}
      </div>
    </main>
  )
}
