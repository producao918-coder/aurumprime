import aurumLogo from "@assets/aurum__1_-removebg-preview_1755724848623.png";

export default function HeroSection() {
  const scrollToServices = () => {
    const teamSection = document.getElementById('team-section');
    if (teamSection) {
      teamSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden"
      data-testid="hero-section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Logo image exactly as shown in the reference */}
        <div className="mb-8 logo-glow">
          <img 
            src={aurumLogo} 
            alt="Aurum Empire - Marketing Digital" 
            className="w-64 md:w-80 mx-auto mb-8"
            data-testid="img-aurum-logo"
          />
        </div>
        
        {/* Value proposition exactly as shown */}
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto">
          Com nosso time de profissionais, podemos alcançar todos setores da sua empresa, desde o marketing até a implementação e criação de aplicativos e sistemas que auxiliam na produtividade e fluxo de trabalho!
        </p>
        
        {/* YouTube VSL Video with autoplay */}
        <div className="mb-16 max-w-3xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/k8SuFzYlp4I?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&modestbranding=1&fs=0&disablekb=1"
              title="Aurum Empire VSL"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              data-testid="youtube-vsl"
            />
          </div>
        </div>
        
        {/* CTA Button with gradient and pulse effect */}
        <div className="relative z-20">
          <button 
            onClick={scrollToServices}
            className="btn-gradient-pulse text-black font-semibold px-12 py-4 rounded-full text-lg"
            data-testid="button-services"
          >
            CONHEÇA NOSSOS SERVIÇOS
          </button>
        </div>
      </div>
    </section>
  );
}