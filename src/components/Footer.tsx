import logo from "@/assets/logo.png";
import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
          <div className="lg:col-span-1">
            <img src={logo} alt="The Best Cloud" className="h-10 w-auto mb-4 brightness-0 invert" />
            <p className="text-background/70 text-sm leading-relaxed max-w-sm">
              Soluções completas de ciberproteção para empresas. Segurança, backup e continuidade de negócios em uma única plataforma.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-background/90">Segurança</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/solucao/xdr" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">XDR</Link></li>
              <li><Link to="/solucao/edr" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">EDR</Link></li>
              <li><Link to="/solucao/mdr" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">MDR</Link></li>
              <li><Link to="/solucao/dlp" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">DLP</Link></li>
              <li><Link to="/solucao/email-security" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">Segurança de E-mail</Link></li>
              <li><Link to="/solucao/sat" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">SAT</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-background/90">Proteção & Operação</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/solucao/backup" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">Backup</Link></li>
              <li><Link to="/solucao/backup-m365" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">Backup Microsoft 365</Link></li>
              <li><Link to="/solucao/disaster-recovery" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">Disaster Recovery</Link></li>
              <li><Link to="/solucao/rmm" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">RMM</Link></li>
              <li><Link to="/solucao/psa" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">PSA</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-background/90">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacidade" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/lgpd" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">LGPD</Link></li>
              <li><Link to="/ouvidoria" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">Ouvidoria</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-background/90">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <a href="mailto:contato@thebestcloud.com.br" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">
                  contato@thebestcloud.com.br
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <a href="tel:+5591989696415" className="inline-flex items-center min-h-11 md:min-h-0 text-background/60 hover:text-accent transition-colors">
                  (91) 98969-6415
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                <span className="text-background/60">Belém, PA - Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-xs">
            © {currentYear} The Best Cloud. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap gap-4 text-xs">
            <Link to="/cookies" className="text-background/50 hover:text-accent transition-colors">Política de Cookies</Link>
            <a href="mailto:dpo@thebestcloud.com.br" className="text-background/50 hover:text-accent transition-colors">DPO: dpo@thebestcloud.com.br</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
