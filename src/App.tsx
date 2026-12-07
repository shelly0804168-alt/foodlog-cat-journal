import { useState } from "react";

const colors = [
  { name: "Oat Paper 燕麥紙底", hex: "#F5EDD6", use: "全域背景畫布色", ratio: "深棕字 13.4:1", color: "#F5EDD6" },
  { name: "Cream Card 淺米白", hex: "#FBF7EA", use: "圖卡、按鈕、膠囊底色", ratio: "深棕字 14.6:1", color: "#FBF7EA" },
  { name: "Amber 焦糖琥珀橘", hex: "#D97B38", use: "主行動與選中狀態", ratio: "深棕字 5.2:1", color: "#D97B38" },
  { name: "Olive 復古橄欖綠", hex: "#9AA667", use: "必回訪正面標籤", ratio: "深棕字 6.4:1", color: "#9AA667" },
  { name: "Choco Ink 巧克力棕", hex: "#2B1B12", use: "描邊、硬陰影與文字", ratio: "核心品牌線條色", color: "#2B1B12", light: true },
];

const foodNotes = [
  {
    icon: "🥐",
    title: "赤峰街焦糖肉桂捲",
    location: "台北中山站",
    tag: "必回訪",
    note: "黑糖醬超濃不死甜，平日下午兩點前免排隊。",
  },
  {
    icon: "🥟",
    title: "師大巷口爆汁生煎包",
    location: "台北台電大樓",
    tag: "必回訪",
    note: "底部煎得超脆！加辣醬一顆 20 元 CP 值極高。",
  },
  {
    icon: "🍜",
    title: "士林深夜柚子鹽拉麵",
    location: "台北劍潭站",
    tag: "湯頭偏鹹",
    note: "叉燒很嫩，台灣人口味建議勾選湯頭淡。",
  },
];

const calendarDays = Array.from({ length: 31 }, (_, index) => index + 1);
const ateDays = new Set([3, 6, 8, 12, 16, 21, 24, 28]);

function CuteCat({ pose = "fish", className = "" }: { pose?: "fish" | "wave" | "peek"; className?: string }) {
  return (
    <svg aria-label="抱著小魚的可愛橘貓插畫" className={`cute-cat ${className}`} role="img" viewBox="0 0 220 210">
      <g fill="none" stroke="#76513c" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        <path d="M177 144c32-5 31 42 8 43-14 0-18-12-9-20" fill="#e9b36f" />
        <path d="M174 157c9 1 15 6 17 13" />
        <path d="M57 92C38 70 40 30 56 22l24 21c20-10 45-9 64 1l23-23c17 8 20 51 3 73 8 28-1 60-20 75-17 14-70 13-89-2-18-15-25-48-4-75Z" fill="#efbd79" />
        <path d="m54 27 5 29 21-13M165 26l-3 31-18-13" fill="#f8dbc0" />
        <path d="M84 37c2 7 0 14-3 20M101 33c3 8 2 17 0 23M119 35c3 7 3 15 1 21" />
        <path d="M65 70c8 4 13 5 20 4M150 70c-8 4-13 5-20 4" />
        <circle cx="81" cy="83" r="4" fill="#76513c" stroke="none" />
        <circle cx="143" cy="83" r="4" fill="#76513c" stroke="none" />
        <ellipse cx="67" cy="100" rx="13" ry="7" fill="#ef917f" stroke="none" />
        <ellipse cx="157" cy="100" rx="13" ry="7" fill="#ef917f" stroke="none" />
        <path d="m107 94 6-3 6 3-6 6Z" fill="#f5a3a0" />
        <path d="M113 100c-1 8-11 10-14 3M113 100c1 8 11 10 14 3" />
        <path d="M55 91 30 85M56 99l-28 4M168 91l25-7M169 100l28 4" />
        {pose === "fish" && (
          <>
            <path d="M74 127c-4 19 7 35 24 39M152 127c4 19-7 35-24 39" fill="#efbd79" />
            <path d="M92 130c9-13 34-13 43 0l-8 12 8 12c-9 12-34 12-43 0l8-12Z" fill="#8fb7bb" />
            <circle cx="123" cy="137" r="2" fill="#76513c" stroke="none" />
            <path d="m105 133 5 5-5 5M118 146l5 5-5 5" />
          </>
        )}
        {pose === "wave" && (
          <>
            <path d="M76 129c-8 24-3 48 10 58M149 129c3 23 1 44-8 58" fill="#efbd79" />
            <path d="M149 132c21-13 20-34 8-37-10-2-12 13-7 22" fill="#efbd79" />
            <path d="M84 145c19 12 39 13 58 0v42H84Z" fill="#f6e8d0" />
            <path d="m92 146 20 18 23-18" />
            <path d="M102 167c-14-13-26 5-10 13 9 5 16-1 20-8 5 8 14 13 22 7 14-10-1-27-13-12" fill="#e99a9b" />
          </>
        )}
        {pose === "peek" && (
          <>
            <path d="M58 130h110v54H58Z" fill="#f8eedb" />
            <path d="M78 125c-10 0-14 13-5 20 10 8 21-2 22-13M148 125c10 0 14 13 5 20-10 8-21-2-22-13" fill="#efbd79" />
          </>
        )}
        <path d="m44 148-11-8m4 14-12 1M178 142l10-10m-5 17 13-1" />
      </g>
      <g stroke="#76513c" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
        <path d="M37 165c-7-12-5-27 2-35 7 9 9 20 6 31" fill="#91a275" />
        <path d="M34 165c-8-4-15-2-20 5 8 4 15 3 21-1M42 165c8-5 16-3 21 3-7 5-15 5-21 1" fill="#91a275" />
        <path d="M185 142c-3-13 2-25 10-31 5 11 4 21-2 31" fill="#91a275" />
        <path d="M186 144c9-5 18-2 22 5-9 4-16 2-22-1" fill="#91a275" />
        <circle cx="28" cy="126" r="9" fill="#f3b073" />
        <circle cx="28" cy="126" r="3" fill="#f9e7b7" stroke="none" />
        <circle cx="194" cy="101" r="9" fill="#e99a9b" />
        <circle cx="194" cy="101" r="3" fill="#f9e7b7" stroke="none" />
      </g>
    </svg>
  );
}

