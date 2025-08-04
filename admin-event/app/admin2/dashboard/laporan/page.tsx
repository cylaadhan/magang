"use client";
import Sidebar2 from "../../../../components/Sidebar2";
import { Line } from "react-chartjs-2";
import { RefreshCw, FileText, Ticket, DollarSign, TrendingUp, FileCheck, BarChart2, Clock } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Mengubah label menjadi mingguan selama 2 bulan
const labels = [
  "Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4", // Bulan 1
  "Minggu 5", "Minggu 6", "Minggu 7", "Minggu 8"  // Bulan 2
];

// Data tiket dengan pola penjualan early bird di bulan pertama, presale 1 di bulan kedua, dan presale 3 di 2 minggu terakhir
const dataTiket = {
  labels,
  datasets: [
    {
      label: "Early Bird",
      data: [25, 30, 35, 40, 0, 0, 0, 0], // Hanya di bulan pertama (4 minggu pertama)
      borderColor: "rgba(59, 130, 246, 1)",
      backgroundColor: "rgba(59, 130, 246, 0.5)",
      tension: 0.3,
      pointRadius: 3,
    },
    {
      label: "Presale 1",
      data: [0, 0, 0, 0, 45, 50, 0, 0], // Di bulan kedua (minggu 5-6)
      borderColor: "rgba(168, 85, 247, 1)",
      backgroundColor: "rgba(168, 85, 247, 0.5)",
      tension: 0.3,
      pointRadius: 3,
    },
    {
      label: "Presale 3",
      data: [0, 0, 0, 0, 0, 0, 55, 60], // Di 2 minggu terakhir bulan kedua (minggu 7-8)
      borderColor: "rgba(249, 115, 22, 1)",
      backgroundColor: "rgba(249, 115, 22, 0.5)",
      tension: 0.3,
      pointRadius: 3,
    },
  ],
};

// Data pendapatan dengan pola yang sama
const dataPendapatan = {
  labels,
  datasets: [
    {
      label: "Pendapatan Mingguan",
      data: [
        1500000, 1800000, 2100000, 2400000, // Early Bird (bulan pertama)
        2700000, 3000000, // Presale 1 (minggu 5-6)
        3300000, 3600000  // Presale 3 (minggu 7-8)
      ],
      borderColor: "rgba(34, 197, 94, 1)",
      backgroundColor: "rgba(34, 197, 94, 0.5)",
      tension: 0.3,
      pointRadius: 3,
      fill: true,
    },
  ],
};

// Data penukaran tiket mingguan
const dataTukar = {
  labels,
  datasets: [
    {
      label: "Tiket Ditukarkan",
      data: [5, 8, 12, 15, 18, 22, 25, 30],
      borderColor: "rgba(249, 115, 22, 1)",
      backgroundColor: "rgba(249, 115, 22, 0.5)",
      tension: 0.3,
      pointRadius: 3,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: { display: true, position: "top" as const },
    title: { display: false },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: { color: "#666", font: { size: 12 } },
      grid: { color: "#eee" },
    },
    x: {
      ticks: { color: "#666", font: { size: 12 } },
      grid: { color: "#eee" },
    },
  },
};

const ticketStatusData = [
  { status: "Lunas", count: 9, amount: 1050000, color: "bg-green-500" },
  { status: "Menunggu", count: 3, amount: 500000, color: "bg-yellow-500" },
];

const ticketTypeData = [
  { type: "Early Bird", count: 6, amount: 600000, color: "bg-blue-500" },
  { type: "Presale 1", count: 6, amount: 900000, color: "bg-blue-400" },
  { type: "Presale 2", count: 1, amount: 200000, color: "bg-purple-400" },
];

