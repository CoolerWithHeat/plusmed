export const phoneNumberAutoFormat = (phoneNumber: string): string => {
  if (!phoneNumber) return "";

  return phoneNumber
    .replace(/\D/g, "")
    .replace(
      /^(998)(\d{2})(\d{3})(\d{2})(\d{2})$/,
      "+$1 $2 $3 $4 $5"
    );
};
