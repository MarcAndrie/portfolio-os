type Props = {
  section: string;
  title: string;
  children: React.ReactNode;
};

export default function FlashCard({
  section,
  title,
  children,
}: Props) {
  return (
    <div className="relative w-[1100px] h-[700px] overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/90 p-12 shadow-[0_40px_120px_rgba(0,0,0,0.8)] backdrop-blur-sm">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="font-mono text-xs tracking-[0.3em] text-[#40513B]">
          {section}
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
          <div className="h-2 w-2 rounded-full bg-[#40513B]" />
          AVAILABLE
        </div>
      </div>

      {/* Accent Line */}
      <div className="mt-6 h-[2px] w-14 bg-[#40513B]" />

      {/* Title */}
      <h1 className="mt-8 whitespace-pre-line text-7xl font-extralight leading-none tracking-tight">
        {title}
      </h1>

      {/* Content */}
      <div className="mt-10">{children}</div>

      {/* Background File Tree */}
      <div className="absolute right-12 bottom-12 whitespace-pre font-mono text-sm leading-7 text-white/[0.04] select-none">
{`portfolio/
├── profile.tsx
├── skills.tsx
├── projects.tsx
├── certifications.tsx
├── resume.pdf
├── github.json
└── contact.tsx`}
      </div>
    </div>
  );
}