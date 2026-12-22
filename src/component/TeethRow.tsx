"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

import { ToothQuadrant } from "dental-notation";
import { TestProps } from "./NotationDescription";
import Tooth from "./Tooth";
import { ChartSlot } from "./chart";

interface TeethRowProps extends TestProps {
  slots: readonly ChartSlot[];
  quadrant: ToothQuadrant;
}

const TeethRow = ({ slots, quadrant, ...props }: TeethRowProps) => {
  const { text } = useLanguage();
  return (
    <div className="teethQuadrant">
      <p className="quadrantTitle">{text[quadrant]}</p>
      <div className="teethRow">
        {slots.map((slot) => (
          <Tooth key={slot.slot} chartSlot={slot} {...props} />
        ))}
      </div>
    </div>
  );
};

export default TeethRow;
