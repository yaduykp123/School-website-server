const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
require('dotenv').config();

const Admin = require('./models/Admin');
const Event = require('./models/Event');
const News = require('./models/News');
const ContactInfo = require('./models/ContactInfo');

async function seed() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/raynott_school';
  await mongoose.connect(uri);

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@raynottschool.edu.in';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Raynott@2026';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await Admin.create({
      name: 'School Administrator',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    });
    console.log(`Created admin account: ${adminEmail}`);
  } else {
    console.log(`Admin account already exists: ${adminEmail}`);
  }

  const contactExists = await ContactInfo.findOne();
  if (!contactExists) {
    await ContactInfo.create({});
    console.log('Created default contact info.');
  }

  const eventCount = await Event.countDocuments();
  if (eventCount === 0) {
    await Event.insertMany([
      {
        title: 'Annual Sports Day 2027',
        category: 'Sports',
        date: new Date('2027-01-22'),
        location: 'Main Athletics Ground',
        description:
          'Track and field events, house marches, relay races, and prize distribution celebrating student fitness and teamwork.',
      },
      {
        title: 'Science & Innovation Expo',
        category: 'Academic',
        date: new Date('2027-02-12'),
        location: 'School Auditorium & Labs',
        description:
          'Students from Grades 5 to 12 present working models, robotics prototypes, and sustainability experiments.',
      },
      {
        title: 'Harmony Cultural Fest',
        category: 'Cultural',
        date: new Date('2027-02-28'),
        location: 'Open Air Amphitheatre',
        description:
          'An evening of classical and contemporary dance, choral music, drama, and fine arts exhibitions.',
      },
    ]);
    console.log('Seeded sample events.');
  }

  const newsCount = await News.countDocuments();
  if (newsCount === 0) {
    await News.insertMany([
      {
        title: 'Admissions Open for Academic Year 2027-28',
        type: 'Announcement',
        date: new Date('2026-12-10'),
        summary:
          'Online and campus admission applications are now open for Nursery through Grade 12.',
        details:
          'Parents may submit the online application form on the Admissions page or visit the admissions helpdesk Monday through Saturday.',
      },
      {
        title: 'Students Win Regional Robotics Challenge',
        type: 'News',
        date: new Date('2026-12-04'),
        summary:
          'Our Grade 9 robotics club secured first place at the Inter-School STEM Championship.',
        details:
          'The team built an automated classroom energy monitor and received commendation for practical engineering design.',
      },
      {
        title: 'Parent-Teacher Interaction Schedule',
        type: 'Notice',
        date: new Date('2026-12-18'),
        summary:
          'Term II parent-teacher meetings will be held on Saturday, January 16 from 9:00 AM to 1:00 PM.',
        details:
          'Please carry your ward identity card and arrive according to the slot shared by the class teacher.',
      },
    ]);
    console.log('Seeded sample news.');
  }

  await mongoose.disconnect();
  console.log('Seed complete.');
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
