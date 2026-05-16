import Link from "next/link";
import { AuraWordmark } from "@/components/brand/aura-logo";
import { AtSign, Github as GithubIcon, Linkedin as LinkedinIcon, Twitter as TwitterIcon } from "@/components/icons/brand-icons";

export function MarketingFooter() {
  return (
    <footer className="border-t border-subtle">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-5 py-14 md:grid-cols-5">
        <div className="col-span-2">
          <AuraWordmark />
          <p className="mt-4 max-w-xs text-sm text-muted">
            A modern wealth tracker for crypto, stocks, mutual funds and cash —
            unified in one beautiful dashboard.
          </p>
          <div className="mt-5 flex gap-2">
            {[TwitterIcon, GithubIcon, LinkedinIcon, AtSign].map((I, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-xl border border-subtle text-muted transition hover:border-strong hover:text-foreground"
                aria-label="social"
              >
                <I size={16} />
              </a>
            ))}
          </div>
        </div>

        {[
          {
            title: "Product",
            links: ["Features", "Pricing", "Changelog", "Roadmap"],
          },
          {
            title: "Company",
            links: ["About", "Careers", "Press", "Contact"],
          },
          {
            title: "Resources",
            links: ["Help Center", "API Docs", "Security", "Status"],
          },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-sm font-semibold">{col.title}</div>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {col.links.map((l) => (
                <li key={l}>
                  <Link href="#" className="hover:text-foreground">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-subtle">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-muted md:flex-row">
          <span>© 2026 Aura Finance, Inc. — Demo mode, data is mocked.</span>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="#" className="hover:text-foreground">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
