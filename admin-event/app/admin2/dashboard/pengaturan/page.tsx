"use client";
import Sidebar2 from "../../../../components/Sidebar2";
import { useState, useRef } from "react";
import { FaSave, FaPlus, FaTrash, FaUpload } from "react-icons/fa";
import { Instagram, Calendar, Clock, MapPin, DollarSign, FileText, Users, AlertTriangle } from "lucide-react";

export default function Page() {
  const [eventSettings, setEventSettings] = useState({
    namaEvent: "A Fest 2024",
    tanggalEvent: "",
    waktuEvent: "18.00",
    venue: "Gelora Bung Karno, Jakarta",
    deskripsiEvent: "A Fest 2024 adalah festival musik terbesar tahun ini yang menampilkan berbagai artis papan atas. Nikmati pengalaman konser yang tak terlupakan dengan suasana yang meriah dan sistem audio visual terbaik.",
    hargaMulaiDari: "50000",
    medsosList: "https://instagram.com/afest2024",
    lineupArtis: [
      { nama: "Artis 1", foto: "https://via.placeholder.com/150", instagram: "https://instagram.com/artis1" },
      { nama: "Artis 2", foto: "https://via.placeholder.com/150", instagram: "https://instagram.com/artis2" },
      { nama: "Artis 3", foto: "https://via.placeholder.com/150", instagram: "https://instagram.com/artis3" },
    ],
    syaratKetentuan: "1. Tiket yang sudah dibeli tidak dapat dikembalikan\n2. Pembeli wajib membawa identitas diri\n3. Dilarang membawa senjata tajam dan minuman keras"
  });

  // Tambahkan state untuk menyimpan file gambar
  const [artistImages, setArtistImages] = useState<File[]>([]);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEventSettings({
      ...eventSettings,
      [name]: value,
    });
  };

  const handleArtisChange = (index: number, field: string, value: string) => {
    const updatedLineup = [...eventSettings.lineupArtis];
    updatedLineup[index] = { ...updatedLineup[index], [field]: value };
    setEventSettings({
      ...eventSettings,
      lineupArtis: updatedLineup
    });
  };

  // Fungsi untuk menangani upload file gambar
  const handleImageUpload = (index: number, file: File) => {
    // Validasi ukuran file (maksimal 3MB)
    if (file.size > 3 * 1024 * 1024) {
      alert("Ukuran file terlalu besar! Maksimal 3MB.");
      return;
    }

    // Simpan file ke state
    const newArtistImages = [...artistImages];
    newArtistImages[index] = file;
    setArtistImages(newArtistImages);

    // Buat URL untuk preview gambar
    const imageUrl = URL.createObjectURL(file);
    handleArtisChange(index, 'foto', imageUrl);
  };

  const addArtis = () => {
    setEventSettings({
      ...eventSettings,
      lineupArtis: [
        ...eventSettings.lineupArtis,
        { nama: "", foto: "", instagram: "" }
      ]
    });
  };

  const removeArtis = (index: number) => {
    const updatedLineup = [...eventSettings.lineupArtis];
    updatedLineup.splice(index, 1);
    setEventSettings({
      ...eventSettings,
      lineupArtis: updatedLineup
    });

    // Hapus juga file gambar jika ada
    const updatedImages = [...artistImages];
    updatedImages.splice(index, 1);
    setArtistImages(updatedImages);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Di sini Anda bisa mengirim data form dan file gambar ke server
    // Contoh: buat FormData dan tambahkan file gambar
    const formData = new FormData();
    formData.append('eventSettings', JSON.stringify(eventSettings));
    
    // Tambahkan file gambar ke FormData
    artistImages.forEach((file, index) => {
      if (file) {
        formData.append(`artistImage_${index}`, file);
      }
    });

    // Kirim formData ke server (implementasi sesuai kebutuhan)
    console.log('Form data ready to submit:', formData);
    alert("Pengaturan event berhasil disimpan!");
  };

  return (
    <div className="flex min-h-screen font-sans bg-gray-100">
      <Sidebar2 adminName="Admin Tiket" />
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6">
              <h1 className="text-2xl font-bold text-white">Pengaturan Event</h1>
              <p className="text-blue-100 mt-1">Konfigurasi detail event Anda</p>
            </div>
            
            <form className="p-6" onSubmit={handleSubmit}>
              {/* Informasi Dasar */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4 text-black flex items-center">
                  <FileText className="mr-2 h-5 w-5 text-blue-600" />
                  Informasi Dasar
                </h2>
                <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block font-medium text-black">Nama Event</label>
                      <input
                        type="text"
                        name="namaEvent"
                        className="w-full h-12 border border-gray-300 rounded-lg px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none text-black"
                        value={eventSettings.namaEvent}
                        onChange={handleChange}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block font-medium text-black">Tanggal Event</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <Calendar className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="date"
                          name="tanggalEvent"
                          className="w-full h-12 border border-gray-300 rounded-lg pl-10 px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none text-black"
                          value={eventSettings.tanggalEvent}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block font-medium text-black">Waktu Event</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-non">
                          <Clock className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="time"
                          name="waktuEvent"
                          className="w-full h-12 border border-gray-300 rounded-lg pl-10 px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none text-black"
                          value={eventSettings.waktuEvent}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block font-medium text-gray-700">Venue</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <MapPin className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          name="venue"
                          className="w-full h-12 border border-gray-300 rounded-lg pl-10 px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none text-black"
                          value={eventSettings.venue}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block font-medium text-gray-700">Harga Mulai Dari</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <DollarSign className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="number"
                          name="hargaMulaiDari"
                          className="w-full h-12 border border-gray-300 rounded-lg pl-10 px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none text-black"
                          value={eventSettings.hargaMulaiDari}
                          onChange={handleChange}
                          min="1"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block font-medium text-gray-700">Media Sosial Event</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <Instagram className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          name="medsosList"
                          className="w-full h-12 border border-gray-300 rounded-lg pl-10 px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none text-black"
                          value={eventSettings.medsosList}
                          onChange={handleChange}
                          placeholder="Link Instagram/Twitter/Facebook event"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-2">
                    <label className="block font-medium text-gray-700">Deskripsi Event</label>
                    <textarea
                      name="deskripsiEvent"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none h-32 text-black"
                      value={eventSettings.deskripsiEvent}
                      onChange={handleChange}
                      placeholder="Masukkan deskripsi event"
                    />
                  </div>
                </div>
              </div>
              
              {/* Line Up Artis */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                    <Users className="mr-2 h-5 w-5 text-blue-600" />
                    Line Up Artis
                  </h2>
                  <button 
                    type="button" 
                    onClick={addArtis}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
                  >
                    <FaPlus size={14} /> Tambah Artis
                  </button>
                </div>
                
                <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                  {eventSettings.lineupArtis.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      Belum ada artis yang ditambahkan
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {eventSettings.lineupArtis.map((artis, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-5 border border-gray-200 hover:shadow-md transition-shadow relative group">
                          <button 
                            type="button"
                            onClick={() => removeArtis(index)}
                            className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <FaTrash size={14} />
                          </button>
                          
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <label className="block font-medium text-gray-700">Nama Artis</label>
                              <input
                                type="text"
                                className="w-full h-10 border border-gray-300 rounded-lg px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                value={artis.nama}
                                onChange={(e) => handleArtisChange(index, 'nama', e.target.value)}
                                placeholder="Nama artis"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <label className="block font-medium text-gray-700">URL Foto</label>
                              <input
                                type="text"
                                className="w-full h-10 border border-gray-300 rounded-lg px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                value={artis.foto}
                                onChange={(e) => handleArtisChange(index, 'foto', e.target.value)}
                                placeholder="https://example.com/foto.jpg"
                              />
                            </div>
                            
                            <div className="space-y-2"> 
                              <label className="block font-medium text-black">Foto Artis (Maks. 3MB)</label> 
                              <div className="flex items-center"> 
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  className="hidden" 
                                  ref={(el) => {
                                    // Pastikan index valid sebelum menetapkan ref
                                    if (index >= 0 && index < fileInputRefs.current.length) {
                                      fileInputRefs.current[index] = el;
                                    }
                                  }}
                                  onChange={(e) => { 
                                    if (e.target.files && e.target.files[0]) { 
                                      handleImageUpload(index, e.target.files[0]); 
                                    } 
                                  }} 
                                /> 
                                <button 
                                  type="button" 
                                  onClick={() => {
                                    // Pastikan ref ada sebelum mengklik
                                    const inputEl = fileInputRefs.current[index];
                                    if (inputEl) inputEl.click();
                                  }} 
                                  className="w-full h-10 border border-gray-300 rounded-lg px-4 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 text-black" 
                                > 
                                  <FaUpload className="h-4 w-4 text-gray-600" /> 
                                  {eventSettings.lineupArtis[index].foto ? 'Ganti Foto' : 'Upload Foto'} 
                                </button> 
                              </div>
                              {artis.foto && (
                                <div className="mt-2 rounded-lg overflow-hidden border border-gray-200">
                                  <img 
                                    src={artis.foto} 
                                    alt={artis.nama || 'Preview'} 
                                    className="w-full h-32 object-cover"
                                    onError={(e) => (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=Error'}
                                  />
                                </div>
                              )}
                            </div>
                            {artis.foto && (
                              <div className="mt-2 rounded-lg overflow-hidden border border-gray-200">
                                <img 
                                  src={artis.foto} 
                                  alt={artis.nama || 'Preview'} 
                                  className="w-full h-32 object-cover"
                                  onError={(e) => (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=Error'}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Syarat & Ketentuan */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
                  <AlertTriangle className="mr-2 h-5 w-5 text-blue-600" />
                  Syarat & Ketentuan
                </h2>
                <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                  <div className="space-y-2">
                    <textarea
                      name="syaratKetentuan"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none h-32 text-black"
                      value={eventSettings.syaratKetentuan}
                      onChange={handleChange}
                      placeholder="Masukkan syarat dan ketentuan event"
                    />
                    <p className="text-sm text-gray-500">Pisahkan setiap poin dengan baris baru</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-8">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium px-8 py-3 rounded-lg shadow-md transition-all flex items-center gap-2 hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  <FaSave className="h-4 w-4" /> Simpan Pengaturan
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}