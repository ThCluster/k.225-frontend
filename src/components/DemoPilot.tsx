import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Building2, 
  QrCode, 
  Coins, 
  ArrowRight, 
  User, 
  CheckCircle2, 
  Sparkles,
  HelpCircle,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { Demande, User as UserType } from '../types';

interface DemoPilotProps {
  demande: Demande;
  currentUser: UserType | null;
  onUpdateDemande: (updated: Partial<Demande>) => void;
  onLoginAs: (role: 'PERDANT' | 'INVENTEUR' | 'AGENT') => void;
  onSwitchSection: (section: string, tab?: 'dashboard' | 'workflow') => void;
}

export default function DemoPilot({
  demande,
  currentUser,
  onUpdateDemande,
  onLoginAs,
  onSwitchSection
}: DemoPilotProps) {
  
  // Define steps
  const isPaid = demande.isPaid;
  const isDeposited = demande.isDeposited;
  const isReleased = demande.isReleased;

  // Predefined values
  const CODE_DEMO = '7B9E3A';

  return (
    <div className="w-full bg-slate-900 border-b border-indigo-900/30 text-white font-sans text-left relative overflow-hidden" id="demo-pilot-container">
      {/* Visual background lights */}
      <div className="absolute right-0 top-0 w-80 h-full bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-1/3 top-0 w-64 h-full bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 space-y-4">
        {/* Banner Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-indigo-500/20 text-indigo-300 text-[10px] font-black uppercase tracking-widest rounded-full border border-indigo-500/30">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                CONTRÔLEUR DE DÉMONSTRATION DYNAMIQUE
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-slate-400 font-mono">Dossier ID: KLT-1</span>
            </div>
            <h3 className="text-sm font-black text-white tracking-tight flex items-center gap-1.5">
              Pilote de test : Cycle de vie du Permis de Conduire de Pierre 🚗
            </h3>
            <p className="text-[11px] text-slate-400 leading-normal max-w-3xl">
              Ce panneau vous permet d'orchestrer, de simuler et de tester la cohérence totale du flux de restitution physique et du déblocage de fonds séquestrés. Suivez les 4 étapes ci-dessous ou cliquez sur les boutons pour simuler instantanément.
            </p>
          </div>

          {/* Quick Stats Panel */}
          <div className="flex gap-4 p-2 bg-slate-950/60 border border-slate-800 rounded-2xl text-[10px] shrink-0 font-mono select-none">
            <div className="px-2.5 py-1 space-y-0.5 border-r border-slate-800">
              <span className="text-slate-500 block">SÉQUESTRE :</span>
              <strong className="text-amber-400 text-xs font-black">
                {isPaid && !isReleased ? '10 000 FCFA' : '0 FCFA'}
              </strong>
            </div>
            <div className="px-2.5 py-1 space-y-0.5 border-r border-slate-800">
              <span className="text-slate-500 block">SOLDE INVENTEUR :</span>
              <strong className="text-emerald-400 text-xs font-black">
                {isReleased ? '+9 000 FCFA' : '0 FCFA'}
              </strong>
            </div>
            <div className="px-2.5 py-1 space-y-0.5">
              <span className="text-slate-500 block">STATUT :</span>
              <strong className={`text-xs font-black uppercase ${
                isReleased ? 'text-emerald-400' : isDeposited ? 'text-blue-400' : isPaid ? 'text-amber-400' : 'text-slate-400'
              }`}>
                {isReleased ? 'Restitué' : isDeposited ? 'Déposé' : isPaid ? 'Séquestré' : 'En Attente'}
              </strong>
            </div>
          </div>
        </div>

        {/* Workflow Horizontal Progress Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          
          {/* STEP 1: ESCROW CONSIGNMENT */}
          <div className={`p-3 rounded-2xl border transition-all ${
            isPaid 
              ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-100' 
              : 'bg-slate-950/40 border-slate-800 text-slate-300'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[9px] font-mono uppercase tracking-widest font-black text-indigo-400">
                1. Consignation
              </span>
              {isPaid ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <Lock className="w-4 h-4 text-slate-500 shrink-0" />
              )}
            </div>
            <h4 className="text-xs font-bold text-white mb-1">Paiement du Séquestre</h4>
            <p className="text-[10px] text-slate-400 leading-normal mb-2">
              Le perdant consigne la récompense de 10 000 F pour garantir la sécurité.
            </p>
            {!isPaid ? (
              <div className="space-y-1.5">
                <button
                  onClick={() => onLoginAs('PERDANT')}
                  className="w-full py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-black rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  Se connecter comme Perdant
                </button>
                <button
                  onClick={() => onUpdateDemande({ isPaid: true })}
                  className="w-full py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[9px] font-bold rounded-md transition-colors cursor-pointer text-center"
                >
                  ⚡ Simuler le paiement direct
                </button>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[9px] font-bold rounded">
                ✓ Consigné sous séquestre
              </span>
            )}
          </div>

          {/* STEP 2: PHYSICAL DEPOSIT */}
          <div className={`p-3 rounded-2xl border transition-all ${
            !isPaid 
              ? 'opacity-40 border-slate-800 text-slate-500' 
              : isDeposited 
              ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-100' 
              : 'bg-slate-950/40 border-slate-800 text-slate-300'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[9px] font-mono uppercase tracking-widest font-black text-indigo-400">
                2. Dépôt Physique
              </span>
              {isDeposited ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
              )}
            </div>
            <h4 className="text-xs font-bold text-white mb-1">Dépôt au Commissariat</h4>
            <p className="text-[10px] text-slate-400 leading-normal mb-2">
              L'inventeur dépose la pièce physique et l'agent remet le code <strong className="font-mono text-emerald-400">{CODE_DEMO}</strong>.
            </p>
            {isPaid && !isDeposited ? (
              <div className="space-y-1.5">
                <button
                  onClick={() => onLoginAs('INVENTEUR')}
                  className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  Se connecter comme Inventeur
                </button>
                <button
                  onClick={() => onUpdateDemande({
                    isDeposited: true,
                    commissariatName: "Commissariat du 22ème Arrondissement (Angré)",
                    commissariatAddress: "Commissariat du 22ème Arrondissement (Cocody, Angré)",
                    depositCode: CODE_DEMO,
                    retrievalCode: CODE_DEMO,
                    inventeurCode: CODE_DEMO,
                    perdantCode: CODE_DEMO,
                    depositedAtDate: new Date().toLocaleDateString('fr-FR'),
                    depositedAtTime: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }).replace('h', ':'),
                    depositedAtDay: 'Aujourd\'hui',
                    depositDeadlineDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString('fr-FR'),
                    depositDeadlineDay: 'Sous 48h'
                  })}
                  className="w-full py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[9px] font-bold rounded-md transition-colors cursor-pointer text-center"
                >
                  ⚡ Simuler le dépôt physique
                </button>
              </div>
            ) : isDeposited ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[9px] font-bold rounded">
                ✓ Déposé (Code: {CODE_DEMO})
              </span>
            ) : (
              <span className="text-[9px] text-slate-500 block">Attente de l'étape 1</span>
            )}
          </div>

          {/* STEP 3: STATION VERIFICATION */}
          <div className={`p-3 rounded-2xl border transition-all ${
            !isDeposited 
              ? 'opacity-40 border-slate-800 text-slate-500' 
              : isReleased 
              ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-100' 
              : 'bg-slate-950/40 border-slate-800 text-slate-300'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[9px] font-mono uppercase tracking-widest font-black text-indigo-400">
                3. Guichet & QR Code
              </span>
              {isReleased ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <QrCode className="w-4 h-4 text-slate-500 shrink-0" />
              )}
            </div>
            <h4 className="text-xs font-bold text-white mb-1">Vérification de Retrait</h4>
            <p className="text-[10px] text-slate-400 leading-normal mb-2">
              L'officier vérifie le code {CODE_DEMO} au guichet et génère le QR Code d'échange.
            </p>
            {isDeposited && !isReleased ? (
              <div className="space-y-1.5">
                <button
                  onClick={() => onSwitchSection('commissariat', 'workflow')}
                  className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-black rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  👮 Aller au Guichet Restitution
                </button>
                <p className="text-[9px] text-indigo-300 font-bold text-center">
                  Saisissez {CODE_DEMO} pour tester !
                </p>
              </div>
            ) : isReleased ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[9px] font-bold rounded">
                ✓ Code validé au guichet
              </span>
            ) : (
              <span className="text-[9px] text-slate-500 block">Attente de l'étape 2</span>
            )}
          </div>

          {/* STEP 4: SCAN & FUNDS RELEASE */}
          <div className={`p-3 rounded-2xl border transition-all ${
            !isDeposited || isReleased
              ? isReleased
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-100'
                : 'opacity-40 border-slate-800 text-slate-500' 
              : 'bg-slate-950/40 border-slate-800 text-slate-300'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[9px] font-mono uppercase tracking-widest font-black text-indigo-400">
                4. Déblocage de Fonds
              </span>
              <Coins className="w-4 h-4 text-slate-500 shrink-0" />
            </div>
            <h4 className="text-xs font-bold text-white mb-1">Double Scellement & Pay</h4>
            <p className="text-[10px] text-slate-400 leading-normal mb-2">
              L'usager valide l'échange. Les fonds sont débloqués et versés sur le solde disponible de l'Inventeur.
            </p>
            {isDeposited && !isReleased ? (
              <div className="space-y-1.5">
                <button
                  onClick={() => onUpdateDemande({
                    isReleased: true,
                    releasedAt: new Date().toLocaleDateString('fr-FR') + ' à ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
                    inventeurPaidAmount: 9000,
                    klataFeeAmount: 1000
                  })}
                  className="w-full py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-black rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  ⚡ Débloquer les fonds (Scan)
                </button>
              </div>
            ) : isReleased ? (
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[9px] font-bold rounded">
                  ✓ 9 000 F reversés à l'Inventeur !
                </span>
                <button
                  onClick={() => onLoginAs('INVENTEUR')}
                  className="w-full py-1 bg-slate-800 hover:bg-slate-700 text-indigo-300 text-[8px] font-black rounded uppercase tracking-wider block text-center"
                >
                  Voir mon portefeuille d'Inventeur 💳
                </button>
              </div>
            ) : (
              <span className="text-[9px] text-slate-500 block">Attente de l'étape 3</span>
            )}
          </div>

        </div>

        {/* Informational Guidance bar based on current step */}
        <div className="p-3 bg-slate-950/40 border border-slate-800 rounded-2xl flex items-start gap-2 text-[10px] text-slate-400 leading-relaxed font-semibold">
          <AlertCircle className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            {!isPaid && (
              <p>
                💡 <strong className="text-indigo-400">Scénario de test :</strong> Connectez-vous en tant que <strong className="text-rose-400">Propriétaire (Perdant)</strong>, allez sur votre tableau de bord et cliquez sur <strong className="text-rose-500">"Procéder à la consignation sécurisée"</strong> de 10 000 FCFA. C'est l'acte de départ qui initie le protocole de confiance Klata.
              </p>
            )}
            {isPaid && !isDeposited && (
              <p>
                💡 <strong className="text-indigo-400">Scénario de test :</strong> Connectez-vous en tant que <strong className="text-emerald-400">Trouveur (Inventeur)</strong>. Vous verrez une notification indiquant que le propriétaire a consigné la récompense. Cliquez sur <strong className="text-emerald-500">"Confirmer le dépôt"</strong> au commissariat de votre choix (ex: Angré) et tapez le code numérique <strong className="text-emerald-400 font-mono">{CODE_DEMO}</strong> remis par l'agent de police.
              </p>
            )}
            {isDeposited && !isReleased && (
              <p>
                💡 <strong className="text-indigo-400">Scénario de test :</strong> Rendez-vous sur l'onglet <strong className="text-indigo-400">"Espace Commissariat 👮"</strong> puis <strong className="text-indigo-400">"Guichet de Restitution"</strong>. Saisissez le code de dépôt <strong className="text-emerald-400 font-mono">{CODE_DEMO}</strong>. L'interface chargera les détails de la pièce et vous permettra de générer le QR code d'échange officiel de décharge physique !
              </p>
            )}
            {isReleased && (
              <p>
                🎉 <strong className="text-emerald-400">Cycle de démonstration validé !</strong> L'usager a retiré sa pièce. Le scellement numérique cryptographique a fonctionné. Les 10 000 F séquestrés ont été distribués : <strong className="text-emerald-400">9 000 F</strong> crédités à l'Inventeur (solde visible sur son tableau de bord) et <strong className="text-slate-200">1 000 F</strong> de commission de service perçus par Klata. Tout est 100% cohérent.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
