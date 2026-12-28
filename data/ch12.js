window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch12 = {
  id: 'ch12',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 12 · שקף 1 מתוך 7',
      title: 'המכפלה הסקלרית — מבוא וסרטונים (12.1–12.5)',
      subtitle: 'אורך, זווית, אורתוגונליות, משלים אורתוגונלי $U^\perp$, היטלים ותהליך גרם-שמידט!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>עד עכשיו ידענו לדבר על קווים ומישורים, אבל לא על <strong>אורך</strong> או <strong>זווית ישרה ($90^\circ$)</strong>. פרק 12 מוסיף ל-$\mathbb{R}^n$ את <strong>המכפלה הסקלרית</strong> — ומביא לנו כלים יפהפיים: המשלים האורתוגונלי $U^\perp$, נוסחת ההיטל, ו<strong>תהליך גרם-שמידט</strong> שמופיע בכל ממ״ן 15!</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>12.1 · מכפלה סקלרית ונורמה</strong>
                <span>$a\cdot b = \sum a_i b_i$, $\|a\| = \sqrt{a\cdot a}$, קושי-שוורץ $|a\cdot b|\le \|a\|\|b\|$.</span>
              </div>
              <div class="roadmap-step">
                <strong>12.2–12.3 · אורתוגונליות ו-$U^\perp$</strong>
                <span>$\mathbb{R}^n = U \oplus U^\perp$, $(U^\perp)^\perp = U$, $P(A) = (W_R)^\perp$!</span>
              </div>
              <div class="roadmap-step">
                <strong>12.4 · בסיס אורתונורמלי והיטל</strong>
                <span>קבוצה אורתוגונלית תמיד בת״ל! נוסחת ההיטל על $U$.</span>
              </div>
              <div class="roadmap-step">
                <strong>12.5 · תהליך גרם-שמידט</strong>
                <span>הפיכת כל בסיס לבסיס אורתוגונלי (ומנורמל = אורתונורמלי).</span>
              </div>
            </div>
          `
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 12',
          intro: 'אינטואיציה עמוקה למכפלה סקלרית והיטלים (3Blue1Brown) + מדריך נקי לגרם-שמידט.',
          items: [
            {
              id: 'LyGKycYT2v0',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Dot products and duality (Chapter 9)',
              note: 'אינטואיציה מושלמת לקשר שבין מכפלה סקלרית להיטל אורתוגונלי.'
            },
            {
              id: 'zHbfZWZJTGc',
              lang: 'en',
              channel: 'Professor Dave Explains',
              title: 'The Gram-Schmidt Process',
              note: 'הסבר ברור, קצר וממוקד של שלבי תהליך גרם-שמידט עם דוגמה!'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: DOT PRODUCT, NORM & CAUCHY-SCHWARZ =================
    {
      tag: 'פרק 12 · שקף 2 מתוך 7',
      title: 'מכפלה סקלרית, נורמה וקושי-שוורץ (12.1)',
      subtitle: 'תכונות החיוביות, אי-שוויון קושי-שוורץ ואורך של וקטור.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 12.1.1 & 12.1.3 & משפט 12.1.2',
          content: String.raw`
            <p>לכל $a=(a_1,\dots,a_n),\; b=(b_1,\dots,b_n) \in \mathbb{R}^n$:
            $$a \cdot b = \sum_{i=1}^n a_i b_i = a^t b, \qquad \|a\| = \sqrt{a\cdot a} = \sqrt{\sum_{i=1}^n a_i^2}$$</p>
            <p style="margin:6px 0 0;"><strong>4 התכונות:</strong> סימטריות ($a\cdot b = b\cdot a$), לינאריות ברכיב ראשון, לינאריות ברכיב שני, ו<strong>חיוביות</strong>: $a\cdot a \ge 0$, וגם $a\cdot a = 0 \iff \mathbf{a = 0}$!</p>
          `,
          visual: {
            title: 'המחשה — נורמה ‖a‖ היא אורך החץ (משפט פיתגורס)',
            svg: `<svg viewBox="0 0 320 100" width="320" height="100">
              <line x1="36" y1="80" x2="260" y2="80" class="cv-axis"/>
              <line x1="60" y1="88" x2="60" y2="12" class="cv-axis"/>
              <!-- right triangle -->
              <polygon points="60,80 210,80 210,24" class="cv-primary-fill" opacity="0.45"/>
              <line x1="60" y1="80" x2="210" y2="24" class="cv-primary" stroke-width="2.5"/>
              <circle cx="210" cy="24" r="4" fill="var(--primary)"/>
              <rect x="200" y="70" width="10" height="10" class="cv-line" fill="none"/>
              <text x="135" y="94" text-anchor="middle" class="cv-muted">a₁</text>
              <text x="218" y="55" class="cv-muted">a₂</text>
              <text x="122" y="42" text-anchor="middle" class="cv-text-primary">‖a‖ = √(a₁² + a₂²)</text>
            </svg>`,
            caption: String.raw`חיוביות: רק ל-$\mathbf{0}$ יש אורך $0$; לכל וקטור אחר $\|a\| > 0$.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 12.1.4 — אי-שוויון קושי-שוורץ',
          content: String.raw`
            לכל $a,b \in \mathbb{R}^n$:
            $$|a \cdot b| \le \|a\|\,\|b\|$$
            (שוויון מתקיים $\iff$ $a$ ו-$b$ תלויים לינארית!)
          `,
          visual: {
            title: 'המחשה — הקשר לזווית θ: |a·b| = ‖a‖‖b‖|cos θ|',
            svg: `<svg viewBox="0 0 340 94" width="340" height="94">
              <defs>
                <marker id="ch12-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch12-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--thm-border)"/></marker>
              </defs>
              <circle cx="52" cy="72" r="3" fill="var(--text)"/>
              <line x1="52" y1="72" x2="212" y2="72" class="cv-primary" stroke-width="2.4" marker-end="url(#ch12-a)"/>
              <line x1="52" y1="72" x2="152" y2="20" class="cv-purple" stroke-width="2.4" marker-end="url(#ch12-b)"/>
              <path d="M 92 72 A 40 40 0 0 0 84 55" class="cv-green" stroke-width="1.8" fill="none"/>
              <text x="98" y="64" class="cv-text-green">θ</text>
              <text x="218" y="76" class="cv-text-primary">b</text>
              <text x="158" y="22" class="cv-text-purple">a</text>
              <rect x="234" y="16" width="98" height="50" rx="8" class="cv-box"/>
              <text x="283" y="36" text-anchor="middle" class="cv-text-bold">|cos θ| ≤ 1</text>
              <text x="283" y="54" text-anchor="middle" class="cv-muted">שוויון: θ=0°, 180°</text>
            </svg>`,
            caption: String.raw`מכיוון ש-$|\cos\theta| \le 1$, המכפלה הסקלרית לעולם לא עוברת את מכפלת האורכים.`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — מכפלה סקלרית ונורמה',
          items: [
            {
              id: 'ch12-qc1',
              prompt: String.raw`אם $\|a\| = 3$ ו-$\|b\| = 4$ ו-$a \cdot b = 0$, מהו $\|a + b\|$?`,
              options: [String.raw`$7$`, String.raw`$5$`, String.raw`$12$`, String.raw`$25$`],
              correct: 1,
              explanation: String.raw`משפט פיתגורס: $\|a+b\|^2 = \|a\|^2 + 2(a\cdot b) + \|b\|^2 = 9 + 0 + 16 = 25 \implies \|a+b\| = 5$!`
            },
            {
              id: 'ch12-qc2',
              prompt: String.raw`עבור $v\in\mathbb{R}^n$, מהו הערך המרבי האפשרי של $v\cdot u$ כש-$\|v\|=2$ ו-$\|u\|=5$?`,
              options: [String.raw`$7$`, String.raw`$10$`, String.raw`$25$`, String.raw`אינסוף`],
              correct: 1,
              explanation: String.raw`מאי-שוויון קושי-שוורץ: $|v\cdot u| \le \|v\|\|u\| = 2\cdot 5 = 10$!`
            },
            {
              id: 'ch12-qc-open3',
              kind: 'open',
              prompt: String.raw`עבור $a = (1, 2, -2)$ ו-$b = (2, 1, 2)$ ב-$\mathbb{R}^3$, חשבו את $a\cdot b$, $\|a\|$, $\|b\|$, ואמתו את אי-שוויון קושי-שוורץ $|a\cdot b| \le \|a\|\|b\|$.`,
              hint: String.raw`חשבו סכום מכפלות רכיב-רכיב ואת שורש סכום הריבועים של כל וקטור.`,
              solution: String.raw`$a\cdot b = 2 + 2 - 4 = \mathbf{0}$. $\|a\| = \sqrt{1+4+4} = \mathbf{3}$, $\|b\| = \sqrt{4+1+4} = \mathbf{3}$. ואכן $|0| = 0 \le 3\cdot 3 = 9$! ✓ (והם אף אורתוגונליים.)`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: ORTHOGONALITY & U PERP =================
    {
      tag: 'פרק 12 · שקף 3 מתוך 7',
      title: 'אורתוגונליות והמשלים האורתוגונלי $U^\perp$ (12.2–12.3)',
      subtitle: 'הפירוק $\mathbb{R}^n = U \oplus U^\perp$ והקשר הישיר למערכת ההומוגנית $Ax = 0$!',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 12.2.1–12.2.4 & טענה 12.2.3',
          content: String.raw`
            <ul>
              <li>$a \perp b$ ($a$ אורתוגונלי ל-$b$) אם $a\cdot b = 0$.</li>
              <li><strong>המשלים האורתוגונלי:</strong> $U^\perp = \{v\in\mathbb{R}^n \mid v\cdot u = 0\;\forall u\in U\}$.</li>
              <li><strong>טענה 12.2.3 (קיצור דרך למציאת $U^\perp$!):</strong> אם $U = \operatorname{Sp}\{u_1,\dots,u_k\}$, אז $v\in U^\perp \iff v\cdot u_i = 0$ לכל $i=1,\dots,k$! (כלומר $U^\perp$ הוא בדיוק <strong>מרחב הפתרונות $P(A)$</strong> של המטריצה ששורותיה הם $u_1,\dots,u_k$ — טענה 12.3.1!)</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — וקטור מאונך למישור U (מערכת הומוגנית Ax = 0)',
            svg: `<svg viewBox="0 0 340 108" width="340" height="108">
              <defs><marker id="ch12-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--thm-border)"/></marker></defs>
              <!-- tilted plane U -->
              <polygon points="44,82 224,82 292,50 112,50" class="cv-primary-fill"/>
              <text x="86" y="74" class="cv-text-primary">U (מישור)</text>
              <!-- orthogonal line U perp -->
              <line x1="170" y1="66" x2="170" y2="14" class="cv-purple" stroke-width="2.6" marker-end="url(#ch12-n)"/>
              <line x1="170" y1="82" x2="170" y2="100" class="cv-purple cv-dashed" stroke-width="1.8"/>
              <rect x="170" y="54" width="12" height="12" class="cv-green" stroke-width="1.5" fill="none"/>
              <text x="180" y="24" class="cv-text-purple">U⊥ (90° לכולם ב-U)</text>
            </svg>`,
            caption: String.raw`מספיק ש-$v$ יאונך ל<strong>בסיס</strong> של $U$ — אז הוא מאונך אוטומטית לכל וקטור ב-$U$!`
          }
        },
        {
          type: 'thm',
          label: '⭐ משפט 12.3.2 — הפירוק האורתוגונלי',
          content: String.raw`
            לכל תת-מרחב $U \subseteq \mathbb{R}^n$:
            <ol>
              <li><strong>$\mathbb{R}^n = U \oplus U^\perp$</strong> — ובפרט <strong>$\dim U^\perp = n - \dim U$</strong>!</li>
              <li><strong>$(U^\perp)^\perp = U$</strong>!</li>
            </ol>
          `,
          visual: {
            title: 'המחשה — חלוקת המרחב לשני תת-מרחבים מאונכים',
            html: String.raw`
              <div class="cv-bar-wrap">
                <div class="cv-bar-seg" style="width:55%;background:var(--primary-soft);color:var(--primary);border-right:1px solid var(--border-strong);">U (dim k)</div>
                <div class="cv-bar-seg" style="width:45%;background:var(--thm-bg);color:var(--thm-label);">U⊥ (dim n − k)</div>
              </div>
            `,
            caption: String.raw`כל וקטור ב-$\mathbb{R}^n$ מתפרק <strong>באופן יחיד</strong> לסכום של חלק בתוך $U$ וחלק ב-$U^\perp$ (ב-90° אליו).`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — המשלים האורתוגונלי',
          items: [
            {
              id: 'ch12-qc3',
              prompt: String.raw`אם $U \subseteq \mathbb{R}^5$ עם $\dim U = 2$, מהו $\dim U^\perp$?`,
              options: [String.raw`$2$`, String.raw`$3$`, String.raw`$5$`, String.raw`$7$`],
              correct: 1,
              explanation: String.raw`ממשפט 12.3.2: $\dim U^\perp = 5 - 2 = 3$.`
            },
            {
              id: 'ch12-qc4',
              prompt: String.raw`אם $W_R$ הוא מרחב השורות של מטריצה $A\in M_{m\times n}(\mathbb{R})$, מהו $(W_R)^\perp$?`,
              options: [String.raw`מרחב העמודות $W_C$`, String.raw`מרחב הפתרונות $P(A)$ של $Ax = 0$`, String.raw`$\{0\}$`],
              correct: 1,
              explanation: String.raw`$Ax = 0$ אומר בדיוק ש-$x$ אורתוגונלי לכל שורה של $A$, כלומר $x \in (W_R)^\perp$ (טענה 12.3.1)!`
            },
            {
              id: 'ch12-qc-open1',
              kind: 'open',
              prompt: String.raw`מצאו בסיס ל-$U^\perp$ ב-$\mathbb{R}^3$ עבור $U = \operatorname{Sp}\{(1,-1,2)\}$.`,
              hint: String.raw`פתרו את המשוואה היחידה $x - y + 2z = 0$!`,
              solution: String.raw`$x = y - 2z \implies (y-2z, y, z) = y(1,1,0) + z(-2,0,1)$. בסיס: $\{(1,1,0),\; (-2,0,1)\}$ ($\dim U^\perp = 3-1 = 2$ ✓).`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: ORTHONORMAL BASES & PROJECTIONS =================
    {
      tag: 'פרק 12 · שקף 4 מתוך 7',
      title: 'בסיסים אורתונורמליים והיטלים (12.4)',
      subtitle: 'בסיס אורתונורמלי חוסך את כל פתרון המערכת למציאת קואורדינטות!',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 12.4.2, משפט 12.4.4 & מסקנה 12.4.6',
          content: String.raw`
            <ul>
              <li><strong>קבוצה אורתוגונלית</strong> = לא מכילה את $0$ וכל זוג וקטורים בה אורתוגונלי ($u_i\cdot u_j = 0$). <strong>אורתונורמלית</strong> = אורתוגונלית וגם $\|u_i\| = 1$ לכל $i$.</li>
              <li><strong>משפט 12.4.2:</strong> כל קבוצה אורתוגונלית היא <strong>בלתי תלויה לינארית</strong>!</li>
              <li><strong>משפט 12.4.4 (קואורדינטות בקליק!):</strong> אם $(u_1,\dots,u_n)$ בסיס אורתונורמלי של $\mathbb{R}^n$, אז לכל $a\in\mathbb{R}^n$:
              $$a = \sum_{i=1}^n (a\cdot u_i)\,u_i$$</li>
              <li><strong>מסקנה 12.4.6 (ההיטל האורתוגונלי על $U$):</strong> אם $(u_1,\dots,u_k)$ בסיס <em>אורתוגונלי</em> של $U$, ההיטל של $a\in\mathbb{R}^n$ על $U$ הוא:
              $$P_U(a) = \sum_{i=1}^k \frac{a\cdot u_i}{\|u_i\|^2}\,u_i$$</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — ההיטל האורתוגונלי P_U(a) (הצל של a על U)',
            svg: `<svg viewBox="0 0 340 108" width="340" height="108">
              <defs>
                <marker id="ch12-p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch12-p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker>
              </defs>
              <!-- subspace U -->
              <line x1="28" y1="84" x2="312" y2="84" class="cv-line" stroke-width="2"/>
              <text x="308" y="99" text-anchor="end" class="cv-muted">U</text>
              <!-- vector a -->
              <line x1="60" y1="84" x2="210" y2="20" class="cv-primary" stroke-width="2.4" marker-end="url(#ch12-p1)"/>
              <text x="122" y="42" class="cv-text-primary">a</text>
              <!-- projection -->
              <line x1="60" y1="84" x2="207" y2="84" class="cv-green" stroke-width="3.2" marker-end="url(#ch12-p2)"/>
              <text x="135" y="100" text-anchor="middle" class="cv-text-green">P_U(a) ∈ U</text>
              <!-- residual orthogonal -->
              <line x1="210" y1="20" x2="210" y2="84" class="cv-purple cv-dashed" stroke-width="2"/>
              <rect x="198" y="72" width="12" height="12" class="cv-purple" stroke-width="1.4" fill="none"/>
              <text x="218" y="54" class="cv-text-purple">a − P_U(a) ∈ U⊥</text>
            </svg>`,
            caption: String.raw`מורידים אנך מ-$a$ אל $U$: הרגל של האנך היא ההיטל $P_U(a)$, והאנך עצמו הוא הרכיב ב-$U^\perp$.`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — בסיס אורתוגונלי והיטל',
          items: [
            {
              id: 'ch12-qc5',
              prompt: String.raw`אם $U$ תת-מרחב ו-$a = w_1 + w_2$ הפירוק היחיד עם $w_1\in U$ ו-$w_2\in U^\perp$, מהו $w_1$?`,
              options: [String.raw`ההיטל $P_U(a)$`, String.raw`הווקטור $a - P_U(a)$`, String.raw`אפס`],
              correct: 0,
              explanation: String.raw`$w_1 = P_U(a) \in U$ ו-$w_2 = a - P_U(a) = P_{U^\perp}(a) \in U^\perp$!`
            },
            {
              id: 'ch12-qc6',
              prompt: String.raw`האם קבוצה המכילה את $\mathbf{0}$ יכולה להיות אורתוגונלית לפי הגדרת האו״פ (12.4.1)?`,
              options: [String.raw`כן, כי $0\cdot v = 0$`, String.raw`לא — הגדרה 12.4.1 אוסרת במפורש להכיל את $0$!`],
              correct: 1,
              explanation: String.raw`לפי הגדרה 12.4.1 תנאי 1, קבוצה אורתוגונלית <em>אינה</em> מכילה את $0$ — וזה מה שמבטיח שהיא תמיד בת״ל (12.4.2)!`
            },
            {
              id: 'ch12-qc-open2',
              kind: 'open',
              prompt: String.raw`חשבו את ההיטל האורתוגונלי של $a = (3, 1)$ על התת-מרחב $U = \operatorname{Sp}\{(1, 1)\}$.`,
              hint: String.raw`השתמשו במסקנה 12.4.6: $P_U(a) = \dfrac{a\cdot u}{\|u\|^2}\,u$.`,
              solution: String.raw`$a\cdot u = 3(1)+1(1) = 4$, $\|u\|^2 = 1^2+1^2 = 2$. לכן $P_U(a) = \frac{4}{2}(1,1) = \mathbf{(2, 2)}$. (בדיקה: $a - P_U(a) = (1,-1) \perp (1,1)$! ✓)`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: GRAM-SCHMIDT + CALCULATOR =================
    {
      tag: 'פרק 12 · שקף 5 מתוך 7',
      title: 'תהליך גרם-שמידט (12.5) + מחשבון שלב-אחר-שלב',
      subtitle: 'הפוך כל בסיס של U לבסיס אורתוגונלי ואורתונורמלי בלי לטעות בסימנים!',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 12.5.2 — אלגוריתם גרם-שמידט',
          content: String.raw`
            בהינתן בסיס $(u_1,\dots,u_k)$ של $U\subseteq\mathbb{R}^n$, בונים בסיס אורתוגונלי $(u_1^*,\dots,u_k^*)$ של $U$:
            $$u_1^* = u_1, \qquad u_i^* = u_i - \sum_{p=1}^{i-1} \frac{u_i \cdot u_p^*}{\|u_p^*\|^2}\,u_p^* \qquad (i = 2,\dots,k)$$
            <p style="margin:6px 0 0;font-size:0.88rem;">לבסיס <strong>אורתונורמלי</strong>: מחלקים כל $u_i^*$ בנורמה שלו: $\hat{u}_i = \dfrac{u_i^*}{\|u_i^*\|}$. (טיפ לחישוב ידני: מותר לכפול $u_i^*$ בסקלר חיובי כדי להיפטר משברים לפני שממשיכים לשלב הבא!)</p>
          `,
          visual: {
            title: 'המחשה — גרם-שמידט בצעד אחד: מחסרים את הצל של u₂ על u₁',
            svg: `<svg viewBox="0 0 360 112" width="360" height="112">
              <defs>
                <marker id="ch12-gs1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch12-gs2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker>
              </defs>
              <circle cx="52" cy="88" r="3" fill="var(--text)"/>
              <line x1="52" y1="88" x2="296" y2="88" class="cv-primary" stroke-width="2.4" marker-end="url(#ch12-gs1)"/>
              <text x="292" y="104" text-anchor="end" class="cv-text-primary">u₁* = u₁</text>
              <!-- original u2 -->
              <line x1="52" y1="88" x2="188" y2="24" class="cv-line cv-dashed" stroke-width="2"/>
              <text x="116" y="46" class="cv-muted">u₂ (מקורי)</text>
              <!-- shadow projection -->
              <line x1="52" y1="88" x2="188" y2="88" class="cv-amber" stroke-width="4" opacity="0.7"/>
              <text x="120" y="104" text-anchor="middle" class="cv-text-amber">proj_{u₁*}(u₂)</text>
              <!-- vertical dashed subtraction -->
              <line x1="188" y1="24" x2="188" y2="88" class="cv-green cv-dashed" stroke-width="1.5"/>
              <!-- resulting u2* -->
              <line x1="52" y1="88" x2="52" y2="26" class="cv-green" stroke-width="2.8" marker-end="url(#ch12-gs2)"/>
              <text x="60" y="28" class="cv-text-green">u₂* = u₂ − proj (90°!)</text>
              <rect x="52" y="76" width="12" height="12" class="cv-green" stroke-width="1.4" fill="none"/>
            </svg>`,
            caption: String.raw`לוקחים את $u_2$ ומנקים ממנו את כל החלק שכבר נמצא בכיוון של $u_1^*$ — מה שנשאר הוא בדיוק ב-90°!`
          }
        },
        {
          type: 'widget',
          name: 'gram-schmidt'
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 12 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 12 (12.1–12.5)',
      subtitle: 'כרטיסיות בחינה עצמית על פרק 12 במלואו.',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '12.1.1, 12.1.3', title: 'מכפלה סקלרית ונורמה', body: String.raw`$a\cdot b = \sum a_i b_i$; $\|a\| = \sqrt{a\cdot a}$.` },
            { kind: 'thm', ref: '12.1.2', title: 'תכונות המכפלה הסקלרית', body: String.raw`סימטריות, לינאריות בכל רכיב, וחיוביות ($a\cdot a\ge 0$, ושווה $0\iff a=0$).` },
            { kind: 'thm', ref: '12.1.4', title: 'אי-שוויון קושי-שוורץ', body: String.raw`$|a\cdot b| \le \|a\|\,\|b\|$.` },
            { kind: 'def', ref: '12.2.1–12.2.4', title: 'אורתוגונליות ו-U⊥', body: String.raw`$a\perp b \iff a\cdot b=0$. $U^\perp = \{v\in\mathbb{R}^n \mid v\cdot u=0\;\forall u\in U\}$.` },
            { kind: 'thm', ref: '12.2.3, 12.3.1', title: 'חישוב U⊥ כמערכת משוואות', body: String.raw`$v\in U^\perp \iff$ אורתוגונלי לאיברי קבוצה פורשת של $U$. לכן $P(A) = (W_R)^\perp$.` },
            { kind: 'thm', ref: '12.3.2', title: 'הפירוק האורתוגונלי', body: String.raw`$\mathbb{R}^n = U\oplus U^\perp$, $\dim U^\perp = n - \dim U$, ו-$(U^\perp)^\perp = U$.` },
            { kind: 'def', ref: '12.4.1–12.4.3', title: 'קבוצה אורתוגונלית/אורתונורמלית', body: String.raw`ללא $0$, $u_i\cdot u_j=0$ ($i\neq j$). אורתונורמלית: גם $\|u_i\|=1$. תמיד בת״ל (12.4.2)!` },
            { kind: 'thm', ref: '12.4.4', title: 'פירוק לפי בסיס אורתונורמלי', body: String.raw`$a = \sum (a\cdot u_i)u_i$, ו-$a\cdot b = \sum (a\cdot u_i)(b\cdot u_i)$.` },
            { kind: 'cor', ref: '12.4.6', title: 'נוסחת ההיטל האורתוגונלי', body: String.raw`$P_U(a) = \sum \frac{a\cdot u_i}{\|u_i\|^2} u_i$ עבור בסיס אורתוגונלי $(u_1,\dots,u_k)$ של $U$.` },
            { kind: 'thm', ref: '12.5.1–12.5.2', title: 'תהליך גרם-שמידט', body: String.raw`בונה מכל בסיס של $U$ בסיס אורתוגונלי (ומנורמל) המשמר את $\operatorname{Sp}\{u_1,\dots,u_i\}$ בכל שלב.` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 12 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 12 (9 שאלות · ממ״ן 15 ומבחני 2025א)',
      subtitle: 'מנורמה וגרם-שמידט ועד מטריצות אורתוגונליות ושאלות המבחן האמיתיות!',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch12-ex1',
              level: 1,
              source: 'בסיס · סעיף 12.1–12.2',
              question: String.raw`מצאו בסיס ל-$U^\perp$ ב-$\mathbb{R}^3$ עבור $U = \operatorname{Sp}\{(1,2,-1),\; (2,1,0)\}$.`,
              hint: String.raw`פתרו את המערכת ההומוגנית ששורותיה הן שני הווקטורים!`,
              solution: String.raw`
                $$\begin{pmatrix}1&2&-1\\2&1&0\end{pmatrix} \xrightarrow{R_2\leftarrow R_2-2R_1} \begin{pmatrix}1&2&-1\\0&-3&2\end{pmatrix}$$
                <p>נסמן $z = 3t \implies y = 2t,\; x = 3t - 4t = -t$. לכן $U^\perp = \operatorname{Sp}\{(-1, 2, 3)\}$ ($\dim U^\perp = 3 - 2 = 1$ ✓).</p>
              `
            },
            {
              id: 'ch12-ex2',
              level: 2,
              source: 'טכני · סעיף 12.5',
              question: String.raw`הפעילו תהליך גרם-שמידט על $B = ((1,1,0),\; (1,0,1),\; (0,1,1))$ לקבלת בסיס אורתוגונלי של $\mathbb{R}^3$.`,
              hint: String.raw`אפשר לבדוק את עצמך במחשבון גרם-שמידט בשקף 5!`,
              solution: String.raw`
                <ul>
                  <li>$u_1^* = (1,1,0)$, $\|u_1^*\|^2 = 2$.</li>
                  <li>$u_2^* = (1,0,1) - \frac{1}{2}(1,1,0) = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)$ (מכפלה ב-2: $(1,-1,2)$), $\|u_2^*\|^2 = 6$.</li>
                  <li>$u_3^* = (0,1,1) - \frac{1}{2}(1,1,0) - \frac{1}{6}(1,-1,2) = \left(-\frac{2}{3}, \frac{2}{3}, \frac{2}{3}\right)$ (מכפלה ב-$\frac{3}{2}$: $(-1,1,1)$).</li>
                </ul>
                <p>בדיקה: $(1,1,0)\cdot(1,-1,2)=0$, $(1,1,0)\cdot(-1,1,1)=0$, $(1,-1,2)\cdot(-1,1,1)=0$! ✓</p>
              `
            },
            {
              id: 'ch12-ex3',
              level: 2,
              source: 'הוכחה קצרה · סעיף 12.2',
              question: String.raw`הוכיחו: לכל שני תת-מרחבים $U, W \subseteq \mathbb{R}^n$, מתקיים $(U + W)^\perp = U^\perp \cap W^\perp$.`,
              hint: String.raw`השתמשו בטענה 12.2.3: וקטור אורתוגונלי ל-$U+W \iff$ אורתוגונלי גם ל-$U$ וגם ל-$W$!`,
              solution: String.raw`
                <ul>
                  <li>$(\subseteq)$: אם $v\in(U+W)^\perp$, מאחר ש-$U\subseteq U+W$ ו-$W\subseteq U+W$, $v$ אורתוגונלי לכל איבר ב-$U$ ולכל איבר ב-$W$ $\implies v\in U^\perp \cap W^\perp$.</li>
                  <li>$(\supseteq)$: אם $v\in U^\perp \cap W^\perp$, אז לכל $u+w \in U+W$: $v\cdot(u+w) = v\cdot u + v\cdot w = 0 + 0 = 0 \implies v\in(U+W)^\perp$. ✓</li>
                </ul>
              `
            },
            {
              id: 'ch12-ex4',
              level: 3,
              source: 'ממ״ן 15 · 2025א ש׳ 4',
              question: String.raw`תהי $A\in M_n(\mathbb{R})$ מטריצה המקיימת $A^t A = I$ (מטריצה אורתוגונלית).<br>
              א. הוכיחו שקבוצת עמודות המטריצה $A$ היא קבוצה <strong>אורתונורמלית</strong>.<br>
              ב. הוכיחו שאם ל-$A$ יש ערך עצמי ממשי $\lambda\in\mathbb{R}$, אז בהכרח <strong>$\lambda = 1$ או $\lambda = -1$</strong>.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> הביטו על האיבר $(i, j)$ במכפלה $A^t A = I$: השורה ה-$i$ של $A^t$ היא העמודה ה-$i$ של $A$!`,
                String.raw`<strong>סעיף ב׳:</strong> עבור $Av = \lambda v$ ($v\neq 0$), חשבו $(Av)^t (Av)$ בשתי דרכים — פעם ע״י $\lambda v$ ופעם ע״י $v^t(A^t A)v = v^t v$.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> האיבר $(i,j)$ של $A^t A$ הוא מכפלת השורה ה-$i$ של $A^t$ (שהיא העמודה ה-$i$ של $A$!) בעמודה ה-$j$ של $A$. מ-$A^t A = I$:
                $$A_{[i]}^c \cdot A_{[j]}^c = \delta_{ij} = \begin{cases}1 & i=j\\0 & i\neq j\end{cases}$$
                לכן עמודות $A$ מהוות קבוצה אורתונורמלית! ✓</p>
                <p><strong>ב.</strong> יהי $v\neq 0$ המקיים $Av = \lambda v$. אז מצד אחד $(Av)^t(Av) = (\lambda v)^t(\lambda v) = \lambda^2 (v\cdot v)$, ומצד שני $(Av)^t(Av) = v^t(A^t A)v = v^t I v = v\cdot v$. נשווה: $(\lambda^2 - 1)\|v\|^2 = 0$. מאחר ש-$v\neq 0$, $\|v\|^2 > 0$, לכן $\lambda^2 = 1 \implies \mathbf{\lambda = \pm 1}$. ✓</p>
              `
            },
            {
              id: 'ch12-ex5',
              level: 3,
              source: 'ממ״ן 15 · 2025א ש׳ 5א-ב',
              question: String.raw`יהי $U = \{(2a+2b,\; -2a,\; a+5b,\; 4b) \mid a,b\in\mathbb{R}\} \subseteq \mathbb{R}^4$.<br>
              א. מצאו בסיס אורתונורמלי ל-$U$.<br>
              ב. מצאו בסיס אורתונורמלי ל-$U^\perp$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> חלצו מהצגה הפרמטרית בסיס ל-$U$: $\{(2,-2,1,0),\; (2,0,5,4)\}$, והפעילו עליו גרם-שמידט ונרמול.`,
                String.raw`<strong>סעיף ב׳:</strong> שימו את וקטורי הבסיס של $U$ כשורות של מטריצה ופתרו $Ax = 0$ למציאת בסיס ל-$U^\perp$, ואז הפעילו גרם-שמידט ונרמול.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> בסיס ל-$U$: $u_1 = (2,-2,1,0),\; u_2 = (2,0,5,4)$.<br>
                גרם-שמידט: $u_1^* = (2,-2,1,0)$ ($\|u_1^*\|=3$). $u_2^* = (2,0,5,4) - \frac{9}{9}(2,-2,1,0) = (0,2,4,4)$ ($\|u_2^*\|=6$).<br>
                ננרמל: <strong>$\left(\frac{2}{3},-\frac{2}{3},\frac{1}{3},0\right),\; \left(0,\frac{1}{3},\frac{2}{3},\frac{2}{3}\right)$</strong>. ✓</p>
                <p><strong>ב.</strong> נפתור $\begin{pmatrix}2&-2&1&0\\0&2&4&4\end{pmatrix}x = 0 \implies$ בסיס ל-$U^\perp$: $u_3=(2,2,0,-1),\; u_4=(5,4,-2,0)$.<br>
                גרם-שמידט: $u_3^* = (2,2,0,-1)$ ($\|u_3^*\|=3$), $u_4^* = (5,4,-2,0) - \frac{18}{9}(2,2,0,-1) = (1,0,-2,2)$ ($\|u_4^*\|=3$).<br>
                ננרמל: <strong>$\left(\frac{2}{3},\frac{2}{3},0,-\frac{1}{3}\right),\; \left(\frac{1}{3},0,-\frac{2}{3},\frac{2}{3}\right)$</strong>. ✓</p>
              `
            },
            {
              id: 'ch12-ex6',
              level: 3,
              source: 'ממ״ן 15 · 2025א ש׳ 5ג',
              question: String.raw`בהמשך לשאלה הקודמת, נתון שההיטל האורתוגונלי של $w = (1,1,m,n)$ על $U^\perp$ הוא $w_2 = \left(\frac{7}{9}, \frac{2}{3}, k, l\right)$. מצאו את $m, n, k, l$ ואת ההיטל $w_1$ של $w$ על $U$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> בגלל שהבסיס $(v_1,v_2,v_3,v_4)$ כבר אורתונורמלי, ההיטל על $U^\perp$ הוא סכום מיידי (משפט 12.4.4)!`,
                String.raw`<strong>נוסחה:</strong> חשבו $w_2 = (w\cdot v_3)v_3 + (w\cdot v_4)v_4$, ואז $w_1 = w - w_2$.`
              ],
              solution: String.raw`
                <p>כיוון ש-$w_2 \in U^\perp$, הוא אורתוגונלי ל-$u_1=(2,-2,1,0)$ ול-$u_2=(2,0,5,4)$:</p>
                <ul>
                  <li>$w_2 \cdot u_1 = \frac{14}{9} - \frac{12}{9} + k = 0 \implies \mathbf{k = -\frac{2}{9}}$!</li>
                  <li>$w_2 \cdot u_2 = \frac{14}{9} + 5\!\left(-\frac{2}{9}\right) + 4l = 0 \implies \frac{4}{9} + 4l = 0 \implies \mathbf{l = -\frac{1}{9}}$!</li>
                </ul>
                <p>וכיוון ש-$w_1 = w - w_2 = \left(\frac{2}{9}, \frac{1}{3}, m+\frac{2}{9}, n+\frac{1}{9}\right) \in U$, הוא אורתוגונלי ל-$u_3=(2,2,0,-1)$ ול-$u_4=(5,4,-2,0)$:</p>
                <ul>
                  <li>$w_1\cdot u_3 = \frac{4}{9} + \frac{6}{9} - \left(n+\frac{1}{9}\right) = 0 \implies \mathbf{n = 1}$!</li>
                  <li>$w_1\cdot u_4 = \frac{10}{9} + \frac{12}{9} - 2\!\left(m+\frac{2}{9}\right) = 0 \implies \mathbf{m = 1}$!</li>
                </ul>
                <p>לכן $w = (1,1,1,1)$ ו-$w_1 = \left(\frac{2}{9},\; \frac{1}{3},\; \frac{11}{9},\; \frac{10}{9}\right)$! (שיטה הרבה יותר מהירה מהנוסחה!)</p>
              `
            },
            {
              id: 'ch12-ex7',
              level: 3,
              source: 'מבחן אמיתי · 2025א מועד 81 ש׳ 5א',
              question: String.raw`יהיו $U, V$ תת-מרחבים של $\mathbb{R}^n$. נתון ש-$U^\perp \cap V^\perp \neq \{0\}$. הוכיחו כי <strong>$U + V \neq \mathbb{R}^n$</strong>.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> הניחו בשלילה כי $U + V = \mathbb{R}^n$, ושימו לב ש-$U^\perp \cap V^\perp \neq \{0\}$ נותן וקטור $w \neq 0$ שמאונך גם ל-$U$ וגם ל-$V$.`,
                String.raw`<strong>סתירה:</strong> כתבו $w = u + v$ ($u\in U, v\in V$) וחשבו $w\cdot w = w\cdot u + w\cdot v = 0 + 0 = 0 \implies w = 0$, סתירה!`
              ],
              solution: String.raw`
                <p>מהנתון קיים $w\neq 0$ השייך ל-$U^\perp \cap V^\perp$, כלומר $w\cdot u = 0$ לכל $u\in U$ ו-$w\cdot v = 0$ לכל $v\in V$.</p>
                <p>נניח בשלילה ש-$U + V = \mathbb{R}^n$. אז בפרט קיימים $u\in U,\; v\in V$ כך ש-$w = u + v$. נחשב:</p>
                $$w\cdot w = w\cdot(u + v) = w\cdot u + w\cdot v = 0 + 0 = 0$$
                <p>מתכונת החיוביות (משפט 12.1.2ד׳) נובע $w = 0$ — סתירה! לכן <strong>$U + V \neq \mathbb{R}^n$</strong>. ✓</p>
              `
            },
            {
              id: 'ch12-ex8',
              level: 4,
              source: 'מבחן אמיתי · 2025א מועד 84 ש׳ 5ב',
              question: String.raw`תהי $T:\mathbb{R}^n \to \mathbb{R}^n$ העתקה לינארית. הוכיחו שאם $\ker T = (\operatorname{Im} T)^\perp$, אז <strong>$\ker T = \ker(T^2)$</strong>.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> הוכיחו תחילה ש-$\ker T = (\operatorname{Im} T)^\perp$ (או הפוך), ולכן ממשפט 12.3.2 מתקיים $\operatorname{Im} T \cap \ker T = \{0\}$!`,
                String.raw`<strong>סגירה:</strong> כדי להוכיח $\ker(T^2) = \ker T$, קחו $v\in\ker(T^2)$ והביטו על $T(v)$: הוא נמצא <em>גם</em> ב-$\operatorname{Im} T$ וגם ב-$\ker T$ $\implies T(v) = 0$!`
              ],
              solution: String.raw`
                <p>ממשפט 12.3.2 והנתון $\ker T = (\operatorname{Im} T)^\perp$ נקבל $\operatorname{Im} T \oplus \ker T = \mathbb{R}^n$, ובפרט <strong>$\operatorname{Im} T \cap \ker T = \{0\}$</strong>.</p>
                <p>ברור ש-$\ker T \subseteq \ker(T^2)$. לכיוון השני, יהי $v\in\ker(T^2)$, כלומר $T(T(v)) = 0$.</p>
                <p>מצד אחד $T(v) \in \operatorname{Im} T$; מצד שני $T(T(v))=0 \implies T(v) \in \ker T$.<br>
                לכן $T(v) \in \operatorname{Im} T \cap \ker T = \{0\} \implies T(v) = 0 \implies v\in\ker T$!</p>
                <p>משתי ההכלות: <strong>$\ker T = \ker(T^2)$</strong>. ✓</p>
              `
            },
            {
              id: 'ch12-ex9',
              level: 4,
              source: 'שילוב · אורתוגונליות וע״ע',
              question: String.raw`תהי $A\in M_n(\mathbb{R})$ מטריצה <strong>סימטרית</strong> ($A^t = A$). הוכיחו שו״ע $u, v$ השייכים לשני ע״ע <strong>שונים</strong> $\lambda \neq \mu$ של $A$ הם <strong>אורתוגונליים</strong> ($u\cdot v = 0$)!`,
              hints: [
                String.raw`<strong>פתיחה:</strong> כתבו את המכפלה הסקלרית ככפל מטריצות: $(Au)\cdot v = (Au)^t v = u^t A^t v$.`,
                String.raw`<strong>הצעד המרכזי:</strong> השתמשו בסימטריות $A^t = A$ כדי להשוות $\lambda_1(u\cdot v) = \lambda_2(u\cdot v) \implies (\lambda_1 - \lambda_2)(u\cdot v) = 0$!`
              ],
              solution: String.raw`
                <p>נחשב את המספר $u^t A v$ בשתי דרכים (בעזרת $A^t = A$):</p>
                $$\lambda(u\cdot v) = (\lambda u)\cdot v = (Au)^t v = u^t A^t v = u^t (Av) = u^t (\mu v) = \mu(u\cdot v)$$
                <p>נעביר אגף: $(\lambda - \mu)(u\cdot v) = 0$. מאחר ש-$\lambda \neq \mu$, נקבל <strong>$u\cdot v = 0$</strong>, כלומר $u \perp v$! ✓</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
