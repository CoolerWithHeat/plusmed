export const getAgeLabel = (age: number, lang: string) => {

  if (lang === "uz-UZ") return "yosh";
  if (lang === "en-US") return age === 1 ? "year" : "years";

  if (age % 100 >= 11 && age % 100 <= 14) return "лет";

  if (age % 10 === 1) return "год";
  if ([2, 3, 4].includes(age % 10)) return "года";

  return "лет";
};
