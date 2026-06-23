import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import { Doctor } from "./models/Doctor.js";
import { User } from "./models/User.js";

const doctors = [
  {
    name: "Dr. Ayesha Rahman",
    specialty: "Cardiologist",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    experience: "12 years",
    availability: ["09:00 AM - 12:00 PM", "04:00 PM - 07:00 PM"],
    description:
      "Highly experienced cardiologist specializing in heart diseases, preventive care, and patient-centered treatment plans for long-term cardiac wellness.",
    hospital: "Labaid Cardiac Hospital",
    location: "Dhanmondi, Dhaka",
    fee: 800,
    rating: 4.9,
    totalPatients: 2400,
    degrees: "MBBS, MD (Cardiology), FCPS",
  },
  {
    name: "Dr. Imran Hossain",
    specialty: "Neurologist",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
    experience: "15 years",
    availability: ["10:00 AM - 01:00 PM", "06:00 PM - 09:00 PM"],
    description:
      "Senior neurologist focused on stroke management, epilepsy, and headache disorders with a calm, evidence-based approach to brain and nerve health.",
    hospital: "Square Hospital",
    location: "Panthapath, Dhaka",
    fee: 1000,
    rating: 4.8,
    totalPatients: 3100,
    degrees: "MBBS, MD (Neurology)",
  },
  {
    name: "Dr. Farzana Akter",
    specialty: "Dermatologist",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
    experience: "8 years",
    availability: ["11:00 AM - 02:00 PM", "05:00 PM - 08:00 PM"],
    description:
      "Dermatologist with a passion for medical and cosmetic skin care, treating acne, eczema, and pigmentation with personalised treatment routines.",
    hospital: "Popular Diagnostic Centre",
    location: "Shyamoli, Dhaka",
    fee: 700,
    rating: 4.7,
    totalPatients: 1800,
    degrees: "MBBS, DDV",
  },
  {
    name: "Dr. Tanvir Ahmed",
    specialty: "Orthopedic Surgeon",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
    experience: "14 years",
    availability: ["09:00 AM - 11:00 AM", "03:00 PM - 06:00 PM"],
    description:
      "Orthopedic surgeon specialising in joint replacement, sports injuries, and spine care, helping patients regain mobility and live pain-free.",
    hospital: "Apollo Hospitals",
    location: "Bashundhara, Dhaka",
    fee: 1200,
    rating: 4.8,
    totalPatients: 2750,
    degrees: "MBBS, MS (Orthopedics)",
  },
  {
    name: "Dr. Nusrat Jahan",
    specialty: "Pediatrician",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80",
    experience: "10 years",
    availability: ["10:00 AM - 01:00 PM", "04:00 PM - 07:00 PM"],
    description:
      "Compassionate pediatrician dedicated to child growth, vaccination, and nutrition, making every visit comfortable for children and parents alike.",
    hospital: "United Hospital",
    location: "Gulshan, Dhaka",
    fee: 750,
    rating: 4.9,
    totalPatients: 3300,
    degrees: "MBBS, DCH, FCPS (Pediatrics)",
  },
  {
    name: "Dr. Sabbir Khan",
    specialty: "Gastroenterologist",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
    experience: "11 years",
    availability: ["09:30 AM - 12:30 PM", "05:00 PM - 08:00 PM"],
    description:
      "Gastroenterologist managing digestive disorders, liver disease, and endoscopic procedures with a focus on accurate diagnosis and lasting relief.",
    hospital: "Ibn Sina Hospital",
    location: "Dhanmondi, Dhaka",
    fee: 900,
    rating: 4.6,
    totalPatients: 2100,
    degrees: "MBBS, MD (Gastroenterology)",
  },
  {
    name: "Dr. Maria Sultana",
    specialty: "Gynecologist",
    image:
      "https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&w=600&q=80",
    experience: "13 years",
    availability: ["11:00 AM - 02:00 PM", "06:00 PM - 09:00 PM"],
    description:
      "Gynecologist and obstetrician supporting women's health through every stage of life, from routine care to safe pregnancy and delivery.",
    hospital: "Labaid Specialized Hospital",
    location: "Dhanmondi, Dhaka",
    fee: 850,
    rating: 4.8,
    totalPatients: 2900,
    degrees: "MBBS, FCPS (Gynae & Obs)",
  },
  {
    name: "Dr. Rakib Hasan",
    specialty: "ENT Specialist",
    image:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80",
    experience: "9 years",
    availability: ["10:00 AM - 12:00 PM", "04:30 PM - 07:30 PM"],
    description:
      "ENT specialist treating ear, nose, and throat conditions including sinus, hearing, and voice disorders with modern, minimally invasive techniques.",
    hospital: "Green Life Hospital",
    location: "Green Road, Dhaka",
    fee: 650,
    rating: 4.5,
    totalPatients: 1600,
    degrees: "MBBS, DLO",
  },
  {
    name: "Dr. Shamima Nasrin",
    specialty: "Psychiatrist",
    image:
      "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=600&q=80",
    experience: "7 years",
    availability: ["12:00 PM - 03:00 PM", "06:00 PM - 09:00 PM"],
    description:
      "Psychiatrist offering empathetic mental health care for anxiety, depression, and stress, combining therapy and medication in a safe space.",
    hospital: "National Institute of Mental Health",
    location: "Sher-e-Bangla Nagar, Dhaka",
    fee: 950,
    rating: 4.7,
    totalPatients: 1400,
    degrees: "MBBS, MD (Psychiatry)",
  },
];

const demoUser = {
  name: "Demo Examiner",
  email: "test+1234@gmail.com",
  password: "Test@1234",
  photoURL: "https://i.ibb.co/0jZ3J0M/avatar-placeholder.png",
  provider: "local",
};

const run = async () => {
  try {
    await connectDB();

    await Doctor.deleteMany({});
    const created = await Doctor.insertMany(doctors);
    console.log(`Seeded ${created.length} doctors successfully.`);

    // Create (or refresh) the demo account used by the examiner
    const hashed = await bcrypt.hash(demoUser.password, 10);
    await User.findOneAndUpdate(
      { email: demoUser.email },
      { ...demoUser, password: hashed },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    console.log(`Demo user ready: ${demoUser.email} / ${demoUser.password}`);
  } catch (err) {
    console.error("Seed failed:", err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

run();
