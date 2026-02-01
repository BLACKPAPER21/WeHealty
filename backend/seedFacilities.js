const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Facility = require('./models/Facility');
const connectDB = require('./config/db');

dotenv.config();

const facilities = [
  {
    name: "Klinik Pratama Sehat",
    type: "Klinik Pertama",
    address: "Jl. Veteran No. 10, Jakarta",
    location: { type: "Point", coordinates: [106.827153, -6.175110] },
    operationalHours: { open: "08:00", close: "20:00" },
    services: ["Poli Umum", "Poli Gigi", "KIA"],
    contactNumber: "021-5551234"
  },
  {
    name: "RSUD Cempaka Putih (Rujukan)",
    type: "Faskes Rujukan",
    address: "Jl. Cempaka Putih Tengah, Jakarta",
    location: { type: "Point", coordinates: [106.871234, -6.182345] },
    operationalHours: { open: "24 Jam", close: "24 Jam" },
    services: ["IGD", "Rawat Inap", "Spesialis Penyakit Dalam", "Bedah"],
    contactNumber: "021-5556789"
  },
  {
    name: "Klinik Cabang Kebayoran",
    type: "Kantor Cabang",
    address: "Jl. Kebayoran Lama No. 5",
    location: { type: "Point", coordinates: [106.783456, -6.234567] },
    operationalHours: { open: "09:00", close: "17:00" },
    services: ["Administrasi", "Poli Umum"],
    contactNumber: "021-5559876"
  }
];

const seedData = async () => {
  try {
    await connectDB();
    await Facility.deleteMany();
    await Facility.insertMany(facilities);
    console.log('Facilities Seeded!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
