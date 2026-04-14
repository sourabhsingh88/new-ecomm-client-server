import { useEffect, useState } from "react";
import { adminApi } from "../../lib/api";

export default function AdminBanners() {
  const [banners, setBanners] = useState([]);
  const [file, setFile] = useState(null);

  const api = adminApi();

  const fetchBanners = async () => {
    const res = await api.get("/admin/banners");
    setBanners(res.data);
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleUpload = async () => {
    if (!file) return;

    // ⚠️ TEMP (still not persistent)
    const imageUrl = URL.createObjectURL(file);

    await api.post("/admin/banners", { imageUrl });

    fetchBanners();
  };

  const handleDelete = async (id) => {
    await api.delete(`/admin/banners/${id}`);
    fetchBanners();
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Banner Management</h1>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload} className="ml-2 px-4 py-2 bg-blue-500 text-white">
        Upload
      </button>

      <div className="grid grid-cols-3 gap-4 mt-6">
        {banners.map(b => (
          <div key={b.id} className="relative">
            <img src={b.imageUrl} className="w-full h-40 object-cover rounded" />
            <button
              onClick={() => handleDelete(b.id)}
              className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}