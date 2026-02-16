import { useCertificateContent } from "../context/CertificateContentContext";

export default function Home() {
  const { certificateData } = useCertificateContent();

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-50 to-white py-20">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center px-6">

        <div>
          <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm">
            {certificateData.badge}
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-6 leading-tight">
            {certificateData.title}
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            {certificateData.description}
          </p>

          <p className="mt-6 text-gray-500 font-medium">
            {certificateData.number}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl">
          <img
            src={certificateData.image}
            alt="Certificate"
            className="rounded-2xl w-full"
          />
        </div>

      </div>
    </div>
  );
}
