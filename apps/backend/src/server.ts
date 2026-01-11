// ============================================================================
// SERVER - Entry Point
// ============================================================================

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { connectDatabase } from './config/database';
import { corsOptions } from './config/cors';
import { typeDefs, resolvers, createModuleLoader, createModuleItemsLoader } from './graphql';
import { ltiController, healthController } from './controllers';
import { errorHandler, rateLimiter } from './middleware';
import logger from './utils/logger';

const PORT = process.env.PORT || 3001;
const isDev = process.env.NODE_ENV === 'development';

async function startServer() {
  try {
    // Connect to database
    await connectDatabase();

    // Create Express app
    const app = express();

    // Security middleware
    app.use(helmet({
      contentSecurityPolicy: isDev ? false : undefined,
      crossOriginEmbedderPolicy: false,
    }));

    // CORS
    app.use(cors(corsOptions));

    // Body parser
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Rate limiting (optional, only for non-GraphQL routes)
    if (!isDev) {
      app.use('/api', rateLimiter);
    }

    // Health check (no auth required)
    app.get('/health', healthController.healthCheck);

    // LTI routes (no auth required for launch)
    app.post('/lti/launch', ltiController.handleLTILaunch);
    app.post('/lti/validate', ltiController.validateToken);

    // GraphQL server
    const apolloServer = new ApolloServer({
      typeDefs,
      resolvers,
      introspection: isDev,
      includeStacktraceInErrorResponses: isDev,
    });

    await apolloServer.start();

    // GraphQL endpoint with context
    app.use(
      '/graphql',
      expressMiddleware(apolloServer, {
        context: async ({ req }) => ({
          loaders: {
            moduleLoader: createModuleLoader(),
            moduleItemsLoader: createModuleItemsLoader(),
          },
          req,
        }),
      })
    );

    // Error handler (must be last)
    app.use(errorHandler);

    // Start server
    app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`);
      logger.info(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
      logger.info(`🏥 Health check: http://localhost:${PORT}/health`);
      logger.info(`🔗 LTI Launch: http://localhost:${PORT}/lti/launch`);
      logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully...');
  process.exit(0);
});

// Start server
startServer();
