import type {LangCode} from '@/src/constants/seo';

export type BastelarRegion = 'us' | 'de' | 'es' | 'uk' | 'g';

export type GlobalBlockId = 'training' | 'building' | 'finance';

export interface EcosystemTool {
  id: string;
  name: string;
  url: string;
  region: BastelarRegion;
  globalBlock?: GlobalBlockId;
  category: string;
  shortDesc: {
    en: string;
    es: string;
    de: string;
  };
}

/**
 * Centralized fallback configuration when previewed outside the final
 * bastelar.com/<region>/<project>/ subfolder structure.
 */
export const CURRENT_APP_ECOSYSTEM_CONFIG = {
  fallbackRegion: 'g' as BastelarRegion,
  currentToolId: 'earnaicue',
  currentToolName: 'EarnAICue',
  currentToolUrl: 'https://bastelar.com/g/earnaicue/',
  hubUrl: 'https://bastelar.com/',
} as const;

export const REGION_MATRIX_VIEWS: Array<{
  region: BastelarRegion;
  url: string;
  labels: {en: string; es: string; de: string};
}> = [
  {
    region: 'us',
    url: 'https://bastelar.com/?region=us',
    labels: {en: 'United States', es: 'Estados Unidos', de: 'USA'},
  },
  {
    region: 'de',
    url: 'https://bastelar.com/?region=de',
    labels: {en: 'Germany', es: 'Alemania', de: 'Deutschland'},
  },
  {
    region: 'es',
    url: 'https://bastelar.com/?region=es',
    labels: {en: 'Spain', es: 'España', de: 'Spanien'},
  },
  {
    region: 'uk',
    url: 'https://bastelar.com/?region=uk',
    labels: {en: 'United Kingdom', es: 'Reino Unido', de: 'Vereinigtes Königreich'},
  },
  {
    region: 'g',
    url: 'https://bastelar.com/?region=g',
    labels: {en: 'Global Hub', es: 'Global', de: 'Global'},
  },
];

