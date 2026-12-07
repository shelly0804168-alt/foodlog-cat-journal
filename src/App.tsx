import { useState, type ReactNode } from "react";
import heroImage from "./assets/foodlog-hero.png";

type IconName =
  | "bookmark"
  | "chevron"
  | "compass"
  | "heart"
  | "map"
  | "menu"
  | "pin"
  | "plus"
  | "search"
  | "star";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    bookmark: <path d="M6 3.8A1.8 1.8 0 0 1 7.8 2h8.4A1.8 1.8 0 0 1 18 3.8V22l-6-3.4L6 22Z" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.4 8.6-2.1 4.7-4.7 2.1 2.1-4.7Z" />
      </>
    ),
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
        <path d="M9 3v15M15 6v15" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    star: <path d="m12 2.5 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z" />,
  };

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  );
}

const colors = [
  { name: "焦糖暖橘", hex: "#D95D24", className: "bg-[#D95D24]", light: false },
  { name: "抹茶鼠尾草綠", hex: "#4A6B53", className: "bg-[#4A6B53]", light: false },
  { name: "手帳奶油白", hex: "#FAF7F2", className: "bg-[#FAF7F2]", light: true },
  { name: "濃焙咖啡黑", hex: "#261E1B", className: "bg-[#261E1B]", light: false },
];

const principles = [
  {
    index: "01",
    title: "把地點變成記憶",
    text: "不只收藏店家，也保留當下的味道、同行的人與想再次回訪的理由。",
  },
  {
    index: "02",
    title: "地圖與清單並行",
    text: "依照使用情境自由切換，在附近探索與事後整理之間維持順暢。",
  },
  {
    index: "03",
    title: "降低紀錄負擔",
    text: "聚焦評分、標籤與一句話心得，讓每次記錄都能在一分鐘內完成。",
  },
];

const places = [
  { title: "山海豆花室", category: "甜點 · 大同區", score: "4.8", color: "bg-[#D9B894]", note: "花生香濃，傍晚光線很好" },
  { title: "小滿食堂", category: "台菜 · 中山區", score: "4.6", color: "bg-[#7E967D]", note: "家常但細緻，適合三五好友" },
  { title: "日日珈琲", category: "咖啡 · 萬華區", score: "4.5", color: "bg-[#A9785D]", note: "窗邊座位安靜，布丁必點" },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-[11px] bg-[#D95D24] text-white shadow-[0_4px_12px_rgba(217,93,36,.25)]">
        <Icon name="pin" size={19} />
      </span>
      {!compact && (
        <span className="text-[19px] font-bold tracking-[-0.03em] text-[#261E1B]">
          食光地圖 <span className="font-medium text-[#D95D24]">FoodLog</span>
        </span>
      )}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D95D24]">{eyebrow}</p>
      <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.04em] text-[#261E1B]">{title}</h2>
      <p className="mt-3 text-[15px] leading-7 text-[#6C5F58]">{description}</p>
    </div>
  );
}

