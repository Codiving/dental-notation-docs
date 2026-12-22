"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

const Introduction = () => {
  const { text } = useLanguage();
  return (
    <section>
      <h2 className="sectionTitle">{text.introductionTitle}</h2>
      <p>{text.introductionBody}</p>
    </section>
  );
};

export default Introduction;
