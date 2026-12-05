import { useLocation } from "react-router-dom";
import { usePageTitle } from "@/hooks/usePageTitle";

const DEFAULT_DESCRIPTION =
  "Proteja seus dados com a The Best Cloud. Backup automático, criptografia AES-256, conformidade LGPD e disaster recovery. Teste 14 dias grátis.";

type Meta = { title: string; description?: string };

const EXACT: Record<string, Meta> = {
  "/": { title: "Backup em Nuvem e Disaster Recovery", description: DEFAULT_DESCRIPTION },
  "/teste-gratis": { title: "Teste Grátis", description: "Solicite seu teste gratuito de 14 dias, sem cartão de crédito." },
  "/privacidade": { title: "Política de Privacidade", description: "Saiba como a The Best Cloud coleta, usa e protege seus dados pessoais." },
  "/cookies": { title: "Política de Cookies", description: "Entenda como usamos cookies e como gerenciar suas preferências." },
  "/lgpd": { title: "LGPD", description: "Conheça a Lei Geral de Proteção de Dados e seus direitos como titular." },
  "/lgpd/solicitar": { title: "Solicitação de Direitos LGPD", description: "Exerça seus direitos de titular de dados conforme a LGPD." },
  "/ouvidoria": { title: "Ouvidoria", description: "Registre e acompanhe sua manifestação na Ouvidoria." },
  "/base-conhecimento": { title: "Base de Conhecimento", description: "Artigos técnicos e guias sobre as soluções The Best Cloud." },
  "/unsubscribe": { title: "Cancelar inscrição" },
  "/admin/login": { title: "Entrar — Administração" },
  "/admin/signup": { title: "Criar conta — Administração" },
  "/admin/forgot-password": { title: "Recuperar senha" },
  "/admin/reset-password": { title: "Redefinir senha" },
  "/admin/unauthorized": { title: "Acesso não autorizado" },
  "/portal/login": { title: "Entrar — Portal do Cliente" },
  "/portal/signup": { title: "Criar conta — Portal do Cliente" },
};

const PREFIX: [string, string][] = [
  ["/cotacao/", "Acompanhamento da Cotação"],
  ["/agendar/", "Agendar com Especialista"],
  ["/admin", "Administração"],
  ["/portal", "Portal do Cliente"],
];

function resolve(pathname: string): Meta | null {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (EXACT[path]) return EXACT[path];
  // Páginas de solução definem o próprio título (SolutionPage).
  if (path.startsWith("/solucao/")) return null;
  const p = PREFIX.find(([prefix]) => path.startsWith(prefix));
  return p ? { title: p[1] } : { title: "Página não encontrada" };
}

const ApplyMeta = ({ title, description }: Meta) => {
  usePageTitle(title, description);
  return null;
};

/** Define título e descrição da aba conforme a rota atual. */
const RouteMeta = () => {
  const { pathname } = useLocation();
  const meta = resolve(pathname);
  return meta ? <ApplyMeta {...meta} /> : null;
};

export default RouteMeta;
