import type {Metadata} from "next";
import TacticalAuditPanel from "@/components/TacticalAuditPanel";
export const metadata:Metadata={title:"Auditoria da carteira tática · AçõesRadar",description:"Resultado verificado da carteira tática anterior e recomendação de caixa quando não há confirmação."};
export const dynamic="force-dynamic";
export default function Page(){return <div className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:px-6"><nav className="flex gap-4 text-xs"><a href="/" className="text-slate-400">← Início</a><a href="/carteiras" className="text-emerald-300">Carteiras até 100k</a></nav><TacticalAuditPanel base="/?symbol="/></div>;}
