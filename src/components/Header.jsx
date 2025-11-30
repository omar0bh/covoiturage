export default function Header({ title = "Covoiturage" }) {
  return (
    <div className="flex flex-col items-center mb-6 pt-8">
      <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg overflow-hidden border-4 border-white">
        <img src="/logo.jpeg" alt="Logo" className="w-full h-full object-cover" />
      </div>
      <h1 className="text-3xl font-black uppercase tracking-widest text-black drop-shadow-md">{title}</h1>
    </div>
  );
}
