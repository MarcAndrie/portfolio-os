export default function TechStackCard() {
  return (
    // Updated to 3 max-content columns and spaced them out nicely
    <div className="mt-6 grid grid-cols-[max-content_max-content_max-content] gap-x-16">
      
      {/* Column 1: Languages & Database */}
      <div className="space-y-10">
        <div>
          <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            LANGUAGES
          </div>

          <div className="space-y-0.5 text-sm text-zinc-300">
            <div>├── HTML | CSS</div>
            <div>├── PHP</div>
            <div>├── SQL</div>
            <div>├── Python</div>
            <div>├── JavaScript</div>
            <div>└── TypeScript</div>
          </div>
        </div>

        <div>
          <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            DATABASE
          </div>

          <div className="space-y-0.5 text-sm text-zinc-300">
            <div>├── SQL Server</div>
            <div>├── PostgreSQL</div>
            <div>└── MySQL</div>
          </div>
        </div>
      </div>

      {/* Column 2: Frameworks & Libraries */}
      <div className="space-y-10">
        <div>
          <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            FRAMEWORK & LIBRARIES
          </div>

          <div className="space-y-0.5 text-sm text-zinc-300">
            <div>├── C#</div>
            <div>├── Next.js</div>
            <div>├── Node.js</div>
            <div>├── Express.js</div>
            <div>├── Bootstrap</div>
            <div>├── Entity Framework Core</div>
            <div>├── ASP.NET Core MVC</div>
            <div>└── REST APIs</div>
          </div>
        </div>
      </div>

      {/* Column 3: Tools */}
      <div className="space-y-10">
        <div>
          <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B]">
            TOOLS
          </div>

          <div className="space-y-0.5 text-sm text-zinc-300">
            <div>├── Git</div>
            <div>├── GitHub</div>
            <div>├── VS Code</div>
            <div>└── Postman</div>
          </div>
        </div>
      </div>

    </div>
  );
}