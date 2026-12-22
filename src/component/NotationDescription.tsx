"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

import {
  FdiTeethWithPlaceholder,
  NotationType,
  convertTeeth,
  convertTeethWithPlaceholder,
  formatTeeth,
  getToothSlots,
  isFdiTooth,
  switchDentition,
} from "dental-notation";
import TeethGrid from "./TeethGrid";
import { ChartSlot } from "./chart";

const names = { fdi: "FDI", universal: "Universal", palmer: "Palmer" };

export interface TestProps {
  notationType: NotationType;
  isTest?: boolean;
  selectedTeeth?: readonly FdiTeethWithPlaceholder[];
  onChangeSelectedTeeth?: (teeth: FdiTeethWithPlaceholder[]) => void;
}

interface NotationDescriptionProps extends TestProps {
  slots?: readonly ChartSlot[];
  onSwitchSelected?: () => void;
  onReset?: () => void;
}

const Output = ({ code, value }: { code: string; value: string }) => {
  const { text } = useLanguage();
  return (
    <div className="apiOutput">
      <code>{code}</code>
      <pre>{value || text.emptySelection}</pre>
    </div>
  );
};

const NotationDescription = ({
  notationType,
  isTest = false,
  slots = getToothSlots("fdi", "permanent"),
  selectedTeeth = [],
  onChangeSelectedTeeth,
  onSwitchSelected,
  onReset,
}: NotationDescriptionProps) => {
  const { text } = useLanguage();
  // Preserve the source notation shown in this chart for every example.
  const clinical = selectedTeeth.filter(isFdiTooth);
  const displayedClinical = convertTeeth(clinical, notationType);
  const displayedSelection = convertTeethWithPlaceholder(
    selectedTeeth,
    notationType,
  );
  // Branches retain homogeneous array types when notation is chosen at runtime.
  const formatted = (type: "range" | "individual") => {
    switch (notationType) {
      case "fdi":
        return formatTeeth(clinical, type);
      case "universal":
        return formatTeeth(convertTeeth(clinical, "universal"), type);
      case "palmer":
        return formatTeeth(convertTeeth(clinical, "palmer"), type);
    }
  };

  return (
    <section>
      <div className="chartHeading">
        <h3>
          {names[notationType]} {text.notationLabel}
        </h3>
        {isTest && (
          <div className="chartActions">
            <button
              type="button"
              disabled={!selectedTeeth.length}
              onClick={onSwitchSelected}
            >
              {text.switchDentition}
            </button>
            <button
              type="button"
              disabled={!selectedTeeth.length}
              onClick={() => onChangeSelectedTeeth?.([])}
            >
              {text.clearSelection}
            </button>
            <button type="button" onClick={onReset}>
              {text.resetChart}
            </button>
          </div>
        )}
      </div>
      {!isTest && <h4 className="mb20">{text.permanentTitle}</h4>}
      <TeethGrid
        slots={slots}
        notationType={notationType}
        isTest={isTest}
        selectedTeeth={selectedTeeth}
        onChangeSelectedTeeth={onChangeSelectedTeeth}
      />
      {isTest ? (
        <div className="outputs" aria-live="polite">
          <Output
            code={text.selectedValues}
            value={JSON.stringify(displayedSelection)}
          />
          <Output
            code={text.clinicalValues}
            value={JSON.stringify(displayedClinical)}
          />
          <Output
            code={'formatTeeth(teeth, "range")'}
            value={formatted("range")}
          />
          <Output
            code={'formatTeeth(teeth, "individual")'}
            value={formatted("individual")}
          />
          {(["fdi", "universal", "palmer"] as const)
            .filter((to) => to !== notationType)
            .map((to) => (
              <Output
                key={to}
                code={`convertTeeth(teeth, "${to}")`}
                value={JSON.stringify(convertTeeth(clinical, to))}
              />
            ))}
          <Output
            code={`switchDentition(selectedValues) — ${names[notationType]}`}
            value={JSON.stringify(
              convertTeethWithPlaceholder(
                switchDentition(selectedTeeth),
                notationType,
              ),
            )}
          />
        </div>
      ) : (
        <>
          <h4 className="mb20 mt20">{text.deciduousTitle}</h4>
          <TeethGrid
            slots={getToothSlots("fdi", "deciduous")}
            notationType={notationType}
          />
        </>
      )}
    </section>
  );
};

export default NotationDescription;
