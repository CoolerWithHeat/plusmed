// import { Button } from "@/components/ui/button";
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuItem,
//     DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { useTranslation } from "react-i18next";
// import { useAuth } from "@/hooks/useAuth";
// import { toast } from "sonner";
// import { useEffect, useState } from "react";

// import uz from "@/assets/images/language-uzb.svg";
// import ru from "@/assets/images/language-ru.svg";
// import en from "@/assets/images/language-uk.svg";
// import sel from "@/assets/images/language-select.svg";
// import { useMutation } from "@tanstack/react-query";
// import { privateAxios } from "@/services";

// const languages = [
//     { code: 'uz', name: "O'zbek", flag: uz },
//     { code: 'ru', name: 'Русский', flag: ru },
//     { code: 'en', name: 'English', flag: en },
// ];

// export default function LanguageSwitcher() {
//     const { i18n } = useTranslation();
//     const { user } = useAuth();
//     const [hover, setHover] = useState(false);
//     const [open, setOpen] = useState(false);
//     const { mutateAsync: persistLanguagePreference } = useMutation({
//         mutationFn: ({ userId, language }: { userId: string; language: string }) =>
//             privateAxios.patch("users/current-lang", { userId, language }),
//     });

//     const showFull = hover || open;
//     const normalizedLanguage =
//         i18n.language?.split("-")[0] || languages[0].code;
//     const currentLanguage =
//         languages.find((lang) => lang.code === normalizedLanguage) || languages[0];

//     const changeLanguage = async (langCode: string) => {
//         await i18n.changeLanguage(langCode);
//         localStorage.setItem("i18nextLng", langCode);

//         if (user?.id) {
//             try {
//                 await persistLanguagePreference({
//                     userId: user.id,
//                     language: langCode === "uz" ? "UZB" : langCode === "ru" ? "RUS" : "ENG",
//                 });
//             } catch (error) {
//                 console.error("Error updating language preference via API:", error);
//                 toast.error("Failed to save language preference");
//             }
//         }
//     };

//     return (
//         <DropdownMenu onOpenChange={setOpen}>
//             <DropdownMenuTrigger
//                 className="transition-all duration-300"
//                 asChild
//                 onMouseEnter={() => setHover(true)}
//                 onMouseLeave={() => setHover(false)}
//             >
//                 <Button
//                     variant="ghost"
//                     size="sm"
//                     className="group bg-[#F4F4F4] border-[#F4F4F4] p-1.5 rounded-full outline-none focus:outline-none hover:bg-[#E8E8E8] transition-all duration-300 min-w-9"
//                 >

//                     {!showFull && (
//                         <img
//                             className="w-5 h-5 min-w-5 min-h-5"
//                             src={currentLanguage.flag}
//                             alt={`${currentLanguage.name} flag`}
//                         />
//                     )}

//                     {showFull && (
//                         <div className="flex gap-1.5 items-center justify-center transition-all duration-300">
//                             <img
//                                 className="w-5 h-5"
//                                 src={currentLanguage.flag}
//                                 alt={`${currentLanguage.name} flag`}
//                             />
//                             <p className="text-[12px] group-[]:text-black ">{currentLanguage.name}</p>
//                             <img src={sel} alt="select image" className="w-3 h-3" />
//                         </div>
//                     )}
//                 </Button>
//             </DropdownMenuTrigger>

//             <DropdownMenuContent align="end" className="flex flex-col justify-start w-full items-start">
//                 {languages.map((language) => (
//                     <DropdownMenuItem
//                         key={language.code}
//                         className={`w-full flex flex-row items-center gap-2 cursor-pointer ${currentLanguage.code === language.code ? "bg-accent text-white" : ""
//                             }`}
//                         onClick={() => changeLanguage(language.code)}
//                     >
//                         <img
//                             className="w-4 h-4"
//                             src={language.flag}
//                             alt={`${language.name} flag`}
//                         />
//                         {language.name}
//                     </DropdownMenuItem>
//                 ))}
//             </DropdownMenuContent>
//         </DropdownMenu>
//     );
// }
