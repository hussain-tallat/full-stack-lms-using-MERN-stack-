import dotenv from 'dotenv';
import connectDB from '../config/database.js';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('🌱 Seeding database...');

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Lesson.deleteMany({});

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@lms.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create instructor
    const instructor = await User.create({
      name: 'John Instructor',
      email: 'instructor@lms.com',
      password: 'instructor123',
      role: 'instructor',
    });

    // Create student
    const student = await User.create({
      name: 'Jane Student',
      email: 'student@lms.com',
      password: 'student123',
      role: 'student',
    });

    console.log('✅ Users created');

    // Create sample course
    const course = await Course.create({
      title: 'Introduction to Web Development',
      description: 'Learn the fundamentals of web development including HTML, CSS, and JavaScript',
      instructor: instructor._id,
    });

    console.log('✅ Course created');

    // Create sample lessons
    await Lesson.create([
      {
        title: 'Getting Started with HTML',
        content: 'Learn the basics of HTML and how to structure web pages',
        course: course._id,
        order: 1,
        duration: 30,
      },
      {
        title: 'Styling with CSS',
        content: 'Understand CSS fundamentals and how to style your web pages',
        course: course._id,
        order: 2,
        duration: 45,
      },
      {
        title: 'JavaScript Basics',
        content: 'Introduction to JavaScript programming and DOM manipulation',
        course: course._id,
        order: 3,
        duration: 60,
      },
    ]);

    console.log('✅ Lessons created');

    console.log('\n📊 Seed Data Summary:');
    console.log('-------------------');
    console.log('Admin:');
    console.log('  Email: admin@lms.com');
    console.log('  Password: admin123');
    console.log('\nInstructor:');
    console.log('  Email: instructor@lms.com');
    console.log('  Password: instructor123');
    console.log('\nStudent:');
    console.log('  Email: student@lms.com');
    console.log('  Password: student123');
    console.log('-------------------\n');

    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