export const BASTELAR_TOOLS_CATALOG: EcosystemTool[] = [
  // REGION /us/ — United States
  {
    id: 'paycheckcue',
    name: 'PaycheckCue',
    url: 'https://bastelar.com/us/paycheckcue/',
    region: 'us',
    category: 'income',
    shortDesc: {
      en: 'Net take-home pay simulator',
      es: 'Simulador de salario neto en EE. UU.',
      de: 'US-Nettogehalt-Simulator',
    },
  },
  {
    id: 'relocatepaycue',
    name: 'RelocatePayCue',
    url: 'https://bastelar.com/us/relocatepaycue/',
    region: 'us',
    category: 'mobility',
    shortDesc: {
      en: 'City relocation pay comparator',
      es: 'Comparador salarial por traslado',
      de: 'Gehaltsvergleich bei Umzug',
    },
  },
  {
    id: 'hourlypaycue',
    name: 'HourlyPayCue',
    url: 'https://bastelar.com/us/hourlypaycue/',
    region: 'us',
    category: 'income',
    shortDesc: {
      en: 'Hourly vs. annual pay breakdown',
      es: 'Equivalencia de tarifa por hora y salario anual',
      de: 'Stundenlohn- und Jahresvergleich',
    },
  },
  {
    id: 'statemovecue',
    name: 'StateMoveCue',
    url: 'https://bastelar.com/us/statemovecue/',
    region: 'us',
    category: 'tax',
    shortDesc: {
      en: 'State tax move impact comparator',
      es: 'Comparador fiscal al cambiar de estado',
      de: 'Steuervergleich bei Bundesstaat-Wechsel',
    },
  },
  {
    id: 'raisebonus401kcue',
    name: 'RaiseBonus401kCue',
    url: 'https://bastelar.com/us/raisebonus401kcue/',
    region: 'us',
    category: 'savings',
    shortDesc: {
      en: 'Raise, bonus & 401(k) allocation model',
      es: 'Simulador de subida, bonus y 401(k)',
      de: 'Gehaltserhöhung, Bonus & 401(k)-Modell',
    },
  },
  {
    id: 'calentitycue',
    name: 'CalEntityCue',
    url: 'https://bastelar.com/us/calentitycue/',
    region: 'us',
    category: 'business',
    shortDesc: {
      en: 'California LLC vs. S-Corp comparator',
      es: 'Comparador LLC frente a S-Corp en California',
      de: 'LLC- vs. S-Corp-Vergleich (Kalifornien)',
    },
  },
  {
    id: 'capgainscue',
    name: 'CapGainsCue',
    url: 'https://bastelar.com/us/capgainscue/',
    region: 'us',
    category: 'tax',
    shortDesc: {
      en: 'US capital gains tax scenario simulator',
      es: 'Simulador de plusvalías en EE. UU.',
      de: 'US-Kapitalertragsteuer-Simulator',
    },
  },
  {
    id: 'usacacliffcue',
    name: 'UsaAcaCliffCue',
    url: 'https://bastelar.com/us/usacacliffcue/',
    region: 'us',
    category: 'health',
    shortDesc: {
      en: 'ACA subsidy & MAGI threshold simulator',
      es: 'Simulador de umbrales de subsidio ACA',
      de: 'ACA-Zuschuss- und Schwellen-Simulator',
    },
  },
  {
    id: 'usmfjvsmfscue',
    name: 'UsMfjVsMfsCue',
    url: 'https://bastelar.com/us/usmfjvsmfscue/',
    region: 'us',
    category: 'tax',
    shortDesc: {
      en: 'Joint vs. separate filing comparator',
      es: 'Comparador de declaración conjunta o separada',
      de: 'Vergleich Einzel- vs. Zusammenveranlagung',
    },
  },
  {
    id: 'usstateyearcue',
    name: 'UsStateYearCue',
    url: 'https://bastelar.com/us/usstateyearcue/',
    region: 'us',
    category: 'tax',
    shortDesc: {
      en: 'Multi-state year-end tax planning guide',
      es: 'Guía de cierre fiscal multiestado',
      de: 'Jahresend-Steuerleitfaden nach Bundesstaat',
    },
  },
  {
    id: 'w2vs1099cue',
    name: 'W2Vs1099Cue',
    url: 'https://bastelar.com/us/w2vs1099cue/',
    region: 'us',
    category: 'business',
    shortDesc: {
      en: 'W-2 employee vs. 1099 contractor comparator',
      es: 'Comparador empleado W-2 frente a autónomo 1099',
      de: 'W-2-Angestellt vs. 1099-Selbstständig',
    },
  },
  {
    id: 'ushealthplancue',
    name: 'UsHealthPlanCue',
    url: 'https://bastelar.com/us/ushealthplancue/',
    region: 'us',
    category: 'health',
    shortDesc: {
      en: 'HDHP, PPO & out-of-pocket plan comparator',
      es: 'Comparador de planes médicos y franquicia',
      de: 'US-Krankenversicherungs-Vergleich',
    },
  },
  {
    id: 'ushomecoveragecue',
    name: 'UsHomeCoverageCue',
    url: 'https://bastelar.com/us/ushomecoveragecue/',
    region: 'us',
    category: 'protection',
    shortDesc: {
      en: 'Homeowners coverage & deductible guide',
      es: 'Guía de cobertura y franquicia de hogar',
      de: 'Wohngebäude-Deckungsleitfaden (US)',
    },
  },
  {
    id: 'uslifecoveragecue',
    name: 'UsLifeCoverageCue',
    url: 'https://bastelar.com/us/uslifecoveragecue/',
    region: 'us',
    category: 'protection',
    shortDesc: {
      en: 'Term life protection sizing simulator',
      es: 'Simulador de capital de seguro de vida',
      de: 'Risikolebens-Bedarfssimulator (US)',
    },
  },
  {
    id: 'usstatebenefitcue',
    name: 'UsStateBenefitCue',
    url: 'https://bastelar.com/us/usstatebenefitcue/',
    region: 'us',
    category: 'benefits',
    shortDesc: {
      en: 'State benefit eligibility & phase-out guide',
      es: 'Guía de prestaciones estatales y umbrales',
      de: 'Leitfaden zu US-Bundesstaatsleistungen',
    },
  },
  {
    id: 'usequitycue',
    name: 'UsEquityCue',
    url: 'https://bastelar.com/us/usequitycue/',
    region: 'us',
    category: 'wealth',
    shortDesc: {
      en: 'RSU, ISO & equity compensation simulator',
      es: 'Simulador de RSU, opciones y equity',
      de: 'RSU- & Mitarbeiterbeteiligungs-Simulator',
    },
  },

  // REGION /de/ — Germany
  {
    id: 'bruttonettocue',
    name: 'BruttoNettoCue',
    url: 'https://bastelar.com/de/bruttonettocue/',
    region: 'de',
    category: 'income',
    shortDesc: {
      en: 'German gross-to-net salary simulator',
      es: 'Simulador de salario bruto a neto en Alemania',
      de: 'Brutto-Netto-Gehaltssimulator',
    },
  },
  {
    id: 'grunderwerbcue',
    name: 'GrunderwerbCue',
    url: 'https://bastelar.com/de/grunderwerbcue/',
    region: 'de',
    category: 'housing',
    shortDesc: {
      en: 'German property transfer & closing cost model',
      es: 'Simulador de gastos de compra inmobiliaria (DE)',
      de: 'Grunderwerbsteuer- & Kaufnebenkosten-Simulator',
    },
  },
  {
    id: 'detaxgainscue',
    name: 'DeTaxGainsCue',
    url: 'https://bastelar.com/de/detaxgainscue/',
    region: 'de',
    category: 'tax',
    shortDesc: {
      en: 'Abgeltungsteuer & allowance comparator',
      es: 'Simulador de impuestos sobre plusvalías (DE)',
      de: 'Abgeltungsteuer- & Freibetrag-Simulator',
    },
  },
  {
    id: 'devorabcue',
    name: 'DeVorabCue',
    url: 'https://bastelar.com/de/devorabcue/',
    region: 'de',
    category: 'tax',
    shortDesc: {
      en: 'Vorabpauschale ETF tax simulator',
      es: 'Simulador fiscal de ETF Vorabpauschale',
      de: 'Vorabpauschale-Simulator für ETFs',
    },
  },
  {
    id: 'dewohngeldcue',
    name: 'DeWohngeldCue',
    url: 'https://bastelar.com/de/dewohngeldcue/',
    region: 'de',
    category: 'housing',
    shortDesc: {
      en: 'Wohngeld housing benefit orientation guide',
      es: 'Guía orientativa de ayuda de vivienda Wohngeld',
      de: 'Wohngeld-Orientierungssimulator',
    },
  },
  {
    id: 'dejahrescue',
    name: 'DeJahresCue',
    url: 'https://bastelar.com/de/dejahrescue/',
    region: 'de',
    category: 'tax',
    shortDesc: {
      en: 'Year-end tax optimization checklist (DE)',
      es: 'Recorrido de cierre fiscal anual en Alemania',
      de: 'Jahresend-Steuercheck und Leitfaden',
    },
  },
  {
    id: 'angestelltvsselbstcue',
    name: 'AngestelltVsSelbstCue',
    url: 'https://bastelar.com/de/angestelltvsselbstcue/',
    region: 'de',
    category: 'business',
    shortDesc: {
      en: 'Employee vs. self-employed comparator (DE)',
      es: 'Comparador asalariado frente a autónomo (DE)',
      de: 'Vergleich Angestellt vs. Selbstständig',
    },
  },
  {
    id: 'deelterngeldcue',
    name: 'DeElterngeldCue',
    url: 'https://bastelar.com/de/deelterngeldcue/',
    region: 'de',
    category: 'benefits',
    shortDesc: {
      en: 'Elterngeld parental allowance planner',
      es: 'Simulador de prestación parental Elterngeld',
      de: 'Elterngeld-Planungssimulator',
    },
  },
  {
    id: 'deselbstbeteiligungcue',
    name: 'DeSelbstbeteiligungCue',
    url: 'https://bastelar.com/de/deselbstbeteiligungcue/',
    region: 'de',
    category: 'protection',
    shortDesc: {
      en: 'Insurance deductible break-even comparator',
      es: 'Comparador de franquicias de seguro (DE)',
      de: 'Selbstbeteiligungs-Vergleichsmodell',
    },
  },
  {
    id: 'degkvpkvcue',
    name: 'DeGkvPkvCue',
    url: 'https://bastelar.com/de/degkvpkvcue/',
    region: 'de',
    category: 'health',
    shortDesc: {
      en: 'GKV statutory vs. PKV private health comparator',
      es: 'Comparador sanidad pública GKV vs. privada PKV',
      de: 'GKV- vs. PKV-Langzeitvergleich',
    },
  },
  {
    id: 'derisikolebencue',
    name: 'DeRisikoLebenCue',
    url: 'https://bastelar.com/de/derisikolebencue/',
    region: 'de',
    category: 'protection',
    shortDesc: {
      en: 'Term life coverage sizing model (DE)',
      es: 'Simulador de cobertura de vida en Alemania',
      de: 'Risikolebensversicherung-Bedarfssimulator',
    },
  },

  // REGION /es/ — Spain
  {
    id: 'generaalquiler',
    name: 'GeneraAlquiler',
    url: 'https://bastelar.com/es/generaalquiler/',
    region: 'es',
    category: 'housing',
    shortDesc: {
      en: 'Rental contract & clause drafting guide (ES)',
      es: 'Guía y generador estructurado de alquiler',
      de: 'Mietvertrags-Leitfaden (Spanien)',
    },
  },
  {
    id: 'rentaclara',
    name: 'RentaClara',
    url: 'https://bastelar.com/es/rentaclara/',
    region: 'es',
    category: 'tax',
    shortDesc: {
      en: 'Spanish IRPF annual return simulator',
      es: 'Simulador orientativo de IRPF y Renta',
      de: 'Spanischer IRPF-Steuersimulator',
    },
  },
  {
    id: 'ayudaszona',
    name: 'AyudasZona',
    url: 'https://bastelar.com/es/ayudaszona/',
    region: 'es',
    category: 'benefits',
    shortDesc: {
      en: 'Regional grants & aid directory guide (ES)',
      es: 'Guía de ayudas públicas por comunidad',
      de: 'Übersicht regionaler Förderungen (ES)',
    },
  },
  {
    id: 'trimestreclaro',
    name: 'TrimestreClaro',
    url: 'https://bastelar.com/es/trimestreclaro/',
    region: 'es',
    category: 'business',
    shortDesc: {
      en: 'Quarterly IVA & IRPF freelancer simulator (ES)',
      es: 'Simulador trimestral de IVA e IRPF para autónomos',
      de: 'Quartalssteuer-Simulator für Selbstständige (ES)',
    },
  },
  {
    id: 'tramitecue',
    name: 'TramiteCue',
    url: 'https://bastelar.com/es/tramitecue/',
    region: 'es',
    category: 'admin',
    shortDesc: {
      en: 'Step-by-step administrative procedures guide',
      es: 'Recorrido guiado de trámites administrativos',
      de: 'Behördengänge-Leitfaden (Spanien)',
    },
  },
  {
    id: 'alquilercue',
    name: 'AlquilerCue',
    url: 'https://bastelar.com/es/alquilercue/',
    region: 'es',
    category: 'housing',
    shortDesc: {
      en: 'Rental yield & net landlord margin model',
      es: 'Simulador de rentabilidad neta del alquiler',
      de: 'Mietrendite-Simulator (Spanien)',
    },
  },
  {
    id: 'irpfcierrecue',
    name: 'IrpfCierreCue',
    url: 'https://bastelar.com/es/irpfcierrecue/',
    region: 'es',
    category: 'tax',
    shortDesc: {
      en: 'Year-end IRPF deduction & closing guide',
      es: 'Simulador de cierre anual de IRPF y deducciones',
      de: 'IRPF-Jahresabschluss-Simulator (ES)',
    },
  },
  {
    id: 'imvcapicue',
    name: 'ImvCapiCue',
    url: 'https://bastelar.com/es/imvcapicue/',
    region: 'es',
    category: 'benefits',
    shortDesc: {
      en: 'IMV income & asset threshold simulator',
      es: 'Simulador de umbrales de renta y patrimonio IMV',
      de: 'IMV-Einkommens- & Vermögenssimulator (ES)',
    },
  },
  {
    id: 'escumplimientocue',
    name: 'EscuCumplimientoCue',
    url: 'https://bastelar.com/es/escumplimientocue/',
    region: 'es',
    category: 'compliance',
    shortDesc: {
      en: 'Small-business compliance calendar & guide',
      es: 'Guía y calendario de cumplimiento normativo',
      de: 'Compliance-Leitfaden für KMU (ES)',
    },
  },

  // REGION /uk/ — United Kingdom
  {
    id: 'ukpropertytaxcue',
    name: 'UkPropertyTaxCue',
    url: 'https://bastelar.com/uk/ukpropertytaxcue/',
    region: 'uk',
    category: 'housing',
    shortDesc: {
      en: 'UK SDLT, LBTT & LTT property tax simulator',
      es: 'Simulador de impuestos inmobiliarios en Reino Unido',
      de: 'UK-Immobiliensteuer-Simulator (SDLT)',
    },
  },
  {
    id: 'ukcapgainscue',
    name: 'UkCapGainsCue',
    url: 'https://bastelar.com/uk/ukcapgainscue/',
    region: 'uk',
    category: 'tax',
    shortDesc: {
      en: 'UK Capital Gains Tax & allowance model',
      es: 'Simulador de plusvalías CGT en Reino Unido',
      de: 'UK-Kapitalertragsteuer-Simulator (CGT)',
    },
  },
  {
    id: 'ukapril5cue',
    name: 'UkApril5Cue',
    url: 'https://bastelar.com/uk/ukapril5cue/',
    region: 'uk',
    category: 'tax',
    shortDesc: {
      en: '5 April UK tax year-end planning guide',
      es: 'Guía de cierre fiscal del 5 de abril en Reino Unido',
      de: 'UK-Steuerjahresende-Leitfaden (5. April)',
    },
  },
  {
    id: 'ukuctapercue',
    name: 'UkUcTaperCue',
    url: 'https://bastelar.com/uk/ukuctapercue/',
    region: 'uk',
    category: 'benefits',
    shortDesc: {
      en: 'Universal Credit earnings taper simulator',
      es: 'Simulador de reducción gradual Universal Credit',
      de: 'Universal-Credit-Taper-Simulator (UK)',
    },
  },
  {
    id: 'ukhicbccue',
    name: 'UkHicbcCue',
    url: 'https://bastelar.com/uk/ukhicbccue/',
    region: 'uk',
    category: 'tax',
    shortDesc: {
      en: 'High Income Child Benefit Charge simulator',
      es: 'Simulador de ajuste HICBC por ingresos altos',
      de: 'HICBC-Kindergeld-Schwellensimulator (UK)',
    },
  },
  {
    id: 'ukexcesscue',
    name: 'UkExcessCue',
    url: 'https://bastelar.com/uk/ukexcesscue/',
    region: 'uk',
    category: 'protection',
    shortDesc: {
      en: 'Insurance excess vs. premium comparator',
      es: 'Comparador de franquicia y prima de seguro (UK)',
      de: 'Selbstbehalt-Vergleichsmodell (UK)',
    },
  },
  {
    id: 'ukhomecovercue',
    name: 'UkHomeCoverCue',
    url: 'https://bastelar.com/uk/ukhomecovercue/',
    region: 'uk',
    category: 'protection',
    shortDesc: {
      en: 'UK buildings & contents cover guide',
      es: 'Guía de cobertura de vivienda y contenido (UK)',
      de: 'UK-Wohngebäude- & Hausrat-Leitfaden',
    },
  },
  {
    id: 'uklifecovercue',
    name: 'UkLifeCoverCue',
    url: 'https://bastelar.com/uk/uklifecovercue/',
    region: 'uk',
    category: 'protection',
    shortDesc: {
      en: 'UK life insurance protection sizing simulator',
      es: 'Simulador de protección familiar de vida (UK)',
      de: 'UK-Lebensversicherung-Bedarfssimulator',
    },
  },

  // GLOBAL /g/ — 3 Structured Blocks
  {
    id: 'salescue',
    name: 'SalesCue',
    url: 'https://bastelar.com/g/salescue/',
    region: 'g',
    globalBlock: 'training',
    category: 'training',
    shortDesc: {
      en: 'Consultative sales & B2B pipeline guide',
      es: 'Guía práctica de ventas consultivas y cierre B2B',
      de: 'Leitfaden für beratenden B2B-Vertrieb',
    },
  },
  {
    id: 'capitalpath',
    name: 'CapitalPath',
    url: 'https://bastelar.com/g/capitalpath/',
    region: 'g',
    globalBlock: 'training',
    category: 'training',
    shortDesc: {
      en: 'Structured financial literacy learning path',
      es: 'Recorrido formativo de planificación patrimonial',
      de: 'Strukturierter Lernpfad für Finanzkompetenz',
    },
  },
  {
    id: 'roofsolarcue',
    name: 'RoofSolarCue',
    url: 'https://bastelar.com/g/roofsolarcue/',
    region: 'g',
    globalBlock: 'building',
    category: 'building',
    shortDesc: {
      en: 'Rooftop solar sizing & payback simulator',
      es: 'Simulador de dimensionado solar y amortización',
      de: 'Dach-Photovoltaik- & Amortisationssimulator',
    },
  },
  {
    id: 'ebaycue',
    name: 'EbayCue',
    url: 'https://bastelar.com/g/ebaycue/',
    region: 'g',
    globalBlock: 'finance',
    category: 'finance',
    shortDesc: {
      en: 'Marketplace fee & net margin simulator',
      es: 'Simulador de comisiones y margen neto de venta',
      de: 'Marktplatzgebühren- & Margensimulator',
    },
  },
  {
    id: 'amortizacue',
    name: 'AmortizaCue',
    url: 'https://bastelar.com/g/amortizacue/',
    region: 'g',
    globalBlock: 'finance',
    category: 'finance',
    shortDesc: {
      en: 'Loan amortization & early-payoff comparator',
      es: 'Comparador de amortización anticipada de préstamos',
      de: 'Tilgungs- & Sondertilgungs-Simulator',
    },
  },
  {
    id: 'indexcue',
    name: 'IndexCue',
    url: 'https://bastelar.com/g/indexcue/',
    region: 'g',
    globalBlock: 'finance',
    category: 'finance',
    shortDesc: {
      en: 'Long-term index compounding simulator',
      es: 'Simulador de acumulación en fondos indexados',
      de: 'Langfrist-Indexfonds-Simulator',
    },
  },
  {
    id: 'seqriskcue',
    name: 'SeqRiskCue',
    url: 'https://bastelar.com/g/seqriskcue/',
    region: 'g',
    globalBlock: 'finance',
    category: 'finance',
    shortDesc: {
      en: 'Sequence-of-returns withdrawal stress simulator',
      es: 'Simulador de riesgo de secuencia de retornos',
      de: 'Renditereihenfolge-Risikosimulator',
    },
  },
  {
    id: 'remotehubcue',
    name: 'RemoteHubCue',
    url: 'https://bastelar.com/g/remotehubcue/',
    region: 'g',
    globalBlock: 'finance',
    category: 'finance',
    shortDesc: {
      en: 'Global remote work hubs & cost comparator',
      es: 'Comparador de destinos y costes para trabajo remoto',
      de: 'Vergleich globaler Remote-Work-Standorte',
    },
  },
];

