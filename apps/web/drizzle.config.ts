export default {
  schema: "./src/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.D1_DATABASE_URL!,
    authToken: process.env.D1_DATABASE_TOKEN!,
  },
};
