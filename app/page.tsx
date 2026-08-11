"use client";

import { FormEvent, useMemo, useState } from "react";

type Fact = {
  fact: string;
  source_url: string;
  published_at: string;
  confidence: "high" | "medium" | "low";
};

type WorkImplication = {
  area: string;
  impact: string;
  action: string;
  confidence: "high" | "medium" | "low";
};

type Brief = {
  date_kst: string;
  headline: string;
  executive_summary: string;
  facts: Fact[];
  causal_chain: string[];
  work: {
    relevance: "high" | "medium" | "low";
    summary: string;
    implications: WorkImplication[];
    question_today: string;
  };
  market: {
    summary: string;
    related_assets: string[];
    scenarios: {
      upside: string;
      downside: string;
      neutral: string;
    };
    watch_today: string[];
    watch_long_term: string[];
    falsifier: string;
  };
  share: {
    meeting_line: string;
    stock_line: string;
    icebreaker: string;
  };
  unknowns: string[];
  disclaimer: string;
};

const demoBrief: Brief = {
  date_kst: "2026-08-09",
  headline: "미국 7월 고용 -2.3만 명, 자동차 고용은 오히려 증가",
  executive_summary:
    "미국 전체 고용과 이전 수치는 약했지만 민간 고용과 자동차·부품 고용은 증가했습니다. 현대자동차 관점에서는 전체 침체로 단정하기보다 미국 판매·딜러 재고·인센티브가 실제로 같은 방향인지 확인해야 합니다.",
  facts: [
    {
      fact: "7월 미국 비농업 고용은 전월보다 2만 3천 명 감소했고 실업률은 4.1%였습니다.",
      source_url: "https://www.bls.gov/news.release/empsit.nr0.htm",
      published_at: "2026-08-07 08:30 ET",
      confidence: "high",
    },
    {
      fact: "5월과 6월 비농업 고용은 합계 10만 3천 명 하향 수정됐습니다.",
      source_url: "https://www.bls.gov/news.release/empsit.nr0.htm",
      published_at: "2026-08-07 08:30 ET",
      confidence: "high",
    },
    {
      fact: "민간 고용은 3만 명, 제조업은 5천 명, 자동차·부품 고용은 7천 9백 명 증가한 반면 소매업은 1만 9천 4백 명 감소했습니다.",
      source_url: "https://www.bls.gov/news.release/empsit.b.htm",
      published_at: "2026-08-07 08:30 ET",
      confidence: "high",
    },
  ],
  causal_chain: [
    "미국 전체 고용과 이전 수치 약화",
    "금리 기대와 소비 심리 변화 가능성",
    "자동차 판매·재고·인센티브에서 실제 영향 확인",
  ],
  work: {
    relevance: "high",
    summary:
      "고용 감소를 자동차 수요 감소와 동일시하지 말고 미국 판매, 딜러 재고, 인센티브, 자동차 금융 지표가 같은 방향인지 분리해서 확인해야 합니다.",
    implications: [
      {
        area: "전략·영업",
        impact: "고용 약화가 소비 심리와 자동차 구매 시점에 영향을 줄 수 있습니다.",
        action: "차종별 판매, 인센티브, 딜러 재고를 전월·전년과 비교합니다.",
        confidence: "medium",
      },
      {
        area: "구매·SCM",
        impact: "수요 둔화 우려와 환율·금리 변화가 조달과 재고 판단에 함께 영향을 줄 수 있습니다.",
        action: "환율, 운송비, 부품 재고와 미국 판매 흐름을 같은 대시보드에서 확인합니다.",
        confidence: "medium",
      },
    ],
    question_today:
      "미국 고용의 약화가 우리 판매 지표에도 보입니까, 아니면 아직은 고용과 자동차 수요가 갈리고 있습니까?",
  },
  market: {
    summary:
      "고용 감소만으로 기술주 상승이나 자동차주 하락을 단정할 수 없습니다. 시장이 금리 부담 완화와 경기 둔화 중 어느 쪽으로 해석하는지 가격과 판매 변수로 확인해야 합니다.",
    related_assets: ["미국 2년물·10년물 국채", "Nasdaq", "자동차·산업재", "USD/KRW"],
    scenarios: {
      upside: "국채금리가 내려가면서 소비와 자동차 판매가 버티면 장기 성장주의 할인율 부담이 완화될 수 있습니다.",
      downside: "금리 하락과 소비·자동차 판매 둔화가 함께 나타나면 경기민감 업종에 부담이 될 수 있습니다.",
      neutral: "금리와 업종 반응이 엇갈리면 CPI와 다음 판매·재고 지표 전까지 방향성이 약할 수 있습니다.",
    },
    watch_today: ["미국 2년물·10년물 국채금리", "달러와 원/달러", "Nasdaq 대비 경기민감주 상대강도", "미국 자동차 판매·인센티브·딜러 재고"],
    watch_long_term: ["미국 CPI", "소비와 자동차 판매", "자동차 금융 연체·승인율"],
    falsifier: "소비와 자동차 판매가 유지되고 자동차 고용 증가가 이어지면 광범위한 수요 침체 해석은 약해집니다.",
  },
  share: {
    meeting_line:
      "미국 고용은 2만 3천 명 줄었지만 민간은 3만 명, 자동차·부품은 7천 9백 명 늘었습니다. 전체 침체로 단정하기보다 미국 판매와 딜러 재고가 실제로 꺾이는지 따로 보겠습니다.",
    stock_line:
      "고용이 약하다고 바로 기술주 상승으로 연결하기보다 2년물 금리와 소비, 자동차 판매가 같은 방향인지 확인해야겠습니다.",
    icebreaker:
      "전체 일자리는 줄었는데 자동차 고용은 늘었더라고요. 우리 현장에서는 판매와 고용 중 어느 쪽이 먼저 변하고 있나요?",
  },
  unknowns: ["발표 이후 금리·주가 반응의 지속성", "자동차 판매와 딜러 재고의 실제 변화", "자동차 금융 지표"],
  disclaimer: "본 내용은 정보 제공 및 교육 목적이며 특정 자산의 매수·매도를 권유하지 않습니다.",
};

