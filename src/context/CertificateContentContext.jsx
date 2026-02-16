import { createContext, useContext, useState } from "react";

const CertificateContentContext = createContext(null);

export function CertificateContentProvider({ children }) {
  const [certificateData, setCertificateData] = useState({
    badge: "Pengakuan Resmi Nasional",
    title: "Alhamdulillah, Khadijah Islamic Preschool Terakreditasi A",
    description:
      "Khadijah Islamic Preschool telah memperoleh predikat Akreditasi A berdasarkan keputusan Ketua Badan Akreditasi Nasional Pendidikan Anak Usia Dini, Pendidikan Dasar, dan Pendidikan Menengah.",
    number: "Nomor: 402/BAN-PDM/SK/2025",
    image:
      "https://images.unsplash.com/photo-1581091012184-5c2f7c8d5f98",
  });

  const updateCertificate = (field, value) => {
    setCertificateData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <CertificateContentContext.Provider
      value={{ certificateData, updateCertificate }}
    >
      {children}
    </CertificateContentContext.Provider>
  );
}

export const useCertificateContent = () => {
  const context = useContext(CertificateContentContext);
  if (!context) {
    throw new Error(
      "useCertificateContent must be used inside CertificateContentProvider"
    );
  }
  return context;
};
