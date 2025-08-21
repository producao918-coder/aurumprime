export default function AboutSection() {
  return (
    <section 
      className="py-12 px-4 bg-black"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centralized neon heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold neon-text mb-12" data-testid="text-about-heading">
            Quem é a Aurum?
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-aurum-gold text-xl font-semibold mb-3" data-testid="text-mission-heading">
                  Missão
                </h3>
                <p className="text-gray-300 leading-relaxed" data-testid="text-mission-description">
                  Entregar soluções inteligentes que unem marketing, gestão e tecnologia, ajudando empresas de diferentes nichos a crescer de forma estruturada, inovadora e sustentável.
                </p>
              </div>
              
              <div>
                <h3 className="text-aurum-gold text-xl font-semibold mb-3" data-testid="text-purpose-heading">
                  Propósito
                </h3>
                <p className="text-gray-300 leading-relaxed" data-testid="text-purpose-description">
                  Crescer junto com nossos clientes, transformando empresas em referências no mercado, com soluções que evoluem e sustentam resultados a longo prazo.
                </p>
              </div>
              
              <div>
                <h3 className="text-aurum-gold text-xl font-semibold mb-3" data-testid="text-values-heading">
                  Valores
                </h3>
                <p className="text-gray-300 leading-relaxed" data-testid="text-values-description">
                  Na Aurum Prime prezamos por inovação, foco em resultados, personalização, transparência e parceria para crescer junto com cada cliente.
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <img 
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
              alt="Modern laptop showing business analytics"
              className="rounded-2xl shadow-2xl w-full max-w-md"
              data-testid="img-laptop-analytics"
            />
          </div>
        </div>
      </div>
    </section>
  );
}