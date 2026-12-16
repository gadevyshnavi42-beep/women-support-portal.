// Creates the admin account and 8 sample resources. Verify every entry before submitting.
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { User, Resource } = require('./models');

const r = (category, title, description, contactNumber = '', websiteLink = '') =>
  ({ category, title, description, contactNumber, websiteLink });

const data = [
  r('Rights', 'Protection from Domestic Violence Act, 2005', 'A civil law that lets a woman seek protection, residence and monetary relief against abuse at home.', '', 'https://www.indiacode.nic.in'),
  r('Rights', 'Sexual Harassment of Women at Workplace Act, 2013', 'Known as the POSH Act. It gives women a complaint process for sexual harassment at work.', '', 'https://shebox.wcd.gov.in'),
  r('Scheme', 'One Stop Centre (Sakhi)', 'Support under one roof for women affected by violence or in distress, under Mission Shakti.', '181', 'https://missionshakti.wcd.gov.in'),
  r('Scheme', 'Pradhan Mantri Matru Vandana Yojana', 'A maternity benefit scheme for eligible pregnant and lactating women. Check eligibility on the portal.', '', 'https://pmmvy.wcd.gov.in'),
  r('Helpline', 'Women Helpline', 'A 24-hour toll-free helpline that supports women and connects them to services.', '181', 'https://missionshakti.wcd.gov.in'),
  r('Helpline', 'Emergency Response Support System', 'The single emergency number for police, fire and ambulance help.', '112', 'https://www.ncw.gov.in/other-useful-helplines'),
  r('Organization', 'National Commission for Women', 'The national statutory body that protects women’s interests. It runs a 24x7 helpline and accepts complaints.', '14490', 'https://www.ncw.gov.in'),
  r('Organization', 'National Legal Services Authority', 'Provides free legal aid to eligible people, including women.', '15100', 'https://nalsa.gov.in')
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const email = process.env.ADMIN_EMAIL.toLowerCase();
  if (!(await User.findOne({ email })))
    await User.create({ name: 'Admin', email, password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10) });
  if ((await Resource.countDocuments()) === 0) await Resource.insertMany(data);
  console.log('Seed complete');
  await mongoose.disconnect();
})().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
