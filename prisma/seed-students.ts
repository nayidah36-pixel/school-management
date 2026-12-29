import { db } from '../lib/db';

async function main() {
  const existing = await db.orm.User.where({ email: 'student1@school.test' }).first();
  if (existing) {
    console.log('Student user already exists');
    process.exit(0);
  }

  const user = await db.orm.User.create({
    email: 'student1@school.test',
    role: 'STUDENT',
  });

  await db.orm.Student.create({
    userId: user.id,
  });

  console.log('Seeded student1@school.test');
  process.exit(0);
}

main();