/** @type {import('next').NextConfig} */
module.exports = {
  // Serve the standalone Tiny Pages privacy policy at /privacy
  // (public/privacy.html, generated from the app repo's docs/privacy.md).
  async rewrites() {
    return [{ source: "/privacy", destination: "/privacy.html" }];
  },
};
