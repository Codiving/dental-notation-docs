import {
  FdiTeethWithPlaceholder,
  ToothSlot,
  getToothSlots,
  isFdiTooth,
  switchDentition,
} from "dental-notation";

export type ChartSlot = ToothSlot<FdiTeethWithPlaceholder>;
export const slotValue = (slot: ChartSlot): FdiTeethWithPlaceholder =>
  slot.kind === "tooth" ? slot.tooth : slot.placeholder;

export const switchSelectedSlots = (
  slots: readonly ChartSlot[],
  selected: readonly FdiTeethWithPlaceholder[],
): ChartSlot[] =>
  slots.map((slot) => {
    if (!selected.includes(slotValue(slot))) return slot;
    const value = switchDentition([slotValue(slot)])[0];
    return isFdiTooth(value)
      ? {
          quadrant: slot.quadrant,
          slot: slot.slot,
          kind: "tooth",
          tooth: value,
        }
      : {
          quadrant: slot.quadrant,
          slot: slot.slot,
          kind: "placeholder",
          tooth: null,
          placeholder: value,
        };
  });

export const permanentSlots = () => getToothSlots("fdi", "permanent");
