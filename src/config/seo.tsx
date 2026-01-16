import type { TFunction } from "i18next";

export const populateDrugMeta = (t: TFunction, name: string, country: string) => {
  const metaTitle =  t("seo.drugMetaTitle", { name, country });
  const metaDesc = t("seo.drugMetaDesc", { name, country });
  return { metaTitle, metaDesc };
};

export const commonOpenGraph = (
  title: string,
  description: string,
  canonical: string,
  image = 'https://plusmed.uz/og-image.jpg'
) => (
  <>
    <meta name="title" content={title} />
    <meta name="description" content={description} />

    <link rel="canonical" href={canonical} />

    <meta property="og:type" content="website" />
    <meta property="og:url" content={canonical} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={image} />
    <meta property="twitter:card" content="summary-large-image" />
    <meta property="twitter:url" content={canonical} />
    <meta property="twitter:title" content={title} />
    <meta property="twitter:description" content={description} />
    <meta property="twitter:image" content={image} />
  </>
);
