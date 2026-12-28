window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch08 = {
  id: 'ch08',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 8 · שקף 1 מתוך 7',
      title: 'בסיסים ותורת הממד — מבוא וסרטונים (8.1–8.7)',
      subtitle: 'תלות ובסיס במרחבים כלליים, משפט הממדים, קואורדינטות, מטריצת מעבר ודרגת מטריצה.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>פרק 8 הוא אחד מ<strong>עמודי התווך הכי כבדים במבחן</strong>: הוא לוקח את כל מה שלמדנו בפרק 2 על $\mathbb{F}^n$ ומכליל אותו לכל מרחב לינארי $V$ — ואז בעזרת <strong>וקטור קואורדינטות $[v]_B$</strong> מחזיר את כל השאלות בפולינומים ובמטריצות חזרה לעבודה נוחה במטריצות!</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>8.1–8.3 · תלות, בסיסים וממד</strong>
                <span>משפט ההשלמה לבסיס (8.3.5), <strong>משפט הממדים לסכום וחיתוך (8.3.6)</strong> וסכום ישר.</span>
              </div>
              <div class="roadmap-step">
                <strong>8.4 · קואורדינטות ומטריצת מעבר</strong>
                <span>$[v]_B$, מטריצת מעבר $M$ מ-$B$ ל-$B'$ והקשר $[v]_{B'} = M[v]_B$!</span>
              </div>
              <div class="roadmap-step">
                <strong>8.5–8.6 · דרגת מטריצה ומערכות</strong>
                <span>$\rho_R(A)=\rho_C(A)=\rho(A)$, מרחב פתרונות $\dim P(A)=n-\rho(A)$.</span>
              </div>
              <div class="roadmap-step">
                <strong>8.7 · תלות הממד בשדה</strong>
                <span>$\dim_{\mathbb{R}} V = 2\dim_{\mathbb{C}} V$!</span>
              </div>
            </div>
          `
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 8',
          intro: 'הפרק המפורסם של 3Blue1Brown על שינוי בסיס עושה סדר בלתי נשכח במטריצת המעבר ובקואורדינטות!',
          items: [
            {
              id: 'P2LTAUO1TdA',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Change of basis (Chapter 13)',
              note: 'מחבר בצורה חזותית מושלמת בין וקטור קואורדינטות, שתי מערכות צירים ומטריצת מעבר!'
            },
            {
              id: 'uQhTuRlWMxw',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Inverse matrices, column space and null space (Chapter 7)',
              note: 'אינטואיציה מעולה לדרגה (ממד מרחב העמודות) ולממד מרחב הפתרונות.'
            },
            {
              id: 'LKvhexsvSXU',
              lang: 'he',
              channel: 'Gool.co.il',
              title: 'מציאת בסיס ומימד לתת מרחב',
              note: 'תרגול טכני נקי בעברית למציאת בסיס וממד.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: BASIS & DIMENSION THEOREMS =================
    {
      tag: 'פרק 8 · שקף 2 מתוך 7',
      title: 'בסיסים, ממד ומשפט הממדים (8.1–8.3)',
      subtitle: 'ספירת וקטורים הופכת לכלי הוכחה קטלני!',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 8.3.2 & 8.3.4–8.3.5 — תכונות הממד והשלמה לבסיס',
          content: String.raw`
            <p>אם $\dim V = n$ (לכל בסיס של $V$ יש בדיוק $n$ איברים; $\dim\{0\}=0$):</p>
            <ul>
              <li>כל קבוצה בת יותר מ-$n$ וקטורים <strong>ת״ל</strong>; כל קבוצה בת פחות מ-$n$ <strong>לא פורשת</strong>.</li>
              <li>לקבוצה בת <strong>בדיוק $n$ וקטורים</strong>: בת״ל $\iff$ פורשת $\iff$ בסיס!</li>
              <li><strong>תת-מרחב (8.3.4):</strong> אם $U\subseteq V$ אז $\dim U \le \dim V$, ו<strong>$U = V \iff \dim U = \dim V$</strong>! (סופר שימושי להוכחת שוויון תת-מרחבים!)</li>
              <li><strong>משפט ההשלמה לבסיס (8.3.5):</strong> כל קבוצה בת״ל ב-$V$ ניתנת להשלמה לבסיס של $V$.</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — סולם הממד (dim V = n)',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>בת״ל</strong>$|S| \le n$ → אפשר להשלים</div>
                <div class="cv-arrow">≤</div>
                <div class="cv-card cv-ok"><strong>בסיס</strong>$|B| = n = \dim V$</div>
                <div class="cv-arrow">≤</div>
                <div class="cv-card cv-purple-c"><strong>פורשת</strong>$|T| \ge n$ → אפשר לצמצם</div>
              </div>
            `,
            caption: String.raw`כל קבוצה בת״ל ניתן להשלים למעלה עד גודל $n$; כל קבוצה פורשת ניתן לצמצם למטה עד גודל $n$.`
          }
        },
        {
          type: 'thm',
          label: '⭐ משפט 8.3.6 & מסקנה 8.3.7 — משפט הממדים לסכום וחיתוך',
          content: String.raw`
            <p>לכל שני תת-מרחבים $U, W$ של מרחב נוצר סופית $V$:</p>
            $$\dim(U + W) = \dim U + \dim W - \dim(U \cap W)$$
            <p style="margin:6px 0 0;"><strong>מסקנה 8.3.7 (קיצור דרך לסכום ישר):</strong> אם $V = U + W$, אז $V = U \oplus W \iff \mathbf{\dim V = \dim U + \dim W}$.</p>
          `,
          visual: {
            title: 'המחשה — אל תספרו את החיתוך פעמיים!',
            html: String.raw`
              <div class="cv-bar-wrap">
                <div class="cv-bar-seg" style="width:38%;background:var(--primary-soft);color:var(--primary);border-right:1px solid var(--border-strong);">U בלבד</div>
                <div class="cv-bar-seg" style="width:24%;background:var(--danger-bg);color:var(--danger-text);border-right:1px solid var(--border-strong);">U ∩ W</div>
                <div class="cv-bar-seg" style="width:38%;background:var(--thm-bg);color:var(--thm-label);">W בלבד</div>
              </div>
            `,
            caption: String.raw`כשמחברים $\dim U + \dim W$ החיתוך $U\cap W$ נספר <strong>פעמיים</strong> — לכן מחסרים $\dim(U\cap W)$ פעם אחת!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — משפט הממדים',
          items: [
            {
              id: 'ch08-qc1',
              prompt: String.raw`במרחב $V$ מממד $5$, נתונים תת-מרחבים $U, W$ עם $\dim U = 3$ ו-$\dim W = 4$. מהו הממד <strong>המינימלי</strong> האפשרי של $U\cap W$?`,
              options: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`],
              correct: 2,
              explanation: String.raw`$\dim(U+W) \le 5 \implies \dim(U\cap W) = 3 + 4 - \dim(U+W) \ge 7 - 5 = 2$! לכן $U\oplus W$ בלתי אפשרי.`
            },
            {
              id: 'ch08-qc-open1',
              kind: 'open',
              prompt: String.raw`במרחב $V$ מממד $6$, נתונים תת-מרחבים $U, W$ עם $\dim U = 4,\; \dim W = 3,\; \dim(U+W) = 5$. חשבו את $\dim(U\cap W)$.`,
              hint: String.raw`הציבו ישירות במשפט הממדים 8.3.6!`,
              solution: String.raw`$\dim(U\cap W) = \dim U + \dim W - \dim(U+W) = 4 + 3 - 5 = \mathbf{2}$.`
            },
            {
              id: 'ch08-qc2',
              prompt: String.raw`מהו $\dim_{\mathbb{R}} M_{2\times 3}(\mathbb{R})$ ומהו $\dim_{\mathbb{R}} \mathbb{R}_4[x]$?`,
              options: [String.raw`$5$ ו-$5$`, String.raw`$6$ ו-$4$`, String.raw`$6$ ו-$5$`, String.raw`$5$ ו-$4$`],
              correct: 1,
              explanation: String.raw`מטריצות $2\times 3$: $2\cdot 3 = 6$ איברים בלתי תלויים. $\mathbb{R}_4[x] = \{a+bx+cx^2+dx^3\}$: ממד $4$!`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: COORDINATES & TRANSITION MATRIX =================
    {
      tag: 'פרק 8 · שקף 3 מתוך 7',
      title: 'קואורדינטות ומטריצת מעבר בין בסיסים (8.4)',
      subtitle: 'זהירות עם כיוון מטריצת המעבר — טעות סימון שהרסה להרבה סטודנטים את השאלה!',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 8.4.6 & משפטים 8.4.7–8.4.9 — מטריצת המעבר של האו״פ!',
          content: String.raw`
            <p>יהיו $B = (v_1,\dots,v_n)$ ו-$B' = (u_1,\dots,u_n)$ בסיסים סדורים של $V$.<br>
            <strong>מטריצת המעבר $M$ מ-$B$ ל-$B'$</strong> (שים לב לסימון האו״פ!) היא המטריצה ההפיכה המקיימת לכל $v\in V$:</p>
            $$[v]_{B'} = M\,[v]_B$$
            <p style="margin:6px 0 0;"><strong>איך בונים אותה?</strong> שימו בעמודה $j$ את וקטור הקואורדינטות <strong>$[v_j]_{B'}$</strong> של וקטור הבסיס הישן $v_j$ לפי הבסיס החדש $B'$! (כלומר: $M = \bigl([v_1]_{B'} \mid \dots \mid [v_n]_{B'}\bigr)$.)<br>
            <strong>הכיוון ההפוך (8.4.9):</strong> המטריצה $M^{-1}$ היא מטריצת המעבר מ-$B'$ ל-$B$, כלומר $[v]_B = M^{-1}[v]_{B'}$!</p>
          `,
          visual: {
            title: 'המחשה — משולש הקואורדינטות וכיוון המטריצה M',
            svg: `<svg viewBox="0 0 360 112" width="360" height="112">
              <defs>
                <marker id="ch8-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch8-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--thm-border)"/></marker>
              </defs>
              <rect x="140" y="6" width="80" height="30" rx="8" class="cv-box-green"/>
              <text x="180" y="25" text-anchor="middle" class="cv-text-green">v ∈ V</text>
              <rect x="26" y="68" width="90" height="34" rx="8" class="cv-box-hi"/>
              <text x="71" y="89" text-anchor="middle" class="cv-text-primary">[v]_B</text>
              <rect x="244" y="68" width="90" height="34" rx="8" class="cv-box-purple"/>
              <text x="289" y="89" text-anchor="middle" class="cv-text-purple">[v]_B'</text>
              <line x1="150" y1="36" x2="88" y2="66" class="cv-line"/>
              <line x1="210" y1="36" x2="272" y2="66" class="cv-line"/>
              <path d="M 120 79 L 238 79" class="cv-primary" stroke-width="2" marker-end="url(#ch8-a)"/>
              <text x="180" y="72" text-anchor="middle" class="cv-text-primary">M = ([v₁]_B' | … | [vₙ]_B')</text>
              <path d="M 238 93 L 120 93" class="cv-purple" stroke-width="1.8" marker-end="url(#ch8-b)"/>
              <text x="180" y="108" text-anchor="middle" class="cv-text-purple">M⁻¹</text>
            </svg>`,
            caption: String.raw`$M$ מעבירה קואורדינטות <strong>מ-$B$ ל-$B'$</strong>: $[v]_{B'} = M[v]_B$, ועמודותיה הן וקטורי $B$ כתובים לפי $B'$.`
          }
        },
        {
          type: 'tip',
          label: '⚠️ מלכודת כיוון המטריצה — איך בודקים את עצמך ב-5 שניות?',
          content: String.raw`תמיד הכפל את המטריצה $M$ בווקטור הקואורדינטות של וקטור הבסיס $v_1$ לפי $B$, שהוא $e_1 = (1,0,\dots,0)^t$! אתה מקבל את <strong>העמודה הראשונה של $M$</strong> — והיא חייבת להיות שווה ל-$[v_1]_{B'}$!`
        },
        {
          type: 'widget',
          name: 'basis-change'
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — קואורדינטות',
          items: [
            {
              id: 'ch08-qc3',
              prompt: String.raw`אם $B = (1,\; 1+x,\; x^2)$ בסיס של $\mathbb{R}_3[x]$, מהו $[2 + x + 3x^2]_B$?`,
              options: [String.raw`$(2,1,3)^t$`, String.raw`$(1,1,3)^t$`, String.raw`$(3,1,2)^t$`, String.raw`$(2,3,1)^t$`],
              correct: 1,
              explanation: String.raw`$1\cdot(1) + 1\cdot(1+x) + 3\cdot(x^2) = 2 + x + 3x^2$, ולכן $[v]_B = (1,1,3)^t$!`
            },
            {
              id: 'ch08-qc-open2',
              kind: 'open',
              prompt: String.raw`עבור הבסיס הסדור $B = (1+x,\; 1-x)$ של $\mathbb{R}_2[x]$, מצאו את $[4 + 2x]_B$.`,
              hint: String.raw`פתרו $s(1+x) + t(1-x) = 4 + 2x$.`,
              solution: String.raw`$s+t=4$ ו-$s-t=2 \implies s=3,\; t=1$. לכן $[4+2x]_B = \begin{pmatrix}3\\1\end{pmatrix}$.`
            },
            {
              id: 'ch08-qc4',
              prompt: String.raw`אם $M$ מטריצת המעבר מ-$B$ ל-$B'$ (כך ש-$[v]_{B'} = M[v]_B$), מהי העמודה ה-2 של $M$?`,
              options: [String.raw`$[u_2]_B$ (איבר $B'$ לפי $B$)`, String.raw`$[v_2]_{B'}$ (איבר $B$ לפי $B'$)`, String.raw`$[v_2]_B$`, String.raw`$M^{-1}e_2$`],
              correct: 1,
              explanation: String.raw`$Me_2 = M[v_2]_B = [v_2]_{B'}$ — העמודות הן תמיד קואורדינטות של <strong>הבסיס הישן $B$ לפי הבסיס החדש $B'$</strong>!`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: RANK, NULLSPACE & FIELD DEPENDENCE =================
    {
      tag: 'פרק 8 · שקף 4 מתוך 7',
      title: 'דרגת מטריצה, מרחב פתרונות ותלות בשדה (8.5–8.7)',
      subtitle: 'שורות = עמודות, משפט $\dim P(A) = n - \rho(A)$, והמעבר מ-$\mathbb{C}$ ל-$\mathbb{R}$.',
      blocks: [
        {
          type: 'thm',
          label: 'למה 8.5.1, משפט 8.5.2 & הגדרה 8.5.4 — דרגת מטריצה ρ(A)',
          content: String.raw`
            <ul>
              <li><strong>מרחב השורות</strong> ו<strong>מרחב העמודות</strong> של מטריצה $A$ תמיד <strong>מאותו ממד!</strong> $\rho_R(A) = \rho_C(A) = \rho(A)$.</li>
              <li><strong>איך מוצאים דרגה ובסיס למרחב השורות?</strong> מדרגים את $A$! השורות <em>השונות מאפס</em> במטריצה המדורגת הן בסיס למרחב השורות, ומספרן הוא $\rho(A)$ (למה 8.5.1).</li>
              <li><strong>בסיס למרחב העמודות (זהירות!):</strong> לוקחים את העמודות <strong>מהמטריצה המקורית $A$</strong> המתאימות לעמודות האיברים הפותחים!</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — דרגת שורות = דרגת עמודות = מספר הפותחים ρ(A)',
            html: String.raw`
              <div class="cv-flow" style="gap:14px;">
                <div class="cv-matrix-grid" style="grid-template-columns:repeat(4,24px);">
                  <span class="cv-cell cv-pivot">1</span><span class="cv-cell">2</span><span class="cv-cell">0</span><span class="cv-cell">5</span>
                  <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-pivot">1</span><span class="cv-cell">3</span>
                  <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span>
                </div>
                <div class="cv-card cv-hi"><strong>$\rho(A) = 2$ פותחים</strong><span style="font-size:0.78rem;">שורות: 2 שונות מאפס (מהמדורגת)<br>עמודות: עמ׳ 1 ו-3 (<strong>מהמקורית!</strong>)</span></div>
              </div>
            `,
            caption: String.raw`פעולות שורה שומרות על מרחב השורות — אך על מרחב העמודות רק על <strong>מיקומי הפותחים</strong>.`
          }
        },
        {
          type: 'thm',
          label: 'משפטים 8.6.1–8.6.2 & משפט 8.7.1',
          content: String.raw`
            <ul>
              <li><strong>משפט 8.6.1 (מרחב פתרונות):</strong> עבור מערכת הומוגנית $Ax = 0$ ב-$n$ משתנים עם מרחב פתרונות $P(A)$:
              $$\dim P(A) = n - \rho(A)$$</li>
              <li><strong>משפט 8.6.2 (בוחן עקביות בדרגות):</strong> למערכת $Ax = b$ קיים פתרון $\iff \rho(A) = \rho([A\mid b])$.</li>
              <li><strong>משפט 8.7.1 (תלות הממד בשדה):</strong> אם $V$ מרחב לינארי מעל $\mathbb{C}$ וממדו מעל $\mathbb{C}$ הוא $n$, אז כמרחב מעל $\mathbb{R}$ ממדו הוא <strong>$2n$</strong>! (למשל $\dim_{\mathbb{C}} \mathbb{C}^3 = 3$, אבל $\dim_{\mathbb{R}} \mathbb{C}^3 = 6$!)</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — חלוקת n המשתנים לקשורים וחופשיים',
            html: String.raw`
              <div class="cv-bar-wrap">
                <div class="cv-bar-seg" style="width:58%;background:var(--primary-soft);color:var(--primary);border-right:1px solid var(--border-strong);">קשורים = ρ(A)</div>
                <div class="cv-bar-seg" style="width:42%;background:var(--ex-bg);color:var(--ex-label);">חופשיים = n − ρ(A)</div>
              </div>
            `,
            caption: String.raw`סך הכל $n$ עמודות/משתנים: $\rho(A)$ קשורים (עם פותח) והשאר $n - \rho(A)$ חופשיים = $\dim P(A)$.`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — דרגה ותלות בשדה',
          items: [
            {
              id: 'ch08-qc5',
              prompt: String.raw`תהי $A$ מטריצה מסדר $4\times 7$ עם דרגה $\rho(A) = 3$. מהו $\dim P(A)$ (ממד מרחב הפתרונות של $Ax = 0$)?`,
              options: [String.raw`$1$`, String.raw`$3$`, String.raw`$4$`, String.raw`$7$`],
              correct: 2,
              explanation: String.raw`לפי משפט 8.6.1: $\dim P(A) = n - \rho(A) = 7 - 3 = 4$ (מספר המשתנים פחות הדרגה — לא מספר השורות!).`
            },
            {
              id: 'ch08-qc6',
              prompt: String.raw`מהו הממד של מרחב הפולינומים $\mathbb{C}_3[x]$ כמרחב לינארי <strong>מעל $\mathbb{R}$</strong>?`,
              options: [String.raw`$3$`, String.raw`$4$`, String.raw`$6$`, String.raw`$9$`],
              correct: 2,
              explanation: String.raw`מעל $\mathbb{C}$ הממד הוא $3$ (בסיס: $\{1,x,x^2\}$). לפי משפט 8.7.1, מעל $\mathbb{R}$ הממד מוכפל: $2\cdot 3 = 6$ (בסיס: $\{1,i,x,ix,x^2,ix^2\}$)!`
            },
            {
              id: 'ch08-qc-open3',
              kind: 'open',
              prompt: String.raw`מצאו את הדרגה $\rho(A)$ ואת $\dim P(A)$ עבור המטריצה $A = \begin{pmatrix}1&2&3\\2&4&6\end{pmatrix}$.`,
              hint: String.raw`בצעו $R_2\leftarrow R_2 - 2R_1$ והשתמשו במשפט 8.6.1 ($\dim P(A) = n - \rho(A)$).`,
              solution: String.raw`לאחר $R_2\leftarrow R_2-2R_1$ מתקבלת $\begin{pmatrix}1&2&3\\0&0&0\end{pmatrix}$, ולכן <strong>$\rho(A) = 1$</strong>. מספר המשתנים הוא $n = 3$, כך ש-<strong>$\dim P(A) = 3 - 1 = 2$</strong>.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: EXAM TOOLKIT =================
    {
      tag: 'פרק 8 · שקף 5 מתוך 7',
      title: 'ארגז הטריקים למבחן — דרגות, חיתוך וסכום',
      subtitle: 'האי-שוויונים והשיטות המהירות שחוזרות בכל מועד.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>אי-שוויוני דרגה חובה לזכור!</h4>
                <ul style="font-size:0.89rem;margin:0;">
                  <li>$\rho(A^t) = \rho(A)$</li>
                  <li>$\rho(A) \le \min(m, n)$ עבור $A_{m\times n}$</li>
                  <li><strong>$\rho(AB) \le \min(\rho(A), \rho(B))$</strong></li>
                  <li>אם $P$ הפיכה: $\rho(PA) = \rho(A) = \rho(AP)$</li>
                  <li>$\rho(A + B) \le \rho(A) + \rho(B)$</li>
                  <li>$A\in M_n(F)$ הפיכה $\iff \rho(A) = n$</li>
                </ul>
              </div>
              <div class="mini-card">
                <h4>איך מוצאים בסיס ל-$U \cap W$?</h4>
                <ol style="font-size:0.89rem;margin:0;">
                  <li><strong>דרך משוואות:</strong> הצג כל מרחב כמערכת משוואות הומוגנית, ואז אחד את כל המשוואות למערכת אחת ודרג!</li>
                  <li><strong>דרך פורשים:</strong> $U=\operatorname{Sp}\{u_i\},\; W=\operatorname{Sp}\{w_j\}$ $\implies$ השווה $\sum \alpha_i u_i = \sum \beta_j w_j$, פתור את המערכת ההומוגנית והצב חזרה רק ב-$\sum \alpha_i u_i$!</li>
                </ol>
              </div>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'השיטה המהירה למציאת בסיס $B\'$ מ-$B$ ומטריצת מעבר $M$ (מבחן 2024ב ש׳ 3ב)',
          content: String.raw`
            אם $M$ היא מטריצת המעבר <strong>מ-$B$ ל-$B'$</strong> ($[v]_{B'}=M[v]_B$), אז <strong>$M^{-1}$</strong> היא מטריצת המעבר <strong>מ-$B'$ ל-$B$</strong>!
            <br>לכן <strong>עמודה $j$ של $M^{-1}$</strong> נותנת ישירות את הקואורדינטות של הווקטור החדש $u_j$ לפי הבסיס הידוע $B$:
            $$u_j = \sum_{i=1}^n [M^{-1}]_{ij}\, v_i$$
          `
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 8 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 8 (8.1–8.7)',
      subtitle: 'כרטיסיות בחינה עצמית על כל החומר המלא של פרק 8.',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '8.1.1–8.1.3', title: 'תלות ואי-תלות במרחב כללי', body: String.raw`ת״ל אם קיים צ״ל לא טריוויאלי של וקטורים שונים השווה ל-$0_V$; אחרת בת״ל.` },
            { kind: 'thm', ref: '8.1.2', title: 'אפיון תלות לינארית', body: String.raw`קבוצה בת $\ge 2$ איברים ת״ל $\iff$ אחד האיברים הוא צ״ל של האחרים.` },
            { kind: 'def', ref: '8.2.1, 8.3.3', title: 'בסיס וממד', body: String.raw`בסיס = קבוצה בת״ל ופורשת. $\dim V$ = מספר האיברים בבסיס ($\dim\{0\}=0$).` },
            { kind: 'thm', ref: '8.2.5', title: 'יחידות הצגה בבסיס', body: String.raw`קבוצה בת $n$ וקטורים ב-$V$ היא בסיס $\iff$ לכל $v\in V$ הצגה יחידה כצ״ל שלהם.` },
            { kind: 'thm', ref: '8.3.2', title: 'חוקי גודל קבוצות ביחס ל-dim V = n', body: String.raw`$>n \implies$ ת״ל; $<n \implies$ לא פורשת; בדיוק $n$: בת״ל $\iff$ פורשת $\iff$ בסיס.` },
            { kind: 'thm', ref: '8.3.4', title: 'ממד של תת-מרחב', body: String.raw`אם $U\subseteq V$: $\dim U \le \dim V$, ו-$U=V \iff \dim U = \dim V$.` },
            { kind: 'thm', ref: '8.3.5', title: 'השלמה לבסיס', body: String.raw`כל קבוצה בת״ל במרחב נוצר סופית ניתנת להשלמה לבסיס.` },
            { kind: 'thm', ref: '8.3.6', title: 'משפט הממדים לסכום וחיתוך', body: String.raw`$\dim(U+W) = \dim U + \dim W - \dim(U\cap W)$.` },
            { kind: 'cor', ref: '8.3.7', title: 'סכום ישר דרך ממדים', body: String.raw`אם $V=U+W$, אז $V=U\oplus W \iff \dim V = \dim U + \dim W$.` },
            { kind: 'thm', ref: '8.4.2–8.4.4', title: 'העתקת הקואורדינטות', body: String.raw`$v \mapsto [v]_B$ לינארית, חח״ע ועל $V\to F^n$; שומרת על תלות ואי-תלות לינארית.` },
            { kind: 'def', ref: '8.4.6–8.4.9', title: 'מטריצת המעבר M', body: String.raw`$M$ מ-$B$ ל-$B'$ מקיימת $[v]_{B'}=M[v]_B$, ועמודה $j$ שלה היא $[v_j]_{B'}$. ההופכית $M^{-1}$ מעבירה מ-$B'$ ל-$B$.` },
            { kind: 'cor', ref: '8.4.12', title: 'בסיס דרך קואורדינטות', body: String.raw`$\{v_i\}$ בסיס ל-$U \iff \{[v_i]_B\}$ בסיס ל-$\operatorname{Sp}\{[u_j]_B\}$.` },
            { kind: 'thm', ref: '8.5.1–8.5.4', title: 'דרגת מטריצה ρ(A)', body: String.raw`$\rho_R(A) = \rho_C(A) = \rho(A)$ = מספר השורות השונות מ-$0$ בצורה המדורגת.` },
            { kind: 'thm', ref: '8.6.1–8.6.2', title: 'מרחב פתרונות ועקביות', body: String.raw`$\dim P(A) = n - \rho(A)$. ל-$Ax=b$ פתרון $\iff \rho(A)=\rho([A\mid b])$.` },
            { kind: 'thm', ref: '8.7.1', title: 'תלות הממד בשדה (C מול R)', body: String.raw`אם $\dim_{\mathbb{C}} V = n$, אז $\dim_{\mathbb{R}} V = 2n$.` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 8 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 8 (9 שאלות · ממ״ן 13–14 ומבחנים)',
      subtitle: 'מהיסודות עד משפט הממדים, קואורדינטות ושאלות דרגה ממבחנים אמיתיים!',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch08-ex1',
              level: 1,
              source: 'בסיס · סעיף 8.5',
              question: String.raw`מצאו את הדרגה $\rho(A)$, בסיס למרחב השורות, בסיס למרחב העמודות ו-$\dim P(A)$ עבור:
              $$A = \begin{pmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & -1 & 7 \\ -1 & -2 & 2 & -2 \end{pmatrix}$$`,
              hint: String.raw`דרגו את $A$. למרחב השורות קחו מהמדורגת; למרחב העמודות קחו את העמודות המתאימות <strong>מ-$A$ המקורית!</strong>`,
              solution: String.raw`
                $$\begin{pmatrix}1&2&-1&3\\2&4&-1&7\\-1&-2&2&-2\end{pmatrix} \xrightarrow{\substack{R_2\leftarrow R_2-2R_1\\R_3\leftarrow R_3+R_1}} \begin{pmatrix}1&2&-1&3\\0&0&1&1\\0&0&1&1\end{pmatrix} \xrightarrow{R_3\leftarrow R_3-R_2} \begin{pmatrix}1&2&-1&3\\0&0&1&1\\0&0&0&0\end{pmatrix}$$
                <ul>
                  <li><strong>דרגה:</strong> $\rho(A) = \mathbf{2}$.</li>
                  <li><strong>בסיס מרחב השורות:</strong> $\{(1,2,-1,3),\; (0,0,1,1)\}$.</li>
                  <li><strong>בסיס מרחב העמודות</strong> (עמודות פותחות 1 ו-3 מ-$A$ המקורית): $\{(1,2,-1)^t,\; (-1,-1,2)^t\}$.</li>
                  <li><strong>ממד מרחב פתרונות:</strong> $\dim P(A) = 4 - 2 = \mathbf{2}$.</li>
                </ul>
              `
            },
            {
              id: 'ch08-ex2',
              level: 2,
              source: 'טכני · סעיף 8.4',
              question: String.raw`ב-$\mathbb{R}^2$, יהיו $B = ((1,1), (1,-1))$ ו-$B' = ((1,2), (0,1))$. מצאו את מטריצת המעבר $M$ מ-$B$ ל-$B'$, ובדקו אותה על $v = (2,0)$.`,
              hint: String.raw`כתבו את וקטורי $B$ כצירוף לינארי של וקטורי $B'$ והציבו כעמודות במטריצה $M$!`,
              solution: String.raw`
                <p>$(1,1) = 1\cdot(1,2) + (-1)\cdot(0,1) \implies [(1,1)]_{B'} = (1, -1)^t$.<br>
                $(1,-1) = 1\cdot(1,2) + (-3)\cdot(0,1) \implies [(1,-1)]_{B'} = (1, -3)^t$.</p>
                $$M = \begin{pmatrix} 1 & 1 \\ -1 & -3 \end{pmatrix}$$
                <p><strong>בדיקה על $v = (2,0)$:</strong> $v = 1\cdot(1,1) + 1\cdot(1,-1) \implies [v]_B = \binom{1}{1}$.<br>
                $M[v]_B = \binom{1+1}{-1-3} = \binom{2}{-4}$. ואכן $2(1,2) - 4(0,1) = (2,0) = v$! ✓</p>
              `
            },
            {
              id: 'ch08-ex3',
              level: 2,
              source: 'ממ״ן 13 · 2025א ש׳ 7',
              question: String.raw`יהי $V$ מרחב לינארי נוצר סופית, ויהיו $V_1, V_2 \subsetneq V$ תת-מרחבים אמיתיים (מוכלים ממש ב-$V$).<br>
              נתון $\dim V_1 + \dim V_2 = 2\dim V - 2$. הוכיחו שמתקיים <strong>$V_1 + V_2 = V$</strong> או <strong>$V_1 = V_2$</strong>.`,
              hint: String.raw`השתמשו במשפט הממדים 8.3.6 כדי לחסום את $\dim(V_1\cap V_2)$ מלמטה ($\ge \dim V - 2$) ומלמעלה ($< \dim V$)!`,
              solution: String.raw`
                <p>לפי 8.3.4(א), $\dim(V_1+V_2) \le \dim V$. ממשפט הממדים 8.3.6:</p>
                $$2\dim V - 2 - \dim(V_1\cap V_2) = \dim(V_1+V_2) \le \dim V \implies \dim(V_1\cap V_2) \ge \dim V - 2$$
                <p>מאחר ש-$V_1\cap V_2 \subseteq V_1 \subsetneq V$, מתקיים $\dim(V_1\cap V_2) \le \dim V_1 < \dim V$. לכן יש בדיוק 2 אפשרויות שלמות:</p>
                <ul>
                  <li><strong>$\dim(V_1\cap V_2) = \dim V - 2$:</strong> אז $\dim(V_1+V_2) = 2\dim V - 2 - (\dim V - 2) = \dim V \implies \mathbf{V_1+V_2 = V}$ (משפט 8.3.4ב׳)!</li>
                  <li><strong>$\dim(V_1\cap V_2) = \dim V - 1$:</strong> אז $\dim V - 1 \le \dim V_1 < \dim V$ וכן ל-$V_2$, לכן $\dim V_1 = \dim V_2 = \dim(V_1\cap V_2) \implies \mathbf{V_1 = V_1\cap V_2 = V_2}$! ✓</li>
                </ul>
              `
            },
            {
              id: 'ch08-ex4',
              level: 3,
              source: 'ממ״ן 14 · 2025א ש׳ 1',
              question: String.raw`בתוך $M_2(\mathbb{R})$, נגדיר:
              $$U = \operatorname{Sp}\left\{\begin{pmatrix}a&a\\a&a\end{pmatrix},\; \begin{pmatrix}a&2a+1\\1&2a+1\end{pmatrix},\; \begin{pmatrix}a&a\\1&a^2\end{pmatrix}\right\}, \quad W = \operatorname{Sp}\left\{\begin{pmatrix}1&3\\1&a+2\end{pmatrix},\; \begin{pmatrix}1&1\\2&1\end{pmatrix}\right\}$$
              א. קבעו את $\dim U$ לפי ערכי $a\in\mathbb{R}$.<br>
              ב. האם קיים $a\in\mathbb{R}$ עבורו $U \oplus W = M_2(\mathbb{R})$?`,
              hints: [
                String.raw`<strong>פתיחה:</strong> תרגמו כל מטריצה לווקטור קואורדינטות ב-$\mathbb{R}^4$ לפי הבסיס הסטנדרטי $E=(E_{11},E_{12},E_{21},E_{22})$ ודרגו!`,
                String.raw`<strong>מפתח לסעיף ב׳:</strong> כדי ש-$U\oplus W = M_2(\mathbb{R})$ (משפט 8.3.7), חייבים ש-$\dim U + \dim W = 4$ וגם $U\cap W = \{O\}$.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> נשים את וקטורי הקואורדינטות כשורות ונדרג:</p>
                $$\begin{pmatrix}a&a&a&a\\a&2a+1&1&2a+1\\a&a&1&a^2\end{pmatrix} \xrightarrow{\substack{R_2\leftarrow R_2-R_1\\R_3\leftarrow R_3-R_1}} \begin{pmatrix}a&a&a&a\\0&a+1&1-a&a+1\\0&0&1-a&a^2-a\end{pmatrix}$$
                <p>בדיקת כל המקרים (אפסי האלכסון הם $a = 0, -1, 1$):</p>
                <ul>
                  <li>$a\neq 0, -1, 1$: $3$ שורות שונות מ-$0 \implies \dim U = 3$.</li>
                  <li>$a = -1$: נציב ומקבלים $3$ שורות בלתי תלויות $\implies \dim U = 3$.</li>
                  <li>$a = 0$: שורה 1 מתאפסת, שורות 2 ו-3 בת״ל $\implies \dim U = 2$.</li>
                  <li>$a = 1$: שורה 3 מתאפסת, שורות 1 ו-2 בת״ל $\implies \dim U = 2$.</li>
                </ul>
                <p><strong>ב.</strong> שתי המטריצות של $W$ לא פרופורציונליות לכל $a$, לכן $\dim W = 2$. כדי ש-$U\oplus W = M_2(\mathbb{R})$ (ממד $4$), חייבים $\dim U = 2$, כלומר רק $a=0$ או $a=1$ מועמדים!</p>
                <ul>
                  <li>עבור $a=1$: $\begin{pmatrix}1&3\\1&3\end{pmatrix} = \begin{pmatrix}1&0\\1&0\end{pmatrix} + 3\begin{pmatrix}0&1\\0&1\end{pmatrix} \in U\cap W$ — אינו סכום ישר!</li>
                  <li>עבור $a=0$: נדרג את 4 השורות של $U\cup W$ ומקבלים דרגה $4$! לכן <strong>רק עבור $a = 0$</strong> מתקיים $U\oplus W = M_2(\mathbb{R})$! ✓</li>
                </ul>
              `
            },
            {
              id: 'ch08-ex5',
              level: 3,
              source: 'ממ״ן 14 · 2025א ש׳ 2',
              question: String.raw`תהיינה $A_{n\times m}$ ו-$B_{m\times n}$ ($m < n$) כך ש-$\rho(A) = m$.<br>
              א. הוכיחו ש-$\rho(AB) = \rho(B)$.<br>
              ב. נתון בנוסף $BAB = O$. הוכיחו כי $\rho(B) \le \min\!\left(n, \dfrac{m}{2}\right)$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> מ-$\rho(A)=m$ נובע של-$A$ אין משתנים חופשיים (עמודות $A$ בת״ל), ולכן $P(A) = \{0\}$! הסיקו מזה $P(AB) = P(B)$ והשתמשו במשפט 8.6.1.`,
                String.raw`<strong>סעיף ב׳:</strong> קראו את התנאי $B(AB)=O$ כעמודות: כל עמודה של $AB$ נמצאת ב-$P(B)$, ולכן $\rho(AB) \le \dim P(B) = n - \rho(B)$!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> מאחר ש-$A$ מסדר $n\times m$ ו-$\rho(A)=m$, לפי 8.6.1: $\dim P(A) = m - m = 0 \implies P(A) = \{0\}$.</p>
                <p>נוכיח $P(AB) = P(B)$: אם $Bx=0$ ברור ש-$ABx=0$. להיפך, אם $ABx=0$ אז $Bx \in P(A) = \{0\} \implies Bx=0$. לכן $P(AB)=P(B)$, וממשפט 8.6.1:</p>
                $$\rho(AB) = n - \dim P(AB) = n - \dim P(B) = \rho(B) \;\checkmark$$
                <p><strong>ב.</strong> ידוע $\rho(B) \le \min(m,n) \le n$. בנוסף, מ-$B(AB) = O$ נובע שלפי למה 3.4.3 <strong>כל עמודות $AB$ (שהן ב-$\mathbb{F}^n$) שייכות ל-$P(B)$</strong>! ולכן ב-$B_{m\times m}$ (בממ״ן המקורי $B$ מסדר $m\times m$ ו-$A$ מסדר $n\times m$):</p>
                $$\rho(B) \overset{\text{(א)}}{=} \rho(AB) \le \dim P(B) = m - \rho(B) \implies 2\rho(B) \le m \implies \rho(B) \le \frac{m}{2}$$
                <p>ביחד: $\rho(B) \le \min\!\left(n, \frac{m}{2}\right)$! ✓</p>
              `
            },
            {
              id: 'ch08-ex6',
              level: 3,
              source: 'מבחן אמיתי · 2024ב מועד 81 ש׳ 3ב',
              question: String.raw`נתון הבסיס הסדור $B = \left(u_1=\begin{pmatrix}1&1\\1&1\end{pmatrix},\; u_2=\begin{pmatrix}1&0\\-1&0\end{pmatrix},\; u_3=\begin{pmatrix}0&1\\0&-1\end{pmatrix}\right)$ של $U = \operatorname{Sp}(B) \subseteq M_2(\mathbb{R})$.<br>
              יהי $C = (c_1,c_2,c_3)$ בסיס סדור של $U$, ונתון ש-$M = \begin{pmatrix}1&0&1\\0&1&1\\0&1&0\end{pmatrix}$ היא מטריצת המעבר <strong>מ-$B$ ל-$C$</strong>. מצאו את הבסיס $C$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> זהו את כיוון $M$: אם $M$ מעבירה מ-$B$ ל-$C$ ($[v]_C = M[v]_B$), אז $M^{-1}$ מעבירה מ-$C$ ל-$B$.`,
                String.raw`<strong>הצעד המרכזי:</strong> חשבו את $M^{-1}$ (או קראו ישירות מעמודות $M$ את $[u_j]_C$ והפכו את המשוואות) כדי לשחזר את וקטורי $B$.`
              ],
              solution: String.raw`
                <p>מעמודות $M$ (או ע״י חישוב $M^{-1}$):</p>
                $$u_1 = c_1, \qquad u_2 = c_2 + c_3, \qquad u_3 = c_1 + c_2$$
                <p>נחלץ ישירות את $c_1, c_2, c_3$! (הרבה יותר מהיר מדירוג $M^{-1}$!):</p>
                <ul>
                  <li>$c_1 = u_1 = \begin{pmatrix}1&1\\1&1\end{pmatrix}$</li>
                  <li>$c_2 = u_3 - u_1 = \begin{pmatrix}0&1\\0&-1\end{pmatrix} - \begin{pmatrix}1&1\\1&1\end{pmatrix} = \begin{pmatrix}-1&0\\-1&-2\end{pmatrix}$</li>
                  <li>$c_3 = u_2 - c_2 = \begin{pmatrix}1&0\\-1&0\end{pmatrix} - \begin{pmatrix}-1&0\\-1&-2\end{pmatrix} = \begin{pmatrix}2&0\\0&2\end{pmatrix}$</li>
                </ul>
                <p>בדיקה: $c_2 + c_3 = \begin{pmatrix}1&0\\-1&0\end{pmatrix} = u_2$! ✓</p>
              `
            },
            {
              id: 'ch08-ex7',
              level: 4,
              source: 'מבחן אמיתי · 2024ג מועד 83 ש׳ 1ב',
              question: String.raw`תהי $O \neq A \in M_3(\mathbb{R})$. נסמן ב-$W_R$ את מרחב השורות של $A$ וב-$W_C$ את מרחב העמודות של $A$.<br>
              נתון $W_R \cap W_C = \{0\}$. הוכיחו ש-<strong>$\rho(A) = 1$</strong>.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> שימו לב ששני המרחבים $W_R$ ו-$W_C$ מוכלים ב-$\mathbb{R}^3$, ולכן $\dim(W_R + W_C) \le 3$.`,
                String.raw`<strong>הצעד המרכזי:</strong> הציבו במשפט הממדים 8.3.6: $\dim(W_R\cap W_C) = \rho(A) + \rho(A) - \dim(W_R+W_C) \ge 2\rho(A) - 3$!`
              ],
              solution: String.raw`
                <p>מאחר ש-$A\neq O$, מתקיים $\rho(A) \ge 1$. בנוסף, ממשפט 8.5.2 מתקיים $\dim W_R = \dim W_C = \rho(A)$.</p>
                <p>שניהם תת-מרחבים של $\mathbb{R}^3$, ולכן $W_R + W_C \subseteq \mathbb{R}^3 \implies \dim(W_R + W_C) \le 3$. ממשפט הממדים 8.3.6 ומהנתון $\dim(W_R\cap W_C) = 0$:</p>
                $$2\rho(A) = \dim W_R + \dim W_C - 0 = \dim(W_R + W_C) \le 3 \implies \rho(A) \le 1.5$$
                <p>מאחר ש-$\rho(A)$ הוא מספר שלם המקיים $1 \le \rho(A) \le 1.5$, בהכרח <strong>$\rho(A) = 1$</strong>! ✓</p>
              `
            },
            {
              id: 'ch08-ex8',
              level: 4,
              source: 'מבחן אמיתי · 2024ג מועד 83 ש׳ 1א',
              question: String.raw`ב-$\mathbb{R}_3[x]$, נתונות הקבוצות:
              $$A = \{a_1+b_1x+c_1x^2,\; a_2+b_2x+c_2x^2,\; a_3+b_3x+c_3x^2\}$$
              $$B = \{a_1+a_2x+a_3x^2,\; b_1+b_2x+b_3x^2,\; c_1+c_2x+c_3x^2\}$$
              הוכיחו: $\operatorname{Sp}(A) = \mathbb{R}_3[x] \iff \operatorname{Sp}(B) = \mathbb{R}_3[x]$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> כתבו את וקטורי הקואורדינטות של הקבוצה הראשונה כעמודות במטריצה $M$ מסדר $3\times 3$.`,
                String.raw`<strong>הטריק:</strong> הביטו על המטריצה המשוחלפת $M^t$ — עמודותיה הן בדיוק וקטורי הקבוצה השנייה! השתמשו ב-$\rho(M) = \rho(M^t)$.`
              ],
              solution: String.raw`
                <p>נסמן $M = \begin{pmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{pmatrix}$.</p>
                <ul>
                  <li>עמודות $M$ הן וקטורי הקואורדינטות של איברי $A$ לפי הבסיס הסטנדרטי $E=(1,x,x^2)$.</li>
                  <li>עמודות $M^t$ הן וקטורי הקואורדינטות של איברי $B$ לפי $E$!</li>
                </ul>
                <p>לכן לפי משפט 8.3.2, 8.5.2 ו-8.4.12:</p>
                $$\operatorname{Sp}(A) = \mathbb{R}_3[x] \iff \rho(M) = 3 \iff \rho(M^t) = 3 \iff \operatorname{Sp}(B) = \mathbb{R}_3[x] \;\checkmark$$
              `
            },
            {
              id: 'ch08-ex9',
              level: 4,
              source: 'מבחן אמיתי · 2024ב מועד 81 ש׳ 5א (מותאם)',
              question: String.raw`תהי $A\in M_5(\mathbb{R})$ עם $P(A) = \operatorname{Sp}\{v_1, v_2\}$ (כלומר $\rho(A) = 3$), כאשר $v_1 = (1, 0, 2, -2, -1)^t$ ו-$v_2 = (2, 0, 4, -4, 0)^t$. הוכיחו שבמטריצה $A$ יש <strong>עמודת אפסים</strong> (ואיזו עמודה זו!).`,
              hints: [
                String.raw`<strong>פתיחה:</strong> זכרו ש-$\mathbf{e}_j \in P(A) \iff A\mathbf{e}_j = 0 \iff$ העמודה ה-$j$ של $A$ היא עמודת אפסים!`,
                String.raw`<strong>הצעד המרכזי:</strong> מכיוון ש-$P(A)$ מרחב לינארי (סגור לצירופים לינאריים), חפשו צירוף לינארי פשוט של $v_1$ ו-$v_2$ ששווה לווקטור יחידה $\mathbf{e}_j$.`
              ],
              solution: String.raw`
                <p>נחשב את הצירוף הלינארי $2v_1 - v_2$:</p>
                $$2v_1 - v_2 = 2(1,0,2,-2,-1)^t - (2,0,4,-4,0)^t = (0,0,0,0,-2)^t$$
                <p>כיוון ש-$P(A)$ תת-מרחב לינארי (סגור לכפל בסקלר), נכפול ב-$-\frac{1}{2}$ ונקבל:</p>
                $$\mathbf{e}_5 = (0,0,0,0,1)^t = -v_1 + \frac{1}{2}v_2 \in P(A)$$
                <p>לפי למה 3.4.3, $A\mathbf{e}_5$ הוא בדיוק <strong>העמודה החמישית</strong> של $A$. מאחר ש-$A\mathbf{e}_5 = 0$, העמודה החמישית של $A$ היא <strong>עמודת אפסים</strong>! ✓</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
