/** Foto do funcionário — redimensionada para no máx. 300px e guardada como data URL */
export default function Foto({ value, onChange }) {
  const carregar = (file) => {
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 300 / Math.max(img.width, img.height));
      const c = Object.assign(document.createElement('canvas'), { width: img.width * s, height: img.height * s });
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      onChange(c.toDataURL('image/jpeg', 0.85));
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  };

  return (
    <div className="foto card">
      {value ? <img src={value} alt="Foto do funcionário" /> : <span id="fotoVazia">Sem foto</span>}
      <div className="foto-acts">
        <label className="btn-like btn-sec">
          Foto
          <input type="file" accept="image/*" hidden onChange={(e) => { carregar(e.target.files[0]); e.target.value = ''; }} />
        </label>
        {value && <button type="button" onClick={() => onChange('')} title="Remover foto">✕</button>}
      </div>
    </div>
  );
}
