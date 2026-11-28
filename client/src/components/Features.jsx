const features = [
  {
    icon: "🧩",
    title: "5 Modular APIs",
    description:
      "Users, SR Jobs, Brandshop, SR Hostel, and Social Links all cleanly organized under /v1.",
  },
  {
    icon: "⚡",
    title: "Fast JSON Responses",
    description:
      "Powered by Express and MongoDB with lean queries and predictable JSON payloads.",
  },
  {
    icon: "🔓",
    title: "Zero Auth Friction",
    description:
      "Open REST endpoints let you prototype, test, and connect frontend apps immediately.",
  },
  {
    icon: "🌐",
    title: "CORS Ready",
    description:
      "Configured for seamless requests from React, Vite, Next.js, and mobile clients.",
  },
  {
    icon: "🛠️",
    title: "Consistent Structure",
    description:
      "Standard HTTP methods (GET, POST, PUT, PATCH, DELETE) with clear error handling.",
  },
  {
    icon: "🚀",
    title: "Always Free",
    description:
      "Built for portfolio projects, demos, and full-stack apps without hidden limits.",
  },
];

const Features = () => {
  return (
    <section id="features" className="border-t border-white/5 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Why SR Dream API?
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Everything your frontends need
          </h2>

          <p className="mt-5 text-slate-400">
            One unified Express + MongoDB backend serving all your applications.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl">
                {feature.icon}
              </div>

              <h3 className="text-lg font-bold">{feature.title}</h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
