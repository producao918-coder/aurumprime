export default function TeamSection() {
  const teamMembers = [
    {
      id: 'arthur',
      name: 'Arthur',
      role: 'Vendas e Marketing',
      description: 'Transforma ideias em estratégias que vendem. Cria funis inteligentes, campanhas que engajam e métodos para atrair clientes certos no momento certo. Com ele, cada ação de marketing vira resultado real.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300'
    },
    {
      id: 'lucas',
      name: 'Lucas',
      role: 'Gestão e Estratégia',
      description: 'Transforma ideias em estratégias que vendem. Cria funis inteligentes, campanhas que engajam e métodos para atrair clientes certos no momento certo. Com ele, cada ação de marketing vira resultado real.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300'
    },
    {
      id: 'atos',
      name: 'Atos',
      role: 'vendas e marketing',
      description: 'Transforma ideias em estratégias que vendem. Cria funis inteligentes, campanhas que engajam e métodos para atrair clientes certos no momento certo. Com ele, cada ação de marketing vira resultado real.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300'
    }
  ];

  return (
    <section 
      id="team-section" 
      className="py-20 px-4 bg-black"
      data-testid="team-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {teamMembers.map((member) => (
            <div 
              key={member.id}
              className="card-hover bg-gray-800 bg-opacity-50 rounded-3xl p-8 text-center backdrop-blur-sm border border-gray-700 relative"
              data-testid={`card-team-${member.id}`}
            >
              {/* Saiba mais tab */}
              <div className="absolute top-2 right-2">
                <div className="saiba-mais-tab">
                  <span className="text-xs font-medium">Saiba mais</span>
                </div>
              </div>

              <img 
                src={member.image}
                alt={`${member.name} - ${member.role}`}
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-aurum-gold"
                data-testid={`img-team-${member.id}`}
              />
              
              <h3 className="text-2xl font-bold text-white mb-2" data-testid={`text-name-${member.id}`}>
                {member.name}
              </h3>
              <p className="text-aurum-gold font-medium mb-4" data-testid={`text-role-${member.id}`}>
                {member.role}
              </p>
              <p className="text-gray-300 leading-relaxed" data-testid={`text-description-${member.id}`}>
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}