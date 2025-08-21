export default function ContactSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      className="py-20 px-4 bg-black"
      data-testid="contact-section"
    >
      <div className="max-w-7xl mx-auto text-center">
        <button 
          onClick={scrollToTop}
          className="btn-gradient-pulse text-black font-semibold px-12 py-4 rounded-full text-lg mb-16"
          data-testid="button-contact"
        >
          FALE COM A GENTE!
        </button>
        
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Communication */}
          <div className="text-left">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
              alt="Professional customer service representative"
              className="rounded-xl shadow-lg w-full h-64 object-cover mb-6"
              data-testid="img-communication"
            />
            
            <h3 className="text-aurum-gold text-2xl font-bold mb-4" data-testid="text-communication-heading">
              Comunicação
            </h3>
            <p className="text-gray-300 leading-relaxed" data-testid="text-communication-description">
              Temos uma equipe preparada e a disposição para entender seu caso e te atender da melhor forma!
            </p>
          </div>
          
          {/* Our Team */}
          <div className="text-left">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
              alt="Modern office workspace with collaborative team"
              className="rounded-xl shadow-lg w-full h-64 object-cover mb-6"
              data-testid="img-collaborators"
            />
            
            <h3 className="text-aurum-gold text-2xl font-bold mb-4" data-testid="text-collaborators-heading">
              Nossos Colaboradores
            </h3>
            <p className="text-gray-300 leading-relaxed" data-testid="text-collaborators-description">
              Nossa empresa conta com uma equipe de colaboradores especializados e treinados para conseguir entregar o melhor resultado!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}