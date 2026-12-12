import fs from "node:fs";
import path from "node:path";

function loadEnvLocal(rootDir) {
  const envPath = path.join(rootDir, ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function ensurePrivateBucket({ url, serviceKey, bucket }) {
  const res = await fetch(`${url}/storage/v1/bucket`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
    },
    body: JSON.stringify({
      id: bucket,
      name: bucket,
      public: false,
      file_size_limit: 52428800,
    }),
  });

  if (res.ok) {
    console.log(`Created private bucket "${bucket}".`);
    return;
  }

  const text = await res.text();
  if (res.status === 409 || text.toLowerCase().includes("already exists")) {
    console.log(`Bucket "${bucket}" already exists.`);
    return;
  }

  throw new Error(`Failed to ensure bucket "${bucket}" (${res.status}): ${text}`);
}

async function uploadZip({ url, serviceKey, bucket, filePath }) {
  const fileName = path.basename(filePath);
  const buffer = fs.readFileSync(filePath);

  const res = await fetch(
    `${url}/storage/v1/object/${encodeURIComponent(bucket)}/${encodeURIComponent(fileName)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/zip",
        "x-upsert": "true",
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
      body: buffer,
    },
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Upload failed for ${fileName} (${res.status}): ${text}`);
  }

  const mb = (buffer.byteLength / (1024 * 1024)).toFixed(2);
  console.log(`Uploaded ${fileName} (${mb} MB)`);
}

async function main() {
  const rootDir = process.cwd();
  loadEnvLocal(rootDir);

  const url = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "template-zips";
  const zipsDir =
    process.argv[2] ||
    process.env.TEMPLATE_ZIPS_DIR ||
    "/Users/greenworks/template-factory/dist";

  if (!url || !serviceKey) {
    console.error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local or environment.",
    );
    process.exit(1);
  }

  if (!fs.existsSync(zipsDir)) {
    console.error(`ZIP directory not found: ${zipsDir}`);
    process.exit(1);
  }

  const zipFiles = fs
    .readdirSync(zipsDir)
    .filter((f) => f.endsWith(".zip"))
    .sort()
    .map((f) => path.join(zipsDir, f));

  if (zipFiles.length === 0) {
    console.error(`No .zip files found in ${zipsDir}`);
    process.exit(1);
  }

  await ensurePrivateBucket({ url, serviceKey, bucket });

  for (const filePath of zipFiles) {
    await uploadZip({ url, serviceKey, bucket, filePath });
  }

  console.log(`\nDone! Uploaded ${zipFiles.length} template ZIPs to "${bucket}".`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
