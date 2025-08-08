import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { entities } from '../shared/entities';
import { User } from '../modules/users/user.entity';
import * as argon2 from 'argon2';

const [,, email, password] = process.argv;
if (!email || !password) {
  console.log('Uso: npm run cli:create-admin -- <email> <senha>');
  process.exit(1);
}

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

(async () => {
  await ds.initialize();
  const repo = ds.getRepository(User);
  const exists = await repo.findOne({ where: { email } });
  if (exists) {
    console.log('Já existe');
    process.exit(0);
  }
  const u = repo.create({ email, username: email.split('@')[0], passwordHash: await argon2.hash(password), isAdmin: true });
  await repo.save(u);
  console.log('Admin criado:', email);
  await ds.destroy();
  process.exit(0);
})();
