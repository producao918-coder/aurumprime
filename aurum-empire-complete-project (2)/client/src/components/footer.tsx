export default function Footer() {
  return (
    <footer className="bg-white py-12 px-4" data-testid="footer">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="text-black text-3xl font-bold mb-6 md:mb-0" data-testid="text-footer-brand">
          Aurum Empire
        </div>
        
        <button 
          className="btn-gradient-pulse text-black font-semibold px-8 py-3 rounded-lg"
          data-testid="button-footer-contact"
        >
          Fale com um colaborador
        </button>
      </div>
    </footer>
  );
}