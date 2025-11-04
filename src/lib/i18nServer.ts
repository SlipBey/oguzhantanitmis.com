import { cookies, headers } from "next/headers";
import { dict, type Lang } from "@/lib/dict";

export async function getLangSSR(): Promise<Lang> {
  try {
    const ckStore = await cookies();
    const ck = ckStore.get("lang")?.value as Lang | undefined;
    if (ck === "tr" || ck === "en") return ck;
  } catch {}
  const hdrs = await headers();
  const al = hdrs.get("accept-language") || "";
  const isTr = al.toLowerCase().startsWith("tr");
  return isTr ? "tr" : "en";
}

export async function tServer(key: string, lang?: Lang): Promise<string> {
  const l = lang ?? (await getLangSSR());
  return dict[key]?.[l] ?? key;
}
