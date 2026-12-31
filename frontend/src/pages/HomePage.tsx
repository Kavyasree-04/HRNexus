import { CheckCircle2, Layers, Link2, ShieldCheck } from 'lucide-react';
import { getApiBaseUrl, isApiBaseUrlConfigured } from '../utils/env';

const readinessItems = [
  {
    title: 'Core Stack Ready',
    description: 'React, Vite, TypeScript, Tailwind CSS, React Router, Lucide React, React Hook Form, and Zod are configured.',
    icon: Layers,
  },
  {
    title: 'API Client Configured',
    description: `Axios targets ${getApiBaseUrl()} using the confirmed /api/v1 prefix from the backend OpenAPI contract.`,
    icon: Link2,
  },
  {
    title: 'Auth-Safe Foundation',
    description: 'No authentication screens, fake responses, or localStorage token persistence have been added yet.',
    icon: ShieldCheck,
  },
];

export function HomePage() {
  const envConfigured = isApiBaseUrlConfigured();

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              HRNexus Frontend Workspace
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              The frontend application shell is initialized and ready for the next development phase.
              Authentication pages and role dashboards have not been created yet.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {readinessItems.map(({ title, description, icon: Icon }) => (
          <div
            key={title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
          </div>
        ))}
      </section>

      {!envConfigured && (
        <section className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <span className="font-semibold">Environment note:</span>{' '}
          <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">
            VITE_API_BASE_URL
          </code>{' '}
          is currently unset in <code className="font-mono text-xs">frontend/.env</code>. Development
          requests default to <code className="font-mono text-xs">http://localhost:8000/api/v1</code>.
        </section>
      )}
    </div>
  );
}
