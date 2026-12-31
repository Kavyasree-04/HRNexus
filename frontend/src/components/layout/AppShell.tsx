import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Building2, Menu, X } from 'lucide-react';

export function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((open) => !open)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
              aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
                <Building2 className="h-5 w-5" />
              </span>
              <span className="text-lg">HRNexus</span>
            </Link>
          </div>

          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
            Frontend Initialized
          </span>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <aside
          className={`${
            sidebarOpen ? 'block' : 'hidden'
          } w-64 shrink-0 border-r border-slate-200 bg-white px-4 py-6 lg:block`}
          aria-label="Primary navigation"
        >
          <p className="mb-3 px-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Navigation
          </p>
          <nav className="space-y-1">
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="block rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900"
            >
              Workspace Overview
            </Link>
          </nav>
          <p className="mt-6 px-2 text-xs leading-relaxed text-slate-500">
            Role-based navigation and authentication routes will be added after approval.
          </p>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
