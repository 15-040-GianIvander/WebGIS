import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Map, Plus, LogOut, Search, MapPin, Building2, Edit2, Trash2, X, RefreshCw } from 'lucide-react';

// Fix Icon Leaflet di React
import L from 'leaflet';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
L.Marker.prototype.options.icon = L.icon({ iconUrl, shadowUrl: iconShadow, iconAnchor: [12, 41] });

// Komponen Map Click Listener
function MapInteraction({ setFormData, setIsModalOpen }) {
  useMapEvents({
    click(e) {
      setFormData(prev => ({ 
        ...prev, 
        longitude: e.latlng.lng.toFixed(6), 
        latitude: e.latlng.lat.toFixed(6) 
      }));
      setIsModalOpen(true); // Langsung buka modal pas klik peta
    },
  });
  return null;
}

// Komponen untuk Zoom ke Lokasi dari Sidebar
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, zoom, { duration: 1.5 });
  }, [center, map, zoom]);
  return null;
}

export default function MapView() {
  const { logout } = useAuth();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // State UI & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCenter, setActiveCenter] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const initialForm = { id: null, nama: '', jenis: '', alamat: '', longitude: '', latitude: '' };
  const [formData, setFormData] = useState(initialForm);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/api/fasilitas');
      setData(res.data);
    } catch (err) {
      toast.error('Gagal memuat data dari server.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const savePromise = formData.id 
      ? api.put(`/api/fasilitas/${formData.id}`, formData)
      : api.post('/api/fasilitas', formData);

    toast.promise(savePromise, {
      loading: 'Menyimpan data...',
      success: 'Data fasilitas berhasil disimpan!',
      error: 'Terjadi kesalahan sistem.',
    }).then(() => {
      setIsModalOpen(false);
      setFormData(initialForm);
      loadData(); 
    });
  };

  const handleDelete = async (id) => {
    if(window.confirm("Data yang dihapus tidak dapat dikembalikan. Lanjutkan?")) {
      toast.promise(api.delete(`/api/fasilitas/${id}`), {
        loading: 'Menghapus...',
        success: 'Data terhapus.',
        error: 'Gagal menghapus data.',
      }).then(loadData);
    }
  };

  const handleEdit = (item) => {
    setFormData({ 
      id: item.id, nama: item.nama, jenis: item.jenis, alamat: item.alamat, 
      longitude: item.lon || item.longitude, latitude: item.lat || item.latitude 
    });
    setIsModalOpen(true);
  };

  // Filter Data
  const filteredData = data.filter(item => 
    item.nama.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.jenis.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-96 bg-white border-r border-slate-200 flex flex-col z-20 shadow-xl transition-all">
        {/* Header App */}
        <div className="p-5 bg-blue-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg"><Map className="w-6 h-6" /></div>
            <div>
              <h1 className="font-bold text-lg leading-tight">WebGIS Spatial</h1>
              <p className="text-xs text-blue-200 font-medium">Gian Ivander</p>
            </div>
          </div>
          <button onClick={logout} className="p-2 bg-blue-800 hover:bg-red-500 rounded-lg transition-colors" title="Keluar">
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Actions */}
        <div className="p-5 border-b border-slate-100 space-y-4">
          <button 
            onClick={() => { setFormData(initialForm); setIsModalOpen(true); }}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-bold shadow-md shadow-blue-600/20 transition-all active:scale-[0.98]"
          >
            <Plus className="w-5 h-5" /> Tambah Fasilitas Baru
          </button>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" placeholder="Cari nama atau jenis..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* List Data */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
          {isLoading ? (
            <div className="text-center py-10 text-slate-400 text-sm">Memuat data spasial...</div>
          ) : filteredData.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-sm">Tidak ada data ditemukan.</div>
          ) : (
            filteredData.map((item) => (
              <div 
                key={item.id} 
                onClick={() => setActiveCenter([item.lat || item.latitude, item.lon || item.longitude])}
                className="group p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-400 hover:shadow-md cursor-pointer transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-800 text-sm truncate pr-2">{item.nama}</h3>
                  <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-md uppercase tracking-wider shrink-0">{item.jenis}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-500 mb-3">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <p className="text-xs line-clamp-2">{item.alamat}</p>
                </div>
                
                {/* Action Buttons (muncul saat hover) */}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); handleEdit(item); }} className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-yellow-50 text-yellow-600 hover:bg-yellow-100 rounded-lg text-xs font-bold transition-colors">
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }} className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold transition-colors">
                    <Trash2 className="w-3 h-3" /> Hapus
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* MAP AREA */}
      <main className="flex-1 relative z-10 p-4">
        {/* Kontrol ngambang di atas map */}
        <div className="absolute top-8 right-8 z-[1000]">
          <button onClick={loadData} className="bg-white p-3 rounded-full shadow-lg border border-slate-100 text-slate-600 hover:text-blue-600 hover:rotate-180 transition-all duration-500" title="Refresh Peta">
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        <div className="h-full w-full rounded-2xl shadow-inner border border-slate-200 overflow-hidden relative">
          <MapContainer center={[-5.362, 105.311]} zoom={14} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
            <MapInteraction setFormData={setFormData} setIsModalOpen={setIsModalOpen} />
            <ChangeView center={activeCenter} zoom={16} />
            
            {filteredData.map((item) => (
              <Marker key={item.id} position={[item.lat || item.latitude, item.lon || item.longitude]}>
                <Popup className="custom-popup">
                  <div className="p-1 min-w-[180px]">
                    <div className="flex items-center gap-2 mb-2 border-b border-slate-100 pb-2">
                      <Building2 className="w-4 h-4 text-blue-500" />
                      <span className="text-[10px] font-bold text-slate-500 uppercase">{item.jenis}</span>
                    </div>
                    <h3 className="font-extrabold text-slate-800 text-sm mb-1.5">{item.nama}</h3>
                    <p className="text-xs text-slate-600 mb-3">{item.alamat}</p>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(item)} className="flex-1 bg-slate-100 text-slate-700 py-1.5 text-xs font-bold rounded hover:bg-slate-200">Edit</button>
                      <button onClick={() => handleDelete(item.id)} className="flex-1 bg-red-50 text-red-600 py-1.5 text-xs font-bold rounded hover:bg-red-100">Hapus</button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </main>

      {/* MODAL FORM (Tampil kalau isModalOpen true) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/40 backdrop-blur-sm flex justify-center items-center p-4 transition-opacity">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-blue-600 px-6 py-4 flex justify-between items-center">
              <h2 className="font-bold text-white text-lg">
                {formData.id ? 'Ubah Fasilitas' : 'Registrasi Fasilitas'}
              </h2>
              <button onClick={() => { setIsModalOpen(false); setFormData(initialForm); }} className="text-blue-200 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nama Fasilitas</label>
                  <input className="w-full bg-slate-50 border border-slate-200 p-2.5 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Jenis / Kategori</label>
                  <input className="w-full bg-slate-50 border border-slate-200 p-2.5 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.jenis} onChange={e => setFormData({...formData, jenis: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Lokasi</label>
                  <textarea className="w-full bg-slate-50 border border-slate-200 p-2.5 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none" rows="2" value={formData.alamat} onChange={e => setFormData({...formData, alamat: e.target.value})} required />
                </div>
              </div>

              <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 flex gap-3">
                 <div className="w-1/2">
                   <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Latitude</label>
                   <input className="w-full bg-transparent text-sm font-mono text-slate-700 outline-none" readOnly value={formData.latitude || 'Klik Peta'} required/>
                 </div>
                 <div className="w-1/2">
                   <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Longitude</label>
                   <input className="w-full bg-transparent text-sm font-mono text-slate-700 outline-none" readOnly value={formData.longitude || 'Klik Peta'} required/>
                 </div>
              </div>
              
              <div className="pt-2 flex gap-3">
                <button type="button" onClick={() => { setIsModalOpen(false); setFormData(initialForm); }} className="w-1/3 bg-slate-100 text-slate-600 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors">Batal</button>
                <button type="submit" className="w-2/3 bg-blue-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-md">Simpan Data</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}