function CatFace({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`cat-face ${className}`} viewBox="0 0 80 70">
      <g stroke="#76513c" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        <path d="m14 29 3-21 17 13c5-2 10-2 15 0L65 8l1 22c6 18-4 32-26 32S8 47 14 29Z" fill="#efbd79" />
        <path d="m19 13 3 14 11-6M61 13l-2 14-10-6" fill="#f8dbc0" />
        <circle cx="29" cy="35" r="2.5" fill="#76513c" stroke="none" />
        <circle cx="52" cy="35" r="2.5" fill="#76513c" stroke="none" />
        <ellipse cx="22" cy="43" rx="7" ry="4" fill="#ef917f" stroke="none" />
        <ellipse cx="59" cy="43" rx="7" ry="4" fill="#ef917f" stroke="none" />
        <path d="m37 42 4-2 4 2-4 4ZM41 46c-2 6-8 5-9 1M41 46c2 6 8 5 9 1M15 38 4 35M15 44 3 47M66 38l11-3M66 44l11 3" fill="none" />
      </g>
    </svg>
  );
}

function PhoneShell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`phone-mockup ${className}`}>
      <div className="notch" />
      {children}
    </div>
  );
}

function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <span className="status-icons">
        <i />
        <i />
        <b>100%</b>
      </span>
    </div>
  );
}

function SketchFoodItem({ item, compact = false }: { item: (typeof foodNotes)[number]; compact?: boolean }) {
  return (
    <article className={`sketch-food-item ${compact ? "compact" : ""}`}>
      <div className="food-polaroid" aria-hidden="true">{item.icon}</div>
      <div className="food-text">
        <h4>{item.title}</h4>
        <p>📍 {item.location} · {item.tag === "必回訪" ? "🔥" : "⚠️"} {item.tag}</p>
        {!compact && <p className="note">{item.note}</p>}
      </div>
      <span className="item-arrow" aria-hidden="true">›</span>
    </article>
  );
}

function SplashPhone() {
  return (
    <PhoneShell className="splash-screen">
      <StatusBar />
      <div className="splash-header">
        <span className="tiny-kicker">YOUR TASTE, YOUR MAP</span>
        <h2>FoodLog 食光手帳</h2>
        <p>把每一口真心話，釘進你的私人地圖</p>
      </div>
      <div className="sketch-illustration">
        <div className="hero-cat-wrap">
          <span className="meow-bubble">meow</span>
          <span className="flower flower-one">✿</span>
          <span className="flower flower-two">✿</span>
          <CuteCat pose="fish" />
        </div>
        <div className="book-stack">
          <div className="book-tier amber"><span>01</span> 拍照自動定位</div>
          <div className="book-tier tan"><span>02</span> 30 秒私密短評</div>
          <div className="book-tier olive"><span>03</span> 專屬口袋名單</div>
        </div>
      </div>
      <button className="btn-sketch-start">開始記錄美食 <span>→</span></button>
      <p className="splash-footnote">你的紀錄，只有你看得見</p>
    </PhoneShell>
  );
}

