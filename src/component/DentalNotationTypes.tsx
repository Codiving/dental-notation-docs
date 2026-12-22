"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

import NotationDescription from "./NotationDescription";

const DentalNotationTypes = () => {
  const { text } = useLanguage();
  return (
    <section>
      <h3 className="sectionTitle mt80">{text.typesTitle}</h3>
      <div id="PlaceholderDescription">
        <p>{text.typesLayout}</p>
        <p>{text.typesPlaceholders}</p>
        <p>{text.typesApis}</p>
      </div>
      {(["fdi", "universal", "palmer"] as const).map((notationType) => (
        <div className="mb80" key={notationType}>
          <NotationDescription notationType={notationType} />
        </div>
      ))}
    </section>
  );
};

export default DentalNotationTypes;
