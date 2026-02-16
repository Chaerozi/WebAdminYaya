import { useCertificateContent } from "../../context/CertificateContentContext";

export default function CertificateSection() {
  const { certificateData } = useCertificateContent();

  return (
    <section className="py-20 bg-gradient-to-r from-yellow-100 to-yellow-50">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT TEXT */}
        <div>
          <span className="bg-yellow-200 text-yellow-800 px-4 py-2 rounded-full text-sm">
            {certificateData.badge}
          </span>

          <h2 className="text-4xl font-bold mt-6 leading-snug">
            {certificateData.title}
          </h2>

          <p className="text-gray-600 mt-6 leading-relaxed">
            {certificateData.description}
          </p>

          <p className="mt-6 font-medium text-gray-700">
            {certificateData.number}
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <img
            src={certificateData.image}
            alt="Certificate"
            className="w-80 rounded-2xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}
