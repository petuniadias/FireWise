/**
 * O Swarm não garante a ordem de arranque, por isso cada serviço espera pela sua base de dados.
 */
export async function retry(task, { logger, attempts = 60, delayMs = 2000 }) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await task();
    } catch (error) {
      if (attempt >= attempts || error.fatal) throw error;
      logger.warn({ attempt, reason: error.message }, "Database not ready, retrying");
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}
