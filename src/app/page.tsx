export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100">
      <div className="container-custom py-16">
        <div className="mx-auto max-w-4xl space-y-12">
          <section className="text-center">
            <h1 className="mb-4 text-gradient-primary">
              Next.js with Tailwind CSS
            </h1>
            <p className="text-xl text-neutral-600">
              A modern design system with custom theme configuration
            </p>
          </section>

          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card group hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-gradient-primary">
                <span className="text-2xl text-white">🎨</span>
              </div>
              <h3 className="mb-2">Custom Colors</h3>
              <p className="text-sm">
                Comprehensive color palette with primary, secondary, accent, and
                semantic colors
              </p>
            </div>

            <div className="card group hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-gradient-secondary">
                <span className="text-2xl text-white">✨</span>
              </div>
              <h3 className="mb-2">Beautiful Gradients</h3>
              <p className="text-sm">
                Pre-configured gradients for backgrounds and text effects
              </p>
            </div>

            <div className="card group hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-gradient-accent">
                <span className="text-2xl text-white">📏</span>
              </div>
              <h3 className="mb-2">8pt Spacing System</h3>
              <p className="text-sm">
                Consistent spacing scale based on 8-point grid system
              </p>
            </div>

            <div className="card group hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary-600">
                <span className="text-2xl text-white">🔤</span>
              </div>
              <h3 className="mb-2">Typography Scale</h3>
              <p className="text-sm">
                Harmonious font sizes and line heights for perfect readability
              </p>
            </div>

            <div className="card group hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-secondary-600">
                <span className="text-2xl text-white">🎭</span>
              </div>
              <h3 className="mb-2">Smooth Animations</h3>
              <p className="text-sm">
                Pre-built animations and transitions for delightful interactions
              </p>
            </div>

            <div className="card group hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-accent-600">
                <span className="text-2xl text-white">🛠️</span>
              </div>
              <h3 className="mb-2">Theme Helper</h3>
              <p className="text-sm">
                TypeScript utilities for accessing theme values programmatically
              </p>
            </div>
          </section>

          <section className="card">
            <h2 className="mb-6 text-center">Component Examples</h2>
            <div className="space-y-6">
              <div className="flex flex-wrap gap-4">
                <button className="btn-primary">Primary Button</button>
                <button className="btn-secondary">Secondary Button</button>
                <button className="btn-outline">Outline Button</button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter your email"
                  className="input"
                />
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="input"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-md bg-gradient-primary p-6 text-center text-white">
                  <p className="font-semibold">Primary Gradient</p>
                </div>
                <div className="rounded-md bg-gradient-secondary p-6 text-center text-white">
                  <p className="font-semibold">Secondary Gradient</p>
                </div>
                <div className="rounded-md bg-gradient-accent p-6 text-center text-white">
                  <p className="font-semibold">Accent Gradient</p>
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="mb-4">Shadow Variants</h2>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-md bg-white p-6 shadow-sm">
                <p className="text-center text-sm font-medium">Small Shadow</p>
              </div>
              <div className="rounded-md bg-white p-6 shadow-md">
                <p className="text-center text-sm font-medium">Medium Shadow</p>
              </div>
              <div className="rounded-md bg-white p-6 shadow-xl">
                <p className="text-center text-sm font-medium">Large Shadow</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
