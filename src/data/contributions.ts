import type { ContributionItem } from "./types";

export const contributions: ContributionItem[] = [
  {
    id: "t3-code",
    project: "T3 Code",
    summary: {
      en: "Reported two bugs in long-running agent threads. A maintainer has fixed one, and I have an open pull request for the other.",
      pt: "Relatei dois bugs em threads de agentes de longa duração. Um mantenedor já corrigiu um deles, e tenho um pull request aberto para o outro.",
    },
    links: [
      {
        label: { en: "PR #68929", pt: "PR #68929" },
        url: "https://github.com/pingdotgg/t3code/pull/68929",
      },
      {
        label: { en: "Issue #66830", pt: "Issue #66830" },
        url: "https://github.com/pingdotgg/t3code/issues/66830",
      },
    ],
  },
  {
    id: "tucano",
    project: "Tucano",
    summary: {
      en: "Designed Tuco, an optional mascot, and opened the pull request that adds him behind a setting.",
      pt: "Desenhei o Tuco, um mascote opcional, e abri o pull request que o adiciona atrás de uma configuração.",
    },
    links: [
      {
        label: { en: "PR #1191", pt: "PR #1191" },
        url: "https://github.com/eduwxyz/tucano/pull/1191",
      },
    ],
  },
  {
    id: "laravel-rust",
    project: "Laravel for Rust",
    summary: {
      en: "Proposed a change to how its test macro builds async code.",
      pt: "Propus uma mudança em como a macro de testes monta o código assíncrono.",
    },
    links: [
      {
        label: { en: "Issue #1671", pt: "Issue #1671" },
        url: "https://github.com/laravel/rust-framework/issues/1671",
      },
    ],
  },
  {
    id: "capacitor",
    project: "Capacitor",
    summary: {
      en: "Reported an Android build that produces a broken signed APK.",
      pt: "Relatei um build Android que gera um APK assinado com defeito.",
    },
    links: [
      {
        label: { en: "Issue #8106", pt: "Issue #8106" },
        url: "https://github.com/ionic-team/capacitor/issues/8106",
      },
    ],
  },
];
