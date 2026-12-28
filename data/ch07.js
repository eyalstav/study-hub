window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch07 = {
  id: 'ch07',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 7 · שקף 1 מתוך 7',
      title: 'מרחבים לינאריים — מבוא וסרטונים (7.1–7.7)',
      subtitle: 'ההפשטה הגדולה של הקורס: לא רק וקטורי עמודה, אלא גם מטריצות, פולינומים ופונקציות!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>בפרק 2 חקרנו את $\mathbb{F}^n$. עכשיו אנחנו מגלים שאותם חוקים בדיוק עובדים גם עבור <strong>מטריצות</strong> $M_{m\times n}(F)$, <strong>פולינומים</strong> $F_n[x]$ ו<strong>פונקציות</strong> — כולם <strong>מרחבים לינאריים</strong>! מכאן ועד סוף הקורס כל משפט שתלמד תקף לכל מרחב לינארי באשר הוא.</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>7.1–7.2 · הגדרת מרחב לינארי</strong>
                <span>10 אקסיומות (5 חיבור + 5 כפל בסקלר) ותכונות בסיסיות ($0v=0, (-1)v=-v$).</span>
              </div>
              <div class="roadmap-step">
                <strong>7.3 · תת-מרחבים</strong>
                <span>מבחן 3 התנאים (7.3.2), חיתוך תמיד תת-מרחב — ואיחוד כמעט אף פעם לא!</span>
              </div>
              <div class="roadmap-step">
                <strong>7.4–7.5 · צירופים ו-Sp(K)</strong>
                <span>התת-מרחב הנפרש הקטן ביותר ומתי $\operatorname{Sp}(K) = \operatorname{Sp}(T)$.</span>
              </div>
              <div class="roadmap-step">
                <strong>7.6–7.7 · סכום וסכום ישר</strong>
                <span>$U+W$ ו-$U\oplus W$, כולל המלכודת ל-3 תת-מרחבים (7.7.5–7.7.6)!</span>
              </div>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'התאמה לסילבוס המלא שלך',
          content: String.raw`סעיף <strong>7.8</strong> (הבנייה הפורמלית של פונקציות פולינומיאליות) הוגדר כרשות ואינו כלול בסיכום ההגדרות — אך כמובן ממשיכים להשתמש ב-$\mathbb{R}_n[x]$ כדוגמה מרכזית כפי שמופיע בכל ממ״ן ומבחן!`
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 7',
          intro: 'שתי הרצאות חדות וברורות מהטכניון על הגדרת המרחב הווקטורי ודוגמאותיו הסטנדרטיות.',
          items: [
            {
              id: 'lLJq1v28MoQ',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '121 - מרחב וקטורי: הגדרה',
              note: 'פירוט ברור בעברית של 10 אקסיומות המרחב הווקטורי מעל שדה.'
            },
            {
              id: 'SS5CZRj8vms',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '122 - מרחב וקטורי: דוגמאות סטנדרטיות',
              note: 'הדוגמאות הכי חשובות למבחן: Fn, מטריצות ופולינומים.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: VECTOR SPACE AXIOMS =================
    {
      tag: 'פרק 7 · שקף 2 מתוך 7',
      title: 'הגדרת המרחב הלינארי ותכונות בסיסיות (7.1–7.2)',
      subtitle: '10 אקסיומות, 4 דוגמאות מרכזיות, ואיך להפריך מרחב עם פעולות מוזרות.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 7.1.1 — מרחב לינארי מעל שדה F',
          content: String.raw`
            <p>קבוצה $V$ עם חיבור $+$ וכפל בסקלר $\cdot$ (מ-$F$) היא <strong>מרחב לינארי מעל $F$</strong> אם:</p>
            <div class="two-col" style="margin:8px 0 0;">
              <div>
                <strong>תכונות החיבור (5):</strong>
                <ol style="font-size:0.89rem;margin:4px 0 0;">
                  <li>סגירות: $u,v\in V \implies u+v\in V$.</li>
                  <li>קיבוציות: $(u+v)+w = u+(v+w)$.</li>
                  <li>חילופיות: $u+v = v+u$.</li>
                  <li>איבר אפס $0_V\in V$: $v+0_V=v$.</li>
                  <li>נגדי לכל $v\in V$: $v+(-v)=0_V$.</li>
                </ol>
              </div>
              <div>
                <strong>תכונות הכפל בסקלר (5):</strong>
                <ol style="font-size:0.89rem;margin:4px 0 0;">
                  <li>סגירות: $\lambda\in F, v\in V \implies \lambda v\in V$.</li>
                  <li>פילוג על $V$: $\lambda(u+v)=\lambda u+\lambda v$.</li>
                  <li>פילוג על $F$: $(\lambda+\mu)v=\lambda v+\mu v$.</li>
                  <li>קיבוציות: $(\lambda\mu)v = \lambda(\mu v)$.</li>
                  <li>יחידה: $1_F \cdot v = v$ לכל $v\in V$.</li>
                </ol>
              </div>
            </div>
          `,
          visual: {
            title: 'המחשה — אותה תבנית של 10 אקסיומות, עולמות שונים',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>$\mathbb{R}^n, \mathbb{C}^n$</strong>חצים / $n$-יות</div>
                <div class="cv-card cv-purple-c"><strong>$\mathbb{R}_n[x]$</strong>פולינומים</div>
                <div class="cv-card cv-ok"><strong>$M_{m\times n}(F)$</strong>מטריצות</div>
                <div class="cv-card cv-warn"><strong>$F^X$</strong>פונקציות</div>
              </div>
            `,
            caption: String.raw`ברגע שמוכיחים שמשהו הוא מרחב לינארי, כל משפט בקורס (בסיס, ממד, העתקה…) עובד עליו מיד!`
          }
        },
        {
          type: 'thm',
          label: 'משפטים 7.2.2–7.2.3 — תכונות מיידיות (תשומת לב לאקסיומה 10!)',
          content: String.raw`
            <ul>
              <li>איבר האפס $0_V$ והנגדי $-v$ הם <strong>יחידים</strong> (7.2.2).</li>
              <li>$\lambda \cdot 0_V = 0_V$ וגם $0_F \cdot v = 0_V$ וגם $(-1)\cdot v = -v$.</li>
              <li><strong>$\lambda v = 0_V \iff \lambda = 0_F$ או $v = 0_V$</strong> (7.2.3ד׳).</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — מתי מכפלת סקלר בווקטור מתאפסת?',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>$\lambda \cdot v = 0_V$</strong></div>
                <div class="cv-arrow">⟺</div>
                <div class="cv-card cv-ok"><strong>$\lambda = 0_F$</strong>(סקלר אפס)</div>
                <span class="cv-arrow">או</span>
                <div class="cv-card cv-purple-c"><strong>$v = 0_V$</strong>(וקטור האפס)</div>
              </div>
            `,
            caption: String.raw`והבדיקה הראשונה להפרכת ״כפל מוזר״: $1_F \cdot v \stackrel{?}{=} v$!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — זיהוי מרחבים לינאריים',
          items: [
            {
              id: 'ch07-qc1',
              prompt: String.raw`הקבוצה $V = \mathbb{R}^2$ עם חיבור רגיל וכפל בסקלר $\lambda \odot (x,y) = (\lambda x, 0)$ <strong>אינה</strong> מרחב לינארי. איזו אקסיומה נכשלת הכי מהר?`,
              options: [String.raw`חילופיות החיבור`, String.raw`סגירות לחיבור`, String.raw`כפל באיבר היחידה: $1\odot(0,1) = (0,0) \neq (0,1)$`, String.raw`קיום איבר אפס`],
              correct: 2,
              explanation: String.raw`זו הדוגמה הנגדית הכי מהירה בשאלות ״פעולה מוזרה״ (כמו בממ״ן 13 2025א ש׳ 3!): תמיד בדקו קודם $1 \odot v \stackrel{?}{=} v$!`
            },
            {
              id: 'ch07-qc2',
              prompt: String.raw`האם $M_{2\times 3}(\mathbb{R})$ הוא מרחב לינארי מעל $\mathbb{C}$?`,
              options: [String.raw`כן, תמיד`, String.raw`לא — נכשלת סגירות לכפל בסקלר ($i\cdot A \notin M_{2\times 3}(\mathbb{R})$)`, String.raw`רק אם $A$ ריבועית`, String.raw`לא — נכשל החיבור`],
              correct: 1,
              explanation: String.raw`כשכופלים מטריצה ממשית שונה מ-0 בסקלר מרוכב $i$, מקבלים רכיבים מדומים מחוץ למרחב!`
            },
            {
              id: 'ch07-qc-open3',
              kind: 'open',
              prompt: String.raw`נגדיר על $\mathbb{R}^2$ חיבור רגיל וכפל בסקלר חדש $\lambda \odot (x, y) = (\lambda x, 0)$. בדקו את אקסיומה 10 ($1 \odot v = v$) על $v = (0, 1)$ והראו ש-$\mathbb{R}^2$ אינו מרחב לינארי עם פעולות אלו.`,
              hint: String.raw`הציבו $\lambda = 1$ ו-$v = (0,1)$ בהגדרה של $\odot$.`,
              solution: String.raw`$1 \odot (0,1) = (1\cdot 0,\; 0) = (0,0) \neq (0,1)$. אקסיומת היחידה (7.1.1) נכשלת, ולכן זה <strong>אינו מרחב לינארי</strong>.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: SUBSPACES =================
    {
      tag: 'פרק 7 · שקף 3 מתוך 7',
      title: 'תת-מרחבים לינאריים ומבחן תת-המרחב (7.3)',
      subtitle: 'במקום לבדוק 10 אקסיומות — מספיקים 3 תנאים קצרים (או 2!)!',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 7.3.2 & 7.3.2׳ — המבחן לתת-מרחב (מצוטט בכל מבחן!)',
          content: String.raw`
            <p>תהי $W \subseteq V$ תת-קבוצה של מרחב לינארי $V$ מעל $F$. אז $W$ היא <strong>תת-מרחב של $V$</strong> אם ורק אם:</p>
            <ol>
              <li><strong>לא ריקה:</strong> $W \neq \emptyset$ (הדרך הכי קלה: להוכיח ש-<strong>$0_V \in W$</strong>!).</li>
              <li><strong>סגירות לחיבור:</strong> $w_1, w_2 \in W \implies w_1 + w_2 \in W$.</li>
              <li><strong>סגירות לכפל בסקלר:</strong> $w\in W,\; \lambda\in F \implies \lambda w \in W$.</li>
            </ol>
            <p style="margin:6px 0 0;font-size:0.88rem;"><strong>גרסה מאוחדת (7.3.2׳):</strong> (1) $0_V \in W$, (2) לכל $\lambda_1,\lambda_2\in F$ ו-$w_1,w_2\in W$: $\lambda_1 w_1 + \lambda_2 w_2 \in W$.</p>
          `,
          visual: {
            title: 'המחשה — ישר דרך הראשית (תת-מרחב) מול ישר מוזז (לא!)',
            svg: `<svg viewBox="0 0 360 104" width="360" height="104">
              <!-- Valid subspace -->
              <rect x="8" y="6" width="164" height="92" rx="10" class="cv-box"/>
              <line x1="22" y1="54" x2="158" y2="54" class="cv-axis"/>
              <line x1="90" y1="14" x2="90" y2="86" class="cv-axis"/>
              <line x1="36" y1="78" x2="144" y2="30" class="cv-green" stroke-width="2.4"/>
              <circle cx="90" cy="54" r="4" fill="var(--ex-border)"/>
              <text x="90" y="94" text-anchor="middle" class="cv-text-green">✓ עובר ב-0, סגור ל-+, ·</text>
              <!-- Invalid shifted line -->
              <rect x="188" y="6" width="164" height="92" rx="10" class="cv-box"/>
              <line x1="202" y1="54" x2="338" y2="54" class="cv-axis"/>
              <line x1="270" y1="14" x2="270" y2="86" class="cv-axis"/>
              <line x1="216" y1="62" x2="324" y2="14" class="cv-red" stroke-width="2.4"/>
              <circle cx="270" cy="54" r="4" fill="var(--danger-border)"/>
              <text x="270" y="94" text-anchor="middle" class="cv-text-red">✗ 0 ∉ W — לא תת-מרחב</text>
            </svg>`,
            caption: String.raw`המבחן המהיר: תמיד בדקו קודם אם $0_V \in W$! אם לא — סיימתם בשורה אחת.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 7.3.3 — חיתוך תמיד תת-מרחב (ואיחוד?!)',
          content: String.raw`
            <ul>
              <li><strong>חיתוך:</strong> אם $W_1, W_2$ תת-מרחבים של $V$, אז <strong>$W_1 \cap W_2$ הוא תמיד תת-מרחב של $V$</strong>! (כנ״ל חיתוך כלשהו.)</li>
              <li><strong>איחוד (מלכודת מבחן קלאסית! — 2025א מועד 84 ש׳ 1א):</strong> $W_1 \cup W_2$ הוא תת-מרחב של $V$ <strong>אם ורק אם $W_1 \subseteq W_2$ או $W_2 \subseteq W_1$</strong>!</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — למה צורת X (איחוד שני ישרים) אינה תת-מרחב',
            svg: `<svg viewBox="0 0 360 112" width="360" height="112">
              <defs><marker id="ch7-u" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger-border)"/></marker></defs>
              <rect x="8" y="6" width="164" height="100" rx="10" class="cv-box"/>
              <line x1="28" y1="84" x2="152" y2="26" class="cv-primary" stroke-width="2.2"/>
              <line x1="28" y1="26" x2="152" y2="84" class="cv-purple" stroke-width="2.2"/>
              <circle cx="90" cy="55" r="4.5" fill="var(--ex-border)"/>
              <text x="90" y="99" text-anchor="middle" class="cv-text-green">✓ חיתוך = {0} (תת-מרחב)</text>
              <!-- Union fails addition -->
              <rect x="188" y="6" width="164" height="100" rx="10" class="cv-box"/>
              <line x1="208" y1="84" x2="332" y2="26" class="cv-primary" stroke-width="2"/>
              <line x1="208" y1="26" x2="332" y2="84" class="cv-purple" stroke-width="2"/>
              <circle cx="300" cy="41" r="3.5" fill="var(--primary)"/>
              <circle cx="300" cy="69" r="3.5" fill="var(--thm-border)"/>
              <line x1="270" y1="55" x2="330" y2="55" class="cv-red cv-dashed" stroke-width="1.8" marker-end="url(#ch7-u)"/>
              <text x="334" y="59" class="cv-text-red" style="font-size:9px;">u+w</text>
              <text x="270" y="99" text-anchor="middle" class="cv-text-red">✗ איחוד: u+w בורח החוצה!</text>
            </svg>`,
            caption: String.raw`חיבור וקטור מ-$W_1$ עם וקטור מ-$W_2$ נופל באמצע — מחוץ לאיחוד $W_1 \cup W_2$.`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — תת-מרחבים',
          items: [
            {
              id: 'ch07-qc3',
              prompt: String.raw`איזו תת-קבוצה של $M_2(\mathbb{R})$ היא <strong>תת-מרחב לינארי</strong>?`,
              options: [String.raw`המטריצות ההפיכות`, String.raw`המטריצות עם $\det(A) = 0$`, String.raw`המטריצות הסימטריות ($A^t = A$)`, String.raw`המטריצות עם $\operatorname{tr}(A) = 1$`],
              correct: 2,
              explanation: String.raw`הפיכות ו-$\operatorname{tr}=1$ לא מכילות את $O$. ב-$\det=0$: סכום של $\begin{pmatrix}1&0\\0&0\end{pmatrix}+\begin{pmatrix}0&0\\0&1\end{pmatrix}=I$ נותן $\det=1\neq 0$! רק הסימטריות סגורות ומכילות את $O$.`
            },
            {
              id: 'ch07-qc-open1',
              kind: 'open',
              prompt: String.raw`קבעו האם $W = \{(x,y,z)\in\mathbb{R}^3 \mid x - 2y + z = 0\}$ הוא תת-מרחב של $\mathbb{R}^3$ לפי מבחן תת-המרחב (משפט 7.3.2).`,
              hint: String.raw`בדקו 3 דברים: (1) $(0,0,0)\in W$, (2) סגירות לחיבור, (3) סגירות לכפל בסקלר.`,
              solution: String.raw`<strong>כן!</strong> (1) $0-2(0)+0=0 \implies (0,0,0)\in W$. (2) אם $w_1=(x_1,y_1,z_1),\; w_2=(x_2,y_2,z_2)\in W$, אז $(x_1+x_2)-2(y_1+y_2)+(z_1+z_2) = 0+0 = 0 \implies w_1+w_2\in W$. (3) לכל $\lambda\in\mathbb{R}$: $\lambda x_1 - 2(\lambda y_1) + \lambda z_1 = \lambda(0) = 0 \implies \lambda w_1\in W$.`
            },
            {
              id: 'ch07-qc4',
              prompt: String.raw`מתי איחוד של שני תת-מרחבים $U \cup W$ הוא תת-מרחב?`,
              options: [String.raw`תמיד`, String.raw`כש-$U\cap W = \{0\}$`, String.raw`רק כשאחד מוכל בשני ($U\subseteq W$ או $W\subseteq U$)`, String.raw`אף פעם לא`],
              correct: 2,
              explanation: String.raw`אם יש $u\in U\setminus W$ ו-$w\in W\setminus U$, אז $u+w$ אינו ב-$U$ (אחרת $w=(u+w)-u\in U$) ואינו ב-$W$!`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: SPAN =================
    {
      tag: 'פרק 7 · שקף 4 מתוך 7',
      title: 'צירופים לינאריים והתת-מרחב הנפרש Sp(K) (7.4–7.5)',
      subtitle: 'דרך הקיצור המושלמת להוכיח שקבוצה היא תת-מרחב!',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 7.5.2 & משפט 7.5.1 — Sp(K)',
          content: String.raw`
            לכל תת-קבוצה לא ריקה $K \subseteq V$, <strong>$\operatorname{Sp}(K)$</strong> הוא אוסף כל הצירופים הלינאריים (הסופיים!) של וקטורים מ-$K$.
            <ul>
              <li><strong>משפט 7.5.1(א):</strong> $\operatorname{Sp}(K)$ הוא תמיד תת-מרחב של $V$ המכיל את $K$. (מזה נובע טריק מבחן ענק: <em>כדי להוכיח ש-$W$ תת-מרחב, מספיק להציג אותו כ-$W = \operatorname{Sp}(\dots)$!</em>)</li>
              <li><strong>משפט 7.5.1(ב):</strong> $\operatorname{Sp}(K)$ הוא התת-מרחב <em>הקטן ביותר</em> המכיל את $K$.</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — Sp(K) הוא המעטפת הלינארית הקטנה ביותר',
            svg: `<svg viewBox="0 0 340 96" width="340" height="96">
              <ellipse cx="170" cy="48" rx="140" ry="38" class="cv-box"/>
              <text x="64" y="42" class="cv-muted">V (המרחב)</text>
              <ellipse cx="186" cy="48" rx="88" ry="28" class="cv-box-hi"/>
              <text x="128" y="40" class="cv-text-primary">Sp(K)</text>
              <circle cx="175" cy="42" r="4" fill="var(--thm-border)"/>
              <circle cx="204" cy="56" r="4" fill="var(--thm-border)"/>
              <circle cx="222" cy="39" r="4" fill="var(--thm-border)"/>
              <text x="242" y="54" class="cv-text-purple">K</text>
            </svg>`,
            caption: String.raw`לוקחים את הנקודות של $K$ וממלאים את כל הצירופים הלינאריים שלהן — לא יותר ולא פחות.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 7.5.4 — מתי שתי קבוצות פורשות אותו תת-מרחב?',
          content: String.raw`
            $$\operatorname{Sp}(K) = \operatorname{Sp}(T) \iff \begin{cases} K \subseteq \operatorname{Sp}(T) & (\text{כל וקטור ב-}K\text{ צ״ל של }T) \\ T \subseteq \operatorname{Sp}(K) & (\text{כל וקטור ב-}T\text{ צ״ל של }K) \end{cases}$$
            <p style="margin:6px 0 0;font-size:0.86rem;">בפרט: הוספת וקטור שכבר נמצא ב-$\operatorname{Sp}(K)$ או ביצוע "פעולות שורה אלמנטריות" על רשימת היוצרים לא משנים את $\operatorname{Sp}(K)$!</p>
          `,
          visual: {
            title: 'המחשה — הכלה דו-כיוונית',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>$K \subseteq \operatorname{Sp}(T)$</strong>כל $k\in K$ הוא צ״ל של $T$</div>
                <div class="cv-arrow">+</div>
                <div class="cv-card cv-purple-c"><strong>$T \subseteq \operatorname{Sp}(K)$</strong>כל $t\in T$ הוא צ״ל של $K$</div>
                <div class="cv-arrow">⟺</div>
                <div class="cv-card cv-ok"><strong>$\operatorname{Sp}(K) = \operatorname{Sp}(T)$</strong></div>
              </div>
            `,
            caption: String.raw`בדרך כלל מספיק להוכיח שכל קבוצת יוצרים ״נבנית״ מהשנייה.`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — Sp(K)',
          items: [
            {
              id: 'ch07-qc5',
              prompt: String.raw`אם $U = \operatorname{Sp}(\{1-x,\; x-x^2\}) \subseteq \mathbb{R}_3[x]$, האם $1 - x^2 \in U$?`,
              options: [String.raw`כן`, String.raw`לא`, String.raw`אי אפשר לדעת`],
              correct: 0,
              explanation: String.raw`$(1 - x) + (x - x^2) = 1 - x^2$! סכום ישיר של היוצרים.`
            },
            {
              id: 'ch07-qc6',
              prompt: String.raw`האם פולינום האפס $0$ שייך תמיד ל-$\operatorname{Sp}(K)$ (כש-$K\neq\emptyset$)?`,
              options: [String.raw`רק אם $0\in K$`, String.raw`כן, תמיד`, String.raw`תלוי בשדה`],
              correct: 1,
              explanation: String.raw`לוקחים $v\in K$ וכופלים בסקלר $0$: $0\cdot v = 0 \in \operatorname{Sp}(K)$!`
            },
            {
              id: 'ch07-qc-open2',
              kind: 'open',
              prompt: String.raw`כתבו את הפולינום $3 + 2x$ כצירוף לינארי של $p_1 = 1 + x$ ו-$p_2 = 1 - x$.`,
              hint: String.raw`השוו מקדמים של $s(1+x) + t(1-x) = 3 + 2x$.`,
              solution: String.raw`$s+t = 3$ ו-$s-t = 2$. חיבור: $2s = 5 \implies s = \frac{5}{2}$, $t = \frac{1}{2}$. בדיקה: $\frac{5}{2}(1+x)+\frac{1}{2}(1-x) = 3 + 2x$. ✓`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: SUM & DIRECT SUM =================
    {
      tag: 'פרק 7 · שקף 5 מתוך 7',
      title: 'סכום תת-מרחבים וסכום ישר U ⊕ W (7.6–7.7)',
      subtitle: 'ההבדל הקריטי בין 2 תת-מרחבים ל-3 תת-מרחבים בסכום ישר!',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 7.6.1 & 7.7.1 — סכום וסכום ישר',
          content: String.raw`
            <ul>
              <li><strong>סכום תת-מרחבים:</strong> $U + W = \{u + w \mid u\in U,\; w\in W\}$ (תמיד תת-מרחב — הקטן ביותר המכיל את $U$ ואת $W$, ומתקיים $\operatorname{Sp}(K) + \operatorname{Sp}(T) = \operatorname{Sp}(K \cup T)$!).</li>
              <li><strong>סכום ישר $V = U \oplus W$:</strong> מתקיים כאשר (א) $V = U + W$, ו-(ב) לכל $v\in V$ יש <strong>הצגה יחידה</strong> $v = u + w$ ($u\in U, w\in W$).</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — סכום רגיל (U∩W ≠ {0}) מול סכום ישר (U∩W = {0})',
            svg: `<svg viewBox="0 0 360 100" width="360" height="100">
              <!-- Regular sum -->
              <rect x="8" y="6" width="164" height="88" rx="10" class="cv-box"/>
              <ellipse cx="68" cy="46" rx="44" ry="26" class="cv-primary-fill" opacity="0.65"/>
              <ellipse cx="112" cy="46" rx="44" ry="26" class="cv-purple-fill" opacity="0.65"/>
              <text x="50" y="49" text-anchor="middle" class="cv-text-primary">U</text>
              <text x="130" y="49" text-anchor="middle" class="cv-text-purple">W</text>
              <text x="90" y="49" text-anchor="middle" class="cv-text-red" style="font-size:9px;">U∩W</text>
              <text x="90" y="86" text-anchor="middle" class="cv-muted">U + W (הצגה לא יחידה)</text>
              <!-- Direct sum -->
              <rect x="188" y="6" width="164" height="88" rx="10" class="cv-box"/>
              <line x1="210" y1="64" x2="328" y2="64" class="cv-primary" stroke-width="2.2"/>
              <line x1="250" y1="74" x2="250" y2="18" class="cv-purple" stroke-width="2.2"/>
              <circle cx="250" cy="64" r="4.5" fill="var(--ex-border)"/>
              <text x="318" y="57" class="cv-text-primary">U</text>
              <text x="258" y="25" class="cv-text-purple">W</text>
              <text x="270" y="86" text-anchor="middle" class="cv-text-green">U ⊕ W (U∩W = {0})</text>
            </svg>`,
            caption: String.raw`בסכום ישר שני התת-מרחבים ״לא חופפים״ פרט לאפס, כך שכל וקטור מתפרק באופן <strong>יחיד</strong>.`
          }
        },
        {
          type: 'thm',
          label: 'משפטים 7.7.2–7.7.6 — המבחן הפרקטי לסכום ישר',
          content: String.raw`
            <p><strong>לשני תת-מרחבים $U, W$:</strong> $V = U \oplus W \iff$ $V = U + W$ <strong>וגם</strong> $U \cap W = \{0\}$ (שקול לכך ש-$0=0+0$ הצגה יחידה של $0$).</p>
            <p style="margin:6px 0 0;"><strong>ל-$n$ תת-מרחבים $U_1,\dots,U_n$ (משפט 7.7.5–7.7.6):</strong></p>
            $$W = U_1 \oplus \dots \oplus U_n \iff \begin{cases} W = U_1 + \dots + U_n \\ \forall j:\; U_j \cap (U_1 + \dots + \widehat{U_j} + \dots + U_n) = \{0\} \end{cases}$$
            <p style="margin:6px 0 0;color:var(--danger-text);font-size:0.88rem;"><strong>⚠️ המלכודת הכי מפורסמת במבחנים:</strong> עבור 3 תת-מרחבים, הבדיקה $U_1\cap U_2 = U_1\cap U_3 = U_2\cap U_3 = \{0\}$ <strong>אינה מספיקה!</strong> דוגמה ב-$\mathbb{R}^2$: שלושה ישרים שונים דרך הראשית נחתכים בזוגות רק ב-$\{0\}$, אבל $U_1 \cap (U_2+U_3) = U_1 \cap \mathbb{R}^2 = U_1 \neq \{0\}$!</p>
          `,
          visual: {
            title: 'המחשה — מלכודת 3 ישרים ב-ℝ²',
            svg: `<svg viewBox="0 0 360 98" width="360" height="98">
              <rect x="8" y="6" width="142" height="86" rx="10" class="cv-box"/>
              <line x1="26" y1="68" x2="132" y2="68" class="cv-primary" stroke-width="2"/>
              <line x1="79" y1="80" x2="79" y2="16" class="cv-purple" stroke-width="2"/>
              <line x1="36" y1="78" x2="122" y2="20" class="cv-red" stroke-width="2"/>
              <circle cx="79" cy="68" r="4" fill="var(--text)"/>
              <text x="128" y="25" class="cv-text-red">U₃</text>
              <text x="134" y="63" class="cv-text-primary">U₁</text>
              <text x="86" y="23" class="cv-text-purple">U₂</text>
              <rect x="166" y="14" width="186" height="70" rx="10" class="cv-box-red"/>
              <text x="259" y="37" text-anchor="middle" class="cv-text-red">✗ לא סכום ישר!</text>
              <text x="259" y="56" text-anchor="middle" class="cv-text">חיתוך זוגי: {0} ✓</text>
              <text x="259" y="73" text-anchor="middle" class="cv-text-red">אבל U₃ ⊆ U₁+U₂ = ℝ²!</text>
            </svg>`,
            caption: String.raw`עבור 3+ תת-מרחבים בודקים שכל אחד חותך את <strong>סכום כל השאר</strong> ב-$\{0\}$ (ולא רק בזוגות).`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — סכום וסכום ישר',
          items: [
            {
              id: 'ch07-qc7',
              prompt: String.raw`ב-$\mathbb{R}^2$, יהיו $U_1 = \operatorname{Sp}\{(1,0)\}$, $U_2 = \operatorname{Sp}\{(0,1)\}$, $U_3 = \operatorname{Sp}\{(1,1)\}$. האם $U_1 + U_2 + U_3$ הוא סכום ישר?`,
              options: [String.raw`כן, כי כל חיתוך זוגי הוא $\{0\}$`, String.raw`לא, כי $(1,1) = (1,0)+(0,1)$ (שתי הצגות שונות!)`, String.raw`תלוי בבחירת בסיס`],
              correct: 1,
              explanation: String.raw`בדיוק המלכודת של 7.7.5! ל-$(0,0)$ יש הצגה לא טריוויאלית: $(1,0)+(0,1)+(-1,-1)=(0,0)$, ולכן אינו ישר!`
            },
            {
              id: 'ch07-qc8',
              prompt: String.raw`מהו הסכום הישר הקלאסי של $M_n(\mathbb{R})$ (מעל $\mathbb{R}$)?`,
              options: [String.raw`הפיכות $\oplus$ לא-הפיכות`, String.raw`סימטריות $\oplus$ אנטי-סימטריות`, String.raw`אלכסוניות $\oplus$ משולשיות`, String.raw`עקבה $0$ $\oplus$ דטרמיננטה $0$`],
              correct: 1,
              explanation: String.raw`כל מטריצה מתפרקת יחידה כ-$A = \frac{A+A^t}{2} + \frac{A-A^t}{2}$ (סימטרית + אנטי-סימטרית), והחיתוך הוא $\{O\}$!`
            },
            {
              id: 'ch07-qc-open4',
              kind: 'open',
              prompt: String.raw`ב-$\mathbb{R}^2$, יהיו $U = \operatorname{Sp}\{(1,0)\}$ ו-$W = \operatorname{Sp}\{(0,1)\}$. הוכיחו ישירות לפי משפט 7.7.2 ש-$\mathbb{R}^2 = U \oplus W$.`,
              hint: String.raw`הראו שני דברים: (1) כל $(a,b)\in\mathbb{R}^2$ שווה $u+w$, (2) $U\cap W = \{(0,0)\}$.`,
              solution: String.raw`(1) לכל $(a,b)\in\mathbb{R}^2$: $(a,b) = (a,0) + (0,b)$ כש-$(a,0)\in U$ ו-$(0,b)\in W$, לכן $\mathbb{R}^2 = U+W$. (2) אם $v\in U\cap W$, אז $v = (a,0) = (0,b) \implies a=b=0 \implies v=(0,0)$. לכן $\mathbb{R}^2 = U \oplus W$! ✓`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 7 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 7 (7.1–7.7)',
      subtitle: 'כרטיסיות בחינה עצמית על החומר שבסילבוס (ללא 7.8 שהוגדר רשות).',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '7.1.1', title: 'מרחב לינארי מעל שדה F', body: String.raw`קבוצה $V$ עם $+, \cdot$ המקיימת 5 אקסיומות חיבור (סגירות, קיבוציות, חילופיות, $0_V$, נגדי) ו-5 כפל בסקלר (סגירות, שני פילוגים, קיבוציות, $1\cdot v=v$).` },
            { kind: 'thm', ref: '7.2.2–7.2.3', title: 'יחידות ותכונות יסודיות', body: String.raw`$0_V$ ו-$-v$ יחידים; $\lambda 0_V=0_V$, $0_F v=0_V$, $(-1)v=-v$, $\lambda v=0_V \iff \lambda=0$ או $v=0$.` },
            { kind: 'thm', ref: '7.3.2 & 7.3.2׳', title: 'המבחן לתת-מרחב', body: String.raw`$W\subseteq V$ תת-מרחב $\iff$ (1) $W\neq\emptyset$ (לרוב $0_V\in W$), (2) סגורה לחיבור, (3) סגורה לכפל בסקלר (או סגורה ל-$\lambda_1 w_1+\lambda_2 w_2$).` },
            { kind: 'thm', ref: '7.3.3', title: 'חיתוך תת-מרחבים', body: String.raw`אם $W_1, W_2$ תת-מרחבים של $V$, אז גם $W_1 \cap W_2$ תת-מרחב של $V$.` },
            { kind: 'def', ref: '7.5.2–7.5.3', title: 'Sp(K) ומרחב נוצר סופית', body: String.raw`$\operatorname{Sp}(K)$ = אוסף כל הצ״לים של וקטורים מ-$K$. $V$ נוצר סופית אם קיימת $K$ סופית כך ש-$V=\operatorname{Sp}(K)$.` },
            { kind: 'thm', ref: '7.5.1', title: 'Sp(K) הוא תת-מרחב מינימלי', body: String.raw`$\operatorname{Sp}(K)$ תת-מרחב המכיל את $K$, וכל תת-מרחב המכיל את $K$ מכיל את $\operatorname{Sp}(K)$.` },
            { kind: 'thm', ref: '7.5.4', title: 'שוויון Sp(K) = Sp(T)', body: String.raw`$\operatorname{Sp}(K)=\operatorname{Sp}(T) \iff K\subseteq \operatorname{Sp}(T)$ וגם $T\subseteq \operatorname{Sp}(K)$.` },
            { kind: 'thm', ref: '7.6.1–7.6.5', title: 'סכום תת-מרחבים', body: String.raw`$U+W = \{u+w \mid u\in U, w\in W\}$ הוא התת-מרחב הקטן ביותר המכיל את $U$ ואת $W$.` },
            { kind: 'thm', ref: '7.7.1–7.7.3', title: 'סכום ישר של שניים', body: String.raw`$V = U\oplus W \iff$ $V=U+W$ ו-$U\cap W=\{0\}$ $\iff$ לכל $v\in V$ הצגה יחידה $v=u+w$.` },
            { kind: 'thm', ref: '7.7.4–7.7.6', title: 'סכום ישר של n תת-מרחבים', body: String.raw`$W=U_1\oplus\dots\oplus U_n \iff$ $W=\sum U_i$ וכל $U_j$ חותך את סכום השאר ב-$\{0\}$ (שקול ל-$\sum u_i=0 \implies$ כל $u_i=0$).` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 7 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 7 (9 שאלות · ממ״ן 13 ומבחנים)',
      subtitle: 'ממבחן תת-המרחב ועד שאלות ממ״ן 13 ומבחני 2024–2025.',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch07-ex1',
              level: 1,
              source: 'ממ״ן 13 · 2025א ש׳ 3',
              question: String.raw`בדקו האם $V = \{(a,b)\mid a,b\in\mathbb{R}\}$ היא מרחב לינארי מעל $\mathbb{R}$ ביחס לפעולות:
              $$(a,b)\oplus(c,d) = (a+c, b+d), \qquad \lambda\odot(a,b) = 2\lambda(a,b)$$`,
              hint: String.raw`בדקו את האקסיומה הכי פשוטה: כפל באיבר היחידה $1\odot v \stackrel{?}{=} v$!`,
              solution: String.raw`
                <p><strong>לא!</strong> ניקח $v = (1,0)\in V$ ונבדוק כפל ביחידה $1\in\mathbb{R}$:</p>
                $$1\odot(1,0) = 2\cdot 1\cdot (1,0) = (2,0) \neq (1,0)$$
                <p>לכן תכונה ה׳ של הכפל בסקלר נכשלת, ו-$V$ אינו מרחב לינארי. ✓</p>
              `
            },
            {
              id: 'ch07-ex2',
              level: 2,
              source: 'ממ״ן 13 · 2025א ש׳ 4א',
              question: String.raw`האם $U = \{(x,y,z)\in\mathbb{C}^3 \mid x^2 + y^2 + z^2 = 0\}$ היא תת-מרחב לינארי מעל $\mathbb{C}$?`,
              hint: String.raw`נסו להפריך סגירות לחיבור עם וקטורים פשוטים הכוללים $1$ ו-$i$!`,
              solution: String.raw`
                <p><strong>לא!</strong> נבחר $u = (1, i, 0)$ ו-$v = (1, 0, i)$. שניהם ב-$U$ כי $1^2 + i^2 + 0^2 = 1 - 1 = 0$.</p>
                <p>אך סכומם הוא $u + v = (2, i, i)$, ועבורו: $2^2 + i^2 + i^2 = 4 - 1 - 1 = 2 \neq 0$, כלומר $u+v \notin U$! נכשלת סגירות לחיבור. ✓</p>
              `
            },
            {
              id: 'ch07-ex3',
              level: 2,
              source: 'ממ״ן 13 · 2025א ש׳ 4ב',
              question: String.raw`האם $U = \{a + bx + cx^2 \in \mathbb{R}_3[x] \mid (a-2c)^2 + (b-a)^2 = 0\}$ היא תת-מרחב מעל $\mathbb{R}$? אם כן, מצאו קבוצה פורשת!`,
              hint: String.raw`סכום ריבועים של מספרים <strong>ממשיים</strong> שווה $0$ $\iff$ כל אחד מהם שווה $0$!`,
              solution: String.raw`
                <p>מעל $\mathbb{R}$, $(a-2c)^2 + (b-a)^2 = 0 \iff a-2c=0$ וגם $b-a=0 \iff a = 2c,\; b = 2c$.</p>
                <p>לכן כל איבר ב-$U$ הוא מהצורה $2c + 2cx + cx^2 = c(2 + 2x + x^2)$, כלומר:
                $$U = \operatorname{Sp}\bigl(\{2 + 2x + x^2\}\bigr)$$
                ממשפט 7.5.1(א), $U$ <strong>כן תת-מרחב</strong> וקבוצת יוצרים היא $\{2 + 2x + x^2\}$! ✓</p>
              `
            },
            {
              id: 'ch07-ex4',
              level: 2,
              source: 'ממ״ן 13 · 2025א ש׳ 4ג',
              question: String.raw`עבור $B = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, נגדיר $W = \{A\in M_2(\mathbb{R}) \mid AB = B^t A\}$. הוכיחו ש-$W$ תת-מרחב ומצאו קבוצה פורשת.`,
              hint: String.raw`הציבו $A = \begin{pmatrix}a&b\\c&d\end{pmatrix}$, פתרו את מערכת המשוואות המתקבלת מהשוויון $AB = B^t A$, והוציאו פרמטרים!`,
              solution: String.raw`
                $$AB = \begin{pmatrix}a & 2a+b \\ c & 2c+d\end{pmatrix}, \qquad B^t A = \begin{pmatrix}a & b \\ 2a+c & 2b+d\end{pmatrix}$$
                <p>משווים: $2a+b = b \implies a = 0$, ו-$2c+d = 2b+d \implies c = b$. לכן:</p>
                $$A = \begin{pmatrix}0 & b \\ b & d\end{pmatrix} = b\begin{pmatrix}0&1\\1&0\end{pmatrix} + d\begin{pmatrix}0&0\\0&1\end{pmatrix}$$
                <p>לכן $W = \operatorname{Sp}\left\{\begin{pmatrix}0&1\\1&0\end{pmatrix},\; \begin{pmatrix}0&0\\0&1\end{pmatrix}\right\}$, וממשפט 7.5.1(א) היא תת-מרחב! ✓</p>
              `
            },
            {
              id: 'ch07-ex5',
              level: 2,
              source: 'הוכחה · סעיף 7.3',
              question: String.raw`הוכיחו: אם $U, W$ תת-מרחבים של $V$ כך ש-$U\cup W$ תת-מרחב של $V$, אז בהכרח $U\subseteq W$ או $W\subseteq U$.`,
              hint: String.raw`הניחו בשלילה שלא מתקיימת אף הכלה: קחו $u\in U\setminus W$ ו-$w\in W\setminus U$, והסתכלו על $u+w$!`,
              solution: String.raw`
                <p>נניח בשלילה ש-$U \not\subseteq W$ וגם $W \not\subseteq U$. אז קיימים $u\in U\setminus W$ ו-$w\in W\setminus U$.<br>
                שניהם ב-$U\cup W$. מאחר ש-$U\cup W$ תת-מרחב, גם <strong>$u + w \in U\cup W$</strong>.</p>
                <ul>
                  <li>אם $u+w \in U$: מסגירות $U$, גם $w = (u+w) - u \in U$ — סתירה ל-$w\notin U$!</li>
                  <li>אם $u+w \in W$: מסגירות $W$, גם $u = (u+w) - w \in W$ — סתירה ל-$u\notin W$!</li>
                </ul>
                <p>מסקנה: $U\subseteq W$ או $W\subseteq U$. ✓</p>
              `
            },
            {
              id: 'ch07-ex6',
              level: 3,
              source: 'ממ״ן 13 · 2025א ש׳ 6',
              question: String.raw`יהי $U \subseteq M_n(\mathbb{R})$ תת-מרחב לינארי. נתון שלכל $A\in U$ גם $A^2 \in U$. הוכיחו שלכל $A\in U$ מתקיים גם <strong>$A^3 \in U$</strong>!`,
              hints: [
                String.raw`<strong>פתיחה:</strong> סמנו $A\in U$, שימו לב שגם $A^2 + A \in U$, ונסו להעלות את $(A^2 + A)$ בריבוע!`,
                String.raw`<strong>הצעד המרכזי:</strong> פתחו $(A^2+A)^2 = A^4 + 2A^3 + A^2$, השתמשו בנתון שהאיברים ב-$U$ סגורים לחזקות/חיבור כדי לבודד $A^3$.`
              ],
              solution: String.raw`
                <p>יהי $A\in U$. מהנתון $A^2 \in U$. מסגירות $U$ לחיבור נקבל $A^2 + A \in U$. שוב מהנתון, ריבועו גם ב-$U$:</p>
                $$(A^2 + A)^2 = A^4 + 2A^3 + A^2 \in U$$
                <p>(שים לב ש-$A^2$ ו-$A$ מתחלפות כי הן חזקות של אותה מטריצה $A$!). בנוסף $A^2 \in U \implies (A^2)^2 = A^4 \in U$. כעת נשתמש בסגירות לצירוף לינארי:</p>
                $$A^3 = \frac{1}{2}\bigl((A^2 + A)^2 - A^4 - A^2\bigr) \in U \;\checkmark$$
              `
            },
            {
              id: 'ch07-ex7',
              level: 3,
              source: 'ממ״ן 13 · 2025א ש׳ 5',
              question: String.raw`לכל $k\in\mathbb{N}$, נגדיר $V_k = \{p(x)\in\mathbb{R}_4[x] \mid p(k) = p(-k) = 0\}$.<br>
              א. מצאו קבוצת יוצרים ל-$V_1$ ול-$V_2$ (כך תוכיחו שהן תת-מרחבים).<br>
              ב. הוכיחו ש-<strong>$V_1 \oplus V_2 = \mathbb{R}_4[x]$</strong>.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> רשמו פולינום כללי $p(x) = a + bx + cx^2 + dx^3$ והציבו בו את הערכים הסימטריים $\pm 1$ (או $\pm 2$).`,
                String.raw`<strong>הצעד המרכזי:</strong> חברו וחסרו את זוגות המשוואות כדי להפריד בין המקדמים הזוגיים ($a, c$) לאי-זוגיים ($b, d$).`
              ],
              solution: String.raw`
                <p><strong>א.</strong> עבור $V_1$: $p(1)=a+b+c+d=0$ ו-$p(-1)=a-b+c-d=0$. חיבור/חיסור נותן $c=-a,\; d=-b$. לכן:</p>
                $$V_1 = \operatorname{Sp}\bigl(\{1-x^2,\; x-x^3\}\bigr)$$
                <p>עבור $V_2$: $p(2)=a+2b+4c+8d=0$ ו-$p(-2)=a-2b+4c-8d=0 \implies a=-4c,\; b=-4d$. לכן:</p>
                $$V_2 = \operatorname{Sp}\bigl(\{-4+x^2,\; -4x+x^3\}\bigr)$$
                <p><strong>ב. חיתוך:</strong> אם $p\in V_1 \cap V_2$, נשווה מקדמים: $a=-4c,\; c=-a \implies a=c=0$, ו-$b=-4d,\; d=-b \implies b=d=0$. לכן $V_1 \cap V_2 = \{0\}$.</p>
                <p><strong>סכום:</strong> $V_1 + V_2 = \operatorname{Sp}(\{1-x^2,\; x-x^3,\; -4+x^2,\; -4x+x^3\})$. חיבור $(1-x^2)+(-4+x^2) = -3$ נותן $1$, וממנו $x^2$; ובאופן דומה $x$ ו-$x^3$! לכן $V_1 + V_2 = \mathbb{R}_4[x]$. ממשפט 7.7.2: <strong>$V_1 \oplus V_2 = \mathbb{R}_4[x]$</strong>. ✓</p>
              `
            },
            {
              id: 'ch07-ex8',
              level: 4,
              source: 'מבחן אמיתי · 2024ב מועד 81 ש׳ 1א',
              question: String.raw`יהיו $U, V, W$ תת-מרחבים של מרחב לינארי. נתון $U + V + W = U \oplus V$.<br>
              הוכיחו או הפריכו: אם הסכום $U + V + W$ <strong>אינו</strong> סכום ישר, אז $U\cap W \neq \{0\}$ או $V\cap W \neq \{0\}$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> הטענה לא נכונה! חפשו דוגמה נגדית פשוטה ככל האפשר במישור $\mathbb{R}^2$.`,
                String.raw`<strong>דוגמה נגדית:</strong> בחרו 3 ישרים שונים דרך הראשית: $U = \operatorname{Sp}\{(1,0)\}$, $V = \operatorname{Sp}\{(0,1)\}$, ו-$W = \operatorname{Sp}\{(1,1)\}$, והראו שחיתוך זוגי הוא $\{0\}$ אך $U \cap (V+W) \neq \{0\}$!`
              ],
              solution: String.raw`
                <p><strong>הטענה לא נכונה!</strong> הנה דוגמה נגדית פשוטה ב-$\mathbb{R}^2$:</p>
                $$U = \operatorname{Sp}\{(1,0)\},\qquad V = \operatorname{Sp}\{(0,1)\},\qquad W = \operatorname{Sp}\{(1,1)\}$$
                <ul>
                  <li>$U \oplus V = \mathbb{R}^2 = U + V + W$ ✓.</li>
                  <li>הסכום $U + V + W$ <strong>אינו</strong> סכום ישר, כי $(1,0) + (0,1) + (-1,-1) = (0,0)$ (הצגה לא טריוויאלית של $0$). ✓</li>
                  <li>אך $U \cap W = \{(0,0)\}$ וגם $V \cap W = \{(0,0)\}$! ✓</li>
                </ul>
                <p>בסתירה למסקנה הנטענת. (הדוגמה הקלאסית שמוכיחה למה משפט 7.7.5 קריטי!)</p>
              `
            },
            {
              id: 'ch07-ex9',
              level: 4,
              source: 'מבחן אמיתי · 2025א מועד 81 ש׳ 2ב',
              question: String.raw`תהי $A\in M_n(\mathbb{R})$ קבועה. לכל $C\in M_n(\mathbb{R})$ נגדיר $U = \{X\in M_n(\mathbb{R}) \mid AX + XA = C\}$.<br>
              מצאו את <strong>כל</strong> המטריצות $C$ שעבורן $U$ היא תת-מרחב לינארי של $M_n(\mathbb{R})$, והוכיחו זאת.`,
              hints: [
                String.raw`<strong>תנאי הכרחי:</strong> כל תת-מרחב לינארי חייב להכיל את איבר האפס $X = O$! הציבו $X = O$ בתנאי המגדיר את $U$.`,
                String.raw`<strong>תנאי מספיק:</strong> עבור ה-$C$ שמצאתם ($C=O$), בדקו ישירות את 3 תנאי משפט 7.3.2 (אפס, סגירות לחיבור ולכפל בסקלר).`
              ],
              solution: String.raw`
                <p><strong>הכרחי:</strong> אם $U$ תת-מרחב, אז בהכרח $O \in U$. נציב $X = O$ בתנאי:</p>
                $$AO + OA = C \implies \mathbf{C = O}$$
                <p><strong>מספיק:</strong> נניח $C = O$, כלומר $U = \{X \in M_n(\mathbb{R}) \mid AX + XA = O\}$. נבדוק לפי משפט 7.3.2:</p>
                <ol>
                  <li>$O\in U$ כי $AO + OA = O$.</li>
                  <li>אם $X,Y\in U$: $A(X+Y)+(X+Y)A = (AX+XA)+(AY+YA) = O+O = O \implies X+Y\in U$.</li>
                  <li>אם $X\in U,\; \lambda\in\mathbb{R}$: $A(\lambda X)+(\lambda X)A = \lambda(AX+XA) = \lambda O = O \implies \lambda X\in U$.</li>
                </ol>
                <p>לכן $U$ תת-מרחב <strong>אם ורק אם $C = O$</strong>! ✓</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
