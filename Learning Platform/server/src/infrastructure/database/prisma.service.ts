import { PrismaClient } from '@prisma/client';
import { logger } from '../../shared/utils/logger';

function getPrismaConnectionHint(error: unknown) {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : undefined;

  if (code !== 'P1001') {
    return undefined;
  }

  return {
    hint: 'Prisma could not reach the configured database server.',
    checklist: [
      'Verify server/.env DATABASE_URL matches the Supabase Session pooler string.',
      'For Supabase pooler connections, include ?sslmode=require.',
      'If you copied a new password or hostname, restart the server after updating .env.',
    ],
  };
}

class PrismaService {
  private static instance: PrismaClient;

  private constructor() {}

  static getInstance(): PrismaClient {
    if (!PrismaService.instance) {
      PrismaService.instance = new PrismaClient({
        log: [
          { level: 'query', emit: 'event' },
          { level: 'error', emit: 'event' },
          { level: 'warn', emit: 'event' },
        ],
      });

      if (process.env.NODE_ENV === 'development') {
        PrismaService.instance.$on('query' as never, (e: any) => {
          logger.debug({ query: e.query, params: e.params, duration: e.duration }, 'Prisma Query');
        });
      }

      PrismaService.instance.$on('error' as never, (e: any) => {
        logger.error({ error: e }, 'Prisma Error');
      });

      PrismaService.instance.$on('warn' as never, (e: any) => {
        logger.warn({ warning: e }, 'Prisma Warning');
      });
    }

    return PrismaService.instance;
  }

  static async connect(): Promise<void> {
    try {
      await this.getInstance().$connect();
      logger.info('Database connected successfully');
    } catch (error) {
      logger.error(
        { error, connectionHint: getPrismaConnectionHint(error) },
        'Failed to connect to database'
      );
      throw error;
    }
  }

  static async disconnect(): Promise<void> {
    try {
      await this.getInstance().$disconnect();
      logger.info('Database disconnected successfully');
    } catch (error) {
      logger.error({ error }, 'Failed to disconnect from database');
      throw error;
    }
  }
}

export const prisma = PrismaService.getInstance();
export { PrismaService };
