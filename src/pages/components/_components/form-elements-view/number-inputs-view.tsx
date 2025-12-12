 

import { Label } from "@/components";
import { NumberInput } from "@/components/ui/number-input";
import { Showcase } from "../card-overview";

const NumberInputShowcases = () => {
  return (
    <div className="grid grid-cols-1 gap-6 md:gap-8 lg:gap-10 justify-items-center">
      <Showcase title="Number input" size="lg">
        <div className="flex flex-col gap-4 rounded-md border border-border w-full max-w-md p-4 md:p-6">
          <Label htmlFor="minMaxInput" className="text-sm md:text-base">
            With min = 10 and max = 100
          </Label>
          <NumberInput
            id="minMaxInput"
            placeholder="Enter number"
            min={10}
            max={100}
            defaultValue={10}
          />

          <Label htmlFor="suffixPreffixInput" className="text-sm md:text-base">
            With suffix and prefix
          </Label>

          <NumberInput
            id="suffixPreffixInput"
            placeholder="Amount"
            prefix="$"
            suffix=" USD"
            defaultValue={100}
          />

          <Label htmlFor="decimalInput" className="text-sm md:text-base">
            With decimals (decimalScale = 2)
          </Label>

          <NumberInput
            id="decimalInput"
            placeholder="Enter decimal number"
            decimalScale={2}
          />

          <Label htmlFor="stepper" className="text-sm md:text-base">
            With stepper = 5
          </Label>

          <NumberInput id="stepper" placeholder="Step by 5" stepper={5} />

          <Label htmlFor="formatting" className="text-sm md:text-base">
            With formatting for thousand separator
          </Label>

          <NumberInput
            id="formatting"
            placeholder="Formatting"
            thousandSeparator={","}
          />
        </div>
      </Showcase>
    </div>
  );
};

export default NumberInputShowcases;