import { mongoose } from './connect.js';
import { Question } from './models/Question.js';
import { Event } from './models/Event.js';
import { EVENTS, QUESTIONS } from './seeders/demo-content.js';

const SEED_NAME = 'demo-content';

/**
 * Insere os dados iniciais uma única vez. Os _id são fixos e o upsert só insere, por isso
 * várias réplicas podem correr isto ao mesmo tempo sem criar duplicados.
 */
export async function seed(logger) {
  if (process.env.SEED_DATA === 'false') return;

  const history = mongoose.connection.collection('seed_history');
  if (await history.findOne({ name: SEED_NAME })) return;

  const upsertAll = (Model, documents) =>
    Model.bulkWrite(
      documents.map(({ _id, ...data }) => ({
        updateOne: { filter: { _id }, update: { $setOnInsert: data }, upsert: true },
      }))
    );

  await upsertAll(Question, QUESTIONS);
  await upsertAll(Event, EVENTS);
  await history.updateOne({ name: SEED_NAME }, { $set: { appliedAt: new Date() } }, { upsert: true });
  logger.info({ seed: SEED_NAME }, 'Database step applied');
}
