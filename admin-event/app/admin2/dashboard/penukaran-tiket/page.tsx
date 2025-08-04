"use client";
import { useState } from "react";
import Sidebar2 from "../../../../components/Sidebar2";
import { Search, RefreshCw, Download, QrCode, ScanLine, ChevronLeft, ChevronRight } from "lucide-react";

// Data dummy untuk tabel
const dummyData = [
  {
    noTiket: "EB-0023-1/2-M",
    namaPemesan: "Alex Johnson",
    email: "alex.johnson@example.com",
    jenisTiket: "Early Bird",
    tanggalScan: "08-04-2025 14:52"
  },
  {
    noTiket: "EB-0024-2/2-F",
    namaPemesan: "Sarah Miller",
    email: "sarah.miller@example.com",
    jenisTiket: "Presale 1",
    tanggalScan: "16-03-2025 21:38"
  },
  {
    noTiket: "EB-0025-1/2-M",
    namaPemesan: "Michael Chen",
    email: "michael.chen@example.com",
    jenisTiket: "Presale 2",
    tanggalScan: "23-03-2025 13:12"
  },
  {
    noTiket: "EB-0026-2/2-F",
    namaPemesan: "Jessica Wong",
    email: "jessica.wong@example.com",
    jenisTiket: "Presale 3",
    tanggalScan: "24-03-2025 09:45"
  },
  {
    noTiket: "EB-0027-1/20-M",
    namaPemesan: "David Kim",
    email: "david.kim@example.com",
    jenisTiket: "VIP",
    tanggalScan: "25-03-2025 16:30"
  },
  // 5 data tambahan untuk halaman kedua
  {
    noTiket: "EB-0028-1/3-F",
    namaPemesan: "Emma Wilson",
    email: "emma.wilson@example.com",
    jenisTiket: "Early Bird",
    tanggalScan: "26-03-2025 10:15"
  },
  {
    noTiket: "EB-0029-2/3-M",
    namaPemesan: "James Taylor",
    email: "james.taylor@example.com",
    jenisTiket: "Presale 1",
    tanggalScan: "27-03-2025 11:30"
  },
  {
    noTiket: "EB-0030-3/3-F",
    namaPemesan: "Olivia Brown",
    email: "olivia.brown@example.com",
    jenisTiket: "Presale 2",
    tanggalScan: "28-03-2025 12:45"
  },
  {
    noTiket: "EB-0031-1/4-M",
    namaPemesan: "William Davis",
    email: "william.davis@example.com",
    jenisTiket: "Presale 3",
    tanggalScan: "29-03-2025 13:20"
  },
  {
    noTiket: "EB-0032-2/4-F",
    namaPemesan: "Sophia Martinez",
    email: "sophia.martinez@example.com",
    jenisTiket: "VIP",
    tanggalScan: "30-03-2025 14:10"
  }
];

