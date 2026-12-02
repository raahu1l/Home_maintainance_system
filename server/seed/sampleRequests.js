
const sampleRequests = [
    {
        requestId: "MR115",
        customerName: "Kunal",
        contactNumber: "9876543220",
        serviceType: "Electrical",
        description: "Power socket sparking in living room",
        requestDate: new Date("2026-11-15"),
        estimatedCost: 650,
        technician: null,
        status: "Pending"
    },
    {
        requestId: "MR116",
        customerName: "Meera",
        contactNumber: "9876543221",
        serviceType: "Plumbing",
        description: "Install new wash basin",
        requestDate: new Date("2026-11-16"),
        estimatedCost: 1800,
        technician: "Amit",
        status: "Assigned"
    },
    {
        requestId: "MR117",
        customerName: "Arjun",
        contactNumber: "9876543222",
        serviceType: "Carpentry",
        description: "Install wooden shelves in study room",
        requestDate: new Date("2026-11-17"),
        estimatedCost: 2400,
        technician: null,
        status: "Pending"
    },
    {
        requestId: "MR118",
        customerName: "Isha",
        contactNumber: "9876543223",
        serviceType: "Cleaning",
        description: "Remove stains from sofa upholstery",
        requestDate: new Date("2026-11-18"),
        estimatedCost: 1300,
        technician: "Suresh",
        status: "In Progress"
    },
    {
        requestId: "MR119",
        customerName: "Dev",
        contactNumber: "9876543224",
        serviceType: "Painting",
        description: "Repaint kitchen cabinets",
        requestDate: new Date("2026-11-19"),
        estimatedCost: 2800,
        technician: "Ramesh",
        status: "Completed"
    },
    {
        requestId: "MR120",
        customerName: "Asha",
        contactNumber: "9876543225",
        serviceType: "Other",
        description: "Inspect and service water purifier",
        requestDate: new Date("2026-11-20"),
        estimatedCost: 950,
        technician: null,
        status: "Pending"
    },
    {
        requestId: "MR121",
        customerName: "Nikhil",
        contactNumber: "9876543226",
        serviceType: "Electrical",
        description: "Install motion sensor outdoor lights",
        requestDate: new Date("2026-11-21"),
        estimatedCost: 2100,
        technician: "Suresh",
        status: "Assigned"
    },
    {
        requestId: "MR122",
        customerName: "Tara",
        contactNumber: "9876543227",
        serviceType: "Plumbing",
        description: "Repair leaking overhead water tank",
        requestDate: new Date("2026-11-22"),
        estimatedCost: 3200,
        technician: "Amit",
        status: "In Progress"
    },
    {
        requestId: "MR123",
        customerName: "Varun",
        contactNumber: "9876543228",
        serviceType: "Carpentry",
        description: "Replace broken wardrobe handle",
        requestDate: new Date("2026-11-23"),
        estimatedCost: 450,
        technician: "Ramesh",
        status: "Cancelled"
    },
    {
        requestId: "MR124",
        customerName: "Diya",
        contactNumber: "9876543229",
        serviceType: "Cleaning",
        description: "Clean and sanitize bathroom tiles",
        requestDate: new Date("2026-11-24"),
        estimatedCost: 1100,
        technician: "Priya",
        status: "Completed"
    }
];

console.log("New sample array length:", sampleRequests.length);

module.exports = sampleRequests;