export function detectRegionFromPathname(pathname?: string): {
  region: BastelarRegion;
  detectedFromPath: boolean;
} {
  const path =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '');
  const match = /(?:^|\/)(us|de|es|uk|g)(?:\/|$)/i.exec(path);
  if (match) {
    return {
      region: match[1].toLowerCase() as BastelarRegion,
      detectedFromPath: true,
    };
  }
  return {
    region: CURRENT_APP_ECOSYSTEM_CONFIG.fallbackRegion,
    detectedFromPath: false,
  };
}

export function getPrimaryLangForRegion(region: BastelarRegion): LangCode | null {
  switch (region) {
    case 'us':
    case 'uk':
      return 'en';
    case 'de':
      return 'de';
    case 'es':
      return 'es';
    case 'g':
    default:
      return null;
  }
}

export function getToolsByRegion(region: BastelarRegion): EcosystemTool[] {
  return BASTELAR_TOOLS_CATALOG.filter((tool) => tool.region === region);
}

export function getGlobalToolsByBlock(block: GlobalBlockId): EcosystemTool[] {
  return BASTELAR_TOOLS_CATALOG.filter(
    (tool) => tool.region === 'g' && tool.globalBlock === block
  );
}

export function getRegionForDisplay(
  detectedRegion: BastelarRegion,
  lang: LangCode
): Exclude<BastelarRegion, 'g'> {
  if (detectedRegion !== 'g') return detectedRegion;
  if (lang === 'es') return 'es';
  if (lang === 'de') return 'de';
  return 'us';
}

