function HeroSection() {
  return (
    <section className="overflow-hidden rounded-[28px] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-8 text-white shadow-xl lg:p-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-100">Phase 2</p>
          <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Discover curated categories and featured products.
          </h1>
          <p className="mt-4 text-base text-blue-50 sm:text-lg">
            A polished storefront view that matches the product catalog direction from the provided UI reference.
          </p>
        </div>
        <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur">
          <p className="text-sm font-medium text-blue-50">Live collections</p>
          <p className="mt-1 text-2xl font-semibold">120+</p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
