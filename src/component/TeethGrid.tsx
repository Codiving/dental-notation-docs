import { ToothQuadrant } from "dental-notation";
import { TestProps } from "./NotationDescription";
import TeethRow from "./TeethRow";
import { ChartSlot } from "./chart";

interface TeethGridProps extends TestProps {
  slots: readonly ChartSlot[];
}

const quadrants: ToothQuadrant[] = [
  "upper-right",
  "upper-left",
  "lower-right",
  "lower-left",
];

const TeethGrid = ({ slots, ...props }: TeethGridProps) => (
  <div className="chartScroll">
    <div className="teethGrid">
      {quadrants.map((quadrant) => (
        <TeethRow
          key={quadrant}
          quadrant={quadrant}
          slots={slots.filter((slot) => slot.quadrant === quadrant)}
          {...props}
        />
      ))}
    </div>
  </div>
);

export default TeethGrid;
