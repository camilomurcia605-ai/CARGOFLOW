process.env.TZ ||= "America/Bogota";
module.exports = {
  experimental: { cpus: 2, serverComponentsExternalPackages: ["better-sqlite3"] },
  poweredByHeader: false,
};
