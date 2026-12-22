"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

import { convertTeethWithPlaceholder } from "dental-notation";
import { TestProps } from "./NotationDescription";
import { ChartSlot, slotValue } from "./chart";

interface ToothProps extends TestProps {
  chartSlot: ChartSlot;
}

const Tooth = ({
  chartSlot,
  notationType,
  isTest = false,
  selectedTeeth = [],
  onChangeSelectedTeeth,
}: ToothProps) => {
  const { text } = useLanguage();
  const tooth = slotValue(chartSlot);
  const value = convertTeethWithPlaceholder([tooth], notationType)[0];
  const selected = selectedTeeth.includes(tooth);
  const placeholder = chartSlot.kind === "placeholder";
  const className = `tooth${placeholder ? " placeholder" : ""}${selected ? " selected" : ""}`;
  const label = `${notationType} ${value}${placeholder ? ` (${text.placeholderLabel})` : ""}`;

  return isTest ? (
    <button
      type="button"
      className={className}
      aria-label={label}
      aria-pressed={selected}
      onClick={() =>
        onChangeSelectedTeeth?.(
          selected
            ? selectedTeeth.filter((value) => value !== tooth)
            : [...selectedTeeth, tooth],
        )
      }
    >
      {value}
    </button>
  ) : (
    <span className={className} title={label}>
      {value}
    </span>
  );
};

export default Tooth;
