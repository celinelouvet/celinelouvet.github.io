import { GenericContainer, Wait } from 'testcontainers';
import type { StartedTestContainer } from 'testcontainers';

const EMULATOR_IMAGE = 'gcr.io/google.com/cloudsdktool/google-cloud-cli:596.0.2-emulators';
const EMULATOR_PORT = 8081;
const PROJECT_ID = 'celinelouvet-cv';

let emulator: StartedTestContainer | undefined;

export async function setup() {
  process.env.DATASTORE_PROJECT_ID ??= PROJECT_ID;
  if (process.env.DATASTORE_EMULATOR_HOST) return;

  emulator = await new GenericContainer(EMULATOR_IMAGE)
    .withCommand([
      'gcloud',
      'beta',
      'emulators',
      'datastore',
      'start',
      `--host-port=0.0.0.0:${EMULATOR_PORT}`,
      '--consistency=1',
      `--project=${PROJECT_ID}`,
    ])
    .withExposedPorts(EMULATOR_PORT)
    .withWaitStrategy(
      Wait.forHttp('/', EMULATOR_PORT).forResponsePredicate((body) => body.trim() === 'Ok'),
    )
    .start();
  process.env.DATASTORE_EMULATOR_HOST = `${emulator.getHost()}:${emulator.getMappedPort(EMULATOR_PORT)}`;
}

export async function teardown() {
  await emulator?.stop();
}
