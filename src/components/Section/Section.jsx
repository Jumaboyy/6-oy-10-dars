import React from "react";
import { useTranslation } from "react-i18next";
import sectionn from "../../assets/section.svg";


export default function BoostSection() {
  const { t } = useTranslation();

  return (
    <section
  className="bg-white text-black text-center py-20"
  style={{ backgroundImage: `url(${sectionn})`, backgroundSize: "cover" }}
>
      <h2 className="text-4xl font-bold mb-6">{t("boost.title")}</h2>

      <button className="bg-[#2acfcf] hover:bg-[#9be3e2] text-white font-semibold py-3 px-8 rounded-full transition-all duration-300">
        {t("boost.button")}
      </button>
    </section>
  );
}