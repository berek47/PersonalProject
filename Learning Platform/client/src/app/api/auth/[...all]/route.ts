import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const authHandlers = toNextJsHandler(auth);
const authInfrastructureErrorPattern =
  /can't reach database server|max clients reached|emaxconnsession|prismaclientinitializationerror|error querying the database/i;

function isAuthInfrastructureError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return authInfrastructureErrorPattern.test(message);
}

async function withAuthErrorHandling(
  handler: (...args: Parameters<typeof authHandlers.GET>) => ReturnType<typeof authHandlers.GET>,
  ...args: Parameters<typeof authHandlers.GET>
) {
  try {
    return await handler(...args);
  } catch (error) {
    if (isAuthInfrastructureError(error)) {
      return Response.json(
        {
          message:
            "Authentication is temporarily unavailable. Check the database connection and try again.",
        },
        { status: 503 }
      );
    }

    throw error;
  }
}

export async function GET(...args: Parameters<typeof authHandlers.GET>) {
  return withAuthErrorHandling(authHandlers.GET, ...args);
}

export async function POST(...args: Parameters<typeof authHandlers.POST>) {
  return withAuthErrorHandling(authHandlers.POST, ...args);
}
