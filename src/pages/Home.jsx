import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import ServiceCard from "../components/ServiceCard";
import { featuresData, servicesData } from "../data/hospitalData";
import { hospitalService } from "../services/api";

export default function Home() {
  const [users, setUsers] = useState(Array());
  const [articles, setArticles] = useState(Array());
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const limit = 6;

  const handleAction = (message) => {
    alert(message);
  };

  useEffect(() => {
    const fetchHospitalData = async () => {
      setLoading(true);
      try {
        const skip = (page - 1) * limit;
        const [usersRes, articlesRes] = await Promise.all([
          hospitalService.getUsers(limit, skip),
          hospitalService.getHealthArticles(),
        ]);
        setUsers(usersRes.data.users || Array());
        setTotal(usersRes.data.total || 0);
        setArticles(articlesRes.data.posts || Array());
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    fetchHospitalData();
  }, [page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <Hero
        headline="Kesehatan Anda Prioritas Kami"
        subheadline="Pelayanan medis terbaik dengan fasilitas lengkap dan dokter terpercaya."
        ctaText="Konsultasi Sekarang"
        onConsult={() => handleAction("Menghubungkan ke layanan konsultasi...")}
      />

      {/* Direktori Pasien & Tenaga Medis + Pagination */}
      <section id="direktori" className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Direktori Pasien & Tenaga Medis
          </h2>
          <p className="text-gray-600 mt-2">
            Data terintegrasi sistem rumah sakit. Klik detail untuk melihat
            rekam medis dan jadwal perawatan.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Memuat data dari server...
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {users.map((person) => (
                <div
                  key={person.id}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between hover:shadow-md transition"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={person.image}
                        alt={person.firstName}
                        className="w-14 h-14 rounded-full bg-gray-100 object-cover"
                      />
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {person.firstName} {person.lastName}
                        </h3>
                        <span
                          className={`inline-block text-xs px-2.5 py-0.5 rounded-full font-medium mt-1 ${
                            person.role === "admin"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {person.role === "admin"
                            ? "Dokter / Staf"
                            : "Pasien Terdaftar"}
                        </span>
                      </div>
                    </div>

                    <div className="text-sm text-gray-600 space-y-1 mb-5">
                      <p>
                        Usia:{" "}
                        <span className="font-medium">{person.age} Tahun</span>
                      </p>
                      <p>
                        Gol. Darah:{" "}
                        <span className="font-medium">{person.bloodGroup}</span>
                      </p>
                      <p className="truncate">
                        Email:{" "}
                        <span className="font-medium">{person.email}</span>
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/user/${person.id}`}
                    className="block text-center w-full bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white font-semibold py-2 rounded-lg transition text-sm"
                  >
                    Lihat Detail & Rekam Medis
                  </Link>
                </div>
              ))}
            </div>

            {/* Kontrol Pagination */}
            <div className="flex justify-center items-center gap-4 mt-10">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40"
              >
                Sebelumnya
              </button>
              <span className="text-sm font-medium text-gray-700">
                Halaman {page} dari {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40"
              >
                Berikutnya
              </button>
            </div>
          </>
        )}
      </section>

      {/* Kenapa Memilih Kami */}
      <section className="max-w-6xl mx-auto px-6 py-12 border-t border-gray-200">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Kenapa Memilih Kami?
          </h2>
          <p className="text-gray-600 mt-2">
            Kami memberikan perawatan terbaik untuk anda dan keluarga tercinta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuresData.map((item) => (
            <FeatureCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>

      {/* Layanan Unggulan */}
      <section id="layanan" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-12">
          Layanan Unggulan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              badge={service.badge}
              title={service.title}
              description={service.description}
              image={service.image}
              onSelectService={(title) =>
                handleAction(`Anda memilih informasi layanan: ${title}`)
              }
            />
          ))}
        </div>
      </section>

      {/* Artikel & Edukasi Kesehatan */}
      <section className="max-w-6xl mx-auto px-6 py-12 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Artikel & Edukasi Kesehatan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((post) => (
            <div
              key={post.id}
              className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
            >
              <h3 className="font-bold text-gray-800 mb-2 line-clamp-1">
                {post.title}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-3">{post.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
