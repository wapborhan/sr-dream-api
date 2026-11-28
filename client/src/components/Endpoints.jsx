import { useState } from "react";

const apiModules = {
  users: {
    label: "Users",
    basePath: "/v1/users",
    endpoints: [
      { method: "GET", path: "/v1/users", description: "Get all users" },
      { method: "POST", path: "/v1/users", description: "Create a new user" },
      {
        method: "GET",
        path: "/v1/users/:username",
        description: "Get a user by username",
      },
      {
        method: "PUT",
        path: "/v1/users/:username",
        description: "Update user profile",
      },
      {
        method: "GET",
        path: "/v1/users/email/:email",
        description: "Get a user by email",
      },
      {
        method: "GET",
        path: "/v1/users/admin/:email",
        description: "Check admin & subscription status",
      },
      {
        method: "PATCH",
        path: "/v1/users/admin/:id",
        description: "Promote user to admin",
      },
    ],
  },
  srjobs: {
    label: "SR Jobs",
    basePath: "/v1/srjobs",
    endpoints: [
      { method: "GET", path: "/v1/srjobs/jobs", description: "Get all jobs" },
      { method: "POST", path: "/v1/srjobs/jobs", description: "Create a job" },
      {
        method: "GET",
        path: "/v1/srjobs/jobs/:id",
        description: "Get a single job",
      },
      {
        method: "PUT",
        path: "/v1/srjobs/jobs/:id",
        description: "Update a job",
      },
      {
        method: "DELETE",
        path: "/v1/srjobs/jobs/:id",
        description: "Delete a job",
      },
      {
        method: "GET",
        path: "/v1/srjobs/jobs/company/:compId",
        description: "Get jobs by company",
      },
      {
        method: "GET",
        path: "/v1/srjobs/my-jobs",
        description: "Get jobs by user email",
      },
      {
        method: "GET",
        path: "/v1/srjobs/bookmarks",
        description: "Get bookmarks",
      },
      {
        method: "POST",
        path: "/v1/srjobs/bookmarks",
        description: "Create a bookmark",
      },
      {
        method: "DELETE",
        path: "/v1/srjobs/bookmarks/:jobId",
        description: "Delete a bookmark",
      },
      {
        method: "GET",
        path: "/v1/srjobs/applications",
        description: "Get job applications",
      },
      {
        method: "POST",
        path: "/v1/srjobs/applications",
        description: "Submit job application",
      },
      {
        method: "GET",
        path: "/v1/srjobs/companies",
        description: "Get all companies",
      },
      {
        method: "POST",
        path: "/v1/srjobs/companies",
        description: "Create a company",
      },
    ],
  },
  brandshop: {
    label: "Brandshop",
    basePath: "/v1/brandshop",
    endpoints: [
      {
        method: "GET",
        path: "/v1/brandshop/products",
        description: "Get all products",
      },
      {
        method: "POST",
        path: "/v1/brandshop/products",
        description: "Create a product",
      },
      {
        method: "GET",
        path: "/v1/brandshop/products/:id",
        description: "Get a single product",
      },
      {
        method: "PUT",
        path: "/v1/brandshop/products/:id",
        description: "Update a product",
      },
      {
        method: "GET",
        path: "/v1/brandshop/brands",
        description: "Get all brands",
      },
      {
        method: "GET",
        path: "/v1/brandshop/brands/:name",
        description: "Get products by brand",
      },
      {
        method: "GET",
        path: "/v1/brandshop/cart",
        description: "Get cart items",
      },
      {
        method: "POST",
        path: "/v1/brandshop/cart",
        description: "Add item to cart",
      },
      {
        method: "DELETE",
        path: "/v1/brandshop/cart/:id",
        description: "Remove item from cart",
      },
    ],
  },
  srhostel: {
    label: "SR Hostel",
    basePath: "/v1/srhostel",
    endpoints: [
      {
        method: "GET",
        path: "/v1/srhostel/menu",
        description: "Get all menu items",
      },
      {
        method: "POST",
        path: "/v1/srhostel/menu",
        description: "Create a menu item",
      },
      {
        method: "PATCH",
        path: "/v1/srhostel/menu/:id",
        description: "Update a menu item",
      },
      {
        method: "DELETE",
        path: "/v1/srhostel/menu/:id",
        description: "Delete a menu item",
      },
      {
        method: "GET",
        path: "/v1/srhostel/upcoming",
        description: "Get upcoming meals",
      },
      {
        method: "POST",
        path: "/v1/srhostel/upcoming",
        description: "Add upcoming meal",
      },
      {
        method: "GET",
        path: "/v1/srhostel/reqmeals",
        description: "Get requested meals",
      },
      {
        method: "POST",
        path: "/v1/srhostel/reqmeals",
        description: "Request a meal",
      },
      {
        method: "PATCH",
        path: "/v1/srhostel/reqmeals/:id",
        description: "Update meal request status",
      },
      {
        method: "GET",
        path: "/v1/srhostel/pricing/:path",
        description: "Get pricing plan",
      },
      {
        method: "POST",
        path: "/v1/srhostel/payment-intent",
        description: "Create Stripe payment intent",
      },
      {
        method: "POST",
        path: "/v1/srhostel/payments",
        description: "Save payment subscription",
      },
    ],
  },
  sociallinks: {
    label: "Social Links",
    basePath: "/v1/sociallinks",
    endpoints: [
      {
        method: "GET",
        path: "/v1/sociallinks/users",
        description: "Get all users",
      },
      {
        method: "POST",
        path: "/v1/sociallinks/users",
        description: "Create a user",
      },
      {
        method: "GET",
        path: "/v1/sociallinks/user/:username",
        description: "Get user profile",
      },
      {
        method: "PUT",
        path: "/v1/sociallinks/user/:username",
        description: "Update links & bio",
      },
      {
        method: "GET",
        path: "/v1/sociallinks/liked/:username",
        description: "Get profile likes",
      },
      {
        method: "POST",
        path: "/v1/sociallinks/liked/:username",
        description: "Like a profile",
      },
      {
        method: "GET",
        path: "/v1/sociallinks/views/:username",
        description: "Get profile views",
      },
      {
        method: "POST",
        path: "/v1/sociallinks/views/:username",
        description: "Record a profile view",
      },
      {
        method: "GET",
        path: "/v1/sociallinks/ranks",
        description: "Top 10 ranked profiles",
      },
    ],
  },
};

