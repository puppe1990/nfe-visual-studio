import { createFileRoute } from "@tanstack/react-router";

import { getMigratedDb } from "../../../db/client";
import { handleApiV1 } from "../../../domain/api-v1";

async function apiV1Handler({ request }: { request: Request }) {
  const db = await getMigratedDb();
  return handleApiV1(request, db);
}

export const Route = createFileRoute("/api/v1/$")({
  server: {
    handlers: {
      GET: apiV1Handler,
      POST: apiV1Handler,
    },
  },
});
