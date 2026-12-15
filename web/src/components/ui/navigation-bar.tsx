import { Button } from "@/components/ui/button";
import { LANGS, tr, type LangCode } from "@/lib/i18n";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Navigation links for Sola — smooth-scroll to page sections.
const navigationLinks = [
  { id: "how", labelKey: "navHow" },
  { id: "why", labelKey: "navWhy" },
] as const;

const scrollTo = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function NavigationBar({
  lang,
  onLangChange,
}: {
  lang: LangCode;
  onLangChange: (code: LangCode) => void;
}) {
  return (
    <header className="px-4 md:px-6">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4">
        {/* Left side */}
        <div className="flex items-center gap-2">
          {/* Mobile menu trigger */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                className="group size-8 md:hidden"
                variant="ghost"
                size="icon"
                aria-label={tr(lang, "navOpenMenu")}
              >
                <svg
                  className="pointer-events-none"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                  />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-36 p-1 md:hidden">
              <NavigationMenu className="max-w-none *:w-full">
                <NavigationMenuList className="flex-col items-start gap-0 md:gap-2">
                  {navigationLinks.map((link) => (
                    <NavigationMenuItem key={link.id} className="w-full">
                      <NavigationMenuLink
                        href={`#${link.id}`}
                        onClick={scrollTo(link.id)}
                        className="py-1.5"
                      >
                        {tr(lang, link.labelKey)}
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </PopoverContent>
          </Popover>
          {/* Brand + desktop nav */}
          <div className="flex items-center gap-6">
            <a
              href="#top"
              onClick={scrollTo("top")}
              className="font-display text-xl text-ink"
            >
              Sola
            </a>
            <NavigationMenu className="max-md:hidden">
              <NavigationMenuList className="gap-2">
                {navigationLinks.map((link) => (
                  <NavigationMenuItem key={link.id}>
                    <NavigationMenuLink
                      href={`#${link.id}`}
                      onClick={scrollTo(link.id)}
                      className="py-1.5 font-medium text-muted-foreground hover:text-primary"
                    >
                      {tr(lang, link.labelKey)}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Language picker — names in their own script, always findable. */}
          <label className="sr-only" htmlFor="sola-lang-nav">
            {tr(lang, "langLabel")}
          </label>
          <select
            id="sola-lang-nav"
            aria-label={tr(lang, "langLabel")}
            value={lang}
            onChange={(e) => onLangChange(e.target.value as LangCode)}
            className="max-w-[7.5rem] rounded-full border border-line bg-paper/70 px-3 py-2 text-sm text-ink backdrop-blur-md transition-colors focus:border-ink focus:outline-none"
          >
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>
                {l.native}
              </option>
            ))}
          </select>
          <Button
            asChild
            size="sm"
            className="rounded-full bg-ink px-5 font-display text-sm text-paper hover:bg-[#2a241e]"
          >
            <a href="#app" onClick={scrollTo("app")}>
              {tr(lang, "navGetPlan")}
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
