"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

const Example = ({ children }: { children: string }) => (
  <pre className="example">
    <code>{children}</code>
  </pre>
);

const ApiReference = () => {
  const { text } = useLanguage();
  return (
    <section>
      <h2 className="sectionTitle mt80">{text.apiTitle}</h2>
      <p>{text.apiIntroduction}</p>
      <h3 className="apiTitle">convertTeeth</h3>
      <p>{text.convertDescription}</p>
      <Example>{`import { convertTeeth, FDI_PERMANENT_TEETH } from "dental-notation";

convertTeeth([18, 55], "universal"); // ["1", "A"]
convertTeeth(["1", "A"], "palmer"); // ["8UR", "EUR"]
convertTeeth(FDI_PERMANENT_TEETH, "universal"); // UniversalTeeth[]
convertTeeth([], "fdi"); // []`}</Example>
      <h3 className="apiTitle">convertTeethWithPlaceholder</h3>
      <p>{text.placeholderDescription}</p>
      <Example>{`import { convertTeethWithPlaceholder } from "dental-notation";

convertTeethWithPlaceholder([58, 55], "universal"); // ["A2", "A"]
convertTeethWithPlaceholder(["A2", "A"], "palmer"); // ["HUR", "EUR"]`}</Example>
      <h3 className="apiTitle">switchDentition</h3>
      <p>{text.switchDescription}</p>
      <Example>{`import { switchDentition } from "dental-notation";

switchDentition([18, 51, 17, 52]); // [58, 11, 57, 12]
switchDentition(["1", "E"]); // ["A2", "8"]
switchDentition(["8UR"]); // ["HUR"]
switchDentition(switchDentition([18, 51])); // [18, 51]`}</Example>
      <h3 className="apiTitle">formatTeeth</h3>
      <p>{text.formatDescription}</p>
      <Example>{`import { formatTeeth } from "dental-notation";

formatTeeth([18, 17, 15]); // "#18-17, #15"
formatTeeth([18, 17], "individual", "Tooth "); // "Tooth 18, Tooth 17"
formatTeeth([11, 51], "individual"); // "#11, #51"
formatTeeth(["8", "E"]); // "#8, #E"
formatTeeth(["EUR", "DUR"]); // "EUR-DUR"
formatTeeth([]); // ""`}</Example>
      <h3 className="apiTitle">
        isFdiTooth · isUniversalTooth · isPalmerTooth
      </h3>
      <p>{text.guardsDescription}</p>
      <Example>{`import { isFdiTooth, isUniversalTooth, isPalmerTooth } from "dental-notation";

isFdiTooth(18); // true
isFdiTooth(58); // false — ${text.placeholderComment}
isUniversalTooth("1"); // true
isUniversalTooth(1); // false — ${text.wrongValueTypeComment}
isPalmerTooth("HUR"); // false — ${text.placeholderComment}`}</Example>
      <h3 className="apiTitle">getToothSlots</h3>
      <p>{text.slotsDescription}</p>
      <Example>{`import { getToothSlots } from "dental-notation";

const slots = getToothSlots("fdi", "deciduous");
slots[0]; // { quadrant: "upper-right", slot: 1, kind: "placeholder", tooth: null, placeholder: 58 }
slots[3]; // { quadrant: "upper-right", slot: 4, kind: "tooth", tooth: 55 }

for (const slot of slots) {
  const value = slot.kind === "tooth" ? slot.tooth : slot.placeholder;
}`}</Example>
      <h3 className="apiTitle">{text.constantsTitle}</h3>
      <p>{text.constantsDescription}</p>
      <h3 className="apiTitle">{text.errorsTitle}</h3>
      <p>{text.errorsDescription}</p>
      <Example>{`convertTeeth([58] as any, "fdi");
// ${text.throwsComment} "Invalid mixed or unknown tooth notation: 58"
convertTeeth([18, undefined] as any, "universal");
// ${text.throwsComment} "Invalid mixed or unknown tooth notation: undefined"
formatTeeth([18, "1"] as any);
// ${text.throwsComment} "Invalid mixed or unknown tooth notation: 1"
convertTeeth([], "other" as any); // ${text.throwsComment} "Unknown target notation: other"
formatTeeth([], "other" as any); // ${text.throwsComment} "Unknown format type: other"
getToothSlots("other" as any, "permanent"); // ${text.throwsComment} "Unknown notation: other"
getToothSlots("fdi", "other" as any); // ${text.throwsComment} "Unknown dentition: other"`}</Example>
      <h3 className="apiTitle">{text.migrationTitle}</h3>
      <p>{text.migrationDescription}</p>
      <Example>{`convertTeethWithTmp → convertTeethWithPlaceholder
switchTeethWithTmp → switchDentition
getTeethString → formatTeeth
isExistFdiTooth → isFdiTooth
isExistUniversalTooth → isUniversalTooth
isExistPalmerTooth → isPalmerTooth`}</Example>
    </section>
  );
};

export default ApiReference;
