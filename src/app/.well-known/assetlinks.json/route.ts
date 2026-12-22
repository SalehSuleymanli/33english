// Digital Asset Links: lets the Android app (Trusted Web Activity) open 33english.com full screen.
// Set ANDROID_CERT_SHA256 (comma-separated fingerprints from Play Console → App signing) and redeploy.
export function GET() {
  const pkg = process.env.ANDROID_PACKAGE || "com.english33.app";
  const prints = (process.env.ANDROID_CERT_SHA256 || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const body = prints.length
    ? [{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: pkg, sha256_cert_fingerprints: prints } }]
    : [];
  return Response.json(body);
}
