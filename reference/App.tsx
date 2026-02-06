import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { Section } from "./components/Section";
import { Navigation } from "./components/Navigation";
import {
  HERO_COPY,
  FRAMEWORK_DATA,
  CAMPAIGN_DETAILS,
  CAMPAIGN_RECORDS,
  PERFORMANCE_STATS,
  RISK_DATA,
  TOSS_FIT_DATA,
} from "./constants";
import {
  Shield,
  MessageCircle,
  FileCheck,
  Siren,
  ArrowRight,
  TrendingUp,
  Users,
  Target,
  CheckCircle2,
  LayoutGrid,
} from "lucide-react";

const chartData = [
  { name: "빅이슈", amount: 7, label: "0.7억" },
  { name: "기아대책", amount: 75, label: "7.5억" },
  { name: "초록우산", amount: 135, label: "135억" },
];

export default function App() {
  // PDF 스타일이므로 상태 관리(useState) 및 탭 인터랙션 제거
  return (
    <div className="bg-white text-gray-900 antialiased">
      <Navigation />

      {/* [1] Identity */}
      <Section
        id="identity"
        className="min-h-0 border-b border-gray-100 pt-32 pb-16"
      >
        <div className="space-y-6">
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-700">
            Project Manager (CSR)
          </span>
          <h1 className="text-4xl leading-tight font-extrabold whitespace-pre-line text-[#191f28] md:text-5xl">
            {HERO_COPY.title}
          </h1>
          <p className="text-xl leading-relaxed whitespace-pre-line text-gray-500">
            {HERO_COPY.subtitle}
          </p>

          <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-6">
            <h3 className="mb-4 text-lg font-bold text-gray-800">
              Key Identity
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex items-start">
                <div className="mr-4 rounded-lg border border-gray-100 bg-white p-2 text-blue-600 shadow-sm">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <strong className="block text-gray-900">
                    성과 책임 조직 출신
                  </strong>
                  <p className="mt-1 text-sm text-gray-600">
                    NGO 디지털마케팅팀에서 전체 실적의 70%를 담당하며 숫자로
                    증명했습니다.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="mr-4 rounded-lg border border-gray-100 bg-white p-2 text-blue-600 shadow-sm">
                  <Users size={20} />
                </div>
                <div>
                  <strong className="block text-gray-900">구조 설계자</strong>
                  <p className="mt-1 text-sm text-gray-600">
                    일회성 캠페인이 아닌, 지속 가능한 기부 프로덕트 구조를
                    만듭니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* [2] Problem Insight */}
      <Section id="problem" dark className="min-h-0 py-16">
        <div>
          <h2 className="mb-8 text-3xl font-bold text-white">
            Problem Insight
          </h2>
          <div className="grid items-start gap-12 md:grid-cols-2">
            <div className="space-y-8">
              <div className="border-l-4 border-gray-600 py-1 pl-6">
                <h3 className="mb-2 text-lg font-semibold text-gray-300">
                  기존의 문제
                </h3>
                <p className="text-base text-gray-400">
                  대부분의 CSR은 '감정'과 '선의'에만 호소합니다.
                  <br />
                  구조가 없으면 감정이 식는 순간 후원도 끊깁니다.
                </p>
              </div>
              <div className="border-l-4 border-blue-500 py-1 pl-6">
                <h3 className="mb-2 text-lg font-semibold text-white">
                  나의 접근 (Insight)
                </h3>
                <p className="text-base text-blue-100">
                  CSR가 지속되지 않는 이유는 '의미'가 부족해서가 아니라 <br />
                  <span className="font-bold text-blue-400">
                    '유지될 수 있는 구조'
                  </span>
                  가 부재하기 때문입니다.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-gray-700 bg-gray-800 p-6">
              <h4 className="mb-4 text-sm font-bold tracking-wider text-gray-400 uppercase">
                Case Study: Big Issue Korea
              </h4>
              <div className="space-y-4 text-sm">
                <p className="text-white">
                  <span className="mb-1 block font-bold text-red-400">
                    Problem
                  </span>
                  코로나19로 인한 대면 판매 수익 급감 (1/3 수준)
                </p>
                <div className="my-2 h-px bg-gray-700"></div>
                <p className="text-white">
                  <span className="mb-1 block font-bold text-green-400">
                    Solution
                  </span>
                  타겟(2030 여성) 맞춤형 <strong>굿즈(Goods)</strong> 도입으로
                  수익 회복 및 팬덤 확보
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* [3] Framework - Expanded View */}
      <Section id="framework" className="min-h-0 bg-gray-50 py-16">
        <div>
          <h2 className="mb-4 text-3xl font-bold text-[#191f28]">
            Framework: 목적에 따른 구조화
          </h2>
          <p className="mb-10 text-gray-600">
            유입 경로와 목적에 맞춰 3가지 프레임워크로 프로덕트를 설계합니다.
          </p>

          {/* Expanded Grid Layout for PDF Style */}
          <div className="grid gap-6 lg:grid-cols-3">
            {FRAMEWORK_DATA.map((item, index) => (
              <div key={index} className="flex h-full flex-col">
                {/* Strategy Header */}
                <div className="relative overflow-hidden rounded-t-2xl border border-b-0 border-gray-200 bg-white p-6 shadow-sm">
                  <div className="absolute top-0 left-0 h-1 w-full bg-blue-600"></div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">
                    {item.category}
                  </h3>
                  <p className="mb-4 text-sm font-medium text-blue-600">
                    {item.purpose}
                  </p>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="mr-2 font-medium text-gray-400">
                        KPI
                      </span>{" "}
                      {item.kpi}
                    </p>
                    <p>
                      <span className="mr-2 font-medium text-gray-400">
                        STR
                      </span>{" "}
                      {item.strategy}
                    </p>
                  </div>
                </div>

                {/* Expanded Details Body */}
                <div className="flex-grow space-y-3 rounded-b-2xl border border-gray-200 bg-gray-100 p-4">
                  <div className="mb-2 flex items-center text-xs font-bold tracking-wide text-gray-500 uppercase">
                    <LayoutGrid size={14} className="mr-1" /> Representative
                    Projects
                  </div>
                  {CAMPAIGN_DETAILS[item.category].map((project, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                    >
                      <div className="mb-2 flex items-start justify-between">
                        <h5 className="text-sm font-bold text-gray-900">
                          {project.title}
                        </h5>
                      </div>
                      <p className="mb-3 text-xs leading-relaxed text-gray-600">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="rounded-md border border-gray-100 bg-gray-50 px-2 py-0.5 text-[10px] font-medium text-gray-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* [4] Execution */}
      <Section id="execution" className="min-h-0 py-16">
        <div>
          <div className="mb-8">
            <h2 className="mb-2 text-3xl font-bold text-[#191f28]">
              End-to-End PM
            </h2>
            <p className="text-gray-600">
              기획부터 정산까지 전체 라이프사이클을 책임집니다.
            </p>
          </div>

          <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-4">
            {[
              {
                step: "01. 기획",
                desc: "문제 정의 및 타겟 분석\n브랜드/셀럽 제휴 소싱",
              },
              {
                step: "02. 제작",
                desc: "UX/UI 설계\n스토리보드 및 상세페이지",
              },
              { step: "03. 운영", desc: "퍼포먼스 마케팅\nCRM 및 회원 응대" },
              {
                step: "04. 개선",
                desc: "데이터 분석 (CPA, LTV)\nA/B 테스트 및 고도화",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm"
              >
                <div className="mb-2 text-lg font-bold text-blue-600">
                  {item.step}
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-line text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-6">
            <h4 className="mb-3 flex items-center font-bold text-gray-900">
              <Target className="mr-2 text-blue-600" size={20} />
              성공 요인 분석 (Campaign Analysis)
            </h4>
            <div className="grid gap-8 text-sm text-gray-700 md:grid-cols-2">
              <div>
                <strong className="mb-1 block text-gray-900">
                  굿즈 캠페인
                </strong>
                <p>
                  단순 후원이 아닌 '보상(Reward)'을 통한 유입 구조 설계. 구매
                  경험을 제공하여 후원 장벽을 낮추고 CRM을 통해 정기 후원으로
                  전환.
                </p>
              </div>
              <div>
                <strong className="mb-1 block text-gray-900">
                  사례 캠페인
                </strong>
                <p>
                  '불쌍함'이 아닌 '구체적 효능감'에 집중. 내가 낸 돈이 어떻게
                  쓰이는지 직관적으로 보여주어 유지율 88% 이상 방어.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* [5] Performance - Expanded View */}
      <Section id="performance" className="min-h-0 bg-gray-50 py-16">
        <div>
          <h2 className="mb-8 text-3xl font-bold text-[#191f28]">
            결과로 증명된 구조
          </h2>

          <div className="mb-12 grid gap-6 md:grid-cols-3">
            {PERFORMANCE_STATS.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <p className="mb-1 text-sm font-medium text-gray-500">
                  {stat.label}
                </p>
                <p className="mb-2 text-3xl font-extrabold text-blue-600">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-400">{stat.description}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Chart with Static Labels */}
            <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="mb-2 text-lg font-bold">모금액 규모 성장 추이</h3>
              <p className="mb-6 text-xs text-gray-500">
                매년 지속적인 구조 개선을 통한 성장
              </p>
              <div className="min-h-[300px] flex-grow">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f3f4f6"
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis hide />
                    <Bar
                      dataKey="amount"
                      fill="#3182F6"
                      radius={[4, 4, 0, 0]}
                      barSize={40}
                    >
                      {/* PDF 스타일: 마우스 오버 없이도 값이 보이도록 LabelList 추가 */}
                      <LabelList
                        dataKey="label"
                        position="top"
                        style={{
                          fill: "#374151",
                          fontSize: "12px",
                          fontWeight: "bold",
                        }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Campaign Hall of Fame - Fully Expanded */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="mb-6 flex items-center text-lg font-bold">
                <CheckCircle2 className="mr-2 text-green-500" size={20} />
                Proven Track Record
              </h3>
              {/* 스크롤 제거 및 전체 리스트 노출 */}
              <div className="space-y-3">
                {CAMPAIGN_RECORDS.map((record, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-3"
                  >
                    <div>
                      <div className="mb-0.5 flex items-center space-x-2">
                        <h4 className="text-sm font-bold text-gray-900">
                          {record.title}
                        </h4>
                        {record.highlight && (
                          <span className="h-1.5 w-1.5 rounded-full bg-red-500"></span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500">
                        {record.category} | {record.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-sm font-bold text-blue-600">
                        ₩
                        {parseInt(
                          record.amount.replace(/,/g, ""),
                        ).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* [6] Risk & Trust */}
      <Section id="risk" className="min-h-0 py-16">
        <div>
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold text-[#191f28]">
              Risk & Trust
            </h2>
            <p className="text-lg text-gray-600">
              금융 CSR에서 가장 중요한 '하지 말아야 할 것' 관리
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {RISK_DATA.map((item, idx) => {
              const Icon = {
                Shield: Shield,
                MessageCircle: MessageCircle,
                FileCheck: FileCheck,
                Siren: Siren,
              }[item.iconName];

              return (
                <div
                  key={idx}
                  className="flex items-start rounded-xl border border-gray-200 bg-gray-50 p-6"
                >
                  <div className="mr-4 shrink-0 rounded-lg border border-gray-200 bg-white p-2 text-gray-700">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* [7] Toss Fit */}
      <Section id="tossfit" dark className="min-h-0 bg-blue-600 py-20">
        <div>
          <h2 className="mb-10 text-center text-3xl font-bold text-white">
            How I Fit in Toss
          </h2>

          <div className="mx-auto grid max-w-4xl gap-4">
            {TOSS_FIT_DATA.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm md:flex-row"
              >
                <div className="mb-2 text-center md:mb-0 md:w-1/3 md:text-left">
                  <span className="mb-1 block text-xs font-bold tracking-wide text-blue-200 uppercase">
                    Problem
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {item.problem}
                  </h3>
                </div>

                <div className="mx-8 hidden text-white/50 md:block">
                  <ArrowRight size={20} />
                </div>

                <div className="text-center md:w-2/3 md:text-left">
                  <span className="mb-1 block text-xs font-bold tracking-wide text-green-300 uppercase">
                    Solution
                  </span>
                  <h3 className="text-base font-medium text-white">
                    {item.solution}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 text-center text-lg text-blue-100">
            CSR를 단순 기부 활동이 아닌,
            <br />
            <strong>'토스의 서비스 철학을 확장하는 또 하나의 제품'</strong>으로
            만들겠습니다.
          </p>
        </div>
      </Section>

      {/* [8] Closing */}
      <Section id="closing" className="min-h-0 bg-white py-24">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gray-900 text-xl font-bold text-white">
            W
          </div>
          <h2 className="mb-6 text-3xl font-bold text-[#191f28]">
            감정이 아니라 구조로 증명하겠습니다.
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-500">
            NGO와 기업 사회공헌 현장에서 6년간 쌓아온
            <br />
            문제 해결 능력과 실행력을 토스뱅크에서 펼치고 싶습니다.
          </p>

          <div className="flex justify-center space-x-4">
            <span className="rounded-lg bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700">
              wvyykk@gmail.com
            </span>
            <span className="rounded-lg bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700">
              010-2070-3025
            </span>
          </div>
        </div>
      </Section>
    </div>
  );
}
