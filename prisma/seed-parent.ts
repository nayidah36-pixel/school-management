import {db} from '../lib/db';

async function main() {
    const parentUser = await db.orm.User.where({email: 'parent1@school.test'}).first();
    if (parentUser) {
        console.log('Parent user already exists');
        process.exit(0);
    }
    const user = await db.orm.User.create({
        email: 'parent1@school.test',
        role: 'PARENT',
    });

    const parent = await db.orm.Parent.create({userId: user.id});
    const studentUser = await db.orm.User.where({email: 'student1@school.test'}).first();
    const student = studentUser
    ? await db.orm.Student.where({userId: studentUser.id}).first()
    : null;

    if(student) {
        await db.orm.ParentStudent.create({
            parentId: parent.id,
            studentId: student.id,
        });
        console.log('Linked parent1 to student1');} else {
            console.log('Parent created, but student1 not found to link');
        }
        process.exit(0);
    }
    main();
