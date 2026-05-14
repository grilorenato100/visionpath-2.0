import { Sparkles, Check, Building2, User, Zap, Star, Users } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function PricingPage() {
  const [view, setView] = useState<'candidates' | 'companies'>('candidates');

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <main className="max-w-6xl mx-auto py-16 px-6">
        <header className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Invista no seu <span className="text-brand-purple">Futuro Profissional</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg max-w-2xl mx-auto"
          >
            Escolha o plano que melhor se adapta às suas necessidades e deixe nossa IA acelerar sua carreira.
          </motion.p>

          {/* Toggle Switch */}
          <div className="mt-10 inline-flex p-1 bg-zinc-900 rounded-xl border border-zinc-800" id="pricing-toggle">
            <button 
              onClick={() => setView('candidates')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold transition-all ${
                view === 'candidates' ? 'bg-brand-purple text-white' : 'text-zinc-500 hover:text-white'
              }`}
            >
              <User size={18} />
              Para Candidatos
            </button>
            <button 
              onClick={() => setView('companies')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold transition-all ${
                view === 'companies' ? 'bg-brand-purple text-white' : 'text-zinc-500 hover:text-white'
              }`}
            >
              <Building2 size={18} />
              Para Empresas
            </button>
          </div>
        </header>

        {view === 'candidates' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card flex flex-col h-full border-zinc-800 hover:border-zinc-700 transition-colors"
              id="plan-free"
            >
              <div className="mb-8">
                <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest">Plano Teste</span>
                <h3 className="text-3xl font-bold text-white mt-1">Gratuito</h3>
                <p className="text-zinc-500 mt-2">Experimente o poder da nossa IA.</p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                <FeatureItem text="Busca básica de vagas" />
                <FeatureItem text="3 análises de perfil com IA" />
                <FeatureItem text="Filtros por região e modalidade" />
                <FeatureItem text="Acesso limitado a recomendados" disabled />
                <FeatureItem text="Destaque para empresas" disabled />
              </div>

              <button className="w-full py-4 px-6 border-2 border-zinc-800 hover:border-zinc-700 text-white font-bold rounded-xl transition-all">
                Começar Grátis
              </button>
            </motion.div>

            {/* Premium Plan */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card flex flex-col h-full border-brand-purple ring-2 ring-brand-purple/20 bg-brand-purple/5"
              id="plan-premium"
            >
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-brand-purple text-white text-[10px] font-black uppercase tracking-tighter px-3 py-1 rounded-full border-4 border-black">
                Recomendado
              </div>

              <div className="mb-8">
                <span className="text-brand-purple text-sm font-bold uppercase tracking-widest flex items-center gap-1">
                  <Star size={14} fill="currentColor" /> VISION PRO
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-4xl font-black text-white">R$ 79,99</span>
                  <span className="text-zinc-500 font-medium pb-1">/mês</span>
                </div>
                <p className="text-zinc-400 mt-2 italic">Aceleração total com recursos ilimitados.</p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                <FeatureItem text="Buscas e recomendações ILIMITADAS" highlight />
                <FeatureItem text="Perfil em DESTAQUE para recrutadores" highlight />
                <FeatureItem text="IA: Sugestão de melhoria de currículo" highlight />
                <FeatureItem text="Mensagem direta para recrutadores" highlight />
                <FeatureItem text="Prioridade máxima nas candidaturas" highlight />
                <FeatureItem text="Suporte VIP 24h" highlight />
              </div>

              <button className="btn-primary py-4 uppercase tracking-wider text-sm shadow-xl shadow-brand-purple/20">
                Assinar Vision Pro
              </button>
            </motion.div>
          </div>
        ) : (
          /* Companies View */
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card border-zinc-800 bg-zinc-900/30 overflow-hidden"
            id="for-companies"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-4">
                <div className="flex items-center gap-3 text-brand-purple mb-6">
                  <Users size={32} />
                  <h2 className="text-3xl font-bold text-white tracking-tight">Recrutamento Inteligente</h2>
                </div>
                <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                  Nossa plataforma conecta sua empresa aos talentos ideais em segundos através de um processamento de linguagem natural avançado.
                </p>

                <div className="space-y-6 mb-10 text-white">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 shrink-0 bg-brand-purple/20 rounded-lg flex items-center justify-center text-brand-purple font-bold">1</div>
                    <div>
                      <h4 className="font-bold">IA de Triagem Automática</h4>
                      <p className="text-zinc-500 text-sm">Receba apenas candidatos que realmente atendam aos requisitos técnicos e culturais.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 shrink-0 bg-brand-purple/20 rounded-lg flex items-center justify-center text-brand-purple font-bold">2</div>
                    <div>
                      <h4 className="font-bold">Busca Proativa de Talentos</h4>
                      <p className="text-zinc-500 text-sm">Acesse nossa base de dados premiun e encontre profissionais que não estão no LinkedIn.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 shrink-0 bg-brand-purple/20 rounded-lg flex items-center justify-center text-brand-purple font-bold">3</div>
                    <div>
                      <h4 className="font-bold">Dashboards Analíticos</h4>
                      <p className="text-zinc-500 text-sm">Visualize o funil de recrutamento com dados reais sobre a assertividade de cada vaga.</p>
                    </div>
                  </div>
                </div>

                <button className="btn-primary w-auto flex items-center gap-2 group px-8" id="btn-contact-company">
                  Falar com Consultor
                  <Zap size={18} className="group-hover:scale-125 transition-transform" />
                </button>
              </div>

              <div className="relative flex items-center justify-center min-h-[400px]">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/20 to-transparent blur-3xl rounded-full opacity-50" />
                <div className="relative bg-zinc-900 border border-zinc-700 rounded-2xl p-8 max-w-sm rotate-2 hover:rotate-0 transition-transform duration-500 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                      <Building2 size={24} className="text-brand-purple" />
                    </div>
                    <div>
                      <h5 className="font-bold text-white">Innovation Labs</h5>
                      <p className="text-zinc-500 text-xs">Empresa Verificada</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-zinc-800 rounded-full w-full" />
                    <div className="h-4 bg-zinc-800 rounded-full w-3/4" />
                    <div className="h-10 bg-brand-purple/10 border border-brand-purple/30 rounded-xl flex items-center px-4">
                      <span className="text-brand-purple text-xs font-black">MATCH ENCONTRADO: 98%</span>
                    </div>
                    <div className="pt-4 border-t border-zinc-800 flex justify-between items-center">
                      <div className="flex -space-x-2">
                        {[1,2,3].map(i => (
                          <div key={i} className={`w-8 h-8 rounded-full border-2 border-zinc-900 bg-zinc-700`} />
                        ))}
                      </div>
                      <span className="text-zinc-500 text-[10px] font-bold">12 CANDIDATOS IDEAIS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <footer className="mt-20 text-center text-zinc-600 text-sm">
          <p>© 2026 VisionPath. Todos os direitos reservados. Pagamentos processados de forma segura.</p>
        </footer>
      </main>

      {/* Floating ? Button */}
      <button className="fixed bottom-6 right-6 w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-white transition-colors border border-zinc-700">
        <span className="text-lg font-bold">?</span>
      </button>
    </div>
  );
}

function FeatureItem({ text, disabled, highlight }: { text: string; disabled?: boolean; highlight?: boolean }) {
  return (
    <div className={`flex items-start gap-3 ${disabled ? 'opacity-30 grayscale' : ''}`}>
      <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${highlight ? 'bg-brand-purple text-white' : 'bg-zinc-800 text-zinc-500'}`}>
        <Check size={12} strokeWidth={3} />
      </div>
      <span className={`text-sm ${highlight ? 'text-zinc-200 font-medium' : 'text-zinc-500'}`}>{text}</span>
    </div>
  );
}
