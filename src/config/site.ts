/** Nome da marca usado em todos os títulos de aba. Troque aqui para mudar no site inteiro. */
export const SITE_NAME = "The Best Cloud";

export const formatPageTitle = (subject?: string) =>
  subject ? `${subject} | ${SITE_NAME}` : SITE_NAME;