export default function Page() {
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar2 adminName="Panitia" />
      <main className="flex-1 p-8">
        {/* Header dan Filter */}
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Laporan</h1>
            <p className="text-gray-500">Ringkasan data penjualan tiket</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors">
              <RefreshCw className="h-4 w-4" /> Refresh
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors">
              <FileText className="h-4 w-4" /> Export Excel
            </button>
          </div>
        </div>
        {/* Filter Rentang Tanggal, Status, Tipe */}
        <div className="bg-white rounded-xl shadow p-6 mb-6 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-medium">Rentang Tanggal:</span>
            <input type="date" className="border rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue="2025-06-21" />
            <span className="text-gray-700 font-medium">sampai</span>
            <input type="date" className="border rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue="2025-07-21" />
          </div>
          <select className="border rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Semua Status</option>
            <option>Lunas</option>
            <option>Belum Lunas</option>
          </select>
          <select className="border rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Semua Tipe</option>
            <option>Early Bird</option>
            <option>Presale 1</option>
          </select>
        </div>
        {/* Card Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-gray-500">Total Tiket</p>
              <p className="text-4xl font-bold text-gray-900">13</p>
              <p className="text-sm text-gray-400">8 transaksi</p>
            </div>
            <div className="bg-blue-500 text-white p-4 rounded-lg">
              <Ticket className="h-7 w-7" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-gray-500">Total Revenue</p>
              <p className="text-4xl font-bold text-gray-900">Rp 1.700.000</p>
              <p className="text-sm text-gray-400">8 customer</p>
            </div>
            <div className="bg-green-500 text-white p-4 rounded-lg">
              <DollarSign className="h-7 w-7" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-gray-500">Rata-rata Harga</p>
              <p className="text-4xl font-bold text-gray-900">Rp 137.500</p>
            </div>
            <div className="bg-purple-400 text-white p-4 rounded-lg">
              <TrendingUp className="h-7 w-7" />
            </div>
          </div>
        </div>
        {/* Breakdown Tipe Tiket & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Breakdown Tipe Tiket */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-gray-800">Breakdown Tipe Tiket</h2>
              <BarChart2 className="text-gray-400 h-5 w-5" />
            </div>
            <div className="space-y-4">
              {ticketTypeData.map((item) => (
                <div key={item.type} className="flex items-center justify-between">
                  <span className="text-gray-600">{item.type}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2.5">
                      <div
                        className={`${item.color} h-2.5 rounded-full`}
                        style={{ width: `${(item.count / 13) * 100}%` }}
                      ></div>
                    </div>
                    <span className="font-medium text-gray-800 w-4 text-right">{item.count}</span>
                    <span className="text-gray-500 text-sm w-24 text-right">(Rp {item.amount.toLocaleString()})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Breakdown Status */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-gray-800">Breakdown Status</h2>
              <Clock className="text-gray-400 h-5 w-5" />
            </div>
            <div className="space-y-4">
              {ticketStatusData.map((item) => (
                <div key={item.status} className="flex items-center justify-between">
                  <span className="text-gray-600">{item.status}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2.5">
                      <div
                        className={`${item.color} h-2.5 rounded-full`}
                        style={{ width: `${(item.count / 13) * 100}%` }}
                      ></div>
                    </div>
                    <span className="font-medium text-gray-800 w-4 text-right">{item.count}</span>
                    <span className="text-gray-500 text-sm w-24 text-right">(Rp {item.amount.toLocaleString()})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Grafik */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Estimasi Tiket Terjual */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-gray-800">Penjualan Tiket Mingguan</h2>
              <Ticket className="text-gray-400 h-5 w-5" />
            </div>
            <Line data={dataTiket} options={options} height={220} />
            <div className="mt-4 text-gray-800">Total: <span className="text-blue-600 font-bold">340 Tiket</span></div>
          </div>
          {/* Estimasi Pendapatan */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-gray-800">Pendapatan Mingguan</h2>
              <DollarSign className="text-gray-400 h-5 w-5" />
            </div>
            <Line data={dataPendapatan} options={options} height={220} />
            <div className="mt-4 text-gray-800">Total: <span className="text-green-600 font-bold">Rp 20.400.000</span></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Jumlah Tiket Ditukarkan */}
          <div className="bg-white rounded-xl shadow p-6 md:col-span-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-gray-800">Tiket Ditukarkan per Minggu</h2>
              <FileCheck className="text-gray-400 h-5 w-5" />
            </div>
            <Line data={dataTukar} options={options} height={180} />
            <div className="mt-4 text-gray-800">Total: <span className="text-orange-600 font-bold">135 Tiket</span></div>
          </div>
        </div>
      </main>
    </div>
  );
}