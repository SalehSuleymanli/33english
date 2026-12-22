// Digital Asset Links: lets the Android app (Trusted Web Activity) open 33english.com full screen.
// Fingerprints are public. Add Google's app-signing key (Play Console → App integrity) here, or set
// ANDROID_CERT_SHA256 (comma-separated) to override.
const DEFAULT_PRINTS = [
  // upload key
  "7C:4B:98:96:05:8D:E9:9D:FE:43:86:6C:8A:DC:B2:3C:24:36:FB:1D:7A:E5:9A:7E:A1:7B:CC:FA:59:C6:67:A5",
];
export function GET() {
  const pkg = process.env.ANDROID_PACKAGE || "com.english33.app";
  const prints = (process.env.ANDROID_CERT_SHA256 || DEFAULT_PRINTS.join(","))
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const body = prints.length
    ? [{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: pkg, sha256_cert_fingerprints: prints } }]
    : [];
  return Response.json(body);
}
