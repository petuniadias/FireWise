// Cria o replica set. Pode correr várias vezes: se já existir, não faz nada.
const NOT_YET_INITIALIZED = 94;

try {
  rs.status();
  print("Replica set already initialized");
} catch (error) {
  if (error.code !== NOT_YET_INITIALIZED) throw error;
  const members = [1, 2, 3].map((n) => ({ _id: n - 1, host: `mongo-${n}:27017` }));
  rs.initiate({ _id: "rs0", members });
  print("Replica set initialized");
}
