import * as migration_20261215_150439_initial from './20261215_150439_initial';

export const migrations = [
  {
    up: migration_20261215_150439_initial.up,
    down: migration_20261215_150439_initial.down,
    name: '20261215_150439_initial'
  },
];
