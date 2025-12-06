interface ShowCaseProps {
    title: string;
    children: React.ReactNode;
    elementClassName?: string;
    titleClassName?: string;
}

export const Showcase = ({ title, children, elementClassName, titleClassName }: ShowCaseProps) => (
    <div className={`border ${title === "Buttons – With Full Width1" ? "w-[62%]" : "w-[30%]"} rounded-xl bg-card shadow-sm p-8 flex flex-col gap-5 items-center justify-center text-center`}>
        <h3 className={`text-xl font-semibold ${titleClassName}`}>{title}</h3>
        <div className={`flex justify-center ${elementClassName}`}>{children}</div>
    </div>
)