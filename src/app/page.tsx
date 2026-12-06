import { BirthdayGate } from "@/components/gate/BirthdayGate";
import { BIRTHDAY_START_MS } from "@/data/site";

// Rendered per request so the server's clock decides what she sees.
export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Home({ searchParams }: PageProps) {
  const now = Date.now();
  let target = BIRTHDAY_START_MS;
  let simulated = false;

  // Development-only countdown simulation:
  //   /?simulate=10     → birthday begins 10 seconds from now
  //   /?simulate=after  → birthday has already begun
  // Ignored entirely in production builds.
  if (process.env.NODE_ENV !== "production") {
    const sim = (await searchParams).simulate;
    const v = Array.isArray(sim) ? sim[0] : sim;
    if (v === "after") {
      target = now - 1000;
      simulated = true;
    } else if (v && /^\d+$/.test(v)) {
      target = now + Number(v) * 1000;
      simulated = true;
    }
  }

  return <BirthdayGate targetMs={target} serverNowAtRender={now} simulated={simulated} />;
}
