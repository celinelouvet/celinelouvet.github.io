// Tests run against the local Datastore emulator (see docker-compose.yml).
process.env.DATASTORE_EMULATOR_HOST ??= 'localhost:8081';
process.env.DATASTORE_PROJECT_ID ??= 'celinelouvet-cv';
// Every query filters on VERSION_NAME: a unique value isolates each run.
process.env.VERSION_NAME = `test-${Date.now()}`;
