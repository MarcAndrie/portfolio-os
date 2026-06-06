"use client";

import { useState } from "react";
import { Copy, Check, Mail, MapPin } from "lucide-react";
import { contactData } from "@/data/contact";

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="1.75"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="1.75"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const contactIcons = {
  email: Mail,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  location: MapPin,
};

export default function ContactCard() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="grid h-auto md:h-full min-h-0 grid-cols-1 md:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] gap-6 md:gap-10">
      {/* Left Column: CTA & Terminal Prompt */}
      <div className="flex min-w-0 flex-col justify-start gap-8">
        <div>
          <div className="mb-5 font-mono text-xs tracking-[0.3em] text-[#40513B] uppercase">
            CALL TO ACTION
          </div>
          <h2 className="text-4xl font-extralight tracking-tight leading-tight text-white mb-4">
            {contactData.cta}
          </h2>
          <p className="max-w-[580px] text-base leading-7 text-zinc-400">
            {contactData.subtext}
          </p>
        </div>

        {/* Mock Terminal Output */}
        <div className="rounded-2xl border border-white/10 bg-black/40 p-6 font-mono text-xs flex flex-col justify-between">
          <div className="space-y-2 text-zinc-500">
            <div className="flex items-center gap-2">
              <span className="text-[#40513B]">$</span>
              <span className="text-zinc-300">systemctl status connection-node</span>
            </div>
            <div className="text-[#40513B] pl-4">● connection-node.service - Portfolio Connection Node</div>
            <div className="pl-4">Active: active (running) since Sat 2026-06-06</div>
            <div className="flex items-center gap-2">
              <span className="text-[#40513B]">$</span>
              <span className="text-zinc-300">ping -c 1 marcandrie.dev</span>
            </div>
            <div className="pl-4 text-zinc-400">64 bytes from marcandrie.dev: icmp_seq=1 ttl=64 time=0.042 ms</div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-4 text-[11px]">
            <span className="text-zinc-500">Quick Actions:</span>
            <button
              onClick={copyEmail}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-zinc-300 transition hover:border-[#40513B] hover:bg-white/10 hover:text-white"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-[#40513B]" />
                  Copied Email
                </>
              ) : (
                <>
                  <Copy size={12} />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Connection Nodes */}
      <aside className="flex min-h-0 flex-col gap-6 md:gap-0 justify-between border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
        <div>
          <div className="mb-5 font-mono text-xs tracking-[0.3em] text-[#40513B] uppercase">
            CONNECTIVITY
          </div>
          <div className="space-y-3">
            {contactData.links.map((link) => {
              const Icon = contactIcons[link.type];

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.type === "location" || link.type === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:border-[#40513B] hover:bg-white/10 group"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#40513B]/15 text-[#40513B] group-hover:scale-105 transition duration-300">
                    <Icon size={16} strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500">
                      {link.label}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-300 truncate group-hover:text-white transition">
                      {link.value}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Machine Stats footer */}
        <div className="space-y-2.5 border-t border-white/10 pt-4 font-mono text-[10px] text-zinc-600">
          <div className="flex items-center justify-between">
            <span>NODE STATUS</span>
            <span className="text-[#40513B]">ONLINE</span>
          </div>
          <div className="flex items-center justify-between">
            <span>HANDSHAKE</span>
            <span className="text-zinc-500">SECURE</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
