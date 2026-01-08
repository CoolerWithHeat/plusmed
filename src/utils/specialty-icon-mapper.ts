/**
 * Maps specialty codes to their corresponding icon paths.
 * This function uses the specialty code (not the localized name) to determine the correct icon.
 *
 * @param specialtyCode - The code of the specialty (e.g., "gynecologist", "cardiologist")
 * @returns The path to the icon for the specialty
 */
export const getIconForSpecialtyCode = (specialtyCode: string): string => {
	if (!specialtyCode) {
		return "/icons/diseases/dis-oreders.svg";
	}

	const code = specialtyCode.toLowerCase();

	// Gynecologist
	if (code.includes("gynecolog")) {
		return "/icons/diseases/gynecological-problems.svg";
	}

	// Cardiologist / Heart
	if (code.includes("cardiolog") || code.includes("heart")) {
		return "/icons/diseases/heart-issues.svg";
	}

	// Dermatologist / Skin
	if (code.includes("dermatolog") || code.includes("skin")) {
		return "/icons/diseases/skin-diseases.svg";
	}

	// Neurologist / Nerves
	if (code.includes("neurolog") || code.includes("nerve")) {
		return "/icons/diseases/nerves.svg";
	}

	// Psychologist / Psychiatrist
	if (code.includes("psycholog") || code.includes("psychiatr")) {
		return "/icons/diseases/headache.svg";
	}

	// Dentist / Stomatologist
	if (code.includes("stomatolog") || code.includes("dentist")) {
		return "/icons/diseases/dental-problems.svg";
	}

	// Pulmonologist / Lungs
	if (
		code.includes("pulmonolog") ||
		code.includes("lung") ||
		code.includes("asthma")
	) {
		return "/icons/diseases/lung-diseases.svg";
	}

	// Endocrinologist
	if (code.includes("endocrinolog") || code.includes("hormonal")) {
		return "/icons/diseases/hormonal-disorders.svg";
	}

	// Diabetes / Diabetologist
	if (code.includes("diabet")) {
		return "/icons/diseases/diabetes-mellitus.svg";
	}

	// Urologist
	if (code.includes("urolog")) {
		return "/icons/diseases/prostate.svg";
	}

	// Allergologist
	if (code.includes("allergolog") || code.includes("allergy")) {
		return "/icons/diseases/allergies.svg";
	}

	// ENT / Otorhinolaryngologist
	if (code.includes("otorhinolaryngolog") || code.includes("ent")) {
		return "/icons/diseases/throad-nose.svg";
	}

	// Pediatrician
	if (code.includes("pediatr") || code.includes("children")) {
		return "/icons/diseases/childhood-diseases.svg";
	}

	// Traumatologist / Orthopedist
	if (
		code.includes("traumatolog") ||
		code.includes("orthoped") ||
		code.includes("trauma")
	) {
		return "/icons/diseases/traume.svg";
	}

	// Gastroenterologist
	if (code.includes("gastroenterolog") || code.includes("digestive")) {
		return "/icons/diseases/dis-oreders.svg";
	}

	// Rheumatologist
	if (code.includes("rheumatolog") || code.includes("joint")) {
		return "/icons/diseases/joint-injuries.svg";
	}

	// Obstetrician / Pregnancy
	if (code.includes("obstetric") || code.includes("pregnancy")) {
		return "/icons/diseases/preganacy.svg";
	}

	// Therapist / General Practitioner
	if (code.includes("therapist") || code.includes("general")) {
		return "/icons/diseases/blood-presure.svg";
	}

	// Infectious diseases
	if (code.includes("infection") || code.includes("infectious")) {
		return "/icons/diseases/cold.svg";
	}

	// Nephrologist
	if (code.includes("nephrolog") || code.includes("kidney")) {
		return "/icons/diseases/stones-in-kindey.svg";
	}

	// Oncologist
	if (code.includes("oncolog") || code.includes("cancer")) {
		return "/icons/diseases/adenoma.svg";
	}

	// Surgeon
	if (code.includes("surgeon") || code.includes("surgery")) {
		return "/icons/diseases/backpain-diseases.svg";
	}

	// Ophthalmologist
	if (code.includes("ophthalmolog") || code.includes("eye")) {
		return "/icons/diseases/ear.svg";
	}

	// Default fallback
	return "/icons/diseases/dis-oreders.svg";
};
