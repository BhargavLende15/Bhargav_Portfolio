import { personal } from "@/data/personal";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  const { footer } = personal;

  return (
    <footer className="mt-16 border-t border-line py-12 text-center">
      <p className="text-sm text-muted">© {year} {footer.name}</p>
      <p className="mt-1 text-sm text-muted">{footer.credit}</p>
    </footer>
  );
}
