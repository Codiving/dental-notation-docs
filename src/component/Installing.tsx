"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

const Installing = () => {
  const { text } = useLanguage();
  return (
    <section>
      <h3 className="sectionTitle mt80">{text.installingTitle}</h3>
      <p className="mb20">{text.installingBody}</p>
      <div className="installCommands">
        <p>{text.usingNpm}</p>
        <code>npm install dental-notation</code>
        <p>{text.usingYarn}</p>
        <code>yarn add dental-notation</code>
        <p>{text.usingPnpm}</p>
        <code>pnpm add dental-notation</code>
      </div>
    </section>
  );
};

export default Installing;
