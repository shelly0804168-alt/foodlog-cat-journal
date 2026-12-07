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

function DoodleBowl() {
  return (
    <svg aria-label="微笑餐碗手繪插畫" className="bowl-doodle" role="img" viewBox="0 0 180 160">
      <path d="M43 77c0 29 20 51 47 51s47-22 47-51H43Z" fill="#FBF7EA" stroke="#2B1B12" strokeWidth="3" />
      <path d="M50 78c7-18 22-27 40-27s34 9 41 27" fill="#E5B278" stroke="#2B1B12" strokeLinecap="round" strokeWidth="3" />
      <path d="M66 71c5-12 12-19 22-22M103 51c8 4 13 10 16 18" fill="none" stroke="#2B1B12" strokeLinecap="round" strokeWidth="3" />
      <circle cx="75" cy="93" r="3.5" fill="#2B1B12" />
      <circle cx="105" cy="93" r="3.5" fill="#2B1B12" />
      <path d="M82 104q8 8 16 0" fill="none" stroke="#D97B38" strokeLinecap="round" strokeWidth="3" />
      <path d="m130 35 8-10M138 40l11-4M45 42 8 3M43 51l-10 2" fill="none" stroke="#2B1B12" strokeLinecap="round" strokeWidth="3" />
      <path d="M62 128h56l-7 12H69Z" fill="#9AA667" stroke="#2B1B12" strokeLinejoin="round" strokeWidth="3" />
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
        <DoodleBowl />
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
        <span className="cat-copy"><b>／ᐠ｡ꞈ｡ᐟ＼</b> 吃貨貓：今天吃哪家？</span>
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
          <div className="journal-art" aria-hidden="true">
            <span>✦</span>
            <div>12</div>
            <i />
          </div>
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
        <div className="desktop-brand"><span>◉</span> FoodLog <b>食光手帳</b></div>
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
