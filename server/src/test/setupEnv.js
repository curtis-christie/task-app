import dotenv from "dotenv";

/*
  ================================
  Test Environment Setup
  ================================

  Load .env.test before the Express app and pg pool are imported.
  dotenv will not override an existing DATABASE_URL unless configured to do so.
*/

dotenv.config({
  path: ".env.test",
});
