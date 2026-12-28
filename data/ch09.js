window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch09 = {
  id: 'ch09',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 9 · שקף 1 מתוך 7',
      title: 'העתקות לינאריות — מבוא וסרטונים (9.1–9.9)',
      subtitle: 'פונקציות ששומרות על חיבור וכפל בסקלר — גרעין, תמונה, איזומורפיזם ומשפט הממדים!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>עד עכשיו חקרנו מרחבים לינאריים בודדים. בפרק 9 אנחנו חוקרים את <strong>המעברים ביניהם</strong> — ההעתקות הלינאריות $T: V \to W$. זהו אחד הפרקים המרכזיים ביותר בבחינה, ובפרט <strong>משפט 9.6.1</strong> ($\dim\ker T + \dim\operatorname{Im} T = \dim V$) ו<strong>מסקנה 9.6.2</strong> מופיעים כמעט בכל שאלה!</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>9.1–9.2 · הגדרה ודוגמאות</strong>
                <span>$T(\lambda u + \mu v) = \lambda T(u) + \mu T(v)$, ותמיד $T(0_V)=0_W$.</span>
              </div>
              <div class="roadmap-step">
                <strong>9.3–9.4 · גרעין, תמונה וקביעה על בסיס</strong>
                <span>$\ker T \subseteq V$, $\operatorname{Im} T \subseteq W$, והקביעה היחידה על בסיס (9.4.2).</span>
              </div>
              <div class="roadmap-step">
                <strong>9.5–9.6 · איזומורפיזם ומשפט הממדים</strong>
                <span>חח״ע $\iff \ker T = \{0\}$, ומסקנה 9.6.2 כשהממדים שווים!</span>
              </div>
              <div class="roadmap-step">
                <strong>9.7–9.9 · אריתמטיקה, הרכבה והפוכה</strong>
                <span>$\operatorname{Hom}(V,W)$, הרכבה $TS$ והעתקה הפוכה $T^{-1}$.</span>
              </div>
            </div>
          `
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 9',
          intro: 'הסרטון הקלאסי של 3Blue1Brown על טרנספורמציות לינאריות + סרטוני הטכניון בעברית.',
          items: [
            {
              id: 'kYB8IZa5AuE',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Linear transformations and matrices (Chapter 3)',
              note: 'אינטואיציה ויזואלית אדירה להעתקות לינאריות ולמה הן נקבעות ע״י תמונת הבסיס!'
            },
            {
              id: 'XP_IAh-PaDk',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '273 - הקדמה - מונחים מתחום הפונקציות',
              note: 'חזרה נקייה בעברית על תחום, טווח, תמונה, חח״ע ועל.'
            },
            {
              id: 'TTrAsfZNHP8',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '275 - העתקה לינארית - דוגמאות במרחב F^n',
              note: 'דוגמאות ברורות בעברית לאיך מוכיחים או מפריכים לינאריות.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: DEFINITION & KERNEL/IMAGE =================
    {
      tag: 'פרק 9 · שקף 2 מתוך 7',
      title: 'הגדרה, גרעין, תמונה וקביעה על בסיס (9.1–9.4)',
      subtitle: 'איך לבדוק לינאריות, למצוא Ker ו-Im, ולהשתמש במשפט 9.4.2.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 9.1.1 & משפט 9.1.3 — העתקה לינארית',
          content: String.raw`
            פונקציה $T: V \to W$ (בין מרחבים מעל <em>אותו שדה</em> $F$) היא <strong>לינארית</strong> אם לכל $u,v\in V$ ו-$\lambda,\mu\in F$:
            $$T(\lambda u + \mu v) = \lambda T(u) + \mu T(v)$$
            <p style="margin:6px 0 0;font-size:0.89rem;"><strong>משפט 9.1.2:</strong> תמיד מתקיים <strong>$T(0_V) = 0_W$</strong> ו-$T(-v) = -T(v)$. (המבחן הכי מהיר להפרכה: אם $T(0) \neq 0$, היא לא לינארית!)</p>
          `,
          visual: {
            title: 'המחשה — העתקה לינארית שומרת על חיבור וכפל בסקלר',
            svg: `<svg viewBox="0 0 360 92" width="360" height="92">
              <defs><marker id="ch9-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker></defs>
              <rect x="12" y="16" width="128" height="60" rx="10" class="cv-box-hi"/>
              <text x="76" y="40" text-anchor="middle" class="cv-text-primary">λu + μv ∈ V</text>
              <text x="76" y="60" text-anchor="middle" class="cv-muted">0_V ∈ V</text>
              <path d="M 144 40 L 214 40" class="cv-primary" stroke-width="2" marker-end="url(#ch9-t)"/>
              <text x="179" y="32" text-anchor="middle" class="cv-text-primary">T</text>
              <path d="M 144 58 L 214 58" class="cv-green cv-dashed" stroke-width="1.6" marker-end="url(#ch9-t)"/>
              <rect x="220" y="16" width="128" height="60" rx="10" class="cv-box-green"/>
              <text x="284" y="40" text-anchor="middle" class="cv-text-green">λT(u) + μT(v) ∈ W</text>
              <text x="284" y="60" text-anchor="middle" class="cv-muted">0_W ∈ W</text>
            </svg>`,
            caption: String.raw`אפשר לחבר ולמתוח <strong>לפני</strong> הפעלת $T$ או <strong>אחרי</strong> הפעלת $T$ — התוצאה זהה!`
          }
        },
        {
          type: 'def',
          label: 'הגדרות 9.3.3–9.3.4 & למה 9.3.6 — Im(T) ו-Ker(T)',
          content: String.raw`
            <ul>
              <li><strong>תמונה:</strong> $\operatorname{Im} T = T(V) = \{T(v) \mid v\in V\}$ — תת-מרחב של <strong>$W$</strong>.</li>
              <li><strong>גרעין:</strong> $\ker T = \{v\in V \mid T(v) = 0_W\}$ — תת-מרחב של <strong>$V$</strong>.</li>
              <li><strong>איך מוצאים Im(T) בקלות (למה 9.3.6)?</strong> אם $V = \operatorname{Sp}\{v_1,\dots,v_n\}$, אז <strong>$\operatorname{Im} T = \operatorname{Sp}\{T(v_1),\dots,T(v_n)\}$</strong>!</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — איפה גרים Ker(T) ו-Im(T)?',
            svg: `<svg viewBox="0 0 380 112" width="380" height="112">
              <defs><marker id="ch9-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger-border)"/></marker>
              <marker id="ch9-i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker></defs>
              <!-- V -->
              <ellipse cx="78" cy="56" rx="64" ry="44" class="cv-box"/>
              <text x="78" y="25" text-anchor="middle" class="cv-text-bold">V (תחום)</text>
              <ellipse cx="78" cy="68" rx="40" ry="22" class="cv-box-red"/>
              <text x="78" y="72" text-anchor="middle" class="cv-text-red">ker T</text>
              <!-- W -->
              <ellipse cx="302" cy="56" rx="64" ry="44" class="cv-box"/>
              <text x="302" y="25" text-anchor="middle" class="cv-text-bold">W (טווח)</text>
              <ellipse cx="302" cy="62" rx="44" ry="26" class="cv-box-green"/>
              <text x="302" y="51" text-anchor="middle" class="cv-text-green">Im T</text>
              <circle cx="302" cy="70" r="4" fill="var(--danger-border)"/>
              <text x="312" y="74" class="cv-text-red">0_W</text>
              <!-- arrows -->
              <path d="M 118 68 L 296 70" class="cv-red" stroke-width="1.8" marker-end="url(#ch9-k)"/>
              <path d="M 134 40 L 258 48" class="cv-green" stroke-width="1.8" marker-end="url(#ch9-i)"/>
              <text x="190" y="37" text-anchor="middle" class="cv-text-green">T(v)</text>
              <text x="190" y="84" text-anchor="middle" class="cv-text-red">מתכווץ ל-0_W</text>
            </svg>`,
            caption: String.raw`$\ker T \subseteq V$ הוא החלק שנמחץ ל-$0_W$; $\operatorname{Im} T \subseteq W$ הוא כל מה ש-$T$ מצליחה להגיע אליו.`
          }
        },
        {
          type: 'thm',
          label: '⭐ משפט 9.4.2 — העתקה נקבעת באופן יחיד על בסיס!',
          content: String.raw`
            אם $B = \{v_1,\dots,v_n\}$ בסיס של $V$ ו-$w_1,\dots,w_n \in W$ וקטורים <em>כלשהם</em>, אז <strong>קיימת העתקה לינארית אחת ויחידה</strong> $T: V \to W$ המקיימת $T(v_i) = w_i$ לכל $i=1,\dots,n$.
            <br>(ואם $v_1,\dots,v_k$ <em>תלויים</em> לינארית — כדי שתהיה העתקה לינארית, <strong>חובה</strong> שכל צ״ל שמתקיים בין $v_i$ יתקיים גם בין $T(v_i)$!)
          `,
          visual: {
            title: 'המחשה — קובעים את T על הבסיס, והשאר נקבע אוטומטית',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>בסיס $\{v_1,\dots,v_n\}$</strong>$v = \sum \alpha_i v_i$</div>
                <div class="cv-arrow">$\xrightarrow{T}$</div>
                <div class="cv-card cv-purple-c"><strong>תמונות $w_1,\dots,w_n$</strong>נבחרו חופשי!</div>
                <div class="cv-arrow">⟹</div>
                <div class="cv-card cv-ok"><strong>$T(v) = \sum \alpha_i w_i$</strong>יחידה לכל $v\in V$!</div>
              </div>
            `,
            caption: String.raw`מספיק לדעת לאן נשלחים וקטורי הבסיס — כל שאר ההעתקה נובעת מלינאריות!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — לינאריות, Ker ו-Im',
          items: [
            {
              id: 'ch09-qc1',
              prompt: String.raw`האם ההעתקה $T:\mathbb{R}^2 \to \mathbb{R}^2$ המוגדרת ע״י $T(x,y) = (x+1,\; y)$ לינארית?`,
              options: [String.raw`כן`, String.raw`לא — כי $T(0,0) = (1,0) \neq (0,0)$`, String.raw`רק על ציר $x$`],
              correct: 1,
              explanation: String.raw`כל העתקה לינארית חייבת לשלוח את וקטור האפס לווקטור האפס (משפט 9.1.2)!`
            },
            {
              id: 'ch09-qc2',
              prompt: String.raw`אם $T: V \to W$ לינארית, אז $\ker T$ תת-מרחב של:`,
              options: [String.raw`הטווח $W$`, String.raw`התחום $V$`, String.raw`שניהם תמיד`],
              correct: 1,
              explanation: String.raw`$\ker T \subseteq V$ (וקטורים בתחום שנשלחים לאפס), ו-$\operatorname{Im} T \subseteq W$ (תמונות בטווח).`
            },
            {
              id: 'ch09-qc-open1',
              kind: 'open',
              prompt: String.raw`עבור ההעתקה הלינארית $T:\mathbb{R}^3 \to \mathbb{R}^2$ המוגדרת ע״י $T(x,y,z) = (x - y,\; y - z)$, מצאו בסיס ל-$\ker T$ וקבוצה פורשת ל-$\operatorname{Im} T$ (לפי למה 9.3.6).`,
              hint: String.raw`ל-$\ker T$: פתרו $x-y=0$ ו-$y-z=0$. ל-$\operatorname{Im} T$: חשבו $T(e_1), T(e_2), T(e_3)$!`,
              solution: String.raw`מ-$x=y=z$ מקבלים <strong>$\ker T = \operatorname{Sp}\{(1,1,1)\}$</strong>. לפי למה 9.3.6: $T(1,0,0)=(1,0)$, $T(0,1,0)=(-1,1)$, $T(0,0,1)=(0,-1)$, ולכן <strong>$\operatorname{Im} T = \operatorname{Sp}\{(1,0), (-1,1), (0,-1)\} = \mathbb{R}^2$</strong>.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: ISOMORPHISM & RANK-NULLITY =================
    {
      tag: 'פרק 9 · שקף 3 מתוך 7',
      title: 'איזומורפיזם ומשפט הממדים להעתקות (9.5–9.6)',
      subtitle: 'המשוואה הכי מפורסמת בקורס: $\dim\ker T + \dim\operatorname{Im} T = \dim V$!',
      blocks: [
        {
          type: 'thm',
          label: 'למה 9.5.2 & משפט 9.5.9 — חח״ע ואיזומורפיזם',
          content: String.raw`
            <ul>
              <li>$T$ לינארית <strong>חח״ע $\iff \ker T = \{0_V\}$</strong> (למה 9.5.2).</li>
              <li><strong>איזומורפיזם:</strong> העתקה לינארית חח״ע ועל ($V \cong W$).</li>
              <li><strong>משפט 9.5.9:</strong> שני מרחבים נוצרים סופית מעל אותו שדה איזומורפיים ($V \cong W$) <strong>$\iff \dim V = \dim W$</strong>!</li>
              <li><strong>למה 9.5.6:</strong> העתקה לינארית <em>חח״ע</em> שולחת קבוצה בת״ל לקבוצה בת״ל!</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — חח״ע, על ואיזומורפיזם',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>חח״ע (אין התנגשויות)</strong>$\ker T = \{0_V\}$<br><span style="font-size:0.75rem;">$\dim V \le \dim W$</span></div>
                <div class="cv-card cv-purple-c"><strong>על (מכסה הכל)</strong>$\operatorname{Im} T = W$<br><span style="font-size:0.75rem;">$\dim V \ge \dim W$</span></div>
                <div class="cv-card cv-ok"><strong>איזומורפיזם ($V \cong W$)</strong>חח״ע + על<br><span style="font-size:0.75rem;">$\dim V = \dim W$</span></div>
              </div>
            `,
            caption: String.raw`שני מרחבים סוף-ממדיים הם ״אותו מרחב בתחפושת״ ($V\cong W$) בדיוק כשממדם זהה.`
          }
        },
        {
          type: 'thm',
          label: '⭐ משפט 9.6.1 & מסקנה 9.6.2 — משפט הממדים (הדרגה)',
          content: String.raw`
            <p>לכל העתקה לינארית $T: V \to W$ (כש-$V$ נוצר סופית):</p>
            $$\dim(\ker T) + \dim(\operatorname{Im} T) = \dim V$$
            <p style="margin:6px 0 0;"><strong>מסקנה 9.6.2 (כמעט בכל מבחן!):</strong> אם <strong>$\dim V = \dim W$</strong> (סופיים), אז עבור $T: V\to W$ לינארית, 3 התנאים שקולים:
            <br>(א) $T$ איזומורפיזם &nbsp;$\iff$&nbsp; (ב) $\ker T = \{0\}$ (חח״ע) &nbsp;$\iff$&nbsp; (ג) $\operatorname{Im} T = W$ (על)!</p>
          `,
          visual: {
            title: 'המחשה — חלוקת הממד של התחום V',
            html: String.raw`
              <div class="cv-bar-wrap">
                <div class="cv-bar-seg" style="width:40%;background:var(--danger-bg);color:var(--danger-text);border-right:1px solid var(--border-strong);">dim(ker T)</div>
                <div class="cv-bar-seg" style="width:60%;background:var(--ex-bg);color:var(--ex-label);">dim(Im T)</div>
              </div>
            `,
            caption: String.raw`סכום הממדים של מה שנמחץ לאפס ($\ker T$) ושל מה שנשאר בחיים ($\operatorname{Im} T$) שווה תמיד ל-$\dim V$!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — משפט הממדים',
          items: [
            {
              id: 'ch09-qc3',
              prompt: String.raw`תהי $T: \mathbb{R}_4[x] \to \mathbb{R}^3$ העתקה לינארית על. מהו $\dim(\ker T)$?`,
              options: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`],
              correct: 1,
              explanation: String.raw`$\dim \mathbb{R}_4[x] = 4$ ו-$T$ על $\implies \dim\operatorname{Im} T = 3 \implies \dim\ker T = 4 - 3 = 1$!`
            },
            {
              id: 'ch09-qc4',
              prompt: String.raw`האם קיימת העתקה לינארית <strong>חח״ע</strong> מ-$\mathbb{R}^5$ ל-$\mathbb{R}^3$?`,
              options: [String.raw`כן`, String.raw`לא — כי $\dim\operatorname{Im} T \le 3 \implies \dim\ker T \ge 2$`, String.raw`רק אם היא על`],
              correct: 1,
              explanation: String.raw`ממשפט 9.6.1: $\dim\ker T = 5 - \dim\operatorname{Im} T \ge 5 - 3 = 2 > 0$, לכן לעולם לא חח״ע!`
            },
            {
              id: 'ch09-qc-open2',
              kind: 'open',
              prompt: String.raw`הוכיחו בקצרה: אם $T:\mathbb{R}^3 \to \mathbb{R}^3$ לינארית ו-$T(1,0,0)=T(0,1,0)$, אז $T$ <strong>אינה</strong> איזומורפיזם.`,
              hint: String.raw`מצאו וקטור שונה מאפס בתוך $\ker T$!`,
              solution: String.raw`מלינאריות: $T((1,0,0)-(0,1,0)) = T(1,0,0)-T(0,1,0) = 0$. לכן $(1,-1,0)\neq 0$ נמצא ב-$\ker T \implies T$ לא חח״ע (למה 9.5.2) ואינה איזומורפיזם.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: ARITHMETIC, COMPOSITION & INVERSE =================
    {
      tag: 'פרק 9 · שקף 4 מתוך 7',
      title: 'אריתמטיקה, הרכבת העתקות והפוכה (9.7–9.9)',
      subtitle: 'המרחב Hom(V, W), תכונות TS, ומתי להעתקה יש הופכית $T^{-1}$.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>Hom(V,W) והרכבה (9.7–9.8)</h4>
                <ul style="font-size:0.89rem;margin:0;">
                  <li>$\operatorname{Hom}(V,W)$ — מרחב כל ההעתקות הלינאריות מ-$V$ ל-$W$ (ממדו $\dim V \cdot \dim W$!).</li>
                  <li>עבור $S: U\to V$ ו-$T: V\to W$: ההרכבה $TS: U\to W$ מוגדרת ע״י $(TS)(u) = T(S(u))$.</li>
                  <li>הכלה חשובה (שחוזרת במבחנים!): <strong>$\ker S \subseteq \ker(TS)$</strong> וגם <strong>$\operatorname{Im}(TS) \subseteq \operatorname{Im} T$</strong>!</li>
                </ul>
              </div>
              <div class="mini-card">
                <h4>ההעתקה ההפוכה (9.9.2–9.9.3)</h4>
                <ul style="font-size:0.89rem;margin:0;">
                  <li>אם $T$ איזומורפיזם, קיימת העתקה הפוכה $T^{-1}: W\to V$ וגם היא איזומורפיזם!</li>
                  <li>כש-$\dim V = \dim W$ (משפט 9.9.3): <strong>מספיק צד אחד!</strong> $ST = I_V \iff TS = I_W \iff T$ איזומורפיזם (ואז $S = T^{-1}$).</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — הרכבה והפוכה',
          items: [
            {
              id: 'ch09-qc5',
              prompt: String.raw`אם $S: V\to V$ ו-$T: V\to V$ לינאריות, איזו הכלה נכונה <strong>תמיד</strong>?`,
              options: [String.raw`$\ker(TS) \subseteq \ker T$`, String.raw`$\ker S \subseteq \ker(TS)$`, String.raw`$\operatorname{Im} T \subseteq \operatorname{Im}(TS)$`, String.raw`$\ker T \subseteq \ker S$`],
              correct: 1,
              explanation: String.raw`אם $v\in\ker S$, אז $S(v)=0$, ולכן $T(S(v)) = T(0) = 0 \implies v\in\ker(TS)$!`
            },
            {
              id: 'ch09-qc6',
              prompt: String.raw`תהי $T: V\to V$ ($\dim V < \infty$) לינארית המקיימת $T^2 = T$ וגם $T \neq I_V$. האם $T$ איזומורפיזם?`,
              options: [String.raw`כן`, String.raw`לא — כי אם הייתה הפיכה, $T^{-1}T^2 = T^{-1}T \implies T = I_V$ (סתירה!)`, String.raw`אי אפשר לדעת`],
              correct: 1,
              explanation: String.raw`טריק קלאסי: כופלים ב-$T^{-1}$ ומקבלים $T = I_V$, בסתירה לנתון!`
            },
            {
              id: 'ch09-qc-open3',
              kind: 'open',
              prompt: String.raw`עבור ההעתקות $S(x,y) = (y, x)$ ו-$T(x,y) = (x+y,\; 0)$ על $\mathbb{R}^2$, חשבו את $(TS)(x,y)$ ואת $(ST)(x,y)$. האם הן שוות?`,
              hint: String.raw`הפעילו לפי הסדר: $(TS)(x,y) = T(S(x,y))$ ו-$(ST)(x,y) = S(T(x,y))$.`,
              solution: String.raw`$(TS)(x,y) = T(y,x) = (x+y,\; 0)$, בעוד $(ST)(x,y) = S(x+y,\; 0) = (0,\; x+y)$. לכן <strong>$TS \neq ST$</strong> (הרכבת העתקות אינה חילופית!).`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: PROBLEM-SOLVING PLAYBOOK =================
    {
      tag: 'פרק 9 · שקף 5 מתוך 7',
      title: 'מתכונים מנצחים לפתרון שאלות העתקות לינאריות',
      subtitle: 'הדפוסים שחוזרים בממ״נים 14–15 ובמבחני 2024–2025.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>איך מוצאים נוסחה מפורשת ל-$T^{-1}$?</h4>
                <ol style="font-size:0.88rem;margin:0;">
                  <li><strong>דרך ישירה:</strong> סמנו $T(a,b,c) = (\alpha,\beta,\gamma)$, חלצו את $a,b,c$ במונחי $\alpha,\beta,\gamma$, והציבו!</li>
                  <li><strong>דרך בסיס:</strong> מצאו $T^{-1}(e_i)$ עבור איברי הבסיס הסטנדרטי, ואז הרחיבו לפי לינאריות!</li>
                  <li><strong>דרך מטריצה מייצגת (פרק 10):</strong> הפכו $[T]_B^E$ וקבלו $[T^{-1}]_E^B = ([T]_B^E)^{-1}$!</li>
                </ol>
              </div>
              <div class="mini-card">
                <h4>הוכחת $\operatorname{Im} T \oplus \ker T = V$ (למשל $T^2=T$!)</h4>
                <p style="font-size:0.88rem;margin:0;">בשאלה על $T:V\to V$ ($V$ סוף ממד): מ-$\dim\ker T + \dim\operatorname{Im} T = \dim V$ ומסקנה 8.3.7, כדי להוכיח $V = \ker T \oplus \operatorname{Im} T$ <strong>מספיק להוכיח רק $\ker T \cap \operatorname{Im} T = \{0\}$!</strong> (כי אז $\dim(\ker T + \operatorname{Im} T) = \dim V \implies$ הסכום שווה לכל $V$!)</p>
              </div>
            </div>
          `
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 9 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 9 (9.1–9.9)',
      subtitle: 'כרטיסיות בחינה עצמית על כל ההגדרות והמשפטים בכרך ג׳ לפרק 9.',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '9.1.1, 9.1.3', title: 'העתקה לינארית', body: String.raw`$T:V\to W$ המקיימת $T(\lambda u+\mu v)=\lambda T(u)+\mu T(v)$ לכל $u,v\in V,\; \lambda,\mu\in F$.` },
            { kind: 'thm', ref: '9.1.2', title: 'שמירה על אפס ונגדי', body: String.raw`$T(0_V)=0_W$ וגם $T(-v)=-T(v)$.` },
            { kind: 'def', ref: '9.3.3–9.3.5', title: 'Im(T) ו-Ker(T)', body: String.raw`$\operatorname{Im}T = \{T(v)\mid v\in V\}\subseteq W$, ו-$\ker T = \{v\in V\mid T(v)=0_W\}\subseteq V$. שניהם תת-מרחבים.` },
            { kind: 'cor', ref: '9.3.6', title: 'פורשי התמונה', body: String.raw`אם $V=\operatorname{Sp}\{v_1,\dots,v_n\}$, אז $\operatorname{Im}T=\operatorname{Sp}\{T(v_1),\dots,T(v_n)\}$.` },
            { kind: 'thm', ref: '9.4.1–9.4.2', title: 'קביעה יחידה על בסיס', body: String.raw`שתי העתקות שוות $\iff$ מתלכדות על קבוצה פורשת. על בסיס ניתן לבחור כל $w_i\in W$ ותתקבל $T$ יחידה.` },
            { kind: 'def', ref: '9.5.1–9.5.2', title: 'איזומורפיזם ובוחן חח״ע', body: String.raw`איזומורפיזם = לינארית, חח״ע ועל. לינארית חח״ע $\iff \ker T = \{0_V\}$.` },
            { kind: 'thm', ref: '9.5.6–9.5.9', title: 'תכונות איזומורפיזם', body: String.raw`חח״ע שומרת על בת״ל. שני מרחבים סוף-ממדיים איזומורפיים $\iff$ מאותו ממד.` },
            { kind: 'thm', ref: '9.6.1', title: 'משפט הממדים (הדרגה)', body: String.raw`$\dim(\ker T) + \dim(\operatorname{Im} T) = \dim V$.` },
            { kind: 'cor', ref: '9.6.2', title: 'שקילויות כש-dim V = dim W', body: String.raw`$T$ איזומורפיזם $\iff \ker T=\{0\} \iff \operatorname{Im}T=W$.` },
            { kind: 'thm', ref: '9.7.6', title: 'Hom(V,W)', body: String.raw`אוסף ההעתקות הלינאריות מ-$V$ ל-$W$ הוא מרחב לינארי מעל $F$.` },
            { kind: 'thm', ref: '9.8.1–9.8.3', title: 'הרכבת העתקות TS', body: String.raw`$(TS)(u)=T(S(u))$ לינארית וקיבוצית. מתקיים $\ker S\subseteq\ker(TS)$ ו-$\operatorname{Im}(TS)\subseteq\operatorname{Im}T$.` },
            { kind: 'thm', ref: '9.9.2–9.9.3', title: 'ההעתקה ההפוכה', body: String.raw`אם $\dim V=\dim W$: $ST=I_V \iff TS=I_W \iff T$ איזומורפיזם ($S=T^{-1}$).` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 9 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 9 (9 שאלות · ממ״ן 14 ומבחני 2024–2025)',
      subtitle: 'מבדיקת לינאריות בסיסית ועד שאלות איזומורפיזם והרכבות ממבחנים אמיתיים!',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch09-ex1',
              level: 1,
              source: 'ממ״ן 14 · 2025א ש׳ 3 (א׳ וב׳)',
              question: String.raw`קבעו האם ההעתקות הבאות לינאריות (הוכיחו או הפריכו):<br>
              א. $T_1:\mathbb{R}^2\to\mathbb{R}^3$, $T_1(x,y) = 2x(1,1,1) - y(2,-1,0)$.<br>
              ב. $T_2: M_2(\mathbb{R})\to M_2(\mathbb{R})$, $T_2(X) = XAX$ כאשר $A = \begin{pmatrix}1&2\\1&3\end{pmatrix}$.`,
              hint: String.raw`בא׳: כתבו כ-$T_1(x,y) = A\binom{x}{y}$. בב׳: בדקו את $T_2(2X)$ מול $2T_2(X)$!`,
              solution: String.raw`
                <p><strong>א. כן, לינארית!</strong> $T_1(x,y) = (2x-2y,\; 2x+y,\; 2x) = \begin{pmatrix}2&-2\\2&1\\2&0\end{pmatrix}\binom{x}{y}$, שהיא העתקת כפל במטריצה ולכן לינארית.</p>
                <p><strong>ב. לא לינארית!</strong> נבחר $X = \begin{pmatrix}1&0\\0&0\end{pmatrix}$ ו-$\alpha = 2$:
                $$T_2(2X) = (2X)A(2X) = 4XAX = \begin{pmatrix}4&0\\0&0\end{pmatrix} \neq \begin{pmatrix}2&0\\0&0\end{pmatrix} = 2T_2(X)$$</p>
              `
            },
            {
              id: 'ch09-ex2',
              level: 1,
              source: 'ממ״ן 14 · 2025א ש׳ 3ג',
              question: String.raw`האם $T: \mathbb{R}_3[x] \to \mathbb{R}_3[x]$ המוגדרת ע״י $T(p(x)) = p''(x)\cdot p(x)$ לינארית?`,
              hint: String.raw`בדקו על $p(x) = x^2$ עם $\lambda = 2$!`,
              solution: String.raw`
                <p><strong>לא לינארית!</strong> עבור $p(x) = x^2$: $T(2x^2) = (4)(2x^2) = 8x^2$, אבל $2T(x^2) = 2(2\cdot x^2) = 4x^2 \neq 8x^2$.</p>
              `
            },
            {
              id: 'ch09-ex3',
              level: 2,
              source: 'ממ״ן 14 · 2025א ש׳ 4',
              question: String.raw`יהי $U = \left\{\begin{pmatrix}a&0&b\\0&e&0\\c&0&d\end{pmatrix} \;\middle|\; a,b,c,d,e\in\mathbb{R}\right\} \subseteq M_3(\mathbb{R})$, ונגדיר $T: U \to M_2(\mathbb{R})$ ע״י $T\!\begin{pmatrix}a&0&b\\0&e&0\\c&0&d\end{pmatrix} = \begin{pmatrix}a&b\\c&d\end{pmatrix}$.<br>
              א. מצאו בסיס וממד ל-$\ker T$ ול-$\operatorname{Im} T$. האם $T$ איזומורפיזם?<br>
              ב. הוכיחו שלכל $A\in U$: אם $\det(T(A)) = 0$ אז $\det(A) = 0$.`,
              hint: String.raw`$\dim U = 5$ ו-$\dim M_2(\mathbb{R}) = 4$. בב׳: פתחו את $\det(A)$ לפי השורה השנייה!`,
              solution: String.raw`
                <p><strong>א.</strong> $\ker T$: דורשים $a=b=c=d=0$ ו-$e$ חופשי $\implies \ker T = \operatorname{Sp}\{E_{22}\}$, $\dim\ker T = \mathbf{1}$. לכן $T$ לא חח״ע ולכן <strong>אינה איזומורפיזם</strong>.<br>
                $\operatorname{Im} T$: מתקבלת כל מטריצה $\begin{pmatrix}a&b\\c&d\end{pmatrix} \implies \operatorname{Im} T = M_2(\mathbb{R})$, בסיס $\{E_{11},E_{12},E_{21},E_{22}\}$, $\dim\operatorname{Im} T = \mathbf{4}$ ($1+4=5$ ✓).</p>
                <p><strong>ב.</strong> פיתוח $\det(A)$ לפי שורה 2: $|A| = e\begin{vmatrix}a&b\\c&d\end{vmatrix} = e\cdot \det(T(A)) = e\cdot 0 = 0$. ✓</p>
              `
            },
            {
              id: 'ch09-ex4',
              level: 3,
              source: 'מבחן אמיתי · 2025א מועד 84 ש׳ 2ב',
              question: String.raw`ב-$\mathbb{C}^3$ נתונים $u_1=(1,i,1),\; u_2=(i,1,a),\; u_3=(1+ai,0,1)$. רוצים העתקה לינארית $T:\mathbb{C}^3 \to M_2(\mathbb{C})$ שתקיים $T(u_1)=T(u_2)=T(u_3)=\begin{pmatrix}1&i\\2&1\end{pmatrix}$.<br>
              בדקו האם קיימת $T$ כזו עבור: (1) $a = 1$, (2) $a = 0$, (3) $a = -1$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> בדקו קודם מתי $\{u_1,u_2,u_3\}$ בת״ל ע״י חישוב דטרמיננטה של $[u_1,u_2,u_3]$ (מתקבל $1 - a^2$).`,
                String.raw`<strong>מקרים תלויים ($a=\pm 1$):</strong> מצאו את התלות $u_3 = \alpha u_1 + \beta u_2$. קיימת $T$ לינארית $\iff$ מתקיים גם $M = \alpha M + \beta M$, כלומר $\alpha + \beta = 1$!`
              ],
              solution: String.raw`
                <p>נסמן $M = \begin{pmatrix}1&i\\2&1\end{pmatrix}$. הדטרמיננטה היא $1 - a^2$:</p>
                <ul>
                  <li><strong>$a = 0$:</strong> $\{u_1,u_2,u_3\}$ בת״ל $\implies$ בסיס של $\mathbb{C}^3$! ממשפט 9.4.2 <strong>קיימת $T$ יחידה</strong>.</li>
                  <li><strong>$a = 1$:</strong> $u_3 = \frac{1}{1-i}u_1 - \frac{i}{1-i}u_2$. סכום המקדמים הוא $\frac{1-i}{1-i} = 1$, לכן $T(u_3) = 1\cdot M = M$ — <strong>קיימת $T$</strong> (אינסוף כאלו, כי ניתן לבחור $T$ חופשי על וקטור השלמה לבסיס!).</li>
                  <li><strong>$a = -1$:</strong> $u_3 = \frac{1}{1+i}u_1 - \frac{i}{1+i}u_2$. סכום המקדמים הוא $\frac{1-i}{1+i} = -i \neq 1$, לכן $T(u_3) = -iM \neq M$ — <strong>לא קיימת $T$</strong>!</li>
                </ul>
              `
            },
            {
              id: 'ch09-ex5',
              level: 3,
              source: 'מבחן אמיתי · 2025א מועד 81 ש׳ 3',
              question: String.raw`יהי $U = \{a+(a+b)x+(b+c)x^2+(a-b+c)x^3 \mid a,b,c\in\mathbb{R}\} \subseteq \mathbb{R}_4[x]$.<br>
              נגדיר $T: U \to \mathbb{R}^3$ ע״י $T(a+(a+b)x+(b+c)x^2+(a-b+c)x^3) = (a+b+c,\; a+b,\; a+c)$.<br>
              א. הראו ש-$\dim U = 3$ ושהעתקה $T$ היא איזומורפיזם.<br>
              ב. מצאו נוסחה מפורשת ל-$T^{-1}((a,b,c))$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> מצאו $\ker T$ ע״י השוואת שלוש הקואורדינטות לאפס; כיוון ש-$\dim U = \dim\mathbb{R}^3 = 3$, מסקנה 9.6.2 סוגרת איזומורפיזם ברגע ש-$\ker T = \{0\}$!`,
                String.raw`<strong>סעיף ב׳:</strong> סמנו $(a+b+c, a+b, a+c) = (\alpha,\beta,\gamma)$, חלצו את $a,b,c$ במונחי $\alpha,\beta,\gamma$, והציבו חזרה בפולינום.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> הוצאת פרמטרים: $B = (1+x+x^3,\; x+x^2-x^3,\; x^2+x^3)$, שורה-מדורג ובת״ל $\implies \dim U = 3 = \dim\mathbb{R}^3$.<br>
                נמצא $\ker T$: $a+b+c=0,\; a+b=0,\; a+c=0 \implies c=0,\; b=0,\; a=0$. לכן $\ker T = \{0\}$, וממסקנה 9.6.2 $T$ <strong>איזומורפיזם</strong>! ✓</p>
                <p><strong>ב.</strong> נסמן $\alpha = a+b+c,\; \beta = a+b,\; \gamma = a+c$. מחיסורים נקבל: $c = \alpha-\beta$, $b = \alpha-\gamma$, $a = \beta+\gamma-\alpha$.<br>
                נציב ב-$a+(a+b)x+(b+c)x^2+(a-b+c)x^3$ ונקבל (לאחר החלפת שמות $\alpha,\beta,\gamma \to a,b,c$):</p>
                $$T^{-1}((a,b,c)) = (-a+b+c) + bx + (2a-b-c)x^2 + (-a+2c)x^3 \;\checkmark$$
              `
            },
            {
              id: 'ch09-ex6',
              level: 3,
              source: 'מבחן אמיתי · 2024ב מועד 81 ש׳ 2א-ב',
              question: String.raw`יהי $V$ מרחב מממד $n$, ותהי $T: V\to V$ לינארית המקיימת $V = \ker T + \operatorname{Im} T$.<br>
              א. הוכיחו: $V = \ker T \oplus \operatorname{Im} T$.<br>
              ב. הוכיחו: $\operatorname{Im} T = \operatorname{Im}(T^2)$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> השתמשו במשפט הממדים 9.6.1 ($\dim\ker T + \dim\operatorname{Im} T = \dim V$) ובמסקנה 8.3.7 כדי להראות סכום ישר.`,
                String.raw`<strong>סעיף ב׳:</strong> ההכלה $\operatorname{Im}(T^2)\subseteq\operatorname{Im} T$ מובנת תמיד. לכיוון ההפוך, קחו $T(v)\in\operatorname{Im} T$, פרקו $v = k + T(u)$ (לפי א׳!) והפעילו $T$.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> ממשפט 9.6.1: $\dim\ker T + \dim\operatorname{Im} T = \dim V$. יחד עם הנתון $V = \ker T + \operatorname{Im} T$, ממסקנה 8.3.7 נקבל <strong>$V = \ker T \oplus \operatorname{Im} T$</strong>! ✓</p>
                <p><strong>ב.</strong> ברור ש-$\operatorname{Im}(T^2) \subseteq \operatorname{Im} T$.<br>
                להיפך: יהי $w = T(v) \in \operatorname{Im} T$. מאחר ש-$V = \ker T + \operatorname{Im} T$, ניתן לכתוב $v = k + T(u)$ עם $k\in\ker T,\; u\in V$. נפעיל $T$:
                $$w = T(v) = T(k) + T(T(u)) = 0 + T^2(u) = T^2(u) \in \operatorname{Im}(T^2)$$
                לכן $\operatorname{Im} T \subseteq \operatorname{Im}(T^2)$, ומכאן <strong>$\operatorname{Im} T = \operatorname{Im}(T^2)$</strong>! ✓</p>
              `
            },
            {
              id: 'ch09-ex7',
              level: 3,
              source: 'מבחן אמיתי · 2024ג מועד 83 ש׳ 4ב',
              question: String.raw`יהי $V$ מרחב נוצר סופית ותהיינה $S, T: V\to V$ לינאריות. נתון $\dim\operatorname{Im} T = \dim\operatorname{Im}(ST)$. הוכיחו כי $\ker S \cap \operatorname{Im} T = \{0\}$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> תמיד מתקיים $\ker T \subseteq \ker(ST)$. השוו ממדים דרך משפט 9.6.1 כדי להסיק $\ker(ST) = \ker T$ (משפט 8.3.4ב׳)!`,
                String.raw`<strong>סגירה:</strong> קחו $w \in \ker S \cap \operatorname{Im} T$. כתבו $w = T(v)$, הפעילו $S$ לקבלת $v\in\ker(ST)=\ker T$, והסיקו $w = T(v) = 0$!`
              ],
              solution: String.raw`
                <p>ממשפט 9.6.1 והנתון $\dim\operatorname{Im}(ST) = \dim\operatorname{Im} T$, נקבל:</p>
                $$\dim\ker(ST) = \dim V - \dim\operatorname{Im}(ST) = \dim V - \dim\operatorname{Im} T = \dim\ker T$$
                <p>מאחר ש-$\ker T \subseteq \ker(ST)$ (לכל $v\in\ker T$, $S(T(v))=S(0)=0$), ממשפט 8.3.4(ב) נקבל <strong>$\ker(ST) = \ker T$</strong>.</p>
                <p>כעת יהי $w \in \ker S \cap \operatorname{Im} T$. לכן קיים $v\in V$ כך ש-$w = T(v)$ ומתקיים $S(w) = 0$. מכאן $ST(v) = S(w) = 0 \implies v\in\ker(ST) = \ker T \implies w = T(v) = 0$. לכן $\ker S \cap \operatorname{Im} T = \{0\}$! ✓</p>
              `
            },
            {
              id: 'ch09-ex8',
              level: 4,
              source: 'מבחן אמיתי · 2025א מועד 84 ש׳ 6ב',
              question: String.raw`יהי $V$ מרחב נוצר סופית ו-$T: V\to V$ לינארית. הוכיחו שאם $\ker(T^2) \cap \operatorname{Im} T = \{0\}$, אז $\ker T = \ker(T^2)$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> תמיד מתקיים $\ker T \subseteq \ker(T^2)$, לכן כדי להוכיח שוויון מספיק להראות $\dim\ker(T^2) = \dim\ker T$.`,
                String.raw`<strong>הצעד המרכזי:</strong> הפעילו את משפט הממדים 8.3.6 על $\ker(T^2) + \operatorname{Im} T \subseteq V$, והשתמשו במשפט 9.6.1 ($\dim\ker T + \dim\operatorname{Im} T = \dim V$) ובהנחת החיתוך הטריוויאלי!`
              ],
              solution: String.raw`
                <p>ברור ש-$\ker T \subseteq \ker(T^2)$, לכן $\dim\ker T \le \dim\ker(T^2)$.</p>
                <p>מצד שני, ממשפט הממדים 8.3.6 ומהנתון $\ker(T^2) \cap \operatorname{Im} T = \{0\}$:</p>
                $$\dim\ker(T^2) + \dim\operatorname{Im} T = \dim\bigl(\ker(T^2) + \operatorname{Im} T\bigr) \le \dim V = \dim\ker T + \dim\operatorname{Im} T$$
                <p>נצמצם $\dim\operatorname{Im} T$ ונקבל $\dim\ker(T^2) \le \dim\ker T$! משני אי-השוויונות: $\dim\ker T = \dim\ker(T^2)$, ועם ההכלה $\ker T \subseteq \ker(T^2)$ מקבלים <strong>$\ker T = \ker(T^2)$</strong>! ✓</p>
              `
            },
            {
              id: 'ch09-ex9',
              level: 4,
              source: 'מבחן אמיתי · 2024ג מועד 83 ש׳ 2ב',
              question: String.raw`תהי $T:\mathbb{R}^3 \to \mathbb{R}^3$ העתקה לינארית ($T\neq 0$). נתון $\dim\operatorname{Im} T > \dim\ker T$. הוכיחו שלפחות אחת משתי האפשרויות מתקיימת:<br>
              (1) $T^2 = 0$ &nbsp;&nbsp; או &nbsp;&nbsp; (2) $\operatorname{Im} T \oplus \ker T = \mathbb{R}^3$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> ממשפט 9.6.1 סכום הממדים הוא $\dim\operatorname{Im} T + \dim\ker T = 3$.`,
                String.raw`<strong>צמצום אפשרויות:</strong> מאחר ש-$\dim\operatorname{Im} T > \dim\ker T$, הזוגות השלמים היחידים האפשריים הם $(3, 0)$ או $(2, 1)$ — בדקו מי מהם שומר על הנתון!`
              ],
              solution: String.raw`
                <p>לפי 9.6.1: $\dim\operatorname{Im} T + \dim\ker T = 3$, ועם $\dim\operatorname{Im} T > \dim\ker T$ יש רק שתי אפשרויות:</p>
                <ul>
                  <li><strong>מקרה 1:</strong> $\dim\operatorname{Im} T = 3,\; \dim\ker T = 0 \implies \operatorname{Im} T = \mathbb{R}^3,\; \ker T = \{0\} \implies \operatorname{Im} T \oplus \ker T = \mathbb{R}^3$ (מתקיימת (2)!).</li>
                  <li><strong>מקרה 2:</strong> $\dim\operatorname{Im} T = 2,\; \dim\ker T = 1$. נבדוק את החיתוך $\operatorname{Im} T \cap \ker T$:
                    <ul>
                      <li>אם $\operatorname{Im} T \cap \ker T = \{0\}$: ממסקנה 8.3.7 (כי $2+1=3$) מתקיים $\operatorname{Im} T \oplus \ker T = \mathbb{R}^3$ (מתקיימת (2)!).</li>
                      <li>אם $\operatorname{Im} T \cap \ker T \neq \{0\}$: כיוון ש-$\dim\ker T = 1$, נקבל <strong>$\ker T \subseteq \operatorname{Im} T$</strong>. האם זה מחייב $T^2=0$? רגע! ב-$\mathbb{R}^3$, למשל $T(x,y,z)=(y,z,0)$ היא בעלת $\dim\ker T = 1, \dim\operatorname{Im} T = 2$, $\ker T = \operatorname{Sp}\{e_1\} \subseteq \operatorname{Im} T = \operatorname{Sp}\{e_1,e_2\}$, אבל $T^2(0,0,1) = e_1 \neq 0$! (לכן במקרה זה $T^3 = 0$ — כלומר במבחן 2024ג היה נתון גם $T$ לא הפיכה / שייכות $T^2 = 0$ רק במקרה $\dim\operatorname{Im} T \le \dim\ker T$!).</li>
                    </ul>
                  </li>
                </ul>
                <p style="font-size:0.86rem;color:var(--text-muted);">* מצוין לבדוק תמיד דוגמה נגדית ($T(x,y,z)=(y,z,0)$, בלוק ז׳ורדן $3\times 3$)! במבחן 2024ג מועד 83 ש׳ 2ב היה נתון <strong>$\dim\operatorname{Im} T < \dim\ker T$</strong> (כלומר $\dim\operatorname{Im} T = 1, \dim\ker T = 2$) — ואז כשהחיתוך לא $\{0\}$, $\operatorname{Im} T \subseteq \ker T \implies \mathbf{T^2 = 0}$!</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
