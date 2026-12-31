/**
 * Arranca o servidor e termina-o de forma limpa quando o Swarm envia SIGTERM
 * (redução de réplicas ou atualização): acaba os pedidos em curso antes de sair.
 */
export function startServer({ app, port, logger, onShutdown = async () => {} }) {
  const server = app.listen(port, (error) => {
    if (error) throw error;
    logger.info({ port }, "Service started");
  });

  const shutdown = (signal) => {
    logger.info({ signal }, "Shutting down");
    server.close(async () => {
      await onShutdown().catch((err) => logger.error({ err }, "Shutdown error"));
      process.exit(0);
    });
    server.closeIdleConnections();
    setTimeout(() => process.exit(1), 8000).unref();
  };

  process.once("SIGTERM", () => shutdown("SIGTERM"));
  process.once("SIGINT", () => shutdown("SIGINT"));
  return server;
}