export default function PenukaranTiketPage() {
  const [searchInput, setSearchInput] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [scannedTickets, setScannedTickets] = useState(dummyData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterType, setFilterType] = useState("Semua Tipe");
  const [searchTableInput, setSearchTableInput] = useState("");
  
  // Pagination settings
  const itemsPerPage = 5;
  
  const handleSearch = () => {
    // Simulasi pencarian
    if (searchInput.trim()) {
      setSearchResult({
        nama: "Alex Johnson",
        email: "alex.johnson@example.com",
        jenisTiket: "Early Bird",
        harga: "Rp53.000"
      });
    } else {
      setSearchResult(null);
    }
  };

  const handleScan = () => {
    // Simulasi scan
    if (searchResult) {
      // Tambahkan tiket ke daftar yang sudah di-scan
      const newScannedTicket = {
        noTiket: `EB-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1 + Math.random() * 2)}/2-${Math.random() > 0.5 ? 'M' : 'F'}`,
        namaPemesan: searchResult.nama,
        email: searchResult.email,
        jenisTiket: searchResult.jenisTiket,
        tanggalScan: new Date().toLocaleString('id-ID', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }).replace(',', '')
      };
      
      setScannedTickets([newScannedTicket, ...scannedTickets]);
      setSearchInput("");
      setSearchResult(null);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 500);
  };

  // Fungsi untuk mendapatkan kelas warna berdasarkan tipe tiket
  const getTipeClass = (tipe: string): string => {
    switch (tipe) {
      case "Early Bird":
        return "bg-green-100 text-green-800";
      case "Presale 1":
        return "bg-blue-100 text-blue-800";
      case "Presale 2":
        return "bg-purple-100 text-purple-800";
      case "Presale 3":
        return "bg-indigo-100 text-indigo-800";
      case "VIP":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  
  // Filter dan pagination
  const filteredTickets = scannedTickets.filter(ticket => {
    const matchesType = filterType === "Semua Tipe" || ticket.jenisTiket === filterType;
    const matchesSearch = searchTableInput === "" || 
      ticket.noTiket.toLowerCase().includes(searchTableInput.toLowerCase()) ||
      ticket.namaPemesan.toLowerCase().includes(searchTableInput.toLowerCase()) ||
      ticket.email.toLowerCase().includes(searchTableInput.toLowerCase());
    
    return matchesType && matchesSearch;
  });
  
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTickets = filteredTickets.slice(startIndex, startIndex + itemsPerPage);
  
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar2 adminName="Admin Tiket" />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Penukaran Tiket dan Gelang</h1>
          </div>
        </div>
        
        {/* Scan Tiket Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Scan Tiket</h2>
          
          <div className="flex flex-col md:flex-row gap-6">
            {/* Input dan Scan Button */}
            <div className="w-full md:w-1/2">
              <div className="relative">
                <input
                  type="text"
                  className="w-full border rounded-lg px-4 py-3 pr-12 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan kode tiket atau scan QR"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
                <button 
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  onClick={handleSearch}
                >
                  <Search className="h-5 w-5" />
                </button>
              </div>
              
              <button 
                className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg shadow transition flex items-center justify-center gap-2"
                onClick={handleSearch}
              >
                <ScanLine className="h-5 w-5" />
                Scan
              </button>
            </div>
            
            {/* Hasil Pencarian */}
            <div className="w-full md:w-1/2 bg-gray-50 rounded-lg p-4">
              <h3 className="font-bold text-gray-800 mb-3">Hasil Pencarian</h3>
              
              {searchResult ? (
                <div className="space-y-2">
                  <div className="flex">
                    <div className="w-28 font-medium text-gray-800">Nama</div>
                    <div className="w-4 text-right text-gray-800">:</div>
                    <div className="flex-1 pl-2 text-gray-800">{searchResult.nama}</div>
                  </div>
                  <div className="flex">
                    <div className="w-28 font-medium text-gray-800">Email</div>
                    <div className="w-4 text-right text-gray-800">:</div>
                    <div className="flex-1 pl-2 text-gray-800">{searchResult.email}</div>
                  </div>
                  <div className="flex">
                    <div className="w-28 font-medium text-gray-800">Jenis Tiket</div>
                    <div className="w-4 text-right text-gray-800">:</div>
                    <div className="flex-1 pl-2 text-gray-800">{searchResult.jenisTiket}</div>
                  </div>
                  <div className="flex">
                    <div className="w-28 font-medium text-gray-800">Harga</div>
                    <div className="w-4 text-right text-gray-800">:</div>
                    <div className="flex-1 pl-2 text-gray-800">{searchResult.harga}</div>
                  </div>
                  
                  <button 
                    className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded shadow transition"
                    onClick={handleScan}
                  >
                    Simpan
                  </button>
                </div>
              ) : (
                <div className="text-gray-500 italic">Belum ada hasil pencarian</div>
              )}
            </div>
          </div>
        </div>
        
        {/* Filter dan Pencarian */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          {/* Search Bar */}
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nomor tiket, nama, atau email..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"
              value={searchTableInput}
              onChange={(e) => setSearchTableInput(e.target.value)}
            />
          </div>

          {/* Filter dan Aksi */}
          <div className="flex items-center gap-4">
            {/* Filter Tipe */}
            <select 
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option>Semua Tipe</option>
              <option>Early Bird</option>
              <option>Presale 1</option>
              <option>Presale 2</option>
              <option>Presale 3</option>
              <option>VIP</option>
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
              Total: {filteredTickets.length} tiket
            </div>
          </div>
        </div>
        
        {/* Tabel Tiket yang Sudah Di-scan */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Daftar Tiket yang Sudah Ditukar</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-4 font-medium text-gray-500 text-xs">NO. TIKET</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">NAMA PEMESAN</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">EMAIL</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">JENIS TIKET</th>
                  <th className="p-4 font-medium text-gray-500 text-xs">TANGGAL SCAN</th>
                </tr>
              </thead>
              <tbody>
                {currentTickets.map((ticket, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 font-mono text-gray-900 text-sm">{ticket.noTiket}</td>
                    <td className="p-4 text-sm text-gray-900">{ticket.namaPemesan}</td>
                    <td className="p-4 text-sm text-gray-500">{ticket.email}</td>
                    <td className="p-4">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full text-center w-fit ${getTipeClass(ticket.jenisTiket)}`}>
                        {ticket.jenisTiket}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-500">{ticket.tanggalScan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="flex justify-between items-center mt-4 text-xs text-gray-600">
            <span>Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredTickets.length)} of {filteredTickets.length} entries</span>
            <div className="flex items-center gap-1">
              <button 
                className={`px-3 py-1 rounded-full border border-gray-300 ${currentPage === 1 ? 'bg-gray-50 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} font-semibold flex items-center`}
                onClick={handlePrevPage}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button 
                  key={page}
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${currentPage === page ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
              
              <button 
                className={`px-3 py-1 rounded-full border border-gray-300 ${currentPage === totalPages ? 'bg-gray-50 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} font-semibold flex items-center`}
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}