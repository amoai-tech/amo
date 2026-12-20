import { ArrowUpRight, Layers3 } from 'lucide-react';
import { Link } from 'react-router';

export default function OpenBotLink() {
  return (
    <aside aria-label="Related service" className="bg-[#F5F5F0] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="flex items-center gap-3 text-base text-[#1A3A32]"><Layers3 size={21} className="shrink-0" aria-hidden="true"/> Bring assistants, tools and approvals into one workspace.</p>
        <Link to="/openbot" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1A3A32] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Explore OpenBot workspaces <ArrowUpRight size={16} aria-hidden="true"/></Link>
      </div>
    </aside>
  );
}
