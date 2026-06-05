import FlashCard from "@/components/FlashCard";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080a12] text-white">

      {/* Grid Background */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]
          bg-[size:64px_64px]
        "
      />

      {/* Top Brand */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.5em] text-zinc-600">
        MARC ANDRIE PABELLO
      </div>

      {/* Card */}
      <FlashCard
        section="01"
        title="About Me"
      >
        <div className="mt-10 max-w-xl">
          <p className="leading-8 text-zinc-400">
            Computer Science graduate with experience
            building web applications using ASP.NET Core MVC
            and SQL Server.
          </p>

          <div className="mt-10 space-y-3">
            <div>→ Software Engineering</div>
            <div>→ Data Analytics</div>
            <div>→ SAP Technologies</div>
          </div>
        </div>
      </FlashCard>

    </main>
  );
}