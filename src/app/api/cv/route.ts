import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The reader requests the document bytes; ordinary navigation never opens a native PDF toolbar.
export async function POST() {
  const pdf = await readFile(join(process.cwd(), "Samuel_Eko.pdf"));
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