function MapPhone() {
  const [filter, setFilter] = useState("全部");
  const filters = [["全部", "24"], ["必吃", "15"], ["咖啡", "6"], ["小吃", "8"], ["避雷", "3"]];

  return (
    <PhoneShell>
      <StatusBar />
      <div className="screen-body">
        <div className="page-heading heading-row">
          <div>
            <span className="tiny-kicker">SATURDAY, DEC 16</span>
            <h3>Today's Food Map</h3>
            <span>台北美食地圖 · 已收藏 24 間愛店</span>
          </div>
          <button className="round-action" aria-label="搜尋">⌕</button>
        </div>
        <div className="pill-strip">
          {filters.map(([label, count]) => (
            <button className={`mini-pill ${filter === label ? "active" : ""}`} key={label} onClick={() => setFilter(label)}>
              {label}<small>{count}</small>
            </button>
          ))}
        </div>
          <div className="sketch-map-box">
          <div className="map-road road-one" />
          <div className="map-road road-two" />
          <div className="map-water" />
          <div className="sketch-pin pin-one"><span>🥐</span> 赤峰肉桂捲</div>
          <div className="sketch-pin pin-two active-pin"><span>🥟</span> 師大生煎包</div>
          <button className="map-locate" aria-label="定位到目前位置">◎</button>
          <CuteCat className="map-peek-cat" pose="peek" />
        </div>
        <div className="list-heading">
          <strong>最近吃過的筆記</strong>
          <button>查看全部</button>
        </div>
        <div className="phone-food-list">
          {foodNotes.slice(0, 2).map((item) => <SketchFoodItem compact item={item} key={item.title} />)}
        </div>
      </div>
      <div className="cat-footer">
        <span className="cat-copy"><CatFace /> <b>吃貨貓：</b>今天吃哪家？</span>
        <button>＋ 記一筆</button>
      </div>
    </PhoneShell>
  );
}

