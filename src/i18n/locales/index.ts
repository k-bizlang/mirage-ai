import { SupportedLang } from "../../types";
import { LocaleBundle } from "../types";
import { KO_BUNDLE, EN_BUNDLE } from "./ko_en";
import { ZH_BUNDLE, JA_BUNDLE, VI_BUNDLE, ID_BUNDLE } from "./zh_ja_vi_id";
import { MN_BUNDLE, UZ_BUNDLE, RU_BUNDLE } from "./mn_uz_ru";
import { AR_BUNDLE, ES_BUNDLE, FR_BUNDLE } from "./ar_es_fr";

export const LOCALE_BUNDLES: Record<SupportedLang, LocaleBundle> = {
  ko: KO_BUNDLE,
  en: EN_BUNDLE,
  vi: VI_BUNDLE,
  id: ID_BUNDLE,
  mn: MN_BUNDLE,
  uz: UZ_BUNDLE,
  ru: RU_BUNDLE,
  ar: AR_BUNDLE,
  zh: ZH_BUNDLE,
  ja: JA_BUNDLE,
  es: ES_BUNDLE,
  fr: FR_BUNDLE,
};
