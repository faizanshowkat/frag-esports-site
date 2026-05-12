export default function FragEsportsHomepage() {
  const players = [
    { name: 'Rogue', role: 'IGL' },
    { name: 'Venom', role: 'Duelist' },
    { name: 'Blaze', role: 'Support' },
    { name: 'Shadow', role: 'Sniper' },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.25),transparent_40%)]"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-red-900/30 backdrop-blur-sm">
        <div className="text-3xl font-black tracking-widest text-red-500">
          FRAG
        </div>

        <div className="hidden md:flex gap-8 text-sm uppercase tracking-wider text-gray-300">
          <a href="#" className="hover:text-red-500 transition">Home</a>
          <a href="#" className="hover:text-red-500 transition">Teams</a>
          <a href="#" className="hover:text-red-500 transition">Media</a>
          <a href="#" className="hover:text-red-500 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-8 md:px-16 pt-24 pb-32 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-block px-4 py-2 border border-red-500/30 rounded-full text-red-400 text-sm mb-6 uppercase tracking-widest bg-red-500/10">
            India's Rising Esports Organization
          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight">
            BUILT
            <span className="block text-red-500">FOR</span>
            CHAMPIONS.
          </h1>

          <p className="mt-8 text-gray-400 text-lg max-w-xl leading-relaxed">
            Frag Esports is a next generation gaming organization focused on elite competition, content creation, and building a powerful esports community.
          </p>

          <div className="mt-10 flex gap-5">
            <button className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-red-900/40">
              Join Frag
            </button>

            <button className="border border-gray-700 hover:border-red-500 transition px-8 py-4 rounded-2xl text-gray-300 hover:text-white">
              Explore Team
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative flex justify-center">
          <div className="absolute w-[420px] h-[420px] bg-red-600/20 blur-3xl rounded-full"></div>

          <div className="relative w-[350px] h-[450px] rounded-[2rem] border border-red-500/20 bg-gradient-to-b from-zinc-900 to-black shadow-2xl shadow-red-900/30 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=1200&auto=format&fit=crop"
              alt="esports"
              className="w-full h-full object-cover opacity-80"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

            <div className="absolute bottom-6 left-6">
              <div className="text-sm uppercase tracking-widest text-red-400">
                Frag Esports
              </div>
              <div className="text-3xl font-black mt-2">
                DOMINATE THE GAME
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 px-8 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-6 pb-24">
        {[
          ['25+', 'Players'],
          ['10K+', 'Community'],
          ['50+', 'Scrims Played'],
          ['5+', 'Games'],
        ].map(([number, label]) => (
          <div
            key={label}
            className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-8 text-center backdrop-blur-sm hover:border-red-500/40 transition"
          >
            <div className="text-4xl font-black text-red-500">{number}</div>
            <div className="mt-3 text-gray-400 uppercase tracking-widest text-sm">
              {label}
            </div>
          </div>
        ))}
      </section>

      {/* Team Section */}
      <section className="relative z-10 px-8 md:px-16 pb-28">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="text-red-500 uppercase tracking-widest text-sm mb-2">
              Active Roster
            </div>
            <h2 className="text-5xl font-black">Meet The Team</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {players.map((player) => (
            <div
              key={player.name}
              className="group relative overflow-hidden rounded-[2rem] border border-zinc-800 bg-zinc-900 hover:border-red-500/40 transition"
            >
              <div className="h-[320px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop"
                  alt={player.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <div className="text-2xl font-bold">{player.name}</div>
                <div className="text-red-400 mt-2 uppercase tracking-widest text-sm">
                  {player.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-8 md:px-16 pb-28">
        <div className="rounded-[2.5rem] border border-red-500/20 bg-gradient-to-r from-red-950/40 to-zinc-900 p-12 text-center">
          <div className="text-red-500 uppercase tracking-widest text-sm mb-4">
            Join The Movement
          </div>

          <h2 className="text-5xl font-black leading-tight max-w-3xl mx-auto">
            Frag Esports Is Building The Future Of Competitive Gaming.
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Recruiting talented players, creators, designers, editors, and esports enthusiasts ready to level up with Frag.
          </p>

          <button className="mt-10 bg-red-600 hover:bg-red-700 transition px-10 py-5 rounded-2xl font-semibold shadow-lg shadow-red-900/40">
            Apply Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-900 px-8 md:px-16 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
        <div>© 2026 Frag Esports. All Rights Reserved.</div>

        <div className="flex gap-6 uppercase tracking-widest">
          <a href="https://instagram.com/frag.esports.gg" className="hover:text-red-500 transition">
            Instagram
          </a>
          <a href="#" className="hover:text-red-500 transition">
            Discord
          </a>
          <a href="#" className="hover:text-red-500 transition">
            YouTube
          </a>
        </div>
      </footer>
    </div>
  );
}
