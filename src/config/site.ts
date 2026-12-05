/**
 * Nome padrão da marca. O nome em uso vem da página "Marca" do painel (tabela brand_settings);
 * este valor só vale enquanto ela carrega ou se não houver configuração salva.
 */
export const SITE_NAME = "The Best Cloud";

export const formatPageTitle = (subject?: string, siteName: string = SITE_NAME) =>
  subject ? `${subject} | ${siteName}` : siteName;