const confidenceLabel = { high: "높음", medium: "중간", low: "낮음" } as const;
const GEMINI_MODEL = "gemini-2.5-flash";
const confidenceSchema = { type: "string", enum: ["high", "medium", "low"] } as const;
const briefResponseSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    date_kst: { type: "string", format: "date" },
    headline: { type: "string" },
    executive_summary: { type: "string" },
    facts: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          fact: { type: "string" },
          source_url: { type: "string" },
          published_at: { type: "string" },
          confidence: confidenceSchema,
        },
        required: ["fact", "source_url", "published_at", "confidence"],
      },
    },
    causal_chain: { type: "array", items: { type: "string" } },
    work: {
      type: "object",
      additionalProperties: false,
      properties: {
        relevance: confidenceSchema,
        summary: { type: "string" },
        implications: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            properties: {
              area: { type: "string" },
              impact: { type: "string" },
              action: { type: "string" },
              confidence: confidenceSchema,
            },
            required: ["area", "impact", "action", "confidence"],
          },
        },
        question_today: { type: "string" },
      },
      required: ["relevance", "summary", "implications", "question_today"],
    },
    market: {
      type: "object",
      additionalProperties: false,
      properties: {
        summary: { type: "string" },
        related_assets: { type: "array", items: { type: "string" } },
        scenarios: {
          type: "object",
          additionalProperties: false,
          properties: {
            upside: { type: "string" },
            downside: { type: "string" },
            neutral: { type: "string" },
          },
          required: ["upside", "downside", "neutral"],
        },
        watch_today: { type: "array", items: { type: "string" } },
        watch_long_term: { type: "array", items: { type: "string" } },
        falsifier: { type: "string" },
      },
      required: ["summary", "related_assets", "scenarios", "watch_today", "watch_long_term", "falsifier"],
    },
    share: {
      type: "object",
      additionalProperties: false,
      properties: {
        meeting_line: { type: "string" },
        stock_line: { type: "string" },
        icebreaker: { type: "string" },
      },
      required: ["meeting_line", "stock_line", "icebreaker"],
    },
    unknowns: { type: "array", items: { type: "string" } },
    disclaimer: { type: "string" },
  },
  required: [
    "date_kst",
    "headline",
    "executive_summary",
    "facts",
    "causal_chain",
    "work",
    "market",
    "share",
    "unknowns",
    "disclaimer",
  ],
} as const;