function DesktopPreview() {
  const [activeFilter, setActiveFilter] = useState("全部");
  const [saved, setSaved] = useState(false);

  return (
    <div className="overflow-hidden rounded-[18px] border border-[#DDD5CA] bg-[#FAF7F2] shadow-[0_24px_70px_rgba(38,30,27,.14)]">
      <div className="flex h-10 items-center gap-1.5 border-b border-[#E6DFD5] bg-white px-4">
        <span className="size-2.5 rounded-full bg-[#E87A68]" />
        <span className="size-2.5 rounded-full bg-[#E8BD68]" />
        <span className="size-2.5 rounded-full bg-[#70A778]" />
        <span className="ml-4 h-5 w-44 rounded-md bg-[#F2EFEA]" />
      </div>
      <div className="flex min-h-[540px]">
        <aside className="hidden w-[30%] max-w-[260px] flex-col border-r border-[#E6DFD5] bg-white p-5 md:flex">
          <Logo />
          <nav className="mt-9 space-y-1.5 text-sm font-medium">
            {[
              ["compass", "探索附近"],
              ["map", "我的地圖"],
              ["bookmark", "收藏清單"],
              ["heart", "美食回憶"],
            ].map(([icon, label], i) => (
              <button
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${i === 0 ? "bg-[#FFF0E8] text-[#B84916]" : "text-[#6C5F58] hover:bg-[#F7F3ED]"}`}
                key={label}
              >
                <Icon name={icon as IconName} size={18} />
                {label}
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl bg-[#4A6B53] p-4 text-white">
            <p className="text-xs font-medium text-white/70">本月足跡</p>
            <p className="mt-1 text-2xl font-bold">12 <span className="text-xs font-medium">間店</span></p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-2/3 rounded-full bg-[#F1C7A7]" />
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="flex items-center justify-between border-b border-[#E6DFD5] bg-white/90 px-5 py-4">
            <div className="flex w-full max-w-sm items-center gap-2 rounded-xl bg-[#F5F1EB] px-3 py-2 text-sm text-[#82746C]">
              <Icon name="search" size={17} />
              搜尋地點、料理或區域
            </div>
            <button className="ml-4 grid size-9 shrink-0 place-items-center rounded-full bg-[#F3EDE4] text-sm font-bold text-[#4A6B53]">Y</button>
          </div>

          <div className="p-5">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#4A6B53]">台北市 · 週六午後</p>
                <h3 className="mt-1 text-2xl font-bold tracking-[-0.04em]">今天，想吃點什麼？</h3>
              </div>
              <button className="flex items-center gap-2 rounded-xl bg-[#D95D24] px-4 py-2.5 text-sm font-bold text-white shadow-[0_5px_14px_rgba(217,93,36,.25)]">
                <Icon name="plus" size={17} /> 新增紀錄
              </button>
            </div>

            <div className="mb-4 flex gap-2 overflow-hidden">
              {["全部", "台菜", "咖啡", "甜點"].map((filter) => (
                <button
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${activeFilter === filter ? "border-[#4A6B53] bg-[#4A6B53] text-white" : "border-[#DDD5CA] bg-white text-[#6C5F58]"}`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="relative min-h-[325px] overflow-hidden rounded-2xl bg-[#E9E3D9]">
              <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(35deg,transparent_46%,#fff_47%,#fff_52%,transparent_53%),linear-gradient(145deg,transparent_45%,#fff_46%,#fff_50%,transparent_51%)] [background-size:130px_95px]" />
              <div className="absolute left-[12%] top-[28%] h-1.5 w-[72%] rotate-[-7deg] rounded-full bg-white/90" />
              <div className="absolute left-[46%] top-[8%] h-[90%] w-1.5 rotate-[20deg] rounded-full bg-white/90" />
              {[
                ["23%", "35%"],
                ["60%", "24%"],
                ["74%", "65%"],
                ["43%", "73%"],
              ].map(([left, top], i) => (
                <span
                  className={`absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white text-white shadow-lg ${i === 1 ? "bg-[#D95D24]" : "bg-[#4A6B53]"}`}
                  key={left}
                  style={{ left, top }}
                >
                  <Icon name="pin" size={16} />
                </span>
              ))}
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_12px_32px_rgba(38,30,27,.16)]">
                <img alt="台灣料理與手帳" className="h-16 w-20 rounded-xl object-cover" src={heroImage} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="truncate text-sm font-bold">巷口小滿食堂</p>
                      <p className="mt-1 text-[11px] text-[#82746C]">中山區 · 台灣料理</p>
                    </div>
                    <button
                      aria-label="收藏餐廳"
                      className={`${saved ? "text-[#D95D24]" : "text-[#92857E]"} transition`}
                      onClick={() => setSaved(!saved)}
                    >
                      <Icon name="bookmark" size={18} />
                    </button>
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#B84916]">
                    <Icon name="star" size={12} /> 4.8
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function MobilePreview() {
  return (
    <div className="mx-auto w-[280px] rounded-[38px] border-[7px] border-[#261E1B] bg-[#FAF7F2] p-2 shadow-[0_25px_60px_rgba(38,30,27,.2)]">
      <div className="mx-auto mb-1 h-4 w-24 rounded-full bg-[#261E1B]" />
      <div className="overflow-hidden rounded-[26px] bg-[#FAF7F2]">
        <header className="flex items-center justify-between px-3 py-3">
          <Logo />
          <button className="text-[#261E1B]" aria-label="開啟選單"><Icon name="menu" /></button>
        </header>
        <div className="px-3">
          <p className="mt-2 text-[11px] font-bold text-[#4A6B53]">台北市 · 週六午後</p>
          <h3 className="mt-1 text-[22px] font-bold leading-tight tracking-[-0.04em]">尋找下一口<br />值得記住的味道</h3>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#E6DFD5] bg-white px-3 py-2.5 text-xs text-[#8A7E77]">
            <Icon name="search" size={15} /> 搜尋附近美食
          </div>
          <div className="relative mt-3 h-48 overflow-hidden rounded-2xl">
            <img alt="溫暖的台灣料理餐桌" className="h-full w-full object-cover" src={heroImage} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#261E1B]/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 text-white">
              <span className="rounded-full bg-[#D95D24] px-2 py-1 text-[9px] font-bold">編輯精選</span>
              <p className="mt-2 text-sm font-bold">週末的暖心台味</p>
              <p className="text-[10px] text-white/75">共 8 間收藏</p>
            </div>
          </div>
          <div className="mb-3 mt-4 flex items-center justify-between">
            <p className="text-sm font-bold">附近人氣</p>
            <button className="flex items-center text-[10px] font-bold text-[#D95D24]">查看全部 <Icon name="chevron" size={12} /></button>
          </div>
          <div className="space-y-2">
            {places.slice(0, 2).map((place, i) => (
              <div className="flex items-center gap-2 rounded-xl border border-[#E6DFD5] bg-white p-2" key={place.title}>
                <div className={`grid size-11 place-items-center rounded-lg ${place.color} text-white`}>
                  <Icon name={i ? "heart" : "star"} size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold">{place.title}</p>
                  <p className="text-[9px] text-[#82746C]">{place.category}</p>
                </div>
                <p className="text-[10px] font-bold text-[#B84916]">{place.score}</p>
              </div>
            ))}
          </div>
        </div>
        <nav className="mt-4 flex justify-around border-t border-[#E6DFD5] bg-white px-2 py-3 text-[#8A7E77]">
          {(["compass", "map", "plus", "bookmark"] as IconName[]).map((icon, i) => (
            <span className={i === 0 ? "text-[#D95D24]" : i === 2 ? "-mt-7 grid size-10 place-items-center rounded-full bg-[#D95D24] text-white shadow-lg" : ""} key={icon}>
              <Icon name={icon} size={18} />
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#EDE9E2] text-[#261E1B]">
      <header className="sticky top-0 z-30 border-b border-[#DCD4CA]/80 bg-[#FAF7F2]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#6C5F58] md:flex">
            <a className="transition hover:text-[#D95D24]" href="#concept">設計概念</a>
            <a className="transition hover:text-[#D95D24]" href="#system">視覺系統</a>
            <a className="transition hover:text-[#D95D24]" href="#prototype">介面展示</a>
          </nav>
          <a className="rounded-full bg-[#261E1B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#D95D24]" href="#prototype">
            查看 Prototype
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#FAF7F2]">
          <div className="pointer-events-none absolute -right-32 -top-36 size-[520px] rounded-full bg-[#EAC9AD]/35 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-[420px] rounded-full bg-[#BFCBBB]/30 blur-3xl" />
          <div className="relative mx-auto grid min-h-[670px] max-w-[1320px] items-center gap-12 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D9CFC2] bg-white/70 px-3 py-1.5 text-xs font-bold text-[#4A6B53]">
                <span className="size-1.5 rounded-full bg-[#D95D24]" />
                Google Maps 美食紀錄體驗改善
              </p>
              <h1 className="text-[clamp(3rem,7vw,6.8rem)] font-bold leading-[.92] tracking-[-0.065em]">
                把吃過的<br />
                <span className="text-[#D95D24]">每一口</span>，<br />
                留在地圖上。
              </h1>
              <p className="mt-8 max-w-lg text-base leading-8 text-[#6C5F58]">
                食光地圖是一款為美食愛好者設計的個人紀錄工具。從「存下一個地點」開始，慢慢累積成專屬於你的味覺城市誌。
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a className="flex items-center gap-2 rounded-xl bg-[#D95D24] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(217,93,36,.25)] transition hover:-translate-y-0.5 hover:bg-[#B84916]" href="#prototype">
                  探索介面 <Icon name="chevron" size={16} />
                </a>
                <a className="rounded-xl border border-[#D9CFC2] bg-white px-5 py-3 text-sm font-bold transition hover:border-[#4A6B53]" href="#concept">
                  閱讀設計思考
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="relative rotate-[2deg] overflow-hidden rounded-[32px] border-[10px] border-white bg-white shadow-[0_30px_80px_rgba(38,30,27,.2)]">
                <img alt="台灣料理、筆記本與地圖構成的溫暖餐桌" className="aspect-[4/3] w-full object-cover" src={heroImage} />
              </div>
              <div className="absolute -bottom-7 -left-5 -rotate-3 rounded-2xl border border-[#E6DFD5] bg-white p-4 shadow-xl">
                <p className="text-[11px] font-bold text-[#82746C]">本月新發現</p>
                <div className="mt-1 flex items-end gap-2">
                  <span className="text-3xl font-bold text-[#D95D24]">12</span>
                  <span className="pb-1 text-xs">間好店</span>
                </div>
              </div>
              <div className="absolute -right-4 top-8 flex items-center gap-2 rounded-full bg-[#4A6B53] px-4 py-2 text-xs font-bold text-white shadow-lg">
                <Icon name="pin" size={15} /> 台北市
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1320px] px-5 py-24 lg:px-8" id="concept">
          <SectionHeading
            description="從收藏、搜尋到回憶，重新梳理美食紀錄裡最常發生的三個關鍵行為，讓功能服務於真實生活。"
            eyebrow="01 · Experience Strategy"
            title="不只是清單，而是一冊會長大的食記"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map((item) => (
              <article className="group rounded-[22px] border border-[#DCD4CA] bg-[#FAF7F2] p-6 transition hover:-translate-y-1 hover:border-[#D95D24]/40 hover:shadow-[0_14px_35px_rgba(38,30,27,.08)]" key={item.index}>
                <p className="mb-12 font-mono text-xs font-bold text-[#D95D24]">{item.index}</p>
                <h3 className="text-xl font-bold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6C5F58]">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#261E1B] text-white" id="system">
          <div className="mx-auto max-w-[1320px] px-5 py-24 lg:px-8">
            <div className="mb-10 grid gap-8 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F1B38F]">02 · Visual Language</p>
                <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.04em]">像一本沾著食物香氣的旅行手帳</h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-white/60 lg:pt-7">
                以焦糖橘建立食慾與行動感，鼠尾草綠帶出探索和地圖意象，再以奶油白降低數位產品的冷感。
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {colors.map((color) => (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5" key={color.hex}>
                  <div className={`h-28 ${color.className}`} />
                  <div className="flex items-center justify-between p-4">
                    <div>
                      <p className="text-sm font-bold">{color.name}</p>
                      <p className="mt-1 font-mono text-xs text-white/50">{color.hex}</p>
                    </div>
                    <span className={`rounded-full px-2 py-1 text-[9px] font-bold ${color.light ? "bg-white/10 text-white/70" : "bg-[#4A6B53] text-white"}`}>
                      AA
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs font-bold text-[#F1B38F]">TYPOGRAPHY</p>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                  <p className="text-6xl font-bold tracking-[-0.06em]">食光</p>
                  <div className="text-right">
                    <p className="text-lg font-medium">Noto Sans TC</p>
                    <p className="mt-1 text-xs text-white/50">清晰、溫潤，適合繁體中文閱讀</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#4A6B53] p-6">
                <p className="text-xs font-bold text-white/60">VOICE & TONE</p>
                <p className="mt-7 text-2xl font-bold leading-relaxed">「今天，也為喜歡的味道留一個位置。」</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1320px] px-5 py-24 lg:px-8" id="prototype">
          <SectionHeading
            description="桌機以地圖探索為核心，手機則強化即時搜尋與快速收藏；相同資訊架構，因應不同情境重新安排優先順序。"
            eyebrow="03 · Responsive Prototype"
            title="從書桌到街角，都能自然地記下一餐"
          />
          <div className="grid items-center gap-12 xl:grid-cols-[1fr_310px]">
            <DesktopPreview />
            <div>
              <MobilePreview />
              <p className="mx-auto mt-6 max-w-[280px] text-center text-xs leading-6 text-[#82746C]">
                390 px 行動裝置斷點<br />單手操作與即時探索優先
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-[#DCD4CA] bg-[#FAF7F2]">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D95D24]">04 · Content Pattern</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em]">讓每筆紀錄，都像一張有溫度的明信片</h2>
            </div>
            <div className="grid gap-3">
              {places.map((place, i) => (
                <article className="group flex items-center gap-4 rounded-2xl border border-[#E0D8CE] bg-white p-3 transition hover:border-[#D95D24]/40 hover:shadow-lg" key={place.title}>
                  <div className={`grid size-16 shrink-0 place-items-center rounded-xl ${place.color} text-white`}>
                    <Icon name={i === 0 ? "star" : i === 1 ? "heart" : "compass"} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold">{place.title}</h3>
                      <span className="text-xs font-bold text-[#B84916]">{place.score}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#82746C]">{place.category}</p>
                    <p className="mt-2 truncate text-sm text-[#5C504A]">「{place.note}」</p>
                  </div>
                  <button className="mr-2 hidden size-9 place-items-center rounded-full border border-[#E6DFD5] text-[#6C5F58] transition hover:bg-[#D95D24] hover:text-white sm:grid" aria-label={`查看 ${place.title}`}>
                    <Icon name="chevron" size={16} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#261E1B] text-white">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Logo />
          <p className="text-xs text-white/45">FoodLog RWD Design Showcase · 2025</p>
        </div>
      </footer>
    </div>
  );
}
