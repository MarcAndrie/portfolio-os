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
    <div
      className="
        relative
        h-[500px]
        w-[750px]
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-zinc-950
        p-12
        shadow-[0_40px_120px_rgba(0,0,0,0.7)]
      "
    >
      {/* Background Tree */}
      <div
        className="
          pointer-events-none
          absolute
          right-8
          bottom-8
          text-right
          text-xs
          leading-6
          text-white/5
        "
      >
        <div>About Me</div>
        <div>├── Skills</div>
        <div>├── Projects</div>
        <div>├── Certifications</div>
        <div>├── Resume</div>
        <div>├── GitHub</div>
        <div>└── Contact</div>
      </div>

      <div className="text-xs tracking-[0.4em] text-[#40513B]">
        {section}
      </div>

      <div className="mt-5 h-[2px] w-10 rounded bg-[#40513B]" />

      <h1 className="mt-6 text-6xl font-light tracking-tight">
        {title}
      </h1>

      {children}
    </div>
  );
}