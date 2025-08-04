"use client";
import { useState } from "react";
import Sidebar from "../../../../components/Sidebar";
import { FaSave } from "react-icons/fa";

export default function PengaturanPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi password
    if (newPassword !== confirmPassword) {
      setMessage({ text: "Password baru dan konfirmasi password tidak cocok", type: "error" });
      return;
    }
    
    if (newPassword.length < 6) {
      setMessage({ text: "Password baru minimal 6 karakter", type: "error" });
      return;
    }
    
    // Di sini Anda bisa menambahkan logika untuk menyimpan password baru ke database
    // Contoh simulasi berhasil:
    setMessage({ text: "Password berhasil diubah", type: "success" });
    
    // Reset form
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar adminName="Pemilik Event" />
      <main className="flex-1 p-8 bg-gray-50">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Pengaturan</h1>
        
        <div className="bg-white rounded-xl shadow p-6 max-w-2xl">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Ubah Password</h2>
          
          {message.text && (
            <div className={`p-3 rounded mb-4 ${message.type === "error" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
              {message.text}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4 text-black">
              <label className="block text-gray-700 font-medium mb-2" htmlFor="currentPassword">
                Password Saat Ini
              </label>
              <input
                type="text"
                id="currentPassword"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div className="mb-4 text-black">
              <label className="block text-gray-700 font-medium mb-2" htmlFor="newPassword">
                Password Baru
              </label>
              <input
                type="text"
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-sm text-gray-500 mt-1">Password minimal 6 karakter</p>
            </div>
            
            <div className="mb-6 text-black">
              <label className="block text-gray-700 font-medium mb-2" htmlFor="confirmPassword">
                Konfirmasi Password Baru
              </label>
              <input
                type="text"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md transition duration-200"
              >
                <FaSave />
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}