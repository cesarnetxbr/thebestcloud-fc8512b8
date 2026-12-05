import type { ImgHTMLAttributes } from "react";
import { useBrand } from "@/contexts/BrandContext";

/** Logo da marca configurado na página "Marca" do painel (com o logo padrão como reserva). */
const BrandLogo = ({ alt, ...props }: ImgHTMLAttributes<HTMLImageElement>) => {
  const { logoSrc, site_name } = useBrand();
  return <img src={logoSrc} alt={alt ?? site_name} {...props} />;
};
export default BrandLogo;
