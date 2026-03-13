import React, { useState, useEffect } from "react";
import { Layout, InvoiceList, InvoiceDetails } from "@components";
import { useGlobalSearch } from "@hooks";

const invoiceData = [
  {
    invoiceNum: "CJB1-100001",
    date: "October 01, 2024",
    time: "09:30 AM",
    patient: {
      name: "Ramesh",
      age: 70,
      gender: "M",
      address: "Anna Nagar, Chennai, Tamil Nadu 600040",
      phone: "9876543210",
    },
    service: {
      title: "Physiotherapy",
      package: "1 Hour | Daily",
      type: "Clinic Visit",
    },
    description: {
      name: "Physiotherapy - Clinic Visit",
      package: "1 Hour | Daily",
      cost: "550.00",
    },
    referredDoctor: "Dr. Anitha R.",
    paymentMode: "Cash",
  },
  {
    invoiceNum: "CJB1-100002",
    date: "October 02, 2024",
    time: "11:00 AM",
    patient: {
      name: "Mrs. Latha",
      age: 58,
      gender: "F",
      address: "Velachery, Chennai, Tamil Nadu 600042",
      phone: "9123456789",
    },
    service: {
      title: "Elder Care",
      package: "12 Hours | Daily",
      type: "Home Visit",
    },
    description: {
      name: "Elder Care - Home Visit",
      package: "12 Hours | Daily",
      cost: "1200.00",
    },
    referredDoctor: "Dr. Suresh Babu",
    paymentMode: "Card",
  },
  {
    invoiceNum: "CJB1-100003",
    date: "October 03, 2024",
    time: "02:15 PM",
    patient: {
      name: "Mr. Arvind",
      age: 45,
      gender: "M",
      address: "Kodambakkam, Chennai, Tamil Nadu 600024",
      phone: "9345678901",
    },
    service: {
      title: "Nursing Service",
      package: "6 Hours | Weekly",
      type: "Home Visit",
    },
    description: {
      name: "Nursing Service - Home Visit",
      package: "6 Hours | Weekly",
      cost: "990.32",
    },
    referredDoctor: "Dr. P. Ramanujam",
    paymentMode: "UPI",
  },
  {
    invoiceNum: "CJB1-100004",
    date: "October 04, 2024",
    time: "05:00 PM",
    patient: {
      name: "Mrs. Revathi",
      age: 62,
      gender: "F",
      address: "Besant Nagar, Chennai, Tamil Nadu 600090",
      phone: "9888898889",
    },
    service: {
      title: "Post-Surgical Care",
      package: "3 Hours | Daily",
      type: "Home Visit",
    },
    description: {
      name: "Post-Surgical Care - Home Visit",
      package: "3 Hours | Daily",
      cost: "800.00",
    },
    referredDoctor: "Dr. Naveen Kumar",
    paymentMode: "Online Payment",
  },
  {
    invoiceNum: "CJB1-100005",
    date: "October 05, 2024",
    time: "07:45 AM",
    patient: {
      name: "Mr. Kumar",
      age: 50,
      gender: "M",
      address: "Nungambakkam, Chennai, Tamil Nadu 600034",
      phone: "9000001122",
    },
    service: {
      title: "Home Lab Test",
      package: "One Time",
      type: "Home Visit",
    },
    description: {
      name: "Blood Test - Home Visit",
      package: "One Time",
      cost: "450.00",
    },
    referredDoctor: "Dr. Leela Thomas",
    paymentMode: "Cash",
  },
  {
    invoiceNum: "CJB1-100006",
    date: "October 06, 2024",
    time: "06:10 PM",
    patient: {
      name: "Mrs. Anjali",
      age: 34,
      gender: "F",
      address: "Adyar, Chennai, Tamil Nadu 600020",
      phone: "9444400000",
    },
    service: {
      title: "Prenatal Care",
      package: "1 Hour | Weekly",
      type: "Home Visit",
    },
    description: {
      name: "Prenatal Checkup",
      package: "1 Hour | Weekly",
      cost: "700.00",
    },
    referredDoctor: "Dr. Meena K.",
    paymentMode: "Card",
  },
  {
    invoiceNum: "CJB1-100007",
    date: "October 07, 2024",
    time: "10:00 AM",
    patient: {
      name: "Mr. Rajesh",
      age: 55,
      gender: "M",
      address: "Guindy, Chennai, Tamil Nadu 600032",
      phone: "9333300000",
    },
    service: {
      title: "General Checkup",
      package: "One Time",
      type: "Clinic Visit",
    },
    description: {
      name: "General Physician Consultation",
      package: "One Time",
      cost: "350.00",
    },
    referredDoctor: "Dr. Shalini Nair",
    paymentMode: "UPI",
  },
  {
    invoiceNum: "CJB1-100008",
    date: "October 08, 2024",
    time: "08:20 AM",
    patient: {
      name: "Mrs. Vasanthi",
      age: 61,
      gender: "F",
      address: "Thiruvanmiyur, Chennai, Tamil Nadu 600041",
      phone: "9445566778",
    },
    service: {
      title: "Wound Dressing",
      package: "Daily",
      type: "Home Visit",
    },
    description: {
      name: "Wound Dressing - Home Visit",
      package: "Daily",
      cost: "600.00",
    },
    referredDoctor: "Dr. Vishwanathan",
    paymentMode: "Online Payment",
  },
  {
    invoiceNum: "CJB1-100009",
    date: "October 09, 2024",
    time: "03:30 PM",
    patient: {
      name: "Mr. Vinod",
      age: 40,
      gender: "M",
      address: "Perambur, Chennai, Tamil Nadu 600011",
      phone: "9222233333",
    },
    service: {
      title: "IV Fluid Administration",
      package: "2 Hours | As Required",
      type: "Home Visit",
    },
    description: {
      name: "IV Fluid Therapy - Home Visit",
      package: "2 Hours | As Required",
      cost: "750.00",
    },
    referredDoctor: "Dr. Saravanan",
    paymentMode: "Card",
  },
  {
    invoiceNum: "CJB1-100010",
    date: "October 10, 2024",
    time: "04:50 PM",
    patient: {
      name: "Mrs. Deepa",
      age: 48,
      gender: "F",
      address: "Tambaram, Chennai, Tamil Nadu 600045",
      phone: "9555512345",
    },
    service: {
      title: "Diabetic Foot Care",
      package: "Weekly",
      type: "Home Visit",
    },
    description: {
      name: "Foot Care - Diabetic Patient",
      package: "Weekly",
      cost: "880.00",
    },
    referredDoctor: "Dr. Mohan R.",
    paymentMode: "Online Payment",
  },
];


export const InvoicePage = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const filteredInvoices = useGlobalSearch(invoiceData, [
    "patient.name",
    "service.package",
    "service.title",
    "service.type",
    "referredDoctor"
  ]);

  useEffect(() => {
    if (selectedIndex >= filteredInvoices.length) {
      setSelectedIndex(0);
    }
  }, [filteredInvoices, selectedIndex]);

  const selectedInvoice = filteredInvoices[selectedIndex];

  return (
    <Layout>
      <InvoiceList
        invoiceData={filteredInvoices}
        selectedIndex={selectedIndex}
        onSelect={(index) => {
          setSelectedIndex(index);
          setShowPopup(true); // open popup
        }}
      />

      {selectedInvoice && (
        <InvoiceDetails
          isOpen={showPopup}
          data={selectedInvoice}
          onClose={() => setShowPopup(false)}
        />
      )}
    </Layout>
  );
};

