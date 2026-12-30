import type { ContributionItem } from "./types";

export const contributions: ContributionItem[] = [
  {
    id: "laravel-rust",
    project: "Laravel for Rust",
    summary: {
      en: "Proposed boxing test futures in #[laravel::test] so rustc compiles the Tokio runtime and Application::scope once per return type instead of once per test—cutting a 3,510-test binary from OOM (>10 GiB RAM) to 97s and 541–588 MiB.",
      pt: "Propus encapsular futures em Box no #[laravel::test] para que o rustc compile o runtime Tokio e Application::scope uma vez por tipo de retorno em vez de uma vez por teste—levando um binário de 3.510 testes de OOM (>10 GiB RAM) para 97s e 541–588 MiB.",
    },
    links: [
      {
        label: { en: "Issue #1671", pt: "Issue #1671" },
        url: "https://github.com/laravel/rust-framework/issues/1671",
      },
    ],
  },
  {
    id: "t3-code",
    project: "T3 Code",
    summary: {
      en: "Reporting bugs and writing pull requests for issues related to Antigravity integration and long-running agent threads.",
      pt: "Relatando bugs e escrevendo pull requests para issues relacionadas à integração com o Antigravity e threads de agentes de longa duração.",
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
