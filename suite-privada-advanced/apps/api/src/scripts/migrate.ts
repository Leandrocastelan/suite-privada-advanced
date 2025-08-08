import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { entities } from '../shared/entities';

const ds = new DataSource({
  type: 'postgres',
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT || 5432),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  entities,
  synchronize: true
});
ds.initialize().then(async () => {
  console.log('DB ready');
  await ds.destroy();
  process.exit(0);
}).catch(err => { console.error(err); process.exit(1); });