const methodStyles = {
  GET: "bg-green-400/10 text-green-400",
  POST: "bg-blue-400/10 text-blue-400",
  PUT: "bg-yellow-400/10 text-yellow-400",
  PATCH: "bg-purple-400/10 text-purple-400",
  DELETE: "bg-red-400/10 text-red-400",
};

const Endpoints = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [copiedPath, setCopiedPath] = useState("");
  const currentModule = apiModules[activeTab];

  const copyEndpoint = async (path) => {
    try {
      await navigator.clipboard.writeText(`https://api.wapborhan.com${path}`);
      setCopiedPath(path);
      setTimeout(() => setCopiedPath(""), 1500);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <section id="endpoints" className="border-t border-white/5 py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Endpoints
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Simple and predictable
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-slate-400">
            Explore all REST endpoints across Users, SR Jobs, Brandshop, SR
            Hostel, and Social Links under <code className="text-cyan-300">/v1</code>.
          </p>
        </div>

        {/* Module Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {Object.entries(apiModules).map(([key, mod]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                activeTab === key
                  ? "bg-cyan-400 text-slate-950"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {mod.label}
            </button>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          {currentModule.endpoints.map((endpoint, index) => (
            <div
              key={`${endpoint.method}-${endpoint.path}`}
              className={`flex flex-col gap-4 bg-white/[0.02] p-5 transition hover:bg-white/[0.05] sm:flex-row sm:items-center ${
                index !== currentModule.endpoints.length - 1
                  ? "border-b border-white/10"
                  : ""
              }`}
            >
              <span
                className={`w-fit rounded-md px-3 py-1 font-mono text-xs font-bold ${
                  methodStyles[endpoint.method] || "bg-slate-400/10 text-slate-300"
                }`}
              >
                {endpoint.method}
              </span>

              <code className="font-mono text-sm text-slate-200">
                {endpoint.path}
              </code>

              <span className="text-sm text-slate-500 sm:ml-auto">
                {endpoint.description}
              </span>

              <button
                onClick={() => copyEndpoint(endpoint.path)}
                className="w-fit rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                {copiedPath === endpoint.path ? "Copied!" : "Copy URL"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Endpoints;
