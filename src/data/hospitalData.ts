export const hospitalData = {
  hospital: {
    name: "Demo Hospital",
    shortName: "Demo",
    fullName: "Demo Multi-Speciality Hospital",
    tagline: "Your Health, Our Priority",
    established: "2010",
    registrationNo: "DEMO/REG/0001",
    licenseNo: "DEMO-LIC-0001",
    website: "www.demohospital.com",
    socialMedia: {
      facebook: "https://facebook.com/demohospital",
      instagram: "https://instagram.com/demohospital",
      twitter: "https://twitter.com/demohospital",
      linkedin: "https://linkedin.com/company/demohospital",
      youtube: "https://youtube.com/@demohospital"
    },
    location: {
      address: "123 Demo Street",
      area: "Demo Area",
      city: "Demo City",
      district: "Demo District",
      state: "Demo State",
      pincode: "000000",
      landmark: "Near Demo Landmark",
      coordinates: {
        lat: 0.0000,
        lng: 0.0000
      },
      mapEmbedUrl: "https://www.google.com/maps?q=28.6139,77.2090&hl=en&z=14&output=embed"
    },
    contact: {
      phone: [
        { type: "Reception", number: "+91 00000 00000", timing: "24x7" },
        { type: "Emergency", number: "+91 00000 00001", timing: "24x7" },
        { type: "Ambulance", number: "+91 00000 00002", timing: "24x7" },
        { type: "Appointment", number: "+91 00000 00003", timing: "9AM-6PM" }
      ],
      email: {
        info: "info@demohospital.com",
        appointments: "appointments@demohospital.com",
        emergency: "emergency@demohospital.com",
        careers: "careers@demohospital.com"
      },
      whatsapp: "+91 00000 00004",
      tollFree: "1800-000-000"
    },
    timing: {
      opd: {
        monday_friday: "9:00 AM - 6:00 PM",
        saturday: "9:00 AM - 2:00 PM",
        sunday: "Closed",
        emergency: "24x7"
      },
      visiting: {
        morning: "10:00 AM - 12:00 PM",
        evening: "4:00 PM - 6:00 PM"
      }
    }
  },

  stats: [
    { id: 1, label: "Patients Served", value: "10,000+", icon: "users" },
    { id: 2, label: "Expert Doctors", value: "15+", icon: "doctor" },
    { id: 3, label: "Years of Service", value: "10+", icon: "calendar" },
    { id: 4, label: "Successful Surgeries", value: "2,000+", icon: "surgery" }
  ],

  whyChooseUs: [
    {
      id: 1,
      title: "Qualified Doctors",
      description: "Experienced medical professionals.",
      icon: "stethoscope"
    },
    {
      id: 2,
      title: "Modern Facilities",
      description: "Equipped with modern medical technology.",
      icon: "microscope"
    },
    {
      id: 3,
      title: "24/7 Emergency",
      description: "Emergency care available round the clock.",
      icon: "ambulance"
    }
  ],

  services: [
    { id: 1, name: "General Medicine", icon: "stethoscope", shortDesc: "Basic healthcare services" },
    { id: 2, name: "Dermatology", icon: "sparkles", shortDesc: "Skin care services" },
    { id: 3, name: "Pediatrics", icon: "baby", shortDesc: "Child healthcare" },
    { id: 4, name: "Cardiology", icon: "activity", shortDesc: "Heart related treatments" }
  ],

  doctors: [
    {
      id: 1,
      name: "Dr. Demo One",
      specialty: "General Physician",
      qualification: ["MBBS"],
      experience: 10,
      gender: "male",
      fees: 500,
      rating: 4.5,
      totalPatients: 1000,
      languages: ["English", "Hindi"]
    },
    {
      id: 2,
      name: "Dr. Demo Two",
      specialty: "Dermatologist",
      qualification: ["MBBS", "MD"],
      experience: 8,
      gender: "female",
      fees: 700,
      rating: 4.6,
      totalPatients: 800,
      languages: ["English"]
    }
  ]
};