function CalendarPhone() {
  const [activeDay, setActiveDay] = useState(16);

  return (
    <PhoneShell>
      <StatusBar />
      <div className="screen-body calendar-body">
        <div className="page-heading centered">
          <span className="tiny-kicker">MY FOOD MEMORIES</span>
          <h3>December 2025</h3>
        </div>
        <div className="toggle-pill">
          <button>週回顧</button>
          <button className="selected">美食月曆</button>
        </div>
        <div className="calendar-card">
          <div className="calendar-grid calendar-labels">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <span key={day}>{day}</span>)}
          </div>
          <div className="calendar-grid calendar-dates">
            <span />
            {calendarDays.map((day) => (
              <button
                className={`${ateDays.has(day) ? "ate" : ""} ${activeDay === day ? "selected-day" : ""}`}
                key={day}
                onClick={() => setActiveDay(day)}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
        <div className="journal-card">
          <div className="journal-art" aria-hidden="true"><CatFace /><span>✦</span></div>
          <div>
            <strong>本月解鎖 5 間新餐廳！</strong>
            <p>點擊日期查看當天食物拍立得</p>
          </div>
        </div>
        <div className="timeline">
          {foodNotes.map((item, index) => (
            <div className="timeline-row" key={item.title}>
              <span>{["16", "12", "08"][index]}<small>DEC</small></span>
              <i />
              <p>{item.icon} {item.title}</p>
            </div>
          ))}
        </div>
      </div>
      <nav className="phone-nav" aria-label="應用程式主選單">
        <button className="active">⌂<small>首頁</small></button>
        <button>⌖<small>地圖</small></button>
        <button>▣<small>月曆</small></button>
        <button>♡<small>收藏</small></button>
      </nav>
    </PhoneShell>
  );
}

function DesktopShowcase() {
  const [filter, setFilter] = useState("全部");
  const [selected, setSelected] = useState(1);
  const filters = ["全部", "必吃", "咖啡", "拉麵", "避雷"];

  return (
    <div className="desktop-sketch-frame">
      <header className="desktop-topbar">
        <div className="desktop-brand"><CatFace /><span>FoodLog</span> <b>食光手帳</b></div>
        <div className="desktop-search">⌕　搜尋店家、區域或料理</div>
        <button className="avatar">YU</button>
      </header>
      <div className="desktop-content">
        <aside className="desk-left">
          <div className="desk-heading">
            <div>
              <span className="tiny-kicker">MY FOOD COLLECTION</span>
              <h3>台北美食口袋名單</h3>
              <p>24 間收藏 · 12 間已回訪</p>
            </div>
            <button className="add-note">＋ 紀錄美食</button>
          </div>
          <div className="desktop-pills">
            {filters.map((label) => (
              <button className={`mini-pill ${filter === label ? "active" : ""}`} key={label} onClick={() => setFilter(label)}>
                {label === "必吃" ? "🔥 " : label === "咖啡" ? "☕ " : label === "拉麵" ? "🍜 " : label === "避雷" ? "⚠ " : ""}{label}
              </button>
            ))}
          </div>
          <div className="desktop-list">
            {foodNotes.map((item, index) => (
              <button className={selected === index ? "selected-note" : ""} key={item.title} onClick={() => setSelected(index)}>
                <SketchFoodItem item={item} />
              </button>
            ))}
          </div>
          <div className="desk-summary">
            <span>本月足跡</span>
            <b>8</b>
            <p>比上個月多探索 3 間店</p>
          </div>
        </aside>
        <div className="desk-right">
          <div className="map-road road-a" />
          <div className="map-road road-b" />
          <div className="map-road road-c" />
          <div className="district-label label-a">大同區</div>
          <div className="district-label label-b">中山區</div>
          <div className="district-label label-c">大安區</div>
          {foodNotes.map((item, index) => (
            <button
              className={`desktop-pin pin-${index + 1} ${selected === index ? "selected-pin" : ""}`}
              key={item.title}
              onClick={() => setSelected(index)}
            >
              <span>{item.icon}</span>
              <b>{item.title.replace("街焦糖", "").replace("巷口爆汁", "").replace("深夜", "")}</b>
              <small>{item.location}</small>
            </button>
          ))}
          <div className="map-controls"><button>＋</button><button>−</button></div>
          <div className="desktop-cat-card">
            <span>今日還有好多美味等你發現！</span>
            <CuteCat pose="wave" />
          </div>
          <p className="map-caption">FOODLOG MAP · TAIPEI CITY</p>
        </div>
      </div>
    </div>
  );
}

function BoardHeader({ tag, title, description }: { tag: string; title: string; description: string }) {
  return (
    <header className="board-header">
      <span className="board-tag">{tag}</span>
      <h2 className="board-title">{title}</h2>
      <p className="board-sub">{description}</p>
    </header>
  );
}

export default function App() {
  return (
    <main>
      <section className="figma-board cis-board">
        <BoardHeader
          description="提煉「燕麥紙張底色 × 巧克力棕手繪描邊 × 復古硬陰影」視覺語彙，核心文字與操作色彩皆符合 WCAG 2.2 AA。"
          tag="02_MOODBOARD & CIS DESIGN SYSTEM"
          title="食光手帳 FoodLog — 復古手繪暖心風 CIS 規範"
        />
        <div className="cis-grid">
          {colors.map((color) => (
            <article className="swatch-card" key={color.hex}>
              <div className="swatch-fill" style={{ background: color.color, color: color.light ? "#FBF7EA" : "#2B1B12" }}>
                <span>{color.name}</span>
              </div>
              <div className="swatch-meta">
                <code>{color.hex}</code>
                <p>{color.use}</p>
                <span className="aa-pill">{color.ratio}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="type-specimen">
          <div>
            <span className="tiny-kicker">TYPOGRAPHY</span>
            <p className="type-display">好好吃飯，<br />也好好生活。</p>
          </div>
          <div className="type-detail">
            <strong>Quicksand × Noto Sans TC</strong>
            <p>圓潤英文搭配清楚的繁體中文，保留手帳親和感，也維持小尺寸螢幕閱讀品質。</p>
            <div><span>H1 / 700</span><span>Body / 400</span><span>Label / 700</span></div>
          </div>
        </div>
      </section>

      <section className="figma-board ui-board">
        <BoardHeader
          description="從第一次開啟、探索附近，到回顧整月足跡，完整展示 390px 行動裝置的核心體驗。"
          tag="04_UI DESIGN — MOBILE (390px)"
          title="手機版核心流程：引導 → 地圖與列表 → 美食足跡"
        />
        <div className="mobile-trio">
          <div><SplashPhone /><p className="screen-label"><b>01</b> 啟動引導</p></div>
          <div><MapPhone /><p className="screen-label"><b>02</b> 美食地圖</p></div>
          <div><CalendarPhone /><p className="screen-label"><b>03</b> 足跡月曆</p></div>
        </div>

        <div className="desktop-section">
          <BoardHeader
            description="同一套手繪元件延展為左右雙欄視角：左側快速整理口袋名單，右側保留大面積地圖探索空間。"
            tag="04_UI DESIGN — DESKTOP RWD (1440px)"
            title="桌機版雙欄響應式佈局"
          />
          <DesktopShowcase />
        </div>
      </section>
    </main>
  );
}
