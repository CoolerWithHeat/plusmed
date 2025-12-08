import { useTranslation } from "react-i18next";

export default function HeroStats() {
    const { t } = useTranslation();

    const stats = [
        {
            value: '400',
            label: t('navigationLinks.doctors')
        },
        {
            value: '100 000',
            label: t('navigationLinks.users')
        }
    ]

    return <div className="flex items-center rounded-xs justify-between">
        <div className="flex items-center gap-2">
            {stats?.map((stat, index) => {
                return <div key={index}>
                    <h2 className="text-primary font-semibold text-xl">
                        {stat.value}
                    </h2>
                </div>
            })}
        </div>
    </div>
}