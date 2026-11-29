import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { hospitalService } from "../services/api";

export default function UserDetail() {
  const { id } = useParams();
  const [userDetail, setUserDetail] = useState(null);
  const [records, setRecords] = useState(Array());
  const [loading, setLoading] = useState(true);

  const medicalActions = [
    "Pemeriksaan Tekanan Darah & Tanda Vital",
    "Pengambilan Sampel Darah (Cek Laboratorium Lengkap)",
    "Konsultasi Dokter Spesialis Penyakit Dalam",
    "Pemeriksaan Rontgen Thorax & Radiologi",
    "Pemberian Resep Obat & Edukasi Farmasi",
    "Fisioterapi & Evaluasi Pemulihan Pasien",
    "Pemeriksaan Elektrokardiogram (EKG)",
    "Kontrol Rutin & Evaluasi Hasil Lab",
    "Pemberian Terapi Cairan & Vitamin",
    "Observasi Rawat Jalan & Jadwal Kontrol Ulang",
  ];

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const [userRes, todosRes] = await Promise.all([
          hospitalService.getUserDetail(id),
          hospitalService.getMedicalRecords(id),
        ]);
        setUserDetail(userRes.data);
        setRecords(todosRes.data.todos || Array());
      } catch (error) {
        console.error("Gagal memuat detail user:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading)
    return (
      <div className="text-center py-16 text-gray-500">
        Memuat informasi medis...
      </div>
    );
  if (!userDetail)
    return (
      <div className="text-center py-16 text-red-500">
        Data tidak ditemukan.
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link
        to="/"
        className="inline-block mb-6 text-sm font-semibold text-blue-600 hover:underline"
      >
        &larr; Kembali ke Beranda
      </Link>

      {/* Kartu Profil Pasien/Staf */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200 mb-8 flex flex-col sm:flex-row items-center gap-6">
        <img
          src={userDetail.image}
          alt={userDetail.firstName}
          className="w-24 h-24 rounded-full bg-gray-100 object-cover border-2 border-blue-100"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-2xl font-bold text-gray-800">
            {userDetail.firstName} {userDetail.lastName}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {userDetail.email} • {userDetail.phone}
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4 text-xs font-medium">
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
              Usia: {userDetail.age} Tahun
            </span>
            <span className="bg-red-50 text-red-700 px-3 py-1 rounded-full">
              Gol. Darah: {userDetail.bloodGroup}
            </span>
            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
              TB/BB: {userDetail.height} cm / {userDetail.weight} kg
            </span>
          </div>
        </div>
      </div>

      {/* Daftar Rekam Medis / Tugas Perawatan */}
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Riwayat Tindakan & Jadwal Perawatan
      </h2>
      <div className="space-y-3">
        {records.length === 0 ? (
          <p className="text-gray-500 text-sm bg-white p-6 rounded-xl border border-gray-200">
            Belum ada catatan tindakan medis untuk pengguna ini.
          </p>
        ) : (
          records.map((item, index) => {
            const medicalTitle =
              medicalActions[(item.id + index) % medicalActions.length];

            return (
              <div
                key={item.id}
                className="bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-gray-800 text-sm font-semibold block">
                    {medicalTitle}
                  </span>
                  <span className="text-xs text-gray-400">
                    Kode Tindakan: #MED-{item.id}
                  </span>
                </div>
                <span
                  className={`shrink-0 text-xs px-3 py-1 rounded-full font-semibold ${
                    item.completed
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {item.completed ? "Selesai" : "Dalam Proses"}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
