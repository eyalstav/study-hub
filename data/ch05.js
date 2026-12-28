window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch05 = {
  id: 'ch05',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 5 · שקף 1 מתוך 6',
      title: 'שדות סופיים — מבוא וסרטונים (5.1–5.2 בלבד)',
      subtitle: 'חילוק עם שארית, חשבון מודולרי והשדה $\mathbb{Z}_p$ שבו כל האלגברה הלינארית עובדת!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>לפעמים במבחן או בממ״ן פותרים מערכת משוואות, מחשבים דטרמיננטה או בודקים בת״ל <strong>לא מעל $\mathbb{R}$, אלא מעל $\mathbb{Z}_5$ או $\mathbb{Z}_7$!</strong> החדשות הטובות: כל המשפטים (דירוג, הפיכות, דטרמיננטות, תלות לינארית) נכונים <em>בדיוק אותו דבר</em> מעל $\mathbb{Z}_p$ (עבור $p$ ראשוני) — רק החשבון הוא "שעון מודולו $p$" ואין שברים!</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>5.1 · חילוק עם שארית</strong>
                <span>משפט 5.1.2: $a = qb + r$ עם $0 \le r < b$ (כולל שליליים!).</span>
              </div>
              <div class="roadmap-step">
                <strong>5.2 · חשבון מודולרי</strong>
                <span>שקילות מודולו $n$, חיבור וכפל $\mathbb{Z}_n$, ומציאת נגדי והופכי.</span>
              </div>
              <div class="roadmap-step">
                <strong>לינארית מעל $\mathbb{Z}_p$</strong>
                <span>דירוג, הפיכות, דטרמיננטות וספירת פתרונות ($p^k$).</span>
              </div>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'התאמה לסילבוס המלא שלך',
          content: String.raw`סעיפים <strong>5.3–5.6</strong> (המשפט היסודי של האריתמטיקה, הוכחת משפט שדות ראשוניים, שדות לא-ראשוניים ואלגוריתם אוקלידס) הוגדרו כרשות ואינם כלולים כאן. משתמשים רק בידיעה ש-$\mathbb{Z}_p$ היא שדה לכל $p$ ראשוני.`
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 5',
          intro: 'הסבר מרוכז בעברית על השדות הראשוניים Zp ואיך לחשב בהם מהר.',
          items: [
            {
              id: 'pWf8s_ubTnE',
              lang: 'he',
              channel: 'קורסמן',
              title: 'שדות ראשוניים Zp ושדות סופיים',
              note: 'סרטון ברור בעברית שמסכם את מבנה השדה Zp וחשבון מודולו p.'
            },
            {
              id: 'XCK7PLV2YoA',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: 'רקע לחשיבות נושא השדה',
              note: 'חזרה קצרה ויעילה על למה כל אקסיומות השדה קריטיות לפתרון משוואות.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: DIVISION & CONGRUENCE =================
    {
      tag: 'פרק 5 · שקף 2 מתוך 6',
      title: 'חילוק עם שארית ושקילות מודולו n (5.1–5.2)',
      subtitle: 'הגדרות מדויקות והטעות הכי נפוצה עם מספרים שליליים.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 5.1.1 & משפט 5.1.2 — מחלק וחילוק עם שארית',
          content: String.raw`
            <p>עבור שלמים $a, b$, אומרים ש-$b$ <strong>מחלק</strong> את $a$ (מסמנים $b \mid a$) אם קיים שלם $q$ כך ש-$a = qb$.</p>
            <p style="margin:0;"><strong>משפט חילוק עם שארית:</strong> לכל שלם $a\in\mathbb{Z}$ וטבעי $b\in\mathbb{N}$, קיים <strong>זוג יחיד</strong> של שלמים $(q, r)$ כך ש:
            $$a = qb + r \qquad \text{וגם} \qquad \mathbf{0 \le r < b}$$
            השארית $r$ מסומנת $a \bmod b$.</p>
          `,
          visual: {
            title: 'המחשה — קפיצות של b על ציר המספרים (דוגמה: 13 = 2·5 + 3)',
            svg: `<svg viewBox="0 0 380 86" width="380" height="86">
              <line x1="20" y1="54" x2="360" y2="54" class="cv-axis"/>
              <!-- ticks at 0, 5, 10, 15 -->
              <line x1="40" y1="48" x2="40" y2="60" class="cv-axis"/><text x="40" y="74" text-anchor="middle" class="cv-muted">0</text>
              <line x1="140" y1="48" x2="140" y2="60" class="cv-axis"/><text x="140" y="74" text-anchor="middle" class="cv-muted">5</text>
              <line x1="240" y1="48" x2="240" y2="60" class="cv-axis"/><text x="240" y="74" text-anchor="middle" class="cv-muted">10</text>
              <line x1="340" y1="48" x2="340" y2="60" class="cv-axis"/><text x="340" y="74" text-anchor="middle" class="cv-muted">15</text>
              <!-- two jumps of 5 -->
              <path d="M 40 50 Q 90 12 140 50" class="cv-primary" stroke-width="2" fill="none"/>
              <text x="90" y="25" text-anchor="middle" class="cv-text-primary">+5</text>
              <path d="M 140 50 Q 190 12 240 50" class="cv-primary" stroke-width="2" fill="none"/>
              <text x="190" y="25" text-anchor="middle" class="cv-text-primary">+5</text>
              <!-- remainder r=3 -->
              <line x1="240" y1="54" x2="300" y2="54" class="cv-green" stroke-width="4"/>
              <circle cx="300" cy="54" r="4.5" fill="var(--ex-border)"/>
              <text x="270" y="42" text-anchor="middle" class="cv-text-green">שארית r=3</text>
              <text x="300" y="74" text-anchor="middle" class="cv-text-green">13</text>
            </svg>`,
            caption: String.raw`השארית $r$ היא המרחק קדימה מהכפולה הגדולה ביותר של $b$ שעדיין קטנה או שווה ל-$a$, ולכן תמיד $0 \le r < b$.`
          }
        },
        {
          type: 'tip',
          label: '⚠️ מלכודת קלאסית: שארית של מספר שלילי!',
          content: String.raw`
            השארית <strong>תמיד אי-שלילית</strong> ($0 \le r < n$)!<br>
            למשל מודולו $5$: מהו $(-7) \bmod 5$? זה <strong>לא</strong> $-2$! מחברים כפולות של $5$ עד שנכנסים לטווח $\{0,1,2,3,4\}$:
            $$-7 = (-2)\cdot 5 + \mathbf{3} \implies (-7) \bmod 5 = \mathbf{3}$$
            ובמהירות: $-7 \equiv_5 -2 \equiv_5 -2+5 = 3$.
          `
        },
        {
          type: 'def',
          label: 'הגדרה 5.2.1 & טענה 5.2.2 & משפט 5.2.3 — שקילות (קונגרואנציה) מודולו n',
          content: String.raw`
            <p>נאמר ש-$a \equiv b \pmod n$ ($a$ שקול ל-$b$ מודולו $n$) אם $a$ ו-$b$ משאירים אותה שארית בחילוק ב-$n$.</p>
            <ul>
              <li><strong>טענה 5.2.2:</strong> $a \equiv b \pmod n \iff n \mid (a - b)$ ($n$ מחלק את ההפרש!).</li>
              <li><strong>משפט 5.2.3:</strong> אם $a \equiv c \pmod n$ ו-$b \equiv d \pmod n$, אזי:
              $$a + b \equiv c + d \pmod n \qquad \text{וגם} \qquad ab \equiv cd \pmod n$$</li>
              <li><strong>למה 5.2.6 (מפתח לביטויים מסובכים!):</strong> אפשר להקטין כל מספר לשארית שלו מודולו $n$ <em>לפני</em> החיבור/כפל, וגם בסוף! $(a+b)\bmod n = ((a\bmod n)+(b\bmod n))\bmod n$.</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — שעון מודולו 5 (חזרה ל-0 אחרי 4)',
            svg: `<svg viewBox="0 0 360 128" width="360" height="128">
              <!-- Clock circle for Z_5 -->
              <circle cx="96" cy="64" r="46" class="cv-box"/>
              <text x="96" y="68" text-anchor="middle" class="cv-text-primary">mod 5</text>
              <!-- 5 positions around circle -->
              <circle cx="96" cy="18" r="11" class="cv-box-hi"/><text x="96" y="22" text-anchor="middle" class="cv-text-bold">0</text>
              <circle cx="140" cy="50" r="11" class="cv-box"/><text x="140" y="54" text-anchor="middle" class="cv-text-bold">1</text>
              <circle cx="123" cy="101" r="11" class="cv-box"/><text x="123" y="105" text-anchor="middle" class="cv-text-bold">2</text>
              <circle cx="69" cy="101" r="11" class="cv-box"/><text x="69" y="105" text-anchor="middle" class="cv-text-bold">3</text>
              <circle cx="52" cy="50" r="11" class="cv-box"/><text x="52" y="54" text-anchor="middle" class="cv-text-bold">4</text>
              <!-- equivalence classes -->
              <rect x="178" y="18" width="166" height="92" rx="10" class="cv-box"/>
              <text x="261" y="39" text-anchor="middle" class="cv-text-bold">אותה נקודה על השעון:</text>
              <text x="261" y="60" text-anchor="middle" class="cv-text-primary cv-mono">… -7 ≡ -2 ≡ 3 ≡ 8 ≡ 13 …</text>
              <text x="261" y="81" text-anchor="middle" class="cv-text-green cv-mono">3 + 4 = 7 ≡ 2  (mod 5)</text>
              <text x="261" y="99" text-anchor="middle" class="cv-muted">הפרש בין כל זוג מתחלק ב-5</text>
            </svg>`,
            caption: String.raw`חיבור וכפל מודולו $n$ הם בדיוק תנועה במעגל של $n$ שעות: כל קפיצה של $n$ מחזירה לאותה נקודה!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — שאריות ומודולו',
          items: [
            {
              id: 'ch05-qc1',
              prompt: String.raw`מהו $(-13) \bmod 5$ (השארית הקנונית ב-$\mathbb{Z}_5$)?`,
              options: [String.raw`$-3$`, String.raw`$2$`, String.raw`$3$`, String.raw`$4$`],
              correct: 1,
              explanation: String.raw`$-13 = (-3)\cdot 5 + 2$ והשארית תמיד בטווח $0 \le r < 5$, לכן התשובה היא $2$!`
            },
            {
              id: 'ch05-qc2',
              prompt: String.raw`מהו ההופכי הכפלי של $3$ בשדה $\mathbb{Z}_5$?`,
              options: [String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`אין הופכי`],
              correct: 0,
              explanation: String.raw`$3 \cdot 2 = 6 \equiv_5 1$, ולכן $3^{-1} = 2$ ב-$\mathbb{Z}_5$.`
            },
            {
              id: 'ch05-qc-open1',
              kind: 'open',
              prompt: String.raw`פתרו את המשוואה $4x + 2 = 1$ בשדה $\mathbb{Z}_5$.`,
              hint: String.raw`העבירו אגף ($1-2 = -1 \equiv_5 4$) וכפלו בהופכי של $4$ ב-$\mathbb{Z}_5$!`,
              solution: String.raw`$4x \equiv_5 4$. מאחר ש-$4^{-1} = 4$ (או צמצום ב-$4\neq 0$ בשדה), מקבלים $\mathbf{x = 1}$. בדיקה: $4(1)+2=6\equiv_5 1$. ✓`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: Z_n & INTERACTIVE LAB =================
    {
      tag: 'פרק 5 · שקף 3 מתוך 6',
      title: 'הקבוצה Zn, שדות Zp ומעבדה מודולרית (5.2)',
      subtitle: 'בדוק בעצמך את ההבדל הדרמטי בין n ראשוני ל-n פריק!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>מגדירים $\mathbb{Z}_n = \{0, 1, 2, \dots, n-1\}$ עם הפעולות:</p>
            $$a +_n b = (a+b)\bmod n, \qquad a \cdot_n b = (ab)\bmod n$$
            <p>הפעולות מקיימות סגירות, חילופיות, קיבוציות, פילוג, ניטרלי $0$ לחיבור, נגדי לכל איבר ($-a = (n-a)\bmod n$), וניטרלי $1$ לכפל (למות 5.2.8–5.2.12). <strong>הדבר היחיד שעלול להיכשל הוא הופכי בכפל:</strong></p>
            <ul>
              <li>אם <strong>$p$ ראשוני</strong> (למשל $\mathbb{Z}_2, \mathbb{Z}_3, \mathbb{Z}_5, \mathbb{Z}_7, \mathbb{Z}_{11}$): <strong>$\mathbb{Z}_p$ היא שדה!</strong> לכל $a\neq 0$ קיים הופכי יחיד $a^{-1}$.</li>
              <li>אם <strong>$n$ פריק</strong> (למשל $\mathbb{Z}_4, \mathbb{Z}_6$): <strong>אינה שדה!</strong> קיימים מחלקי אפס (למשל ב-$\mathbb{Z}_6$: $2\cdot_6 3 = 0$).</li>
            </ul>
          `
        },
        {
          type: 'visual',
          title: 'המחשה — זוגות הופכיים ב-ℤ₅ (שדה!) מול מחלקי אפס ב-ℤ₆ (לא שדה!)',
          html: String.raw`
            <div class="cv-flow" style="gap:16px;">
              <div class="cv-card cv-ok">
                <strong>$\mathbb{Z}_5$ ($5$ ראשוני) — שדה ✓</strong>
                <div dir="ltr" style="margin-top:4px;font-family:'JetBrains Mono',monospace;font-size:0.8rem;">
                  1↔1 · 2↔3 · 4↔4
                </div>
                <span style="font-size:0.76rem;color:var(--text-muted);">לכל $a\neq 0$ יש הופכי יחיד</span>
              </div>
              <div class="cv-card cv-no">
                <strong>$\mathbb{Z}_6$ ($6=2\cdot 3$ פריק) — לא שדה ✗</strong>
                <div dir="ltr" style="margin-top:4px;font-family:'JetBrains Mono',monospace;font-size:0.8rem;">
                  2·3 = 6 ≡ 0 &nbsp;|&nbsp; 4·3 = 12 ≡ 0
                </div>
                <span style="font-size:0.76rem;color:var(--text-muted);">ל-$2,3,4$ אין הופכי!</span>
              </div>
            </div>
          `,
          caption: String.raw`זכרו את זוגות ההופכיים של $\mathbb{Z}_5$: <strong>$2^{-1}=3$</strong>, <strong>$3^{-1}=2$</strong>, <strong>$4^{-1}=4$</strong> (כי $4\cdot 4=16\equiv_5 1$).`
        },
        {
          type: 'widget',
          name: 'zp-lab'
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — Zp ומחלקי אפס',
          items: [
            {
              id: 'ch05-qc5',
              prompt: String.raw`ב-$\mathbb{Z}_6$, מדוע למשוואה $2x \equiv 4 \pmod 6$ יש <strong>שני</strong> פתרונות ($x=2, 5$)?`,
              options: [String.raw`כי $2$ הפיך ב-$\mathbb{Z}_6$`, String.raw`כי $\mathbb{Z}_6$ לא שדה ול-$2$ אין הופכי (הוא מחלק אפס!)`, String.raw`טעות חישוב`, String.raw`כי $4$ זוגי`],
              correct: 1,
              explanation: String.raw`ב-$\mathbb{Z}_6$, $2\cdot 3 \equiv 0$, ולכן אסור ״לצמצם ב-2״ כמו בשדה!`
            },
            {
              id: 'ch05-qc-open3',
              kind: 'open',
              prompt: String.raw`בשדה $\mathbb{Z}_5$, חשבו את $(3 +_5 4) \cdot_5 2$, ומצאו את ההופכי הכפלי $2^{-1}$ ב-$\mathbb{Z}_5$.`,
              hint: String.raw`חשבו קודם את השארית של $3+4$ מודולו $5$, ואז חפשו $b\in\{0,1,2,3,4\}$ כך ש-$2\cdot b \equiv_5 1$.`,
              solution: String.raw`$3 +_5 4 = 7 \bmod 5 = 2$, ולכן $2 \cdot_5 2 = \mathbf{4}$. לגבי ההופכי: $2\cdot 3 = 6 \equiv_5 1$, לכן <strong>$2^{-1} = 3$</strong>.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: LINEAR ALGEBRA OVER Z_p =================
    {
      tag: 'פרק 5 · שקף 4 מתוך 6',
      title: 'אלגברה לינארית מעל Zp — טיפים למבחן ולממ״ן',
      subtitle: 'איך מדרגים, מחלקים, מחשבים דטרמיננטה וסופרים פתרונות בלי להתבלבל!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>1. החליפו את כל המקדמים לשאריות מיד בהתחלה!</h4>
                <p>לפני שמתחילים לדרג מעל $\mathbb{Z}_5$, החליפו למשל $-2 \mapsto 3$, $12 \mapsto 2$, $-4 \mapsto 1$, $27 \mapsto 2$. זה מקטין דרמטית טעויות חישוב!</p>
              </div>
              <div class="mini-card">
                <h4>2. במקום "חילוק ב-$a$" — כפלו בהופכי $a^{-1}$!</h4>
                <p>מעל $\mathbb{Z}_5$: $1^{-1}=1,\; 2^{-1}=3,\; 3^{-1}=2,\; 4^{-1}=4$.<br>מעל $\mathbb{Z}_7$: $2^{-1}=4,\; 3^{-1}=5,\; 4^{-1}=2,\; 5^{-1}=3,\; 6^{-1}=6$.</p>
              </div>
              <div class="mini-card">
                <h4>3. ספירת פתרונות (משפט 1.12.2)</h4>
                <p>מעל $\mathbb{Z}_p$ לעולם אין "אינסוף פתרונות"! אם המערכת עקבית ויש $k$ משתנים חופשיים — יש בדיוק <strong>$p^k$ פתרונות</strong> (אחרי שהכל מוצג ברשימה / פרמטרים ב-$\mathbb{Z}_p$).</p>
              </div>
              <div class="mini-card">
                <h4>4. ⚠️ המלכודת של $2 = 0$ ב-$\mathbb{Z}_2$!</h4>
                <p>מעל $\mathbb{Z}_2$ מתקיים $1 + 1 = 0$ וגם $-1 = 1$. לכן ההוכחה ש"מטריצה אנטי-סימטרית מסדר אי-זוגי לא הפיכה" ($2|A|=0 \implies |A|=0$) <strong>לא עובדת מעל $\mathbb{Z}_2$!</strong></p>
              </div>
            </div>
          `
        },
        {
          type: 'example',
          label: 'משפט פרמה הקטן — טריק עזר למבחן (ממ״ן 11 תשפ״ה!)',
          content: String.raw`
            <p>לכל $p$ ראשוני ולכל $a \in \mathbb{Z}_p$, מתקיים <strong>$a^p \equiv a \pmod p$</strong>! (למשל מעל $\mathbb{Z}_5$: $0^5=0,\; 1^5=1,\; 2^5=32\equiv 2,\; 3^5=243\equiv 3,\; 4^5=(-1)^5=-1\equiv 4$.)</p>
            <p style="margin:0;font-size:0.88rem;">לכן בממ״ן 11 2025א ש׳ 1ב: הפעולה המוזרה $a + b = a^5 +_5 b^5$ שווה <em>בדיוק</em> לפעולה הרגילה $a +_5 b$!</p>
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — שדות סופיים',
          items: [
            {
              id: 'ch05-qc3',
              prompt: String.raw`איזו מהקבוצות הבאות היא <strong>אינה</strong> שדה?`,
              options: [String.raw`$\mathbb{Z}_2$`, String.raw`$\mathbb{Z}_7$`, String.raw`$\mathbb{Z}_9$`, String.raw`$\mathbb{Z}_{11}$`],
              correct: 2,
              explanation: String.raw`$9 = 3 \cdot 3$ פריק, ולכן ב-$\mathbb{Z}_9$ יש מחלקי אפס ($3 \cdot_9 3 = 0$) ואינה שדה!`
            },
            {
              id: 'ch05-qc4',
              prompt: String.raw`ב-$\mathbb{Z}_7$, כמה פתרונות יש למערכת עקבית עם $3$ משתנים חופשיים?`,
              options: [String.raw`$3^7$`, String.raw`$7^3 = 343$`, String.raw`$21$`, String.raw`אינסוף`],
              correct: 1,
              explanation: String.raw`לפי משפט 1.12.2: $|F|^k = 7^3 = 343$ פתרונות.`
            },
            {
              id: 'ch05-qc-open2',
              kind: 'open',
              prompt: String.raw`חשבו את $\det\begin{pmatrix}2&3\\4&1\end{pmatrix}$ מעל $\mathbb{Z}_5$ וקבעו האם המטריצה הפיכה.`,
              hint: String.raw`חשבו $ad - bc$ ואז קחו שארית מודולו $5$.`,
              solution: String.raw`$2\cdot 1 - 3\cdot 4 = 2 - 12 = -10 \equiv_5 \mathbf{0}$. לכן המטריצה <strong>אינה הפיכה</strong> מעל $\mathbb{Z}_5$!`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: DEFINITIONS DECK =================
    {
      tag: 'פרק 5 · שקף 5 מתוך 6',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 5 (5.1–5.2)',
      subtitle: 'כרטיסיות בחינה עצמית על החומר שבסילבוס (ללא 5.3–5.6).',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '5.1.1', title: 'מחלק / מתחלק ב-', body: String.raw`$b \mid a$ אם קיים שלם $q$ כך ש-$a = qb$.` },
            { kind: 'thm', ref: '5.1.2', title: 'חילוק עם שארית', body: String.raw`לכל $a\in\mathbb{Z},\; b\in\mathbb{N}$ קיים זוג יחיד $(q,r)$ כך ש-$a = qb + r$ ו-$0 \le r < b$.` },
            { kind: 'def', ref: '5.2.1', title: 'שקילות (קונגרואנציה) מודולו n', body: String.raw`$a \equiv b \pmod n$ אם $a$ ו-$b$ משאירים אותה שארית בחילוק ב-$n$.` },
            { kind: 'thm', ref: '5.2.2', title: 'אפיון השקילות דרך ההפרש', body: String.raw`$a \equiv b \pmod n \iff n \mid (a - b)$.` },
            { kind: 'thm', ref: '5.2.3', title: 'שקילות שומרת על חיבור וכפל', body: String.raw`אם $a\equiv c$ ו-$b\equiv d \pmod n$ אז $a+b\equiv c+d$ ו-$ab\equiv cd \pmod n$.` },
            { kind: 'cor', ref: '5.2.5–5.2.6', title: 'חישוב מודולרי בשלבים', body: String.raw`$(a+b)\bmod n = ((a\bmod n)+(b\bmod n))\bmod n$, וכנ״ל לכפל.` },
            { kind: 'def', ref: '5.2.7', title: 'פעולות +n ו-·n על Zn', body: String.raw`$\mathbb{Z}_n = \{0,\dots,n-1\}$ עם $a+_n b = (a+b)\bmod n$ ו-$a\cdot_n b = (ab)\bmod n$.` },
            { kind: 'cor', ref: '5.2.8–5.2.12', title: 'תכונות אלגבריות של Zn', body: String.raw`סגירות, חילופיות, קיבוציות, פילוג, ניטרלי $0$ לחיבור, נגדי לכל איבר, וניטרלי $1$ לכפל (ל-$n>1$).` },
            { kind: 'thm', ref: 'כלל שימושי', title: 'מתי Zn היא שדה?', body: String.raw`$\mathbb{Z}_n$ היא שדה $\iff$ $n$ הוא מספר <strong>ראשוני</strong> ($p$). אחרת יש בה מחלקי אפס.` }
          ]
        }
      ]
    },

    // ================= SLIDE 6: EXERCISES (8 QUESTIONS) =================
    {
      tag: 'פרק 5 · שקף 6 מתוך 6',
      title: 'תרגול מדורג — פרק 5 (8 שאלות · ממ״ן 11 ושאלות שדה סופי)',
      subtitle: 'מהיסודות עד מערכות ודטרמיננטות מעל $\mathbb{Z}_3, \mathbb{Z}_5, \mathbb{Z}_7$.',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch05-ex1',
              level: 1,
              source: 'בסיס · סעיף 5.1–5.2',
              question: String.raw`חשבו את השאריות הבאות (תמיד בטווח $0 \le r < n$):<br>
              א. $(-23) \bmod 5$ &nbsp;&nbsp; ב. $17 \cdot (-4) \bmod 7$ &nbsp;&nbsp; ג. $3^{100} \bmod 5$`,
              hint: String.raw`בג׳: חפשו חזקה קטנה של $3$ שמקיימת $3^k \equiv 1 \pmod 5$!`,
              solution: String.raw`
                <ul>
                  <li><strong>א.</strong> $-23 = (-5)\cdot 5 + 2 \implies \mathbf{2}$.</li>
                  <li><strong>ב.</strong> $17 \equiv_7 3,\; -4 \equiv_7 3 \implies 3\cdot 3 = 9 \equiv_7 \mathbf{2}$.</li>
                  <li><strong>ג.</strong> $3^2 = 9 \equiv_5 -1 \implies 3^4 \equiv_5 (-1)^2 = 1$. לכן $3^{100} = (3^4)^{25} \equiv_5 1^{25} = \mathbf{1}$!</li>
                </ul>
              `
            },
            {
              id: 'ch05-ex2',
              level: 1,
              source: 'בסיס · סעיף 5.2',
              question: String.raw`מצאו את האיבר ההופכי של כל איבר שונה מ-0 בשדה $\mathbb{Z}_7$, ופתרו את המשוואה $5x + 3 = 1$ ב-$\mathbb{Z}_7$.`,
              hint: String.raw`הפכו ל-$5x = 1 - 3 = -2 \equiv_7 5$ וכפלו ב-$5^{-1}$!`,
              solution: String.raw`
                <p><strong>הופכיים ב-$\mathbb{Z}_7$:</strong> $1^{-1}=1,\; 2^{-1}=4,\; 3^{-1}=5,\; 4^{-1}=2,\; 5^{-1}=3,\; 6^{-1}=6$ (בדקו שכל זוג נותן מכפלה $\equiv_7 1$!).</p>
                <p><strong>המשוואה:</strong> $5x + 3 = 1 \implies 5x = 1 - 3 = 5 \pmod 7$. נכפול ב-$5^{-1} = 3$: $x = 3\cdot 5 = 15 \equiv_7 \mathbf{1}$.</p>
                <p>בדיקה: $5(1) + 3 = 8 \equiv_7 1$. ✓</p>
              `
            },
            {
              id: 'ch05-ex3',
              level: 2,
              source: 'טכני · אלגברה מעל Z5',
              question: String.raw`חשבו את הדטרמיננטה של $A = \begin{pmatrix} 2 & 3 & 1 \\ 1 & 4 & 2 \\ 3 & 1 & 4 \end{pmatrix}$ מעל $\mathbb{Z}_5$, וקבעו האם $A$ הפיכה מעל $\mathbb{Z}_5$.`,
              hint: String.raw`פתחו לפי שורה 1 וצמצמו כל תוצאה מודולו $5$.`,
              solution: String.raw`
                $$|A| = 2(16-2) - 3(4-6) + 1(1-12) = 2(14) - 3(-2) + (-11)$$
                $$= 28 + 6 - 11 = 23 \equiv_5 \mathbf{3} \neq 0$$
                <p>לפי משפט 4.4.1, מכיוון ש-$3 \neq 0$ ב-$\mathbb{Z}_5$, המטריצה <strong>הפיכה מעל $\mathbb{Z}_5$</strong>!</p>
              `
            },
            {
              id: 'ch05-ex4',
              level: 2,
              source: 'טכני · מערכת מעל Z7',
              question: String.raw`פתרו את המערכת $\begin{cases} 3x + 2y = 4 \\ 5x + y = 2 \end{cases}$ מעל $\mathbb{Z}_7$.`,
              hint: String.raw`אפשר לבודד $y = 2 - 5x = 2 + 2x \pmod 7$ ולהציב במשוואה הראשונה!`,
              solution: String.raw`
                <p>ממשוואה 2: $y \equiv_7 2 - 5x \equiv_7 2 + 2x$. נציב במשוואה 1:</p>
                $$3x + 2(2 + 2x) \equiv_7 4 \implies 7x + 4 \equiv_7 4 \implies 0x \equiv_7 0$$
                <p>קיבלנו משוואה טריוויאלית! לכן $x = t \in \mathbb{Z}_7$ חופשי, ו-$y = 2 + 2t$. כיוון ש-$F = \mathbb{Z}_7$, יש בדיוק $7^1 = \mathbf{7}$ פתרונות:
                $$S = \{(t,\; 2+2t) \mid t \in \mathbb{Z}_7\}$$</p>
              `
            },
            {
              id: 'ch05-ex5',
              level: 3,
              source: 'ממ״ן 11 · 2025א ש׳ 1ב',
              question: String.raw`האם הקבוצה $\mathbb{Z}_5$ היא שדה ביחס לכפל מודולו $5$ ולפעולת החיבור המוגדרת על ידי $a \oplus b = (a^5 +_5 b^5)$?<br>אם כן — הוכיחו!`,
              hint: String.raw`בדקו את הערך של $a^5 \bmod 5$ עבור כל חמשת האיברים $a = 0,1,2,3,4$!`,
              solution: String.raw`
                <p><strong>כן!</strong> נבדוק ישירות לכל איבר ב-$\mathbb{Z}_5$:</p>
                <ul>
                  <li>$0^5 = 0 \equiv_5 0$</li>
                  <li>$1^5 = 1 \equiv_5 1$</li>
                  <li>$2^5 = 32 \equiv_5 2$</li>
                  <li>$3^5 = 243 \equiv_5 3$</li>
                  <li>$4^5 = 1024 \equiv_5 4$</li>
                </ul>
                <p>כלומר לכל $a \in \mathbb{Z}_5$ מתקיים $a^5 \equiv_5 a$. מלמה 5.2.6 נובע $a \oplus b = a^5 +_5 b^5 = a +_5 b$ — כלומר זו פשוט פעולת החיבור הרגילה מודולו $5$! לכן $(\mathbb{Z}_5, \oplus, \cdot_5)$ היא השדה $\mathbb{Z}_5$. ✓</p>
              `
            },
            {
              id: 'ch05-ex6',
              level: 3,
              source: 'ממ״ן 11 · 2025א ש׳ 2 (ב׳ וג׳)',
              question: String.raw`פתרו את מערכת המשוואות הבאה:<br>
              $$\begin{cases} 2x - 2y - 12z - 10w = -6 \\ x + 2y - 3z - 2w = 3 \\ -4x + 7y + 27z + 38w = 18 \end{cases}$$
              א. מעל $\mathbb{Z}_5$ (וציינו כמה פתרונות יש!).<br>
              ב. מעל $\mathbb{Z}_3$ (וציינו כמה פתרונות יש!).`,
              hint: String.raw`המירו תחילה את כל המספרים לשאריות ב-$\mathbb{Z}_5$ ואז ב-$\mathbb{Z}_3$ (שורות הופכות להיות דומות מאוד ונעלמות!).`,
              solution: String.raw`
                <p><strong>א. מעל $\mathbb{Z}_5$:</strong></p>
                $$\left(\begin{array}{cccc|c}2&3&3&0&4\\1&2&2&3&3\\1&2&2&3&3\end{array}\right) \xrightarrow{R_1\leftrightarrow R_2,\; R_3\leftarrow R_3-R_1} \left(\begin{array}{cccc|c}1&2&2&3&3\\2&3&3&0&4\\0&0&0&0&0\end{array}\right)$$
                $$\xrightarrow{R_2\leftarrow R_2+3R_1} \left(\begin{array}{cccc|c}1&2&2&3&3\\0&4&4&4&3\\0&0&0&0&0\end{array}\right) \xrightarrow{R_2\leftarrow 4R_2} \left(\begin{array}{cccc|c}1&2&2&3&3\\0&1&1&1&2\\0&0&0&0&0\end{array}\right)$$
                $$\xrightarrow{R_1\leftarrow R_1+3R_2} \left(\begin{array}{cccc|c}1&0&0&1&4\\0&1&1&1&2\\0&0&0&0&0\end{array}\right)$$
                <p>משתנים חופשיים: $z=t,\; w=m \in \mathbb{Z}_5$. פתרון: $S = \{(4-m,\; 2-t-m,\; t,\; m) \mid t,m\in\mathbb{Z}_5\}$ — בדיוק $5^2 = \mathbf{25}$ פתרונות!</p>
                <p><strong>ב. מעל $\mathbb{Z}_3$:</strong></p>
                $$\left(\begin{array}{cccc|c}2&1&0&2&0\\1&2&0&1&0\\2&1&0&2&0\end{array}\right) \xrightarrow{R_1\leftarrow 2R_1,\; \text{elimination}} \left(\begin{array}{cccc|c}1&2&0&1&0\\0&0&0&0&0\\0&0&0&0&0\end{array}\right)$$
                <p>3 משתנים חופשיים ($y,z,w$): $S = \{(t-k,\; t,\; m,\; k) \mid t,m,k\in\mathbb{Z}_3\}$ — בדיוק $3^3 = \mathbf{27}$ פתרונות!</p>
              `
            },
            {
              id: 'ch05-ex7',
              level: 3,
              source: 'תלות לינארית מעל Z3',
              question: String.raw`מצאו את כל הערכים של $a\in\mathbb{Z}_3$ שעבורם הווקטורים $(1,1,2),\; (2,a,1),\; (1,2,a)$ <strong>תלויים לינארית</strong> מעל $\mathbb{Z}_3$.`,
              hint: String.raw`חשבו את הדטרמיננטה של המטריצה מעל $\mathbb{Z}_3$ ודרשו $|A| \equiv_3 0$!`,
              solution: String.raw`
                $$|A| = \begin{vmatrix}1&2&1\\1&a&2\\2&1&a\end{vmatrix} = 1(a^2-2) - 2(a-4) + 1(1-2a)$$
                $$= a^2 - 4a + 7 \equiv_3 a^2 + 2a + 1 = (a+1)^2$$
                <p>לכן $|A| \equiv_3 0 \iff a + 1 \equiv_3 0 \iff \mathbf{a = 2}$ ב-$\mathbb{Z}_3$!</p>
              `
            },
            {
              id: 'ch05-ex8',
              level: 4,
              source: 'רמת מבחן · מערכת עם פרמטר מעל Z5',
              question: String.raw`מעל $\mathbb{Z}_5$, נתונה מערכת $\begin{cases} x + y + z = 1 \\ 2x + ay + z = 2 \\ x + 2y + az = b \end{cases}$.<br>
              קבעו לכל זוג $(a,b)\in\mathbb{Z}_5^2$ מתי יש פתרון יחיד, מתי אין פתרון, ומתי יש $5$ פתרונות.`,
              hint: String.raw`דרגו מעל $\mathbb{Z}_5$ (בצעו $R_2\leftrightarrow R_3$ כדי להימנע מחלוקה ב-$a-2$) ובדקו את האיבר $(3,3)$ עבור כל 5 הערכים $a=0,1,2,3,4$!`,
              solution: String.raw`
                $$\left(\begin{array}{ccc|c}1&1&1&1\\2&a&1&2\\1&2&a&b\end{array}\right) \xrightarrow{\substack{R_2\leftarrow R_2-2R_1\\R_3\leftarrow R_3-R_1}} \left(\begin{array}{ccc|c}1&1&1&1\\0&a-2&-1&0\\0&1&a-1&b-1\end{array}\right)$$
                <p>נחליף $R_2\leftrightarrow R_3$ (חוסך חלוקה בפרמטר!):</p>
                $$\left(\begin{array}{ccc|c}1&1&1&1\\0&1&a-1&b-1\\0&a-2&-1&0\end{array}\right) \xrightarrow{R_3\leftarrow R_3-(a-2)R_2} \left(\begin{array}{ccc|c}1&1&1&1\\0&1&a-1&b-1\\0&0&-(a-2)(a-1)-1&-(a-2)(b-1)\end{array}\right)$$
                <p>נבדוק את מקדם $z$ בשורה 3, $-(a-2)(a-1)-1 \pmod 5$, לכל $a\in\{0,1,2,3,4\}$:</p>
                <ul>
                  <li>$a=0$: $-(-2)(-1)-1 = -3 \equiv_5 2 \neq 0$ (יחיד).</li>
                  <li>$a=1$: $0 - 1 = -1 \equiv_5 4 \neq 0$ (יחיד).</li>
                  <li>$a=2$: $0 - 1 = -1 \equiv_5 4 \neq 0$ (יחיד).</li>
                  <li>$a=3$: $-(1)(2)-1 = -3 \equiv_5 2 \neq 0$ (יחיד).</li>
                  <li>$a=4$: $-(2)(3)-1 = -7 \equiv_5 3 \neq 0$ (יחיד).</li>
                </ul>
                <p><strong>מסקנה מפתיעה:</strong> לאף ערך $a\in\mathbb{Z}_5$ המקדם של $z$ אינו מתאפס! ולכן <strong>לכל</strong> $(a,b)\in\mathbb{Z}_5^2$ למערכת יש <strong>פתרון יחיד</strong>! (מעל $\mathbb{R}$ עדיין יש פתרון יחיד לכל $a\in\mathbb{R}$, כי ל-$a^2-3a+3$ אין שורשים ממשיים — אבל מעל $\mathbb{C}$ יש לו שורשים $\frac{3\pm i\sqrt{3}}{2}$!)</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
