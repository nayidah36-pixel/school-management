import { db } from '../lib/db';

async function main() {
  const existing = await db.orm.User.where({ email: 'admin@school.test' }).first();
  if (existing) {
    console.log('Admin already exists');
    return;
  }
  await db.orm.User.create({
    email: 'admin@school.test',
    role: 'ADMIN',
  });
  console.log('Seeded admin@school.test');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => process.exit(0));