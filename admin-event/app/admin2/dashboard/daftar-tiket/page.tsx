"use client";
import { useState } from "react";
import Sidebar2 from "../../../../components/Sidebar2";
import { Search, RefreshCw, Download, Edit, Trash2, Copy } from "lucide-react";

// Data tiket yang disesuaikan dengan desain baru
const ticketData = [
  {
    kode: "PRTX-0679",
    customer: {
      nama: "Adi",
      email: "adi@gmail.com",
      telp: "087673546",
    },
    tipe: "Early Bird",
    jumlah: 2,
    total: 300000,
    status: "Menunggu",
    tanggal: "6/7/2025, 11.30.53",
  },
  {
    kode: "PRTX-0753",
    customer: {
      nama: "Ahmad Rizki",
      email: "ahmad@email.com",
      telp: "081234567890",
    },
    tipe: "Presale 1",
    jumlah: 2,
    total: 300000,
    status: "Lunas",
    tanggal: "6/7/2025, 11.12.53",
  },
  {
    kode: "PRTX-0072",
    customer: {
      nama: "Siti Nurhaliza",
      email: "siti@email.com",
      telp: "081234567891",
    },
    tipe: "Presale 2",
    jumlah: 1,
    total: 100000,
    status: "Lunas",
    tanggal: "6/7/2025, 11.12.53",
  },
  {
    kode: "PRTX-0803",
    customer: {
      nama: "Budi Santoso",
      email: "budi@email.com",
      telp: "081234567892",
    },
    tipe: "Presale 3",
    jumlah: 1,
    total: 200000,
    status: "Menunggu",
    tanggal: "6/7/2025, 11.12.53",
  },
  // 8 data tiket baru
  {
    kode: "PRTX-0421",
    customer: {
      nama: "Dewi Lestari",
      email: "dewi@gmail.com",
      telp: "081234567893",
    },
    tipe: "Early Bird",
    jumlah: 3,
    total: 450000,
    status: "Lunas",
    tanggal: "7/7/2025, 09.15.22",
  },
  {
    kode: "PRTX-0198",
    customer: {
      nama: "Rudi Hartono",
      email: "rudi@gmail.com",
      telp: "081234567894",
    },
    tipe: "Presale 1",
    jumlah: 1,
    total: 150000,
    status: "Menunggu",
    tanggal: "7/7/2025, 10.22.45",
  },
  {
    kode: "PRTX-0537",
    customer: {
      nama: "Maya Sari",
      email: "maya@gmail.com",
      telp: "081234567895",
    },
    tipe: "Presale 2",
    jumlah: 2,
    total: 200000,
    status: "Lunas",
    tanggal: "7/7/2025, 13.05.17",
  },
  {
    kode: "PRTX-0862",
    customer: {
      nama: "Dian Sastro",
      email: "dian@gmail.com",
      telp: "081234567896",
    },
    tipe: "Presale 3",
    jumlah: 4,
    total: 800000,
    status: "Lunas",
    tanggal: "7/7/2025, 14.30.42",
  },
  {
    kode: "PRTX-0315",
    customer: {
      nama: "Joko Widodo",
      email: "joko@gmail.com",
      telp: "081234567897",
    },
    tipe: "Early Bird",
    jumlah: 2,
    total: 300000,
    status: "Menunggu",
    tanggal: "8/7/2025, 08.45.33",
  },
  {
    kode: "PRTX-0649",
    customer: {
      nama: "Anita Wijaya",
      email: "anita@gmail.com",
      telp: "081234567898",
    },
    tipe: "Presale 1",
    jumlah: 1,
    total: 150000,
    status: "Lunas",
    tanggal: "8/7/2025, 09.55.21",
  },
  {
    kode: "PRTX-0724",
    customer: {
      nama: "Bambang Suparno",
      email: "bambang@gmail.com",
      telp: "081234567899",
    },
    tipe: "Presale 2",
    jumlah: 3,
    total: 300000,
    status: "Menunggu",
    tanggal: "8/7/2025, 11.20.15",
  },
  {
    kode: "PRTX-0481",
    customer: {
      nama: "Ratna Sari",
      email: "ratna@gmail.com",
      telp: "081234567800",
    },
    tipe: "Presale 3",
    jumlah: 2,
    total: 400000,
    status: "Lunas",
    tanggal: "8/7/2025, 13.10.05",
  },
];

// Fungsi untuk memformat angka menjadi format Rupiah
const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

export default function Page() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 500); // Animasi berputar selama 0.5 detik
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "Lunas":
        return "bg-green-100 text-green-800";
      case "Menunggu":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTipeClass = (tipe: string) => {
    switch (tipe) {
      case "Early Bird":
        return "bg-green-100 text-green-800";
      case "Presale 1":
        return "bg-blue-100 text-blue-800";
      case "Presale 2":
        return "bg-purple-100 text-purple-800";
      case "Presale 3":
        return "bg-indigo-100 text-indigo-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar2 adminName="Panitia" />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Daftar Tiket</h1>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition">
            <Download className="h-5 w-5" />
            <span>Export</span>
          </button>
        </div>

        {/* Filter dan Pencarian - Tidak dalam box */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          {/* Search Bar */}
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari kode tiket, nama, atau email..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"
            />
          </div>

          {/* Filter dan Aksi */}
          <div className="flex items-center gap-4">
            {/* Filter Status */}
            <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900">
              <option>Lunas</option>
              <option>Menunggu</option>
              <option>Semua Status</option>
            </select>

            {/* Filter Tipe */}
            <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900">
              <option>Semua Tipe</option>
              <option>Early Bird</option>
              <option>Presale 1</option>
              <option>Presale 2</option>
              <option>Presale 3</option>
            </select>

            {/* Tombol Refresh */}
            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition text-gray-900"
            >
              <RefreshCw className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            {/* Total Tiket */}
            <div className="px-4 py-2 text-gray-600 font-medium">
              Total: {ticketData.length} tiket
            </div>
          </div>
        </div>

        {/* Kotak untuk Tabel */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-4 font-medium text-gray-500 text-xs">KODE TIKET</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">CUSTOMER</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">TIPE & JUMLAH</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">TOTAL</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">STATUS</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">TANGGAL</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">AKSI</th>
                </tr>
              </thead>
              <tbody>
                {ticketData.map((tiket, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 font-mono text-gray-900 text-sm">
                      <div className="flex items-center gap-2">
                        {tiket.kode}
                        <button onClick={() => navigator.clipboard.writeText(tiket.kode)} className="text-gray-500 hover:text-gray-900">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-gray-900 text-sm">{tiket.customer.nama}</div>
                      <div className="text-sm text-gray-500">{tiket.customer.email}</div>
                      <div className="text-sm text-gray-500">{tiket.customer.telp}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full text-center w-fit ${getTipeClass(tiket.tipe)}`}>
                          {tiket.tipe}
                        </span>
                        <span className="text-sm text-gray-500 mt-1">{tiket.jumlah} tiket</span>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-gray-900 text-sm">{formatRupiah(tiket.total)}</td>
                    <td className="p-4">
                      <span className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusClass(tiket.status)}`}>
                        {tiket.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-500">{tiket.tanggal}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <button className="text-blue-800 hover:text-black transition-colors duration-200">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-black transition-colors duration-200">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}