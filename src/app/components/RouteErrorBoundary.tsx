import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { Button } from './ui/button';

export default function RouteErrorBoundary() {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <main className="grid min-h-[60vh] place-items-center bg-[#F4F3EE] px-6 py-16 text-[#1E3D36]">
      <div className="max-w-lg text-center">
        <h1 ref={heading} tabIndex={-1} className="font-['Playfair_Display',serif] text-4xl">
          This page couldn’t load.
        </h1>
        <p className="mt-4 font-['Lora',serif] text-base leading-relaxed">
          Try reloading the page. If it still doesn’t open, you can return to the AMO AI homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button type="button" className="min-h-11 bg-[#1E3D36] text-white hover:bg-[#2E6F5E]" onClick={() => window.location.reload()}>
            Try again
          </Button>
          <Button asChild variant="outline" className="min-h-11 border-[#1E3D36] bg-white text-[#1E3D36]">
            <Link to="/">Return to homepage</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