/**
 * Curated 4-tool continuity chain per region:
 * Income/Self-employment -> Taxes/Margin -> Sales/Wealth -> Mobility/Protection
 */
export function getNextStepsTools(
  detectedRegion: BastelarRegion,
  lang: LangCode
): EcosystemTool[] {
  const activeRegional = getRegionForDisplay(detectedRegion, lang);
  const picksByRegion: Record<Exclude<BastelarRegion, 'g'>, string[]> = {
    es: ['trimestreclaro', 'rentaclara', 'irpfcierrecue', 'alquilercue'],
    us: ['w2vs1099cue', 'calentitycue', 'hourlypaycue', 'capgainscue'],
    de: ['angestelltvsselbstcue', 'bruttonettocue', 'detaxgainscue', 'dejahrescue'],
    uk: ['ukapril5cue', 'ukcapgainscue', 'ukpropertytaxcue', 'uklifecovercue'],
  };

  const ids = picksByRegion[activeRegional];
  return ids
    .map((id) => BASTELAR_TOOLS_CATALOG.find((t) => t.id === id))
    .filter((t): t is EcosystemTool => Boolean(t));
}

export function getShortDescForLang(tool: EcosystemTool, lang: LangCode): string {
  if (lang === 'es') return tool.shortDesc.es;
  if (lang === 'de') return tool.shortDesc.de;
  return tool.shortDesc.en;
}
