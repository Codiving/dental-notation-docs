"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

import { FdiTeethWithPlaceholder } from "dental-notation";
import { useState } from "react";
import NotationDescription from "./NotationDescription";
import { ChartSlot, permanentSlots, switchSelectedSlots } from "./chart";

const DentalNotationTest = () => {
  const { text } = useLanguage();
  const [slots, setSlots] = useState<ChartSlot[]>(permanentSlots);
  const [selectedTeeth, setSelectedTeeth] = useState<FdiTeethWithPlaceholder[]>(
    [],
  );

  const switchSelected = () => {
    setSlots((current) => switchSelectedSlots(current, selectedTeeth));
    setSelectedTeeth([]);
  };

  return (
    <section>
      <h3 className="sectionTitle mt80">{text.demoTitle}</h3>
      <p className="mb20">{text.demoBody}</p>
      {(["fdi", "universal", "palmer"] as const).map((notationType) => (
        <div className="mb80" key={notationType}>
          <NotationDescription
            notationType={notationType}
            slots={slots}
            selectedTeeth={selectedTeeth}
            onChangeSelectedTeeth={setSelectedTeeth}
            onSwitchSelected={switchSelected}
            onReset={() => {
              setSlots(permanentSlots());
              setSelectedTeeth([]);
            }}
            isTest
          />
        </div>
      ))}
    </section>
  );
};

export default DentalNotationTest;
