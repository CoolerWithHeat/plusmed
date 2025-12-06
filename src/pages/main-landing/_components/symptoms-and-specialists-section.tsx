import Specialists from "./specialists"
import SymptomsCarousel from "./symptoms-carousel"

const SymptomsAndSpecialistsSection = () => {
    return (
        <div className="w-full min-h-300">
            <SymptomsCarousel />
            < Specialists />
        </div>
    )
}

export default SymptomsAndSpecialistsSection