window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch02 = {
  id: 'ch02',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 2 · שקף 1 מתוך 7',
      title: 'המרחב Fn — מבוא וסרטונים',
      subtitle: 'המעבר ממשוואות יבשות לוקטורים, צירופים לינאריים, תלות לינארית ובסיסים.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>פרק 2 הוא הקפיצה הרעיונית הראשונה של הקורס: במקום להסתכל רק על ״מספרים במשוואות״, אנחנו מתחילים להסתכל על <strong>עמודות של וקטורים</strong> ועל המרחב שהם יוצרים. כל מה שנראה כאן ב-$\mathbb{F}^n$ יורחב בהמשך (פרקים 7–8) לכל מרחב לינארי כללי (מטריצות, פולינומים וכו׳) — לכן הבנה עמוקה של פרק 2 תחסוך לך המון מאמץ בהמשך!</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>2.1–2.4 · מבט אלגברי וגיאומטרי</strong>
                <span>הצגות פרמטריות של ישרים ומישורים ב-$\mathbb{R}^2, \mathbb{R}^3$ ומשמעות פתרונות.</span>
              </div>
              <div class="roadmap-step">
                <strong>2.5 · צירופים לינאריים</strong>
                <span>משפט 2.5.3: הגשר הזהב בין ״צירוף לינארי״ לבין ״מערכת משוואות״.</span>
              </div>
              <div class="roadmap-step">
                <strong>2.6 · תלות ואי-תלות לינארית</strong>
                <span>מתי וקטור מיותר? קשר ישיר למערכות הומוגניות ולמספר הווקטורים $k \le n$.</span>
              </div>
              <div class="roadmap-step">
                <strong>2.7 · פרישה ובסיסים ל-$\mathbb{F}^n$</strong>
                <span>בת״ל + פורשת = בסיס. משפט 2.7.8 ו-2.7.9 (יחידות הצגה).</span>
              </div>
            </div>
          `
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 2',
          intro: 'שילוב מנצח: שתי הרצאות המופת הוויזואליות של 3Blue1Brown לאינטואיציה + סרטונים בעברית לדיוק בהגדרות ובתרגילים.',
          items: [
            {
              id: 'fNk_zzaMoSs',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Vectors, what even are they? (Chapter 1)',
              note: 'אינטואיציה ויזואלית מעולה לחיבור וקטורים וכפל בסקלר (מומלץ להפעיל כתוביות).'
            },
            {
              id: 'k7RM-ot2NWY',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Linear combinations, span, and basis vectors (Chapter 2)',
              note: 'הסרטון הכי חשוב בפרק 2 — מסביר בעזרת אנימציה נקייה צירוף לינארי, פרישה, תלות ובסיס.'
            },
            {
              id: '-RJwiUprpFI',
              lang: 'he',
              channel: 'הטכניון מלמדים (ד״ר עליזה מלק)',
              title: '157 - תלות ליניארית: הגדרה',
              note: 'ניסוח אקדמי מדויק בעברית של הגדרת תלות/אי-תלות לינארית.'
            },
            {
              id: 'KSwZzXeP9AA',
              lang: 'he',
              channel: 'Gool.co.il',
              title: 'צירוף לינארי, מרחב נפרש, תלות לינארית 1',
              note: 'תרגול טכני בעברית שמחבר בין ההגדרות לדירוג מטריצות.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: GEOMETRY & PARAMETRIC =================
    {
      tag: 'פרק 2 · שקף 2 מתוך 7',
      title: 'מבט גיאומטרי והצגות פרמטריות (2.1–2.4)',
      subtitle: 'מהו הפתרון של מערכת לינארית במישור ובמרחב?',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>מעל שדה $F$, המרחב $\mathbb{F}^n$ הוא קבוצת כל ה-$n$-יות $(a_1,\dots,a_n)$ מעל $F$ עם חיבור וקטורים וכפל בסקלר רכיב-רכיב. במקרה $\mathbb{R}^2$ (המישור) ו-$\mathbb{R}^3$ (המרחב), לכל משוואה ומערכת יש פירוש גיאומטרי מיידי:</p>
            <div class="two-col">
              <div class="mini-card">
                <h4>ישר (טענות 2.3.1–2.3.3)</h4>
                <ul>
                  <li><strong>דרך הראשית:</strong> $\ell = \{t\mathbf{a} \mid t\in\mathbb{R}\} = \mathbb{R}\mathbf{a}$ ($\mathbf{a}\neq 0$).</li>
                  <li><strong>ישר כללי:</strong> $\ell = \mathbb{R}\mathbf{a} + \mathbf{b}$ (מקביל ל-$\mathbf{a}$ ועובר דרך $\mathbf{b}$).</li>
                  <li><strong>דרך שתי נקודות $\mathbf{c}\neq\mathbf{d}$:</strong> $\mathbb{R}(\mathbf{c}-\mathbf{d}) + \mathbf{d}$.</li>
                </ul>
              </div>
              <div class="mini-card">
                <h4>מישור ב-$\mathbb{R}^3$ (טענות 2.3.5–2.3.7)</h4>
                <ul>
                  <li><strong>דרך הראשית:</strong> $\mathbb{R}\mathbf{a} + \mathbb{R}\mathbf{b}$ ($\mathbf{a},\mathbf{b}$ לא על אותו ישר).</li>
                  <li><strong>מישור כללי:</strong> $\mathbb{R}\mathbf{a} + \mathbb{R}\mathbf{b} + \mathbf{c}$.</li>
                  <li><strong>דרך 3 נקודות לא קוויות:</strong> $\mathbb{R}(\mathbf{a}-\mathbf{c}) + \mathbb{R}(\mathbf{b}-\mathbf{c}) + \mathbf{c}$.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          type: 'thm',
          label: 'טענות 2.3.8–2.3.11 — אוסף הפתרונות גיאומטרית',
          content: String.raw`
            <ul>
              <li><strong>ב-$\mathbb{R}^2$ (2 משתנים):</strong> אוסף ריק (ישרים מקבילים), נקודה בודדת (נחתכים בנקודה אחת; בהומוגנית — הראשית), ישר (מתלכדים), או כל המישור (מערכת טריוויאלית $0=0$).</li>
              <li><strong>ב-$\mathbb{R}^3$ (3 משתנים):</strong> אוסף ריק, נקודה בודדת, ישר, מישור, או כל המרחב $\mathbb{R}^3$.</li>
            </ul>
            <p style="font-size:0.88rem;margin:0;">שים לב לחיבור לפרק 1: <strong>מספר המשתנים החופשיים</strong> הוא בדיוק ״הממד״ של הפתרון: 0 = נקודה, 1 = ישר, 2 = מישור!</p>
          `,
          visual: {
            title: 'המחשה — פתרון הומוגני (דרך הראשית) מול אי-הומוגני (מוזז)',
            svg: `<svg viewBox="0 0 340 120" width="340" height="120">
              <line x1="25" y1="68" x2="315" y2="68" class="cv-axis"/>
              <line x1="150" y1="12" x2="150" y2="112" class="cv-axis"/>
              <!-- Homogeneous line through origin -->
              <line x1="75" y1="104" x2="235" y2="28" class="cv-primary" stroke-width="2.2"/>
              <circle cx="150" cy="68" r="3.5" fill="var(--text)"/>
              <text x="160" y="82" class="cv-muted">(0,0)</text>
              <text x="239" y="29" class="cv-text-primary">Ax = 0 (עובר ב-0)</text>
              <!-- Non-homogeneous shifted parallel line -->
              <line x1="65" y1="76" x2="225" y2="0" class="cv-purple cv-dashed" stroke-width="2"/>
              <text x="200" y="14" class="cv-text-purple">Ax = b (מוזז ב-xₚ)</text>
              <!-- Shift arrow -->
              <defs><marker id="ch2-shift" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker></defs>
              <line x1="150" y1="68" x2="132" y2="44" class="cv-green" stroke-width="1.8" marker-end="url(#ch2-shift)"/>
              <text x="115" y="57" class="cv-text-green">xₚ</text>
            </svg>`,
            caption: String.raw`אוסף הפתרונות של $Ax=b$ הוא פשוט הפתרון של ההומוגנית $Ax=0$, <strong>מוזז</strong> ע״י פתרון פרטי $x_p$!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — גיאומטריה של פתרונות',
          items: [
            {
              id: 'ch02-qc5',
              prompt: String.raw`מה יכול להיות אוסף הפתרונות של מערכת לינארית <strong>הומוגנית</strong> ב-$\mathbb{R}^3$ עם משתנה חופשי אחד?`,
              options: [String.raw`קבוצה ריקה`, String.raw`ישר העובר דרך הראשית`, String.raw`ישר שאינו עובר בראשית`, String.raw`מישור`],
              correct: 1,
              explanation: String.raw`מערכת הומוגנית תמיד מכילה את הראשית $(0,0,0)$, ומשתנה חופשי אחד פורש ישר!`
            },
            {
              id: 'ch02-qc-open3',
              kind: 'open',
              prompt: String.raw`כתבו הצגה פרמטרית של הישר ב-$\mathbb{R}^2$ העובר דרך $(1,2)$ ו-$(4,5)$, ובדקו האם הנקודה $(7,8)$ נמצאת עליו.`,
              hint: String.raw`השתמשו בנוסחה $\ell = \mathbb{R}(\mathbf{c}-\mathbf{d}) + \mathbf{d}$.`,
              solution: String.raw`וקטור כיוון: $(4,5)-(1,2)=(3,3)$, לכן $\ell = \{t(3,3)+(1,2)\mid t\in\mathbb{R}\}$. עבור $t=2$: $2(3,3)+(1,2) = (7,8)$, לכן <strong>כן, הנקודה על הישר!</strong>`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: LINEAR COMBINATIONS + WIDGET =================
    {
      tag: 'פרק 2 · שקף 3 מתוך 7',
      title: 'צירופים לינאריים והגשר למערכות משוואות (2.5)',
      subtitle: 'הרעיון הכי חשוב של אלגברה לינארית: וקטור כעמודה של מטריצה.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 2.5.1 — צירוף לינארי',
          content: String.raw`
            יהיו $\mathbf{a}_1,\dots,\mathbf{a}_k \in \mathbb{F}^n$. סכום מהצורה
            $$s_1\mathbf{a}_1 + s_2\mathbf{a}_2 + \dots + s_k\mathbf{a}_k \qquad (s_1,\dots,s_k \in F)$$
            נקרא <strong>צירוף לינארי</strong> של $\mathbf{a}_1,\dots,\mathbf{a}_k$ עם המקדמים $s_1,\dots,s_k$.
          `,
          visual: {
            title: 'המחשה — כלל המקבילית: 2a₁ + a₂',
            svg: `<svg viewBox="0 0 320 120" width="320" height="120">
              <defs>
                <marker id="ch2-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch2-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker>
                <marker id="ch2-pu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--thm-border)"/></marker>
              </defs>
              <line x1="20" y1="98" x2="300" y2="98" class="cv-axis"/>
              <line x1="40" y1="108" x2="40" y2="10" class="cv-axis"/>
              <!-- a1 and 2a1 -->
              <line x1="40" y1="98" x2="210" y2="98" class="cv-primary" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#ch2-p)"/>
              <line x1="40" y1="98" x2="124" y2="98" class="cv-primary" stroke-width="3" marker-end="url(#ch2-p)"/>
              <text x="82" y="114" text-anchor="middle" class="cv-text-primary">a₁</text>
              <text x="172" y="114" text-anchor="middle" class="cv-text-primary">2a₁</text>
              <!-- a2 -->
              <line x1="40" y1="98" x2="88" y2="28" class="cv-green" stroke-width="2.5" marker-end="url(#ch2-g)"/>
              <text x="46" y="56" class="cv-text-green">a₂</text>
              <!-- dashed parallelogram -->
              <line x1="210" y1="98" x2="258" y2="28" class="cv-green cv-dashed" stroke-width="1.5"/>
              <line x1="88" y1="28" x2="258" y2="28" class="cv-primary cv-dashed" stroke-width="1.5"/>
              <!-- result 2a1 + a2 -->
              <line x1="40" y1="98" x2="255" y2="30" class="cv-purple" stroke-width="2.8" marker-end="url(#ch2-pu)"/>
              <text x="262" y="25" class="cv-text-purple">2a₁ + a₂</text>
            </svg>`,
            caption: String.raw`מתיחה בסקלר ($2\mathbf{a}_1$) + חיבור ראש-לזנב ($\mathbf{a}_2$) = הצירוף הלינארי $2\mathbf{a}_1 + \mathbf{a}_2$.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 2.5.3 — התרגום למערכת משוואות (קריטי!)',
          content: String.raw`
            יהיו $\mathbf{a}_1,\dots,\mathbf{a}_k, \mathbf{b} \in \mathbb{F}^n$ וקטורי עמודה. אזי:
            $$s_1\mathbf{a}_1 + \dots + s_k\mathbf{a}_k = \mathbf{b}$$
            אם ורק אם $(s_1,\dots,s_k)$ הוא פתרון של המערכת הלינארית שבה $\mathbf{a}_1,\dots,\mathbf{a}_k$ הן עמודות מטריצת המקדמים ו-$\mathbf{b}$ היא עמודת המקדמים החופשיים:
            $$\left(\begin{array}{ccc|c} \uparrow & & \uparrow & \uparrow \\ \mathbf{a}_1 & \cdots & \mathbf{a}_k & \mathbf{b} \\ \downarrow & & \downarrow & \downarrow \end{array}\right)$$
            <p style="margin:6px 0 0;font-size:0.9rem;">בפרט: <strong>$\mathbf{b}$ הוא צירוף לינארי של $\mathbf{a}_1,\dots,\mathbf{a}_k$ $\iff$ למערכת יש פתרון!</strong></p>
          `,
          visual: {
            title: 'המחשה — שני פנים לאותו דבר',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>שפה וקטורית</strong>$s_1\mathbf{a}_1 + s_2\mathbf{a}_2 = \mathbf{b}$</div>
                <div class="cv-arrow">⟺</div>
                <div class="cv-matrix-grid" style="grid-template-columns:auto auto auto;">
                  <span class="cv-cell cv-pivot">a₁</span><span class="cv-cell cv-pivot">a₂</span><span class="cv-cell cv-sep-col" style="background:var(--ex-bg);color:var(--ex-label);font-weight:700;">b</span>
                  <span class="cv-cell cv-muted">↓</span><span class="cv-cell cv-muted">↓</span><span class="cv-cell cv-sep-col cv-muted">↓</span>
                </div>
                <div class="cv-arrow">⟺</div>
                <div class="cv-card cv-ok"><strong>מערכת עקבית</strong>קיים פתרון $(s_1, s_2)$</div>
              </div>
            `,
            caption: String.raw`מציבים את הווקטורים <strong>כעמודות</strong> (לא כשורות!) ואת וקטור המטרה $\mathbf{b}$ מימין לקו.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 2.5.2 — סגירות פתרונות מערכת הומוגנית',
          content: String.raw`אם $\mathbf{a}_1,\dots,\mathbf{a}_k$ הם פתרונות של מערכת הומוגנית, אז <strong>כל צירוף לינארי</strong> שלהם הוא גם פתרון של אותה מערכת.`,
          visual: {
            title: 'המחשה — חיבור ומתיחה נשארים על הישר דרך הראשית',
            svg: `<svg viewBox="0 0 320 96" width="320" height="96">
              <defs><marker id="ch2-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker></defs>
              <line x1="20" y1="80" x2="300" y2="80" class="cv-axis"/>
              <line x1="70" y1="90" x2="70" y2="8" class="cv-axis"/>
              <line x1="30" y1="90" x2="290" y2="18" class="cv-purple cv-dashed" stroke-width="1.6"/>
              <circle cx="70" cy="80" r="3" fill="var(--text)"/>
              <circle cx="135" cy="61" r="4.5" fill="var(--primary)"/>
              <text x="135" y="51" text-anchor="middle" class="cv-text-primary">a₁</text>
              <circle cx="200" cy="43" r="4.5" fill="var(--ex-border)"/>
              <text x="200" y="33" text-anchor="middle" class="cv-text-green">a₂</text>
              <circle cx="265" cy="25" r="5" fill="var(--thm-border)"/>
              <text x="265" y="15" text-anchor="middle" class="cv-text-purple">s₁a₁ + s₂a₂</text>
            </svg>`,
            caption: String.raw`אוסף הפתרונות של מערכת הומוגנית ״סגור״: כל צירוף לינארי של פתרונות נשאר פתרון.`
          }
        },
        {
          type: 'widget',
          name: 'span-2d'
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — צירופים לינאריים',
          items: [
            {
              id: 'ch02-qc6',
              prompt: String.raw`לפי משפט 2.5.3, $\mathbf{b}$ הוא צירוף לינארי של $\mathbf{a}_1,\dots,\mathbf{a}_k$ אם ורק אם:`,
              options: [String.raw`המערכת $[\mathbf{a}_1\cdots\mathbf{a}_k \mid \mathbf{b}]$ בעלת פתרון יחיד`, String.raw`המערכת $[\mathbf{a}_1\cdots\mathbf{a}_k \mid \mathbf{b}]$ עקבית (קיים פתרון)`, String.raw`$\mathbf{a}_1,\dots,\mathbf{a}_k$ בת״ל`, String.raw`$k \ge n$`],
              correct: 1,
              explanation: String.raw`מספיק שקיים <em>לפחות</em> פתרון אחד $(s_1,\dots,s_k)$ — הוא בדיוק מקדמי הצירוף!`
            },
            {
              id: 'ch02-qc-open1',
              kind: 'open',
              prompt: String.raw`הביעו את הווקטור $(5, 1)$ כצירוף לינארי של $(1, 1)$ ו-$(2, -1)$.`,
              hint: String.raw`פתרו $s(1,1) + t(2,-1) = (5,1)$.`,
              solution: String.raw`$s+2t=5$ ו-$s-t=1$. חיסור: $3t=4 \implies t=\frac{4}{3}$, $s=1+\frac{4}{3}=\frac{7}{3}$. בדיקה: $\frac{7}{3}(1,1)+\frac{4}{3}(2,-1) = (\frac{15}{3}, \frac{3}{3}) = (5,1)$. ✓`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: LINEAR INDEPENDENCE =================
    {
      tag: 'פרק 2 · שקף 4 מתוך 7',
      title: 'תלות ואי-תלות לינארית (2.6)',
      subtitle: 'איך לבדוק בת״ל/ת״ל בהוכחות ובחישובים — ומה המשמעות המיידית שלה.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 2.6.1, 2.6.1׳, 2.6.2 — בלתי תלויה לינארית / תלויה לינארית',
          content: String.raw`
            <p>קבוצת (או סדרת) וקטורים $\{\mathbf{a}_1,\dots,\mathbf{a}_k\} \subseteq \mathbb{F}^n$ נקראת:</p>
            <ul>
              <li><strong>בלתי תלויה לינארית (בת״ל)</strong> אם מהשוויון $s_1\mathbf{a}_1 + \dots + s_k\mathbf{a}_k = \mathbf{0}$ נובע <strong>בהכרח</strong> ש-$s_1 = s_2 = \dots = s_k = 0$. (כלומר: ל-$\mathbf{0}$ יש רק הצגה טריוויאלית.)</li>
              <li><strong>תלויה לינארית (ת״ל)</strong> אם <strong>קיימים</strong> סקלרים $s_1,\dots,s_k \in F$ <strong>לא כולם אפס</strong> כך ש-$s_1\mathbf{a}_1 + \dots + s_k\mathbf{a}_k = \mathbf{0}$.</li>
            </ul>
            <p style="font-size:0.86rem;margin:0;"><strong>שים לב להבדל בין קבוצה לסדרה:</strong> בקבוצה אין חשיבות לסדר ואין איברים כפולים; בסדרה $(\mathbf{v}, \mathbf{v})$ יש כפילות ולכן היא תמיד ת״ל ($1\cdot\mathbf{v} + (-1)\cdot\mathbf{v} = \mathbf{0}$).</p>
          `,
          visual: {
            title: 'המחשה — בלתי תלויים (בת״ל) מול תלויים (ת״ל) במישור',
            svg: `<svg viewBox="0 0 360 110" width="360" height="110">
              <defs>
                <marker id="ch2-li1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker>
                <marker id="ch2-ld1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger-border)"/></marker>
              </defs>
              <!-- LI -->
              <rect x="10" y="6" width="160" height="98" rx="10" class="cv-box"/>
              <circle cx="48" cy="76" r="3" fill="var(--text)"/>
              <line x1="48" y1="76" x2="142" y2="70" class="cv-green" stroke-width="2.5" marker-end="url(#ch2-li1)"/>
              <line x1="48" y1="76" x2="88" y2="24" class="cv-green" stroke-width="2.5" marker-end="url(#ch2-li1)"/>
              <text x="140" y="62" class="cv-text-green">v₁</text>
              <text x="96" y="30" class="cv-text-green">v₂</text>
              <text x="90" y="96" text-anchor="middle" class="cv-text-green">✓ בת״ל (כיוונים שונים)</text>
              <!-- LD -->
              <rect x="190" y="6" width="160" height="98" rx="10" class="cv-box"/>
              <line x1="210" y1="78" x2="335" y2="22" class="cv-red cv-dashed" stroke-width="1.2"/>
              <circle cx="222" cy="73" r="3" fill="var(--text)"/>
              <line x1="222" y1="73" x2="322" y2="28" class="cv-red" stroke-width="2" marker-end="url(#ch2-ld1)"/>
              <line x1="222" y1="73" x2="274" y2="50" class="cv-red" stroke-width="3" marker-end="url(#ch2-ld1)"/>
              <text x="274" y="42" class="cv-text-red">v₁</text>
              <text x="310" y="24" class="cv-text-red">v₂=2v₁</text>
              <text x="270" y="96" text-anchor="middle" class="cv-text-red">✗ ת״ל (על אותו ישר)</text>
            </svg>`,
            caption: String.raw`בת״ל = אף וקטור אינו ״מיותר״. ת״ל = לפחות אחד נמצא על הקו/מישור של האחרים.`
          }
        },
        {
          type: 'thm',
          label: 'ארגז המשפטים של 2.6 — כל הכלים להוכחות!',
          content: String.raw`
            <ul>
              <li><strong>משפט 2.6.3:</strong> עבור $k \ge 2$, קבוצת $k$ וקטורים ת״ל $\iff$ לפחות אחד מהם הוא צירוף לינארי של האחרים.</li>
              <li><strong>טענה 2.6.4:</strong> (א) אם קבוצה מכילה תת-קבוצה ת״ל — אז היא ת״ל (בפרט, אם $\mathbf{0}$ בקבוצה $\implies$ ת״ל!). (ב) כל תת-קבוצה של קבוצה בת״ל היא בת״ל.</li>
              <li><strong>טענה 2.6.5 (הבדיקה הטכנית):</strong> שימו את הווקטורים <strong>כעמודות</strong> במטריצה $A$. הם בת״ל $\iff$ למערכת ההומוגנית $Ax=0$ יש <strong>רק פתרון טריוויאלי</strong> (כל המשתנים קשורים / אין משתנה חופשי)!</li>
              <li><strong>משפט 2.6.6 & מסקנה 2.6.7:</strong> ב-$\mathbb{F}^n$, אם $k > n$ אז $k$ וקטורים <strong>תמיד ת״ל</strong>! (לכן קבוצה בת״ל ב-$\mathbb{F}^n$ מכילה לכל היותר $n$ וקטורים.)</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — קיצורי דרך מיידיים לתלות לינארית',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-no"><strong>$\mathbf{0} \in S$?</strong>תמיד ת״ל! ($1\cdot\mathbf{0}=\mathbf{0}$)</div>
                <div class="cv-card cv-no"><strong>ב-$\mathbb{F}^n$: $k > n$?</strong>תמיד ת״ל! (יותר עמודות משורות)</div>
                <div class="cv-card cv-ok"><strong>כל עמודה עם פותח?</strong>בת״ל! ($Ax=0$ טריוויאלי בלבד)</div>
              </div>
            `,
            caption: String.raw`לפני שמדרגים, תמיד בדקו: האם $\mathbf{0}$ בקבוצה? האם יש יותר מ-$n$ וקטורים ב-$\mathbb{F}^n$?`
          }
        },
        {
          type: 'tip',
          label: 'כלל זהב בכתיבת הוכחות בת״ל (ממ״ן 11!)',
          content: String.raw`
            כשמבקשים להוכיח שקבוצה $\{\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3\}$ (המוגדרת בעזרת קבוצה בת״ל $U=\{\mathbf{u}_1,\dots,\mathbf{u}_4\}$) היא בת״ל, <strong>הפתיחה הסטנדרטית שתמיד עובדת</strong> היא:
            <br><em>״נניח כי $\lambda_1\mathbf{v}_1 + \lambda_2\mathbf{v}_2 + \lambda_3\mathbf{v}_3 = \mathbf{0}$. נציב את ביטויי ה-$\mathbf{v}_i$, נפתח סוגריים ונכנס מקדמים של כל $\mathbf{u}_j$. מאחר ש-$U$ בת״ל, כל מקדם של $\mathbf{u}_j$ מתאפס — וכך נקבל מערכת הומוגנית בנעלמים $\lambda_1,\lambda_2,\lambda_3$.״</em>
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — תלות ואי-תלות',
          items: [
            {
              id: 'ch02-qc1',
              prompt: String.raw`האם קבוצה של $5$ וקטורים שונים ב-$\mathbb{R}^4$ יכולה להיות בלתי תלויה לינארית?`,
              options: [String.raw`כן, תמיד`, String.raw`כן, אם אין בה את וקטור האפס`, String.raw`לא — תמיד תלויה לינארית`, String.raw`רק אם הם אורתוגונליים`],
              correct: 2,
              explanation: String.raw`לפי משפט 2.6.6, ב-$\mathbb{F}^n$ כל קבוצה של יותר מ-$n$ וקטורים ($5 > 4$) היא תמיד תלויה לינארית!`
            },
            {
              id: 'ch02-qc2',
              prompt: String.raw`אם הקבוצה $\{\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3\}$ בת״ל, מה נכון לגבי $\{\mathbf{v}_1,\mathbf{v}_3\}$?`,
              options: [String.raw`חייבת להיות בת״ל`, String.raw`חייבת להיות ת״ל`, String.raw`יכולה להיות ת״ל או בת״ל`, String.raw`פורשת את $\mathbb{R}^3$`],
              correct: 0,
              explanation: String.raw`לפי טענה 2.6.4(ב), כל תת-קבוצה של קבוצה בת״ל היא בהכרח בת״ל.`
            },
            {
              id: 'ch02-qc-open4',
              kind: 'open',
              prompt: String.raw`בדקו ישירות לפי הגדרה 2.6.1 האם הקבוצה $\{(1,2),\; (3,6)\}$ ב-$\mathbb{R}^2$ היא בת״ל או ת״ל.`,
              hint: String.raw`חפשו סקלרים $s_1, s_2$ לא כולם אפס כך ש-$s_1(1,2) + s_2(3,6) = (0,0)$.`,
              solution: String.raw`<strong>ת״ל!</strong> למשל עבור $s_1 = -3,\; s_2 = 1$ (לא כולם $0$): $(-3)(1,2) + 1(3,6) = (0,0)$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: SPAN & BASIS =================
    {
      tag: 'פרק 2 · שקף 5 מתוך 7',
      title: 'פרישה ובסיסים ל-Fn (2.7)',
      subtitle: 'השילוב המנצח: בת״ל + פורשת = בסיס (ואז הכל נהיה יחיד ופשוט!).',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 2.7.1 & 2.7.6 — קבוצה פורשת, בסיס ובסיס סדור',
          content: String.raw`
            <ul>
              <li>קבוצה $A \subseteq \mathbb{F}^n$ <strong>פורשת את $\mathbb{F}^n$</strong> אם כל וקטור $\mathbf{b} \in \mathbb{F}^n$ ניתן להצגה כצירוף לינארי של איברי $A$.</li>
              <li>קבוצת וקטורים ב-$\mathbb{F}^n$ נקראת <strong>בסיס ל-$\mathbb{F}^n$</strong> אם היא: (א) <strong>בלתי תלויה לינארית</strong>, ו-(ב) <strong>פורשת את $\mathbb{F}^n$</strong>.</li>
              <li><strong>בסיס סדור</strong> הוא סדרת וקטורים $(\mathbf{a}_1,\dots,\mathbf{a}_n)$ שאיבריה מהווים בסיס (לסדר יש חשיבות — בפרקים 8 ו-10 נצטרך קואורדינטות!).</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — בסיס הוא האיזון המושלם',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>בת״ל (בלי עודף)</strong>לכל היותר $n$ וקטורים</div>
                <div class="cv-arrow">+</div>
                <div class="cv-card cv-purple-c"><strong>פורשת (בלי חסר)</strong>לפחות $n$ וקטורים</div>
                <div class="cv-arrow">=</div>
                <div class="cv-card cv-ok"><strong>בסיס!</strong>בדיוק $n$ · הצגה יחידה</div>
              </div>
            `,
            caption: String.raw`מעט מדי וקטורים $\implies$ לא פורש; יותר מדי $\implies$ תלויים; בדיוק במידה הנכונה $\implies$ בסיס.`
          }
        },
        {
          type: 'thm',
          label: 'משפטי הזהב של בסיסים ב-Fn (2.7.3, 2.7.7–2.7.11)',
          content: String.raw`
            <div class="math-table-wrap">
              <table class="math-table">
                <thead>
                  <tr><th>מספר</th><th>מה הוא אומר?</th><th>שימוש במבחן</th></tr>
                </thead>
                <tbody>
                  <tr><td>2.7.3–2.7.4</td><td>אם $k < n$, הקבוצה <strong>אינה פורשת</strong> את $\mathbb{F}^n$. (כלומר קבוצה פורשת מכילה $\ge n$ וקטורים.)</td><td>שלילת פרישה / הוכחת $m \ge n$.</td></tr>
                  <tr><td>2.7.7</td><td>בכל בסיס של $\mathbb{F}^n$ יש <strong>בדיוק $n$</strong> וקטורים שונים.</td><td>קיצור דרך בספירת וקטורים.</td></tr>
                  <tr><td>2.7.8 / 2.7.11</td><td>לקבוצה בת <strong>בדיוק $n$ וקטורים</strong> ב-$\mathbb{F}^n$: <strong>בת״ל $\iff$ פורשת $\iff$ בסיס!</strong></td><td>מספיק לבדוק רק תכונה אחת!</td></tr>
                  <tr><td>2.7.9</td><td>אם $(\mathbf{a}_1,\dots,\mathbf{a}_n)$ בסיס סדור ל-$\mathbb{F}^n$, אז <strong>לכל $\mathbf{b}\in\mathbb{F}^n$ יש הצגה יחידה</strong> כצירוף לינארי של הבסיס.</td><td>סופר שימושי בהוכחות שלילה!</td></tr>
                  <tr><td>2.7.10</td><td>אם ל-$Ax=0$ ($A$ מסדר $n\times n$) יש רק פתרון טריוויאלי, אז לכל $\mathbf{b}\in\mathbb{F}^n$ יש ל-$Ax=\mathbf{b}$ פתרון יחיד.</td><td>מקשר בין בת״ל לקיום+יחידות.</td></tr>
                </tbody>
              </table>
            </div>
          `,
          visual: {
            title: 'המחשה — סרגל הגדלים של קבוצת k וקטורים ב-Fⁿ',
            svg: `<svg viewBox="0 0 380 76" width="380" height="76">
              <rect x="12" y="16" width="110" height="36" rx="8" class="cv-box-amber"/>
              <text x="67" y="32" text-anchor="middle" class="cv-text-amber">k &lt; n</text>
              <text x="67" y="46" text-anchor="middle" class="cv-muted">לא פורשת!</text>
              <rect x="135" y="12" width="110" height="44" rx="8" class="cv-box-green"/>
              <text x="190" y="30" text-anchor="middle" class="cv-text-green">k = n</text>
              <text x="190" y="46" text-anchor="middle" class="cv-muted">בת״ל ⇔ פורשת ⇔ בסיס</text>
              <rect x="258" y="16" width="110" height="36" rx="8" class="cv-box-red"/>
              <text x="313" y="32" text-anchor="middle" class="cv-text-red">k &gt; n</text>
              <text x="313" y="46" text-anchor="middle" class="cv-muted">תמיד ת״ל!</text>
              <text x="190" y="70" text-anchor="middle" class="cv-muted">מספר הווקטורים בקבוצה (k) ביחס לגודל המרחב (n)</text>
            </svg>`,
            caption: String.raw`רק ב-<strong>$k = n$</strong> בדיקה אחת (בת״ל או פורשת) מבטיחה אוטומטית שזה בסיס.`
          }
        },
        {
          type: 'example',
          label: 'המשולש הגדול של $n$ וקטורים ב-$\mathbb{F}^n$ (סיכום חזותי)',
          content: String.raw`
            <p>אם יש לך <strong>בדיוק $n$ וקטורים</strong> $\mathbf{a}_1,\dots,\mathbf{a}_n \in \mathbb{F}^n$ ו-$A$ היא המטריצה שעמודותיה הם הווקטורים, <strong>כל הטענות הבאות שקולות</strong>:</p>
            <ol>
              <li>$\{\mathbf{a}_1,\dots,\mathbf{a}_n\}$ היא בסיס של $\mathbb{F}^n$.</li>
              <li>$\{\mathbf{a}_1,\dots,\mathbf{a}_n\}$ בלתי תלויה לינארית (בת״ל).</li>
              <li>$\{\mathbf{a}_1,\dots,\mathbf{a}_n\}$ פורשת את $\mathbb{F}^n$.</li>
              <li>ל-$Ax = \mathbf{0}$ יש רק פתרון טריוויאלי.</li>
              <li>$A$ שקולת שורה למטריצת היחידה $I_n$ (יש $n$ איברים פותחים).</li>
              <li>לכל $\mathbf{b}\in\mathbb{F}^n$, למשוואה $Ax = \mathbf{b}$ יש פתרון יחיד.</li>
            </ol>
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — פרישה ובסיסים',
          items: [
            {
              id: 'ch02-qc3',
              prompt: String.raw`כדי לבדוק האם קבוצה של $3$ וקטורים ב-$\mathbb{R}^3$ היא בסיס, מספיק לבדוק:`,
              options: [String.raw`רק שהם שונים זה מזה`, String.raw`רק שהם בת״ל (או רק שהם פורשים)`, String.raw`רק שהם לא מכילים את $\mathbf{0}$`, String.raw`חייבים לבדוק בנפרד גם בת״ל וגם פרישה`],
              correct: 1,
              explanation: String.raw`לפי משפט 2.7.8 / 2.7.11, לקבוצה של בדיוק $n$ וקטורים ב-$\mathbb{F}^n$: בת״ל $\iff$ פורשת $\iff$ בסיס.`
            },
            {
              id: 'ch02-qc4',
              prompt: String.raw`האם $2$ וקטורים ב-$\mathbb{R}^3$ יכולים לפרוש את כל $\mathbb{R}^3$?`,
              options: [String.raw`כן, אם הם בת״ל`, String.raw`לא, לעולם לא`, String.raw`כן, אם אחד מהם $\mathbf{e}_1$`, String.raw`תלוי בערכים`],
              correct: 1,
              explanation: String.raw`לפי משפט 2.7.3, כל קבוצה המכילה פחות מ-$n$ וקטורים ($2 < 3$) אינה פורשת את $\mathbb{F}^n$.`
            },
            {
              id: 'ch02-qc-open2',
              kind: 'open',
              prompt: String.raw`בדקו האם הקבוצה $\{(1,0,1),\; (0,1,1),\; (1,1,2)\}$ היא בסיס של $\mathbb{R}^3$. נמקו במשפט אחד!`,
              hint: String.raw`בדקו אם אחד הווקטורים הוא סכום שני האחרים.`,
              solution: String.raw`<strong>לא!</strong> מתקיים $(1,0,1) + (0,1,1) = (1,1,2)$, לכן הקבוצה תלויה לינארית (משפט 2.6.3) ואינה בסיס.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 2 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 2 מהספר',
      subtitle: 'כרטיסיות בחינה עצמית על כל ההגדרות והמשפטים המרכזיים בפרק 2.',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '2.3.1–2.3.3', title: 'הצגה פרמטרית של ישר', body: String.raw`ישר דרך הראשית: $\mathbb{R}\mathbf{a}$. ישר כללי: $\mathbb{R}\mathbf{a}+\mathbf{b}$ ($\mathbf{a}\neq 0$). דרך $\mathbf{c}\neq\mathbf{d}$: $\mathbb{R}(\mathbf{c}-\mathbf{d})+\mathbf{d}$.` },
            { kind: 'def', ref: '2.3.5–2.3.7', title: 'הצגה פרמטרית של מישור', body: String.raw`$\mathbb{R}\mathbf{a}+\mathbb{R}\mathbf{b}+\mathbf{c}$ כאשר $\mathbf{a},\mathbf{b}$ אינם על ישר אחד. דרך 3 נקודות לא קוויות: $\mathbb{R}(\mathbf{a}-\mathbf{c})+\mathbb{R}(\mathbf{b}-\mathbf{c})+\mathbf{c}$.` },
            { kind: 'thm', ref: '2.3.9, 2.3.11', title: 'אוספי פתרונות ב-R2 וב-R3', body: String.raw`ב-$\mathbb{R}^2$: ריק / נקודה / ישר / מישור. ב-$\mathbb{R}^3$: ריק / נקודה / ישר / מישור / $\mathbb{R}^3$.` },
            { kind: 'def', ref: '2.5.1', title: 'צירוף לינארי', body: String.raw`סכום $s_1\mathbf{a}_1+\dots+s_k\mathbf{a}_k$ של וקטורים ב-$\mathbb{F}^n$ עם מקדמים $s_i\in F$.` },
            { kind: 'thm', ref: '2.5.2', title: 'צירוף לינארי של פתרונות הומוגניים', body: String.raw`אם $\mathbf{a}_1,\dots,\mathbf{a}_k$ פתרונות של מערכת הומוגנית, כל צירוף לינארי שלהם הוא פתרון שלה.` },
            { kind: 'thm', ref: '2.5.3', title: 'צירוף לינארי כמערכת משוואות', body: String.raw`$\mathbf{b}$ צירוף לינארי של $\mathbf{a}_1,\dots,\mathbf{a}_k$ $\iff$ למערכת $[\mathbf{a}_1\cdots\mathbf{a}_k\mid\mathbf{b}]$ יש פתרון.` },
            { kind: 'def', ref: '2.6.1–2.6.2', title: 'בת״ל / ת״ל (קבוצה או סדרה)', body: String.raw`<strong>בת״ל:</strong> $\sum s_i\mathbf{a}_i = \mathbf{0} \implies$ כל $s_i=0$. <strong>ת״ל:</strong> קיימים $s_i$ לא כולם 0 כך ש-$\sum s_i\mathbf{a}_i = \mathbf{0}$.` },
            { kind: 'thm', ref: '2.6.3', title: 'אפיון תלות לינארית', body: String.raw`עבור $k\ge 2$, קבוצת $k$ וקטורים ת״ל $\iff$ לפחות אחד מהם הוא צירוף לינארי של האחרים.` },
            { kind: 'thm', ref: '2.6.4', title: 'תתי-קבוצות ותלות', body: String.raw`קבוצה המכילה תת-קבוצה ת״ל היא ת״ל; כל תת-קבוצה של קבוצה בת״ל היא בת״ל.` },
            { kind: 'thm', ref: '2.6.5', title: 'בדיקת בת״ל בדירוג', body: String.raw`$\mathbf{a}_1,\dots,\mathbf{a}_k$ בת״ל $\iff$ למערכת ההומוגנית שעמודותיה $\mathbf{a}_i$ יש רק פתרון טריוויאלי.` },
            { kind: 'thm', ref: '2.6.6–2.6.7', title: 'יותר מ-n וקטורים ב-Fn', body: String.raw`אם $k > n$ אז $k$ וקטורים ב-$\mathbb{F}^n$ ת״ל. לכן בקבוצה בת״ל מתקיים $k \le n$.` },
            { kind: 'def', ref: '2.7.1', title: 'קבוצה פורשת', body: String.raw`קבוצה/סדרה הפורשת את $\mathbb{F}^n$: כל וקטור ב-$\mathbb{F}^n$ ניתן להצגה כצירוף לינארי של איבריה.` },
            { kind: 'cor', ref: '2.7.2', title: 'למה — עקביות לכל b תחת דירוג', body: String.raw`אם $[A\mid\mathbf{b}]$ עקבית לכל $\mathbf{b}$, אז גם אחרי צעד דירוג $[A'\mid\mathbf{b}']$ עקבית לכל $\mathbf{b}'$.` },
            { kind: 'thm', ref: '2.7.3–2.7.4', title: 'פחות מ-n וקטורים לא פורשים', body: String.raw`אם $k<n$, הסדרה אינה פורשת את $\mathbb{F}^n$. לכן קבוצה פורשת מכילה לפחות $n$ וקטורים.` },
            { kind: 'def', ref: '2.7.6', title: 'בסיס ובסיס סדור', body: String.raw`קבוצה שהיא גם בת״ל וגם פורשת את $\mathbb{F}^n$. בסיס סדור = סדרה שאיבריה מהווים בסיס.` },
            { kind: 'thm', ref: '2.7.7', title: 'גודל כל בסיס של Fn', body: String.raw`בכל בסיס של $\mathbb{F}^n$ יש בדיוק $n$ וקטורים שונים.` },
            { kind: 'thm', ref: '2.7.8 & 2.7.11', title: 'קבוצה של n וקטורים ב-Fn', body: String.raw`עבור $n$ וקטורים ב-$\mathbb{F}^n$: פורשת $\iff$ בת״ל $\iff$ בסיס.` },
            { kind: 'thm', ref: '2.7.9', title: 'יחידות הצגה בבסיס', body: String.raw`אם $(\mathbf{a}_1,\dots,\mathbf{a}_n)$ בסיס סדור, לכל $\mathbf{b}\in\mathbb{F}^n$ יש סקלרים יחידים $s_1,\dots,s_n$ כך ש-$\mathbf{b}=\sum s_i\mathbf{a}_i$.` },
            { kind: 'thm', ref: '2.7.10', title: 'מערכת n×n עם פתרון טריוויאלי בלבד', body: String.raw`אם ל-$Ax=0$ רק פתרון טריוויאלי, אז לכל $\mathbf{b}$ ל-$Ax=\mathbf{b}$ פתרון יחיד.` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES =================
    {
      tag: 'פרק 2 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 2 (ממ״ן 11 + מבחן 2025א)',
      subtitle: 'מרמה בסיסית ועד הוכחות בסגנון ממ״ן ומבחן אמיתי.',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch02-ex1',
              level: 1,
              source: 'בסיס · סעיפים 2.6–2.7',
              question: String.raw`קבעו עבור כל קבוצה ב-$\mathbb{R}^3$ האם היא <strong>בסיס</strong>, <strong>בת״ל לא פורשת</strong>, <strong>פורשת עם תלות</strong>, או <strong>לא בת״ל ולא פורשת</strong>:
              <ol>
                <li>$A = \{(1,0,0),\; (0,1,0)\}$</li>
                <li>$B = \{(1,1,0),\; (0,1,1),\; (1,0,1)\}$</li>
                <li>$C = \{(1,0,0),\; (0,1,0),\; (0,0,1),\; (1,1,1)\}$</li>
                <li>$D = \{(1,2,3),\; (2,4,6),\; (0,1,0)\}$</li>
              </ol>`,
              hint: String.raw`ספרו קודם כמה וקטורים יש בכל קבוצה (משפטים 2.6.6 ו-2.7.3!), ואז בדקו רק היכן שיש בדיוק 3 וקטורים.`,
              solution: String.raw`
                <ol>
                  <li><strong>$A$:</strong> רק 2 וקטורים ($2 < 3$) $\implies$ לא פורשת (2.7.3). הם לא כפולות זה של זה $\implies$ <strong>בת״ל לא פורשת</strong>.</li>
                  <li><strong>$B$:</strong> בדיוק 3 וקטורים ב-$\mathbb{R}^3$! נבדוק את המטריצה $\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$. בדירוג נקבל 3 איברים פותחים (למשל $R_2\leftarrow R_2-R_1$, $R_3\leftarrow R_3-R_2$ מניב שורה שלישית $(0,0,2)$). לכן בת״ל, ולפי 2.7.8 $\implies$ <strong>בסיס</strong>!</li>
                  <li><strong>$C$:</strong> 4 וקטורים ($4 > 3$) $\implies$ ת״ל (2.6.6). מכילה את הבסיס הסטנדרטי $\implies$ <strong>פורשת עם תלות</strong>.</li>
                  <li><strong>$D$:</strong> הווקטור השני הוא פעמיים הראשון $\implies$ ת״ל (2.6.3). לכן 3 וקטורים ת״ל לא פורשים (2.7.8) $\implies$ <strong>לא בת״ל ולא פורשת</strong>.</li>
                </ol>
              `
            },
            {
              id: 'ch02-ex2',
              level: 2,
              source: 'טכני · סעיף 2.5',
              question: String.raw`מצאו את כל הערכים של $k\in\mathbb{R}$ עבורם הווקטור $\mathbf{b} = (1, 2, k)$ הוא צירוף לינארי של $\mathbf{a}_1 = (1, 0, 1)$ ו-$\mathbf{a}_2 = (1, 1, 2)$.`,
              hint: String.raw`השתמשו במשפט 2.5.3: הציבו את הווקטורים כעמודות במטריצה מורחבת $[\mathbf{a}_1, \mathbf{a}_2 \mid \mathbf{b}]$ ובדקו מתי המערכת עקבית!`,
              solution: String.raw`
                $$\left(\begin{array}{cc|c}1&1&1\\0&1&2\\1&2&k\end{array}\right) \xrightarrow{R_3\leftarrow R_3-R_1} \left(\begin{array}{cc|c}1&1&1\\0&1&2\\0&1&k-1\end{array}\right) \xrightarrow{R_3\leftarrow R_3-R_2} \left(\begin{array}{cc|c}1&1&1\\0&1&2\\0&0&k-3\end{array}\right)$$
                <p>לפי משפט 1.12.1 (בוחן העקביות), המערכת עקבית אם ורק אם אין שורת סתירה, כלומר $k - 3 = 0 \implies \mathbf{k = 3}$.</p>
                <p>בדיקה: $(-1)\mathbf{a}_1 + 2\mathbf{a}_2 = (-1+2,\; 0+2,\; -1+4) = (1,2,3)$. ✓</p>
              `
            },
            {
              id: 'ch02-ex3',
              level: 3,
              source: 'ממ״ן 11 · 2024ב ש׳ 4',
              question: String.raw`תהי $U = \{\mathbf{u}_1,\mathbf{u}_2,\mathbf{u}_3,\mathbf{u}_4\}$ קבוצה בת״ל של וקטורים ב-$\mathbb{R}^5$. נגדיר:
              $$\mathbf{v}_1 = 2\mathbf{u}_2 + \alpha\mathbf{u}_4,\quad \mathbf{v}_2 = \mathbf{u}_3 + \alpha\mathbf{u}_4,\quad \mathbf{v}_3 = \alpha\mathbf{u}_1 + \alpha\mathbf{u}_2 + \alpha\mathbf{u}_4$$
              א. מצאו את כל ערכי $\alpha\in\mathbb{R}$ שעבורם $A = \{\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3\}$ ת״ל.<br>
              ב. עבור כל $\alpha$ שמצאתם, בדקו האם $\mathbf{v}_2$ הוא צירוף לינארי של $\mathbf{v}_1$ ו-$\mathbf{v}_3$.<br>
              ג. האם ניתן לצרף אחד מה-$\mathbf{v}_i$ לקבוצה $U$ כדי לקבל בסיס ל-$\mathbb{R}^5$?`,
              hint: String.raw`רשמו $\lambda_1\mathbf{v}_1 + \lambda_2\mathbf{v}_2 + \lambda_3\mathbf{v}_3 = \mathbf{0}$, כנסו מקדמים של $\mathbf{u}_1,\mathbf{u}_2,\mathbf{u}_3,\mathbf{u}_4$, והשתמשו בכך ש-$U$ בת״ל!`,
              solution: String.raw`
                <p><strong>א.</strong> נניח $\lambda_1\mathbf{v}_1 + \lambda_2\mathbf{v}_2 + \lambda_3\mathbf{v}_3 = \mathbf{0}$. נציב ונכנס לפי $\mathbf{u}_j$:
                $$(\alpha\lambda_3)\mathbf{u}_1 + (2\lambda_1 + \alpha\lambda_3)\mathbf{u}_2 + (\lambda_2)\mathbf{u}_3 + (\alpha\lambda_1 + \alpha\lambda_2 + \alpha\lambda_3)\mathbf{u}_4 = \mathbf{0}$$
                מכיוון ש-$U$ בת״ל, כל ארבעת המקדמים מתאפסים:</p>
                $$\begin{cases} \alpha\lambda_3 = 0 \\ 2\lambda_1 + \alpha\lambda_3 = 0 \\ \lambda_2 = 0 \\ \alpha(\lambda_1 + \lambda_2 + \lambda_3) = 0 \end{cases}$$
                <p>מ-(1) ו-(2): $2\lambda_1 = 0 \implies \lambda_1 = 0$. מ-(3): $\lambda_2 = 0$. המערכת שקולה ל-$\lambda_1 = \lambda_2 = 0,\; \alpha\lambda_3 = 0$.</p>
                <ul>
                  <li>אם $\alpha \neq 0$: $\lambda_3 = 0 \implies$ רק פתרון טריוויאלי $\implies A$ בת״ל.</li>
                  <li>אם $\alpha = 0$: $\lambda_3$ חופשי $\implies$ קיים פתרון לא טריוויאלי (למשל $\lambda_1=\lambda_2=0, \lambda_3=1$) $\implies$ <strong>$A$ ת״ל רק עבור $\alpha = 0$</strong>.</li>
                </ul>
                <p><strong>ב.</strong> עבור $\alpha = 0$: $\mathbf{v}_1 = 2\mathbf{u}_2,\; \mathbf{v}_2 = \mathbf{u}_3,\; \mathbf{v}_3 = \mathbf{0}$. אם $\mathbf{u}_3 = s(2\mathbf{u}_2) + t\mathbf{0}$ אז $(2s)\mathbf{u}_2 - \mathbf{u}_3 = \mathbf{0}$, בסתירה לכך ש-$U$ (ומכאן $\{\mathbf{u}_2,\mathbf{u}_3\}$) בת״ל. לכן <strong>לא ניתן</strong>!</p>
                <p><strong>ג.</strong> <strong>לא ניתן</strong>: כל $\mathbf{v}_i$ הוא צירוף לינארי של וקטורי $U$, ולכן לכל $i$ הקבוצה $U \cup \{\mathbf{v}_i\}$ ת״ל (לפי משפט 2.6.3) ואינה יכולה להיות בסיס ל-$\mathbb{R}^5$.</p>
              `
            },
            {
              id: 'ch02-ex4',
              level: 3,
              source: 'ממ״ן 11 · 2024ב ש׳ 5',
              question: String.raw`יהיו $\mathbf{a}_1,\dots,\mathbf{a}_m, \mathbf{b} \in \mathbb{R}^n$. הוכיחו:<br>
              א. אם $m \ge n$ ולמשוואה $x_1\mathbf{a}_1 + \dots + x_m\mathbf{a}_m = \mathbf{b}$ יש <strong>פתרון יחיד</strong>, אז $\{\mathbf{a}_1,\dots,\mathbf{a}_m\}$ בסיס ל-$\mathbb{R}^n$.<br>
              ב. אם $m \le n$ ולכל $\mathbf{c}\in\mathbb{R}^n$ יש פתרון למשוואה $x_1\mathbf{a}_1 + \dots + x_m\mathbf{a}_m = \mathbf{c}$, אז $\{\mathbf{a}_1,\dots,\mathbf{a}_m\}$ בסיס ל-$\mathbb{R}^n$.`,
              hint: String.raw`בסעיף א׳: הוכיחו שהקבוצה בת״ל (ע״י חיבור פתרון לא טריוויאלי להומוגנית עם הפתרון היחיד של האי-הומוגנית), ואז השוו $m \le n$ עם $m \ge n$. בסעיף ב׳: השתמשו במשפט 2.7.3!`,
              solution: String.raw`
                <p><strong>א.</strong> נניח $(c_1,\dots,c_m)$ הוא הפתרון היחיד של $\sum x_i\mathbf{a}_i = \mathbf{b}$. נוכיח שהווקטורים בת״ל:<br>
                נניח $\sum \lambda_i\mathbf{a}_i = \mathbf{0}$. נחבר את שני השוויונות ונקבל:
                $$\sum_{i=1}^m (c_i + \lambda_i)\mathbf{a}_i = \mathbf{b}$$
                מיחידות הפתרון נובע $c_i + \lambda_i = c_i$ לכל $i$, ולכן $\lambda_i = 0$ לכל $i$. מכאן $\{\mathbf{a}_1,\dots,\mathbf{a}_m\}$ <strong>בת״ל</strong> (ובפרט הווקטורים שונים זה מזה!).<br>
                לפי מסקנה 2.6.7, $m \le n$. יחד עם הנתון $m \ge n$ מקבלים $m = n$. לפי משפט 2.7.8 (קבוצה בת $n$ וקטורים בת״ל ב-$\mathbb{R}^n$), היא בסיס ל-$\mathbb{R}^n$. ✓</p>
                <p><strong>ב.</strong> הנתון אומר בדיוק שכל $\mathbf{c}\in\mathbb{R}^n$ הוא צירוף לינארי של $\{\mathbf{a}_1,\dots,\mathbf{a}_m\}$, כלומר הקבוצה <strong>פורשת את $\mathbb{R}^n$</strong>.<br>
                לפי משפט 2.7.3 (מסקנה 2.7.4), כל קבוצה פורשת ב-$\mathbb{R}^n$ מקיימת $m \ge n$. יחד עם הנתון $m \le n$ מקבלים $m = n$. לפי משפט 2.7.8, קבוצה פורשת של $n$ וקטורים ב-$\mathbb{R}^n$ היא בסיס ל-$\mathbb{R}^n$. ✓</p>
              `
            },
            {
              id: 'ch02-ex5',
              level: 3,
              source: 'ממ״ן 11 · 2025א ש׳ 5',
              question: String.raw`יהיו $\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3 \in \mathbb{R}^3$, $\mathbf{u}_1,\mathbf{u}_2,\mathbf{u}_3 \in \mathbb{R}^2$, $\mathbf{u}_0\in\mathbb{R}^2$, $\mathbf{v}_0\in\mathbb{R}^3$.<br>
              נתון שקיים פתרון למשוואה $x_1\mathbf{u}_1 + x_2\mathbf{u}_2 + x_3\mathbf{u}_3 = \mathbf{u}_0$, וכל פתרון שלה הוא גם פתרון של המשוואה $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{v}_0$.<br>
              הוכיחו שהקבוצה $\{\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3\}$ <strong>אינה בסיס</strong> של $\mathbb{R}^3$.`,
              hint: String.raw`השתמשו במשפט 2.6.6 על $\mathbf{u}_1,\mathbf{u}_2,\mathbf{u}_3 \in \mathbb{R}^2$ (3 וקטורים ב-$\mathbb{R}^2$!), בנו פתרון <strong>שני</strong> למשוואת ה-$\mathbf{u}_i$, וסתרו את משפט 2.7.9 (יחידות הצגה בבסיס)!`,
              solution: String.raw`
                <p>מהנתון, קיים פתרון $(\lambda_1,\lambda_2,\lambda_3)$ למשוואה $\sum \lambda_i\mathbf{u}_i = \mathbf{u}_0$ (1).</p>
                <p>בנוסף, $\mathbf{u}_1,\mathbf{u}_2,\mathbf{u}_3$ הם <strong>3 וקטורים ב-$\mathbb{R}^2$</strong> ($3 > 2$), ולכן לפי משפט 2.6.6 הסדרה ת״ל: קיימים סקלרים $\alpha_1,\alpha_2,\alpha_3\in\mathbb{R}$ <strong>לא כולם 0</strong> כך ש-$\sum \alpha_i\mathbf{u}_i = \mathbf{0}$ (2).</p>
                <p>נחבר (1) ו-(2) ונקבל:
                $$(\lambda_1+\alpha_1)\mathbf{u}_1 + (\lambda_2+\alpha_2)\mathbf{u}_2 + (\lambda_3+\alpha_3)\mathbf{u}_3 = \mathbf{u}_0$$
                לכן גם $(\lambda_1,\lambda_2,\lambda_3)$ וגם $(\lambda_1+\alpha_1,\lambda_2+\alpha_2,\lambda_3+\alpha_3)$ הם פתרונות <strong>שונים</strong> של המשוואה הראשונה (כי לפחות $\alpha_i$ אחד שונה מ-0).</p>
                <p>לפי הנתון, שניהם פותרים גם את $\sum x_i\mathbf{v}_i = \mathbf{v}_0$! כלומר ל-$\mathbf{v}_0$ יש <strong>שתי הצגות שונות</strong> כצירוף לינארי של $\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3$. בסתירה למשפט 2.7.9 (יחידות ההצגה בבסיס), ולכן $\{\mathbf{v}_1,\mathbf{v}_2,\mathbf{v}_3\}$ אינה בסיס של $\mathbb{R}^3$. ✓</p>
              `
            },
            {
              id: 'ch02-ex6',
              level: 4,
              source: 'מבחן אמיתי · 2025א מועד 81 ש׳ 4א',
              question: String.raw`יהיו $\mathbf{v}_1,\dots,\mathbf{v}_k, \mathbf{u}, \mathbf{w}$ וקטורים במרחב $\mathbb{R}^n$ (במבחן מנוסח למרחב לינארי כללי $V$), כך שהקבוצה $\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$ <strong>פורשת</strong> את המרחב.<br>
              נתבונן בשתי המשוואות:
              $$(1)\;\; x_1\mathbf{v}_1 + \dots + x_k\mathbf{v}_k = \mathbf{u}$$
              $$(2)\;\; x_1\mathbf{v}_1 + \dots + x_{k-1}\mathbf{v}_{k-1} = \mathbf{w}$$
              נתון שלמשוואה (1) יש <strong>אינסוף פתרונות</strong> ולמשוואה (2) <strong>אין פתרון</strong>. הוכיחו שהקבוצה $\{\mathbf{v}_1,\dots,\mathbf{v}_{k-1}\}$ <strong>תלויה לינארית</strong>.`,
              hint: String.raw`קחו שני פתרונות שונים של (1) וחסרו אותם כדי לקבל צירוף לא טריוויאלי של $\mathbf{v}_1,\dots,\mathbf{v}_k$ שנותן $\mathbf{0}$: $\sum_{i=1}^k \lambda_i\mathbf{v}_i = \mathbf{0}$. הראו שאם $\lambda_k \neq 0$ אז ניתן להביע את $\mathbf{v}_k$ בעזרת $\mathbf{v}_1,\dots,\mathbf{v}_{k-1}$, ואז הקבוצה הקטנה פורשת את כל המרחב — בסתירה לכך של-(2) אין פתרון!`,
              solution: String.raw`
                <p>מכיוון שלמשוואה (1) יש אינסוף פתרונות, יש לה בפרט שני פתרונות שונים $(a_1,\dots,a_k)$ ו-$(b_1,\dots,b_k)$:</p>
                $$\sum_{i=1}^k a_i\mathbf{v}_i = \mathbf{u}, \qquad \sum_{i=1}^k b_i\mathbf{v}_i = \mathbf{u}$$
                <p>נחסר את המשוואות ונסמן $\lambda_i = a_i - b_i$. נקבל:
                $$\lambda_1\mathbf{v}_1 + \dots + \lambda_{k-1}\mathbf{v}_{k-1} + \lambda_k\mathbf{v}_k = \mathbf{0}$$
                כאשר $\lambda_1,\dots,\lambda_k$ <strong>אינם כולם אפס</strong>.</p>
                <p><strong>טענה: בהכרח $\lambda_k = 0$.</strong><br>
                נניח בשלילה ש-$\lambda_k \neq 0$. אז ניתן לבודד את $\mathbf{v}_k$:
                $$\mathbf{v}_k = -\frac{\lambda_1}{\lambda_k}\mathbf{v}_1 - \dots - \frac{\lambda_{k-1}}{\lambda_k}\mathbf{v}_{k-1}$$
                מאחר ש-$\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$ פורשת את המרחב, ניתן לכתוב את $\mathbf{w}$ כצירוף לינארי $\mathbf{w} = \sum_{i=1}^k c_i\mathbf{v}_i$. נציב את הביטוי ל-$\mathbf{v}_k$ שקיבלנו למעלה, ונקבל הצגה של $\mathbf{w}$ כצירוף לינארי של $\mathbf{v}_1,\dots,\mathbf{v}_{k-1}$ בלבד! כלומר, למשוואה (2) יש פתרון — <strong>סתירה!</strong></p>
                <p>לכן בהכרח $\lambda_k = 0$, וקיבלנו $\lambda_1\mathbf{v}_1 + \dots + \lambda_{k-1}\mathbf{v}_{k-1} = \mathbf{0}$ כאשר $\lambda_1,\dots,\lambda_{k-1}$ לא כולם אפס (כי גם קודם לא כולם היו 0 ו-$\lambda_k=0$). מכאן $\{\mathbf{v}_1,\dots,\mathbf{v}_{k-1}\}$ <strong>תלויה לינארית</strong>. ✓</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
