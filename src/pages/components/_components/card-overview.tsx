interface ShowCaseProps {
  title: string;
  children: React.ReactNode;
  elementClassName?: string;
  titleClassName?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "full";
  width?: string;
  padding?: string;
}

export const Showcase = ({
  title,
  children,
  elementClassName,
  titleClassName,
  size = "md",
  width,
  padding,
}: ShowCaseProps) => {
  const sizeConfig = {
    xs: {
      container: "max-w-[250px] rounded-md p-4 gap-3",
      title: "text-base font-semibold",
    },
    sm: {
      container: "max-w-300 rounded-lg p-4 md:p-6 gap-4",
      title: "text-lg font-semibold",
    },
    md: {
      container: "max-w-400 rounded-xl p-6 md:p-8 gap-5",
      title: "text-xl font-semibold",
    },
    lg: {
      container: "max-w-500 rounded-xl p-6 md:p-8 gap-5",
      title: "text-xl font-semibold",
    },
    xl: {
      container: "max-w-600 rounded-2xl p-6 md:p-10 gap-6",
      title: "text-2xl font-semibold",
    },
    full: {
      container: "w-full rounded-2xl p-6 md:p-10 gap-6",
      title: "text-2xl font-semibold",
    },
  };

  const config = sizeConfig[size];
  const containerWidth =
    width ||
    `w-full ${size !== "full" ? sizeConfig[size].container.split(" ")[0] : ""}`;

  return (
    <div
      className={`border bg-card shadow-sm flex flex-col items-center justify-center text-center ${containerWidth} ${config.container
        .split(" ")
        .slice(1)
        .join(" ")} ${padding || ""} ${elementClassName}`}
    >
      <h3 className={`${config.title} ${titleClassName}`}>{title}</h3>
      <div className={`flex justify-center w-full ${elementClassName}`}>
        {children}
      </div>
    </div>
  );
};
