import { LayoutDashboard, Users, PlusCircle, Search, Bell, Settings, LogOut, Sparkles, MapPin, Briefcase, MoreVertical, Shield, User, Globe, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

type Tab = 'dashboard' | 'jobs' | 'talents' | 'notifications' | 'settings';

export default function CompanyDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const stats = [
    { label: 'Vagas Ativas', value: '12', icon: <PlusCircle className="text-brand-purple" size={20} /> },
    { label: 'Candidatos Recomendos', value: '148', icon: <Sparkles className="text-yellow-500" size={20} /> },
    { label: 'Entrevistas Marcadas', value: '24', icon: <Bell className="text-blue-500" size={20} /> },
  ];

  const recentCandidates = [
    { name: 'Renato Pereira', role: 'Engenheiro de Dados', match: 98, status: 'Novo' },
    { name: 'Ana Silva', role: 'Desenvolvedora Full Stack', match: 95, status: 'Em Análise' },
    { name: 'Marcos Oliveira', role: 'Product Designer', match: 92, status: 'Entrevista' },
  ];

  const myJobs = [
    { title: 'Engenheiro de Dados Sênior', candidates: 45, matches: 12, date: 'Publicado há 2 dias', status: 'Ativa' },
    { title: 'Desenvolvedor React Pleno', candidates: 128, matches: 34, date: 'Publicado há 5 dias', status: 'Ativa' },
    { title: 'Product Manager', candidates: 89, matches: 21, date: 'Publicado há 1 semana', status: 'Pausada' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="card p-6 border-zinc-800 flex items-center justify-between">
                  <div>
                    <p className="text-zinc-500 text-sm font-medium">{stat.label}</p>
                    <h4 className="text-3xl font-bold mt-1">{stat.value}</h4>
                  </div>
                  <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Candidates List */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold">Top Talentos (IA Match)</h3>
                  <button onClick={() => setActiveTab('talents')} className="text-brand-purple text-sm font-bold">Ver todos</button>
                </div>
                
                <div className="space-y-4">
                  {recentCandidates.map((candidate, i) => (
                    <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex items-center justify-between hover:border-brand-purple/50 transition-colors cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center font-bold text-zinc-500 text-xl">
                          {candidate.name[0]}
                        </div>
                        <div>
                          <h5 className="font-bold">{candidate.name}</h5>
                          <p className="text-zinc-500 text-xs">{candidate.role}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-8">
                        <div className="text-center">
                          <p className="text-brand-purple text-xs font-black">{candidate.match}% MATCH</p>
                          <div className="w-16 h-1.5 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                            <div className="bg-brand-purple h-full" style={{ width: `${candidate.match}%` }} />
                          </div>
                        </div>
                        
                        <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${
                          candidate.status === 'Novo' ? 'bg-match-green/20 text-match-green' : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          {candidate.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity/Insights */}
              <div className="card border-zinc-800 p-6">
                <h3 className="text-lg font-bold mb-6">Insights da IA</h3>
                <div className="space-y-6">
                  <div className="p-4 bg-brand-purple/5 border border-brand-purple/20 rounded-xl">
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      <span className="text-brand-purple font-bold">Dica:</span> Seus anúncios de <span className="font-bold">Engenheiro de Dados</span> estão atraindo 30% mais talentos que a média do mercado após a última otimização de IA.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Atividade Recente</p>
                    <ActivityItem text="Ana Silva visualizou a vaga de Front-end" time="10 min atrás" />
                    <ActivityItem text="Novo match de 95% encontrado" time="1h atrás" />
                    <ActivityItem text="Vaga 'Designer' expirando em 2 dias" time="3h atrás" warning />
                  </div>

                  <button className="w-full btn-primary py-3 text-xs">Otimizar Vagas Ativas</button>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 'jobs':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Minhas Vagas</h3>
              <div className="flex gap-4">
                 <select className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-zinc-400 outline-none">
                    <option>Todas as Vagas</option>
                    <option>Ativas</option>
                    <option>Pausadas</option>
                 </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {myJobs.map((job, i) => (
                <div key={i} className="card border-zinc-800 p-6 hover:border-zinc-700 transition-colors flex items-center justify-between group">
                  <div className="flex gap-6 items-center">
                    <div className="w-12 h-12 bg-zinc-900 rounded-xl border border-zinc-800 flex items-center justify-center text-brand-purple">
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg group-hover:text-brand-purple transition-colors">{job.title}</h4>
                      <div className="flex gap-4 mt-1 text-xs text-zinc-500">
                        <span className="flex items-center gap-1"><Users size={14} /> {job.candidates} candidatos</span>
                        <span className="flex items-center gap-1 text-brand-purple font-bold"><Sparkles size={14} /> {job.matches} matches ideais</span>
                        <span>{job.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${job.status === 'Ativa' ? 'bg-match-green/20 text-match-green' : 'bg-red-500/20 text-red-500'}`}>
                      {job.status}
                    </span>
                    <button className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white transition-colors">
                      <MoreVertical size={20} />
                    </button>
                  </div>
                </div>
              ))}
              <button className="border-2 border-dashed border-zinc-800 rounded-xl p-8 flex flex-col items-center justify-center text-zinc-500 hover:border-brand-purple hover:text-brand-purple transition-all group">
                <PlusCircle size={32} className="mb-2 group-hover:scale-110 transition-transform" />
                <span className="font-bold">Publicar Nova Vaga</span>
              </button>
            </div>
          </motion.div>
        );
      case 'talents':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xl font-bold">Banco de Talentos</h3>
                <p className="text-zinc-500 text-sm">IA encontrou 1,240 candidatos compatíveis com sua empresa.</p>
              </div>
              <div className="flex gap-4">
                 <button className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white font-medium hover:bg-zinc-800 transition-colors flex items-center gap-2">
                   <Globe size={16} /> Filtros Avançados
                 </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="card border-zinc-800 p-6 hover:border-brand-purple/30 group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-zinc-900 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-700 font-black text-2xl group-hover:text-brand-purple transition-colors">
                      C
                    </div>
                    <div>
                      <h4 className="font-bold">Candidato #{i}</h4>
                      <p className="text-zinc-500 text-xs">Desenvolvedor Backend</p>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="text-brand-purple text-[10px] font-black">9{i}% MATCH</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-zinc-900 text-[10px] text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">Python</span>
                    <span className="bg-zinc-900 text-[10px] text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">AWS</span>
                    <span className="bg-zinc-900 text-[10px] text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">NodeJS</span>
                  </div>
                  <div className="text-xs text-zinc-500 flex items-center gap-1 mb-6">
                    <MapPin size={12} /> São Paulo, SP - Remoto
                  </div>
                  <button className="w-full bg-zinc-900 hover:bg-brand-purple text-zinc-300 hover:text-white py-2 rounded-lg text-xs font-bold transition-all border border-zinc-800 hover:border-brand-purple">
                    Ver Perfil Completo
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'notifications':
        return (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-3xl mx-auto space-y-4">
            <h3 className="text-xl font-bold mb-6">Central de Notificações</h3>
            {[
              { title: 'Novo Match Identificado', desc: 'A IA identificou um candidato com 98% de compatibilidade para a vaga de Engenheiro de Dados.', time: '10 min atrás', icon: <Sparkles className="text-yellow-500" /> },
              { title: 'Entrevista Confirmada', desc: 'Ana Silva aceitou o convite para entrevista técnica amanhã às 14:00.', time: '2h atrás', icon: <Bell className="text-blue-500" /> },
              { title: 'Curriculum Analisado', desc: 'Sua vaga "UX Designer" recebeu 15 novos candidatos analisados pela IA.', time: '5h atrás', icon: <Users className="text-zinc-400" /> },
              { title: 'Vaga Expirando', desc: 'O anúncio para Product Manager expira em 48 horas. Deseja renovar?', time: '1 dia atrás', icon: <Bell className="text-red-500" />, warning: true },
            ].map((n, i) => (
              <div key={i} className={`card border-zinc-800 p-5 flex gap-4 hover:bg-zinc-900/40 transition-colors ${i === 0 ? 'border-brand-purple/30 bg-brand-purple/5' : ''}`}>
                <div className={`w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0`}>
                  {n.icon}
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between">
                    <h4 className="font-bold text-sm">{n.title}</h4>
                    <span className="text-[10px] text-zinc-600 font-medium">{n.time}</span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{n.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        );
      case 'settings':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl space-y-10">
            <header>
              <h3 className="text-2xl font-bold">Configurações da Empresa</h3>
              <p className="text-zinc-500">Gerencie seu perfil corporativo, faturamento e acessos.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="space-y-4">
                  <button className="w-full text-left p-4 bg-zinc-900 border-l-4 border-brand-purple rounded-r-xl font-bold flex items-center gap-3">
                    <User size={18} /> Perfil da Empresa
                  </button>
                  <button className="w-full text-left p-4 text-zinc-500 hover:bg-zinc-900 transition-colors rounded-xl flex items-center gap-3">
                    <Shield size={18} /> Segurança e Login
                  </button>
                  <button className="w-full text-left p-4 text-zinc-500 hover:bg-zinc-900 transition-colors rounded-xl flex items-center gap-3">
                    <CreditCard size={18} /> Faturamento (Invoices)
                  </button>
                  <button className="w-full text-left p-4 text-zinc-500 hover:bg-zinc-900 transition-colors rounded-xl flex items-center gap-3">
                    <Users size={18} /> Membros da Equipe
                  </button>
               </div>

               <div className="md:col-span-2 space-y-6">
                 <div className="card border-zinc-800 p-8 space-y-8">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-zinc-900 rounded-2xl border-2 border-zinc-800 flex items-center justify-center text-brand-purple relative">
                        <Building2 size={40} />
                        <button className="absolute -bottom-2 -right-2 bg-brand-purple p-1.5 rounded-lg border-2 border-black">
                          <PlusCircle size={14} />
                        </button>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Logo da Empresa</h4>
                        <p className="text-zinc-500 text-xs">JPG ou PNG, máximo 5MB.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                         <label className="text-xs text-zinc-500 font-bold uppercase">Nome Fantasia</label>
                         <input type="text" defaultValue="Innovation Labs" className="input-field py-2.5" />
                       </div>
                       <div className="space-y-2">
                         <label className="text-xs text-zinc-500 font-bold uppercase">CNPJ</label>
                         <input type="text" defaultValue="00.000.000/0001-00" className="input-field py-2.5" />
                       </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-zinc-500 font-bold uppercase">Descrição da Empresa</label>
                      <textarea className="input-field min-h-[120px] py-3 text-sm" defaultValue="Somos uma labs focado em inovação tecnológica para o mercado financeiro e varejo." />
                    </div>

                    <div className="pt-6 border-t border-zinc-800 flex justify-end gap-4">
                       <button className="px-6 py-2 rounded-lg font-bold text-sm text-zinc-500">Cancelar</button>
                       <button className="btn-primary w-auto px-8 py-2 text-sm">Salvar Alterações</button>
                    </div>
                 </div>
               </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-10">
          <Sparkles className="text-brand-purple" size={28} />
          <span className="text-xl font-bold tracking-tight">VisionPath</span>
          <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded ml-auto">EMPRESA</span>
        </div>

        <nav className="space-y-2 flex-grow">
          <SidebarLink 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
          />
          <SidebarLink 
            icon={<PlusCircle size={20} />} 
            label="Minhas Vagas" 
            active={activeTab === 'jobs'} 
            onClick={() => setActiveTab('jobs')}
          />
          <SidebarLink 
            icon={<Users size={20} />} 
            label="Banco de Talentos" 
            active={activeTab === 'talents'} 
            onClick={() => setActiveTab('talents')}
          />
          <SidebarLink 
            icon={<Bell size={20} />} 
            label="Notificações" 
            count="5" 
            active={activeTab === 'notifications'} 
            onClick={() => setActiveTab('notifications')}
          />
          <SidebarLink 
            icon={<Settings size={20} />} 
            label="Configurações" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        <Link to="/" className="flex items-center gap-3 p-3 text-zinc-500 hover:text-white transition-colors mt-auto border-t border-zinc-800 pt-6">
          <LogOut size={20} />
          <span className="font-medium">Sair do Painel</span>
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold">Olá, Innovation Labs</h1>
            <p className="text-zinc-500">Bem-vindo ao seu painel de recrutamento inteligente.</p>
          </div>
          <div className="flex gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input 
                type="text" 
                placeholder="Buscar candidatos..." 
                className="bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-brand-purple w-64"
              />
            </div>
            <button className="bg-brand-purple hover:bg-brand-purple-hover px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors">
              <PlusCircle size={18} />
              Criar Nova Vaga
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active, count, onClick }: { icon: any; label: string; active?: boolean; count?: string; onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${
        active ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/20' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'
      }`}
    >
      {icon}
      <span>{label}</span>
      {count && <span className="ml-auto bg-brand-purple text-white text-[10px] px-1.5 py-0.5 rounded-full">{count}</span>}
    </button>
  );
}

function ActivityItem({ text, time, warning }: { text: string; time: string; warning?: boolean }) {
  return (
    <div className="flex gap-3">
      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${warning ? 'bg-red-500' : 'bg-brand-purple'}`} />
      <div>
        <p className="text-xs text-zinc-400">{text}</p>
        <p className="text-[10px] text-zinc-600 mt-0.5">{time}</p>
      </div>
    </div>
  );
}

function Building2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  );
}