function todayKst() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function stripCodeFence(value: string) {
  return value
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function safeHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function isBrief(value: unknown): value is Brief {
  if (!value || typeof value !== "object") return false;
  const brief = value as Partial<Brief>;
  return Boolean(
    typeof brief.date_kst === "string" &&
    typeof brief.headline === "string" &&
    typeof brief.executive_summary === "string" &&
    Array.isArray(brief.facts) &&
    Array.isArray(brief.causal_chain) &&
    brief.work && Array.isArray(brief.work.implications) &&
    brief.market && Array.isArray(brief.market.related_assets) &&
    brief.market.scenarios &&
    brief.share &&
    Array.isArray(brief.unknowns) &&
    typeof brief.disclaimer === "string"
  );
}

function briefToMarkdown(brief: Brief) {
  const facts = brief.facts
    .map((item) => `- ${item.fact} ([원문](${item.source_url})) · 확신도 ${confidenceLabel[item.confidence]}`)
    .join("\n");
  const work = brief.work.implications
    .map((item) => `- **${item.area}**: ${item.impact}\n  - 오늘 할 일: ${item.action}`)
    .join("\n");
  return `# ${brief.headline}

${brief.executive_summary}

## 확인된 사실
${facts}

## 업무 영향
${brief.work.summary}

${work}

**오늘의 업무 질문**: ${brief.work.question_today}

## 주식·시장 관찰
${brief.market.summary}

- 상방 조건: ${brief.market.scenarios.upside}
- 하방 조건: ${brief.market.scenarios.downside}
- 중립 조건: ${brief.market.scenarios.neutral}
- 오늘 확인: ${brief.market.watch_today.join(" / ")}
- 중장기 확인: ${brief.market.watch_long_term.join(" / ")}
- 반증 변수: ${brief.market.falsifier}

## 동료에게 공유
- 회의용: ${brief.share.meeting_line}
- 주식 대화용: ${brief.share.stock_line}
- 아이스브레이킹: ${brief.share.icebreaker}

## 아직 모르는 것
${brief.unknowns.map((item) => `- ${item}`).join("\n")}

> ${brief.disclaimer}
`;
}

function buildPrompt(input: {
  date: string;
  company: string;
  role: string;
  customers: string;
  exposure: string;
  interests: string;
  horizon: string;
  news: string;
}) {
  return `당신은 한국 직장인을 위한 미국 뉴스 분석가다. 전날 미국 뉴스가 사용자의 업무와 관심 자산에 전달되는 경로를 설명하고, 오늘 확인할 질문과 변수를 제시한다.

[사용자 프로필]
- 기준일(KST): ${input.date}
- 회사·산업: ${input.company}
- 담당 직무: ${input.role}
- 주요 고객·공급망: ${input.customers}
- 미국 사업 노출: ${input.exposure}
- 관심 업종·종목·ETF: ${input.interests}
- 투자 관찰 기간: ${input.horizon}

[수집 뉴스]
${input.news}

[분석 규칙]
1. 사실과 해석을 분리한다.
2. 수집 뉴스에 포함된 URL과 발표 시각만 사실의 근거로 사용한다.
3. 기사에 없는 숫자, 발언, 가격을 만들지 않는다.
4. 매수·매도·목표가를 제시하지 않는다.
5. 시장 방향은 상방·하방·중립 조건으로 나눈다.
6. 업무 영향은 사용자 회사·직무·고객·공급망과 연결될 때만 작성한다.
7. 관련성이 낮으면 억지로 연결하지 않고 relevance를 low로 표시한다.
8. 각 해석이 틀렸음을 보여줄 반증 변수도 적는다.
9. 원문 신뢰도가 낮거나 사실을 확인할 수 없으면 unknowns에 넣는다.
10. 모든 문장은 한국어로 쓰되 고유명사와 티커는 원문을 유지한다.

[출력]
JSON만 출력한다. 마크다운 코드블록은 사용하지 않는다. 아래 필드를 모두 포함한다.
{
  "date_kst": "YYYY-MM-DD",
  "headline": "40자 이내",
  "executive_summary": "핵심 2~3문장",
  "facts": [{"fact":"", "source_url":"", "published_at":"", "confidence":"high|medium|low"}],
  "causal_chain": ["원인", "전달 경로", "가능한 결과"],
  "work": {
    "relevance":"high|medium|low",
    "summary":"",
    "implications":[{"area":"", "impact":"", "action":"", "confidence":"high|medium|low"}],
    "question_today":""
  },
  "market": {
    "summary":"",
    "related_assets":[],
    "scenarios":{"upside":"", "downside":"", "neutral":""},
    "watch_today":[],
    "watch_long_term":[],
    "falsifier":""
  },
  "share":{"meeting_line":"", "stock_line":"", "icebreaker":""},
  "unknowns":[],
  "disclaimer":"본 내용은 정보 제공 및 교육 목적이며 특정 자산의 매수·매도를 권유하지 않습니다."
}`;
}

export default function Home() {
  const [geminiKey, setGeminiKey] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [customers, setCustomers] = useState("");
  const [exposure, setExposure] = useState("");
  const [interests, setInterests] = useState("");
  const [horizon, setHorizon] = useState("오늘 시장 + 6~12개월");
  const [brief, setBrief] = useState<Brief | null>(null);
  const [searchSuggestionHtml, setSearchSuggestionHtml] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const canRun = useMemo(() => {
    const profileReady = company.trim() && role.trim() && interests.trim();
    return Boolean(geminiKey.trim() && profileReady && !loading);
  }, [company, geminiKey, interests, loading, role]);

  async function collectNewsWithGemini() {
    setStatus("Gemini가 전날 미국 뉴스와 공식 발표를 찾고 있습니다…");
    const searchPrompt = `현재 한국 날짜는 ${todayKst()}이다. Google Search를 반드시 사용해 미국 현지 기준 전날과 최근 36시간의 뉴스·공식 발표를 찾아라.

[사용자]
- 회사·산업: ${company}
- 직무: ${role}
- 주요 고객·공급망: ${customers || "미입력"}
- 미국 사업 노출: ${exposure || "미입력"}
- 관심 업종·종목·ETF: ${interests}

[선정 우선순위]
1. 미국 경제·시장·산업 전체에 파급력이 가장 큰 공식 발표와 주요 사건
2. 중요도가 비슷하면 사용자 산업·직무·고객·공급망과 직접 연결되는 뉴스
3. 관심 업종·종목·ETF의 실적, 공시, 규제, 투자·수주·제품 이벤트

[규칙]
- 최근 36시간의 가장 큰 뉴스를 먼저 찾고, 사용자 관심 주제에 억지로 한정하지 않는다.
- 가장 큰 뉴스가 사용자 관심 주제와 다르더라도 회사·업무·시장에 전달되는 경로가 분명하면 포함한다.
- 정부기관, SEC 공시, 기업 IR 등 1차 출처를 우선한다.
- 중요도와 사용자 관련성을 함께 고려해 최대 7개를 선택하고, 각 항목에 선정 이유를 한 문장으로 적는다.
- 각 뉴스마다 제목, 발표 시각, 확인된 숫자, 업무·시장에 연결될 수 있는 원인, 출처명을 적는다.
- 주가 상승·하락을 단정하거나 매수·매도를 추천하지 않는다.
- 링크는 Google Search 근거에 포함된 것만 사용한다.
- 결과는 한국어로 작성한다.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": geminiKey.trim(),
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: searchPrompt }] }],
        tools: [{ google_search: {} }],
        generationConfig: {
          temperature: 0.15,
          maxOutputTokens: 4500,
        },
      }),
      },
    );
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Gemini 뉴스 검색에 실패했습니다 (${response.status}). ${detail.slice(0, 220)}`);
    }
    const data = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
        groundingMetadata?: {
          groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
          searchEntryPoint?: { renderedContent?: string };
          webSearchQueries?: string[];
        };
      }>;
    };
    const candidate = data.candidates?.[0];
    const report = candidate?.content?.parts?.map((part) => part.text ?? "").join("\n").trim();
    if (!report) throw new Error("관련 뉴스를 찾지 못했습니다. 관심 업종이나 종목을 더 구체적으로 적어주세요.");
    const sources = (candidate?.groundingMetadata?.groundingChunks ?? [])
      .map((chunk, index) => {
        const web = chunk.web;
        return web?.uri ? `[출처 ${index + 1}] ${web.title ?? "원문"} | ${web.uri}` : "";
      })
      .filter(Boolean)
      .join("\n");
    setSearchSuggestionHtml(candidate?.groundingMetadata?.searchEntryPoint?.renderedContent ?? "");
    return `${report}\n\n[Google Search 확인 출처]\n${sources}`;
  }

  async function generateBrief(event: FormEvent) {
    event.preventDefault();
    if (!canRun) return;
    setLoading(true);
    setError("");
    setBrief(null);
    setSearchSuggestionHtml("");
    setCopied(false);
    try {
      const collectedNews = await collectNewsWithGemini();
      setStatus("팩트와 해석을 분리해 업무·주식 브리핑을 만들고 있습니다…");
      const prompt = buildPrompt({
        date: todayKst(),
        company,
        role,
        customers,
        exposure,
        interests,
        horizon,
        news: collectedNews,
      });
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey.trim(),
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 8192,
              thinkingConfig: { thinkingBudget: 1024 },
              responseMimeType: "application/json",
              responseJsonSchema: briefResponseSchema,
            },
          }),
        },
      );
      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`Gemini 분석에 실패했습니다 (${response.status}). ${detail.slice(0, 220)}`);
      }
      const data = (await response.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const raw = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("\n").trim();
      if (!raw) throw new Error("Gemini 응답에 분석 결과가 없습니다.");
      const parsed = JSON.parse(stripCodeFence(raw)) as unknown;
      if (!isBrief(parsed)) throw new Error("Gemini 응답 형식이 올바르지 않습니다. 잠시 후 다시 시도해 주세요.");
      setBrief(parsed);
      setStatus("");
      window.setTimeout(() => document.getElementById("brief-result")?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "브리핑을 만들지 못했습니다.");
      setStatus("");
    } finally {
      setLoading(false);
    }
  }

  function loadDemo() {
    setBrief(demoBrief);
    setSearchSuggestionHtml("");
    setError("");
    setStatus("");
    window.setTimeout(() => document.getElementById("brief-result")?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  async function copyBrief() {
    if (!brief) return;
    await navigator.clipboard.writeText(briefToMarkdown(brief));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function downloadBrief() {
    if (!brief) return;
    const blob = new Blob([briefToMarkdown(brief)], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${brief.date_kst}-mumu-morning-brief.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="무무 모닝 브리프 홈">
          <span className="brand-mark">M</span>
          <span>
            <strong>MUMU</strong>
            <small>MORNING BRIEF</small>
          </span>
        </a>
        <span className="privacy-badge">Gemini 키 하나 · 서버 저장 없음</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">어제 미국 뉴스 → 오늘의 업무와 주식</p>
          <h1>
            뉴스는 넘기고,
            <br />
            <em>오늘 할 말</em>만 준비하세요.
          </h1>
          <p className="hero-description">
            Gemini API 키 하나만 넣으세요. 전날 미국 뉴스 검색부터 팩트, 업무 영향,
            시장 시나리오, 동료에게 공유할 한마디까지 한 번에 정리합니다.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#builder">
              내 브리핑 만들기
            </a>
            <button className="button button-ghost" type="button" onClick={loadDemo}>
              API 키 없이 샘플 보기
            </button>
          </div>
        </div>
        <div className="hero-card" aria-label="브리핑 결과 예시">
          <div className="card-topline">
            <span>08.06 / KST</span>
            <span className="signal-dot">검증된 팩트</span>
          </div>
          <p className="card-kicker">MORNING EDGE</p>
          <h2>미국 고용은 정체,<br />업종별 온도 차는 확대</h2>
          <div className="hero-chain">
            <span>뉴스</span><b>→</b><span>업무</span><b>→</b><span>시장</span><b>→</b><span>한마디</span>
          </div>
          <blockquote>“우리도 미국 수요를 고객군별 주문과 재고로 나눠봐야겠습니다.”</blockquote>
        </div>
      </section>

      <section className="value-strip" aria-label="결과 구성">
        <div><b>01</b><span>확인된 팩트</span></div>
        <div><b>02</b><span>내 업무 영향</span></div>
        <div><b>03</b><span>주식 시나리오</span></div>
        <div><b>04</b><span>회의용 한마디</span></div>
      </section>

      <section className="builder-section" id="builder">
        <div className="section-heading">
          <p className="eyebrow">API 키 하나 · 1분 설정</p>
          <h2>내 관점으로 바꾸기</h2>
          <p>API 키는 이 탭의 메모리에만 머물며 새로고침하면 사라집니다.</p>
        </div>

        <form className="builder-grid" onSubmit={generateBrief}>
          <div className="form-panel">
            <div className="panel-heading">
              <span className="step-number">1</span>
              <div><h3>Gemini 연결</h3><p>Google AI Studio에서 무료로 발급할 수 있습니다.</p></div>
            </div>
            <label>
              <span>Gemini API 키 <i>필수</i></span>
              <input type="password" value={geminiKey} onChange={(event) => setGeminiKey(event.target.value)} placeholder="Google AI Studio에서 발급한 키" autoComplete="off" />
            </label>
            <a className="api-key-link" href="https://aistudio.google.com/api-keys" target="_blank" rel="noreferrer">Gemini API 키 만들기 ↗</a>
            <div className="security-note">
              <strong>키 취급 원칙</strong>
              <p>키는 브라우저 메모리에만 머물며 무무랩·Vercel 서버에 저장되지 않습니다. 입력 내용은 분석을 위해 Google Gemini로 직접 전송됩니다. 회사 기밀은 입력하지 마세요.</p>
            </div>
          </div>

          <div className="form-panel">
            <div className="panel-heading">
              <span className="step-number">2</span>
              <div><h3>업무·투자 프로필</h3><p>구체적일수록 억지 연결이 줄어듭니다.</p></div>
            </div>
            <div className="field-row">
              <label><span>회사·산업 <i>필수</i></span><input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="예: 건설기계 제조업" /></label>
              <label><span>담당 직무 <i>필수</i></span><input value={role} onChange={(event) => setRole(event.target.value)} placeholder="예: 전략기획·미국 영업" /></label>
            </div>
            <label><span>주요 고객·공급망</span><input value={customers} onChange={(event) => setCustomers(event.target.value)} placeholder="예: 미국 딜러, 철강·유압부품, 멕시코 공장" /></label>
            <label><span>미국 사업 노출</span><input value={exposure} onChange={(event) => setExposure(event.target.value)} placeholder="예: 매출 70%, 현지 생산·달러 결제" /></label>
            <label><span>관심 업종·종목·ETF <i>필수</i></span><input value={interests} onChange={(event) => setInterests(event.target.value)} placeholder="예: 산업재, CAT, DE, NVDA, QQQ" /></label>
            <label><span>관찰 기간</span><input value={horizon} onChange={(event) => setHorizon(event.target.value)} /></label>
          </div>

          <div className="form-panel source-panel">
            <div className="panel-heading">
              <span className="step-number">3</span>
              <div>
                <h3>자동 검색 범위</h3>
                <p>Gemini의 Google Search가 전날 미국 뉴스를 직접 찾습니다.</p>
              </div>
            </div>
            <div className="auto-search-preview">
              <span>Gemini 2.5 Flash + Google Search</span>
              <p>최근 36시간의 가장 큰 뉴스 · 내 업무와 관심 종목 연결 · 공식 원문 중심 · 최대 7건</p>
              <small>검색과 분석에 같은 Gemini API 키를 사용합니다. 최종 카드의 원문 링크와 확신도를 반드시 확인하세요.</small>
            </div>
          </div>

          <div className="submit-bar">
            <div>
              <strong>Gemini API 키 하나로 검색부터 분석까지</strong>
              <span>{status || "분석 결과는 이 브라우저에서만 표시됩니다."}</span>
            </div>
            <button className="button button-primary button-large" type="submit" disabled={!canRun}>
              {loading ? "브리핑 만드는 중…" : "오늘 브리핑 만들기"}
            </button>
          </div>
          {error && <div className="error-message" role="alert"><strong>확인해 주세요</strong><span>{error}</span></div>}
        </form>
      </section>

      {brief && (
        <section className="result-section" id="brief-result">
          <div className="result-header">
            <div><p className="eyebrow">{brief.date_kst} / MUMU MORNING BRIEF</p><h2>{brief.headline}</h2><p>{brief.executive_summary}</p></div>
            <div className="result-actions"><button type="button" onClick={copyBrief}>{copied ? "복사됨" : "전체 복사"}</button><button type="button" onClick={downloadBrief}>Markdown 저장</button></div>
          </div>

          <div className="chain-card">
            {brief.causal_chain.map((item, index) => <div key={`${item}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong></div>)}
          </div>

          <div className="result-grid">
            <article className="result-card facts-card">
              <div className="result-card-title"><span>01</span><h3>확인된 팩트</h3></div>
              <div className="fact-list">
                {brief.facts.map((fact, index) => {
                  const sourceUrl = safeHttpUrl(fact.source_url);
                  return (
                    <div className="fact-item" key={`${fact.fact}-${index}`}>
                      <p>{fact.fact}</p>
                      <div>{sourceUrl ? <a href={sourceUrl} target="_blank" rel="noopener noreferrer">원문 확인 ↗</a> : <span>원문 링크 미확인</span>}<span>{fact.published_at || "발표 시각 미확인"}</span><b className={`confidence ${fact.confidence}`}>확신도 {confidenceLabel[fact.confidence]}</b></div>
                    </div>
                  );
                })}
              </div>
            </article>

            <article className="result-card work-card">
              <div className="result-card-title"><span>02</span><h3>내 업무 영향</h3><b className={`confidence ${brief.work.relevance}`}>관련성 {confidenceLabel[brief.work.relevance]}</b></div>
              <p className="card-summary">{brief.work.summary}</p>
              <div className="implication-list">
                {brief.work.implications.map((item, index) => (
                  <div key={`${item.area}-${index}`}><strong>{item.area}</strong><p>{item.impact}</p><span>오늘 할 일 · {item.action}</span></div>
                ))}
              </div>
              <blockquote className="question-box"><small>오늘 회의에서 확인할 질문</small>{brief.work.question_today}</blockquote>
            </article>

            <article className="result-card market-card">
              <div className="result-card-title"><span>03</span><h3>주식·시장 시나리오</h3></div>
              <p className="card-summary">{brief.market.summary}</p>
              <div className="asset-tags">{brief.market.related_assets.map((asset) => <span key={asset}>{asset}</span>)}</div>
              <div className="scenario-list">
                <div className="up"><b>상방 조건</b><p>{brief.market.scenarios.upside}</p></div>
                <div className="down"><b>하방 조건</b><p>{brief.market.scenarios.downside}</p></div>
                <div className="flat"><b>중립 조건</b><p>{brief.market.scenarios.neutral}</p></div>
              </div>
              <div className="watch-grid"><div><small>오늘 확인</small>{brief.market.watch_today.map((item) => <span key={item}>{item}</span>)}</div><div><small>중장기 확인</small>{brief.market.watch_long_term.map((item) => <span key={item}>{item}</span>)}</div></div>
              <p className="falsifier"><b>이 해석이 틀릴 조건</b>{brief.market.falsifier}</p>
            </article>

            <article className="result-card share-card">
              <div className="result-card-title"><span>04</span><h3>동료에게 공유</h3></div>
              <div className="share-line"><small>회의용 한마디</small><p>“{brief.share.meeting_line}”</p></div>
              <div className="share-line"><small>주식 이야기용</small><p>“{brief.share.stock_line}”</p></div>
              <div className="share-line accent"><small>아이스브레이킹</small><p>“{brief.share.icebreaker}”</p></div>
            </article>
          </div>

          <div className="unknown-card"><div><strong>아직 모르는 것</strong><p>AI가 확신해서는 안 되는 부분입니다.</p></div><ul>{brief.unknowns.map((item) => <li key={item}>{item}</li>)}</ul></div>
          {searchSuggestionHtml && (
            <div className="google-search-suggestions">
              <span>Google Search 근거</span>
              <iframe
                title="Google Search 검색 근거"
                sandbox="allow-popups allow-popups-to-escape-sandbox"
                srcDoc={searchSuggestionHtml}
              />
            </div>
          )}
          <p className="disclaimer">{brief.disclaimer} AI 결과는 오류를 포함할 수 있으므로 원문과 최신 가격을 직접 확인하세요.</p>
        </section>
      )}

      <section className="principles">
        <div className="section-heading"><p className="eyebrow">예측보다 검증</p><h2>이 도구가 하지 않는 것</h2></div>
        <div className="principle-grid">
          <div><b>01</b><h3>종목 추천</h3><p>매수·매도·목표가 대신 조건과 확인 변수를 제시합니다.</p></div>
          <div><b>02</b><h3>그럴듯한 창작</h3><p>근거 URL이 없는 숫자는 사실로 취급하지 않습니다.</p></div>
          <div><b>03</b><h3>키 보관</h3><p>키를 무무랩·Vercel 서버에 저장하지 않습니다. 입력 데이터는 Google 정책에 따라 처리됩니다.</p></div>
        </div>
      </section>

      <footer><div className="brand"><span className="brand-mark">M</span><span><strong>MUMU</strong><small>MORNING BRIEF</small></span></div><p>뉴스를 많이 보는 사람보다, 내 일에 연결하는 사람.</p></footer>
    </main>
  );
}
