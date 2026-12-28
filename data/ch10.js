window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch10 = {
  id: 'ch10',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 10 · שקף 1 מתוך 7',
      title: 'ייצוג העתקות באמצעות מטריצות ודמיון — מבוא וסרטונים',
      subtitle: 'המילון המושלם בין העתקות לינאריות למטריצות: $[T]_B^C$, שינוי בסיס ודמיון מטריצות!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>פרק 10 מאחד את פרקים 3, 8 ו-9 למשהו מופלא: <strong>כל העתקה לינארית $T: V \to W$ הופכת למטריצה $[T]_B^C$</strong>! חיבור העתקות הופך לחיבור מטריצות, הרכבת העתקות הופכת לכפל מטריצות, הפיכות העתקה הופכת להפיכות מטריצה, והחלפת בסיס הופכת ל<strong>דמיון מטריצות $M^{-1}AM$</strong>!</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>10.1–10.2 · המטריצה המייצגת</strong>
                <span>$[T]_B^C$ וקשר הזהב: $[T(v)]_C = [T]_B^C [v]_B$!</span>
              </div>
              <div class="roadmap-step">
                <strong>10.3–10.5 · אריתמטיקה והרכבה</strong>
                <span>$[TS]_B^D = [T]_C^D [S]_B^C$ ו-$[T^{-1}]_C^B = ([T]_B^C)^{-1}$.</span>
              </div>
              <div class="roadmap-step">
                <strong>10.6 · שינוי בסיס</strong>
                <span>$[T]_{B'} = M^{-1} [T]_B M$ (כש-$M$ מ-$B'$ ל-$B$!).</span>
              </div>
              <div class="roadmap-step">
                <strong>10.7 · דמיון מטריצות</strong>
                <span>$A = M^{-1}BM$, שמורות: $\det$, $\operatorname{tr}$, $\rho$, ובהמשך גם פולינום אופייני!</span>
              </div>
            </div>
          `
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 10',
          intro: 'סרטונים ממוקדים מהטכניון + הפרק המפורסם של 3Blue1Brown על שינוי בסיס.',
          items: [
            {
              id: 'C3AOOvGlCh8',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '306 - מוטיבציה - דוגמה חשובה (מטריצה מייצגת)',
              note: 'מסביר מצוין למה צריך מטריצה מייצגת ואיך היא מתנהגת.'
            },
            {
              id: 'FygiU2GuwxM',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '307 - הגדרה עבור אופרטור לינארי',
              note: 'ההגדרה הפורמלית בעברית של המטריצה המייצגת.'
            },
            {
              id: 'P2LTAUO1TdA',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Change of basis (Chapter 13)',
              note: 'מסביר באופן בלתי נשכח את הנוסחה M⁻¹AM!'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: REPRESENTING MATRIX =================
    {
      tag: 'פרק 10 · שקף 2 מתוך 7',
      title: 'המטריצה המייצגת $[T]_B^C$ והקשר לקואורדינטות (10.1–10.2)',
      subtitle: 'שים לב טוב למיקום הבסיסים (תחתון = תחום, עליון = טווח)!',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 10.1.1 — המטריצה המייצגת (סימון האו״פ)',
          content: String.raw`
            תהי $T: V \to W$ העתקה לינארית ($\dim V = n,\; \dim W = m$), ויהיו $B = (v_1,\dots,v_n)$ בסיס סדור של $V$ ו-$C = (w_1,\dots,w_m)$ בסיס סדור של $W$.
            <br>המטריצה המייצגת $[T]_B^C \in M_{m\times n}(F)$ היא המטריצה ש<strong>עמודותיה הן וקטורי הקואורדינטות של תמונות איברי $B$ לפי $C$</strong>:
            $$[T]_B^C = \Bigl(\,[T(v_1)]_C \;\Big|\; [T(v_2)]_C \;\Big|\; \cdots \;\Big|\; [T(v_n)]_C\,\Bigr)$$
            <p style="margin:6px 0 0;font-size:0.89rem;">כש-$V=W$ ו-$B=C$, כותבים בקיצור <strong>$[T]_B$</strong> (במקום $[T]_B^B$).</p>
          `,
          visual: {
            title: 'המחשה — בניית המטריצה המייצגת [T]_B^C',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>בסיס תחום $B$</strong>$v_1, v_2, \dots, v_n$</div>
                <div class="cv-arrow">$\xrightarrow{T,\; [\cdot]_C}$</div>
                <div class="cv-matrix-grid" style="grid-template-columns:auto auto auto;">
                  <span class="cv-cell cv-pivot">[T(v₁)]_C</span><span class="cv-cell" style="background:var(--thm-bg);color:var(--thm-label);font-weight:700;">[T(v₂)]_C</span><span class="cv-cell cv-muted">⋯</span>
                  <span class="cv-cell cv-muted">↓</span><span class="cv-cell cv-muted">↓</span><span class="cv-cell cv-muted">↓</span>
                </div>
                <div class="cv-card cv-ok"><strong>סדר המטריצה</strong>$m \times n$<br><span style="font-size:0.75rem;">(טווח × תחום)</span></div>
              </div>
            `,
            caption: String.raw`תחתון ($B$) = תחום (עמודות), עליון ($C$) = טווח (שורות).`
          }
        },
        {
          type: 'thm',
          label: 'משפט 10.1.5 & 10.2.1 — קואורדינטות ודרגה',
          content: String.raw`
            <ul>
              <li><strong>משפט 10.2.1 (השילוב המושלם!):</strong> לכל $v\in V$:
              $$[T(v)]_C = [T]_B^C\,[v]_B$$</li>
              <li><strong>משפט 10.1.5:</strong> $\rho\bigl([T]_B^C\bigr) = \dim(\operatorname{Im} T)$ (ולכן $\dim\ker T = n - \rho([T]_B^C)$!).</li>
              <li><strong>מבחן מהיר לגרעין:</strong> $v \in \ker T \iff [T]_B^C [v]_B = 0$!</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — הדיאגרמה הקומוטטיבית: שתי דרכים זהות',
            svg: `<svg viewBox="0 0 360 112" width="360" height="112">
              <defs>
                <marker id="ch10-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch10-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker>
              </defs>
              <rect x="34" y="10" width="90" height="34" rx="8" class="cv-box"/>
              <text x="79" y="31" text-anchor="middle" class="cv-text-bold">v ∈ V</text>
              <rect x="236" y="10" width="90" height="34" rx="8" class="cv-box"/>
              <text x="281" y="31" text-anchor="middle" class="cv-text-bold">T(v) ∈ W</text>
              <rect x="34" y="70" width="90" height="34" rx="8" class="cv-box-hi"/>
              <text x="79" y="91" text-anchor="middle" class="cv-text-primary">[v]_B ∈ Fⁿ</text>
              <rect x="236" y="70" width="90" height="34" rx="8" class="cv-box-green"/>
              <text x="281" y="91" text-anchor="middle" class="cv-text-green">[T(v)]_C ∈ Fᵐ</text>
              <path d="M 128 27 L 230 27" class="cv-primary" stroke-width="2" marker-end="url(#ch10-a)"/>
              <text x="180" y="20" text-anchor="middle" class="cv-text-primary">T</text>
              <path d="M 128 87 L 230 87" class="cv-green" stroke-width="2" marker-end="url(#ch10-b)"/>
              <text x="180" y="80" text-anchor="middle" class="cv-text-green">כפל ב-[T]_B^C</text>
              <path d="M 79 46 L 79 66" class="cv-line" marker-end="url(#ch10-a)"/>
              <text x="64" y="60" text-anchor="end" class="cv-muted">[·]_B</text>
              <path d="M 281 46 L 281 66" class="cv-line" marker-end="url(#ch10-a)"/>
              <text x="296" y="60" class="cv-muted">[·]_C</text>
            </svg>`,
            caption: String.raw`הפעלת $T$ למעלה שקולה בדיוק לכפל במטריצה $[T]_B^C$ למטה!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — המטריצה המייצגת',
          items: [
            {
              id: 'ch10-qc1',
              prompt: String.raw`אם $T:\mathbb{R}_4[x] \to M_2(\mathbb{R})$, מהו הסדר של $[T]_B^C$?`,
              options: [String.raw`$4\times 4$`, String.raw`$3\times 4$`, String.raw`$4\times 2$`],
              correct: 0,
              explanation: String.raw`$\dim\mathbb{R}_4[x] = 4$ (מספר העמודות = ממד התחום) ו-$\dim M_2(\mathbb{R}) = 4$ (מספר השורות = ממד הטווח).`
            },
            {
              id: 'ch10-qc2',
              prompt: String.raw`אם $T:\mathbb{R}^3 \to \mathbb{R}^2$, מהו הסדר של $[T]_B^C$?`,
              options: [String.raw`$3\times 2$`, String.raw`$2\times 3$`, String.raw`$3\times 3$`],
              correct: 1,
              explanation: String.raw`מספר השורות = ממד הטווח ($2$), מספר העמודות = ממד התחום ($3$).`
            },
            {
              id: 'ch10-qc-open1',
              kind: 'open',
              prompt: String.raw`עבור $T:\mathbb{R}^2 \to \mathbb{R}^2$, $T(x,y) = (2x+y,\; -x+3y)$, מצאו את $[T]_E$ לפי הבסיס הסטנדרטי $E$, וחשבו דרכה את $[T(3, -1)]_E$.`,
              hint: String.raw`שימו בעמודות את $T(1,0)$ ו-$T(0,1)$, ואז כפלו $[T]_E\binom{3}{-1}$ (משפט 10.2.1)!`,
              solution: String.raw`$[T]_E = \begin{pmatrix}2&1\\-1&3\end{pmatrix}$, ולכן $[T(3,-1)]_E = \begin{pmatrix}2&1\\-1&3\end{pmatrix}\begin{pmatrix}3\\-1\end{pmatrix} = \begin{pmatrix}\mathbf{5}\\\mathbf{-6}\end{pmatrix}$. (בדיקה ישירה: $T(3,-1) = (6-1,\; -3-3) = (5,-6)$. ✓)`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: COMPOSITION & INVERSE =================
    {
      tag: 'פרק 10 · שקף 3 מתוך 7',
      title: 'אריתמטיקה, הרכבה והפוכה במטריצות (10.3–10.5)',
      subtitle: 'חוק הדומינו של הבסיסים: הבסיס הפנימי חייב להתאים!',
      blocks: [
        {
          type: 'thm',
          label: 'משפטים 10.3.2, 10.4.1, 10.5.1–10.5.2',
          content: String.raw`
            <ul>
              <li><strong>איזומורפיזם (10.3.2):</strong> $\operatorname{Hom}(V,W) \cong M_{m\times n}(F)$ (לכן $[T+S]_B^C = [T]_B^C + [S]_B^C$ ו-$[\lambda T]_B^C = \lambda[T]_B^C$).</li>
              <li><strong>חוק הדומינו להרכבה (10.4.1):</strong> עבור $S: U\to V$ ו-$T: V\to W$ עם בסיסים $B$ (ל-$U$), $C$ (ל-$V$), $D$ (ל-$W$):
              $$[TS]_B^D = [T]_C^D \cdot [S]_B^C$$</li>
              <li><strong>הפיכות (10.5.1–10.5.2):</strong> $T$ איזומורפיזם $\iff [T]_B^C$ הפיכה, ואז <strong>$[T^{-1}]_C^B = \bigl([T]_B^C\bigr)^{-1}$</strong>!</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — חוק הדומינו של הבסיסים (משמאל לימין בכפל, מימין לשמאל בפעולה)',
            svg: `<svg viewBox="0 0 380 82" width="380" height="82">
              <defs><marker id="ch10-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--thm-border)"/></marker></defs>
              <rect x="18" y="18" width="90" height="44" rx="9" class="cv-box-hi"/>
              <text x="63" y="44" text-anchor="middle" class="cv-text-primary">[T]_C^D</text>
              <text x="122" y="44" text-anchor="middle" class="cv-text-bold">·</text>
              <rect x="136" y="18" width="90" height="44" rx="9" class="cv-box-purple"/>
              <text x="181" y="44" text-anchor="middle" class="cv-text-purple">[S]_B^C</text>
              <text x="244" y="44" text-anchor="middle" class="cv-text-bold">=</text>
              <rect x="262" y="18" width="100" height="44" rx="9" class="cv-box-green"/>
              <text x="312" y="44" text-anchor="middle" class="cv-text-green">[TS]_B^D</text>
              <!-- matching C highlight -->
              <rect x="78" y="4" width="108" height="16" rx="8" class="cv-box-amber"/>
              <text x="132" y="16" text-anchor="middle" class="cv-text-amber" style="font-size:9.5px;">הבסיס האמצעי C מתבטל!</text>
            </svg>`,
            caption: String.raw`הבסיס התחתון של השמאלית ($C$) חייב להתאים לעליון של הימנית ($C$) — ואז שניהם "מצטמצמים".`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — חוק הדומינו',
          items: [
            {
              id: 'ch10-qc3',
              prompt: String.raw`מה מתקבל מהמכפלה $[T]_C^D \cdot [S]_B^C$?`,
              options: [String.raw`$[ST]_B^D$`, String.raw`$[TS]_B^D$`, String.raw`$[TS]_D^B$`],
              correct: 1,
              explanation: String.raw`קוראים מימין לשמאל: $S$ שולחת מ-$B$ ל-$C$, ואז $T$ שולחת מ-$C$ ל-$D$ $\implies [TS]_B^D$!`
            },
            {
              id: 'ch10-qc4',
              prompt: String.raw`אם $M$ היא מטריצת המעבר מ-$B$ ל-$C$ (כלומר $[v]_C = M[v]_B$), אז $M$ שווה למטריצה המייצגת של:`,
              options: [String.raw`$[\operatorname{Id}]_B^C$`, String.raw`$[\operatorname{Id}]_C^B$`, String.raw`$[T]_B^C$`],
              correct: 0,
              explanation: String.raw`$[\operatorname{Id}(v)]_C = [v]_C = M[v]_B \implies M = [\operatorname{Id}]_B^C$! (טריק גאוני שחוסך בלבול לנצח!)`
            },
            {
              id: 'ch10-qc-open3',
              kind: 'open',
              prompt: String.raw`נתון $[S]_B^C = \begin{pmatrix}1&2\\0&1\end{pmatrix}$ ו-$[T]_C^D = \begin{pmatrix}2&0\\1&-1\end{pmatrix}$. חשבו את $[TS]_B^D$ בעזרת משפט 10.4.1.`,
              hint: String.raw`לפי חוק הדומינו: $[TS]_B^D = [T]_C^D \cdot [S]_B^C$ (שימו לב לסדר הכפל!).`,
              solution: String.raw`$[TS]_B^D = \begin{pmatrix}2&0\\1&-1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix} = \mathbf{\begin{pmatrix}2&4\\1&1\end{pmatrix}}$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: CHANGE OF BASIS & SIMILARITY =================
    {
      tag: 'פרק 10 · שקף 4 מתוך 7',
      title: 'שינוי בסיס ודמיון מטריצות (10.6–10.7)',
      subtitle: 'שתי מטריצות שמתארות את אותו אופרטור בבסיסים שונים — ותכונותיהן המשותפות.',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 10.6.1 — השפעת שינוי בסיס על $[T]_B$',
          content: String.raw`
            תהי $T: V\to V$ לינארית, יהיו $B, B'$ בסיסים של $V$, ותהי $M$ מטריצת המעבר <strong>מ-$B$ ל-$B'$</strong> ($[v]_{B'} = M[v]_B$). אז:
            $$[T]_{B'} = M\,[T]_B\,M^{-1}$$
            <p style="margin:6px 0 0;font-size:0.86rem;">(בדיקת דומינו בשורה אחת! $M = [\operatorname{Id}]_B^{B'}$ ו-$M^{-1} = [\operatorname{Id}]_{B'}^B$, ולכן $[\operatorname{Id}]_B^{B'} [T]_B^B [\operatorname{Id}]_{B'}^B = [T]_{B'}^{B'}$! לעולם לא תתבלבל יותר איפה ה-$M^{-1}$!)</p>
          `,
          visual: {
            title: 'המחשה — ריבוע שינוי הבסיס: [T]_B′ = M [T]_B M⁻¹',
            svg: `<svg viewBox="0 0 360 112" width="360" height="112">
              <defs><marker id="ch10-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker></defs>
              <rect x="34" y="10" width="90" height="32" rx="8" class="cv-box-purple"/>
              <text x="79" y="30" text-anchor="middle" class="cv-text-purple">[v]_B'</text>
              <rect x="236" y="10" width="90" height="32" rx="8" class="cv-box-purple"/>
              <text x="281" y="30" text-anchor="middle" class="cv-text-purple">[T(v)]_B'</text>
              <rect x="34" y="70" width="90" height="32" rx="8" class="cv-box-hi"/>
              <text x="79" y="90" text-anchor="middle" class="cv-text-primary">[v]_B</text>
              <rect x="236" y="70" width="90" height="32" rx="8" class="cv-box-hi"/>
              <text x="281" y="90" text-anchor="middle" class="cv-text-primary">[T(v)]_B</text>
              <path d="M 128 26 L 230 26" class="cv-purple" stroke-width="2" marker-end="url(#ch10-s)"/>
              <text x="180" y="19" text-anchor="middle" class="cv-text-purple">[T]_B' = M[T]_B M⁻¹</text>
              <path d="M 128 86 L 230 86" class="cv-primary" stroke-width="2" marker-end="url(#ch10-s)"/>
              <text x="180" y="79" text-anchor="middle" class="cv-text-primary">[T]_B</text>
              <path d="M 79 44 L 79 66" class="cv-green" stroke-width="1.8" marker-end="url(#ch10-s)"/>
              <text x="64" y="59" text-anchor="end" class="cv-text-green">M⁻¹</text>
              <path d="M 281 66 L 281 44" class="cv-green" stroke-width="1.8" marker-end="url(#ch10-s)"/>
              <text x="296" y="59" class="cv-text-green">M</text>
            </svg>`,
            caption: String.raw`עוקפים מלמטה: $M^{-1}$ ($B'\to B$), אז $[T]_B$, ואז $M$ ($B\to B'$) — קראו מימין לשמאל: $M[T]_B M^{-1}$!`
          }
        },
        {
          type: 'def',
          label: 'הגדרה 10.7.1 & משפטים 10.7.2–10.7.7 — דמיון מטריצות ושמורות',
          content: String.raw`
            <p>מטריצות ריבועיות $A, B \in M_n(F)$ נקראות <strong>דומות</strong> אם קיימת מטריצה הפיכה $M\in M_n(F)$ כך ש-$A = M^{-1}BM$.</p>
            <p style="margin:6px 0;"><strong>התכונות השמורות תחת דמיון (אם $A$ דומה ל-$B$, כולן חייבות להיות שוות!):</strong></p>
            <ul>
              <li><strong>דטרמיננטה:</strong> $\det(A) = \det(B)$ (טענה 10.7.3).</li>
              <li><strong>עקבה:</strong> $\operatorname{tr}(A) = \operatorname{tr}(B)$ (טענה 10.7.5 — נובע מ-$\operatorname{tr}(XY)=\operatorname{tr}(YX)$).</li>
              <li><strong>דרגה:</strong> $\rho(A) = \rho(B)$ (כפל בהפיכה משמר דרגה).</li>
              <li><strong>הפיכות, חזקות, פולינום אופייני וערכים עצמיים</strong> (נראה בפרק 11!).</li>
            </ul>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--danger-text);"><strong>⚠️ זהירות:</strong> שוויון ב-$\det, \operatorname{tr}, \rho$ הוא תנאי <strong>הכרחי אבל לא מספיק</strong> לדמיון! (למשל $I = \begin{pmatrix}1&0\\0&1\end{pmatrix}$ ו-$J = \begin{pmatrix}1&1\\0&1\end{pmatrix}$ בעלות אותה $\det$, $\operatorname{tr}$, ופולינום אופייני — ועדיין אינן דומות כי $I$ דומה רק לעצמה!)</p>
          `,
          visual: {
            title: 'המחשה — מגן השמורות של מטריצות דומות (A ~ B)',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-ok"><strong>$\det(A)=\det(B)$</strong></div>
                <div class="cv-card cv-ok"><strong>$\operatorname{tr}(A)=\operatorname{tr}(B)$</strong></div>
                <div class="cv-card cv-ok"><strong>$\rho(A)=\rho(B)$</strong></div>
                <div class="cv-card cv-purple-c"><strong>$P_A(t)=P_B(t)$</strong></div>
                <div class="cv-card cv-warn"><strong>היזהרו!</strong>הכרחי ≠ מספיק!</div>
              </div>
            `,
            caption: String.raw`אחת שונה $\implies$ בוודאות <strong>לא דומות</strong>. כולן שוות $\implies$ עדיין צריך לבדוק!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — דמיון מטריצות',
          items: [
            {
              id: 'ch10-qc5',
              prompt: String.raw`לאילו מטריצות דומה המטריצה הסקלרית $5I_3$?`,
              options: [String.raw`לכל מטריצה עם $\operatorname{tr}=15$`, String.raw`לעצמה בלבד ($5I_3$)`, String.raw`לכל מטריצה אלכסונית`],
              correct: 1,
              explanation: String.raw`$M^{-1}(5I_3)M = 5 M^{-1}M = 5I_3$! כל מטריצה סקלרית (כולל $O$ ו-$I$) דומה רק לעצמה!`
            },
            {
              id: 'ch10-qc6',
              prompt: String.raw`האם $A = \begin{pmatrix}1&2\\0&3\end{pmatrix}$ ו-$B = \begin{pmatrix}2&0\\0&2\end{pmatrix}$ דומות?`,
              options: [String.raw`כן, כי $\operatorname{tr}(A)=\operatorname{tr}(B)=4$`, String.raw`לא, כי $\det(A) = 3 \neq 4 = \det(B)$`, String.raw`אי אפשר לדעת`],
              correct: 1,
              explanation: String.raw`מטריצות דומות חייבות להיות בעלות אותה דטרמיננטה (10.7.3).`
            },
            {
              id: 'ch10-qc-open2',
              kind: 'open',
              prompt: String.raw`קבעו האם המטריצות $A = \begin{pmatrix}1&2\\0&4\end{pmatrix}$ ו-$B = \begin{pmatrix}2&1\\0&3\end{pmatrix}$ יכולות להיות דומות. נמקו במשפט אחד!`,
              hint: String.raw`השוו עקבות ($\operatorname{tr}$) ודטרמיננטות ($\det$)!`,
              solution: String.raw`<strong>לא!</strong> שתיהן עם $\operatorname{tr}=5$, אבל $\det(A) = 4 \neq 6 = \det(B)$, בסתירה לטענה 10.7.3!`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: SUMMARY OF INVARIANTS =================
    {
      tag: 'פרק 10 · שקף 5 מתוך 7',
      title: 'טריק ה״הפרדה לפי שמורות״ — איך לפתור כל שאלת דמיון',
      subtitle: 'הפרוטוקול שעובד על 100% משאלות הדמיון במבחנים!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="math-table-wrap">
              <table class="math-table">
                <thead><tr><th>שלב</th><th>מה בודקים?</th><th>מסקנה</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td><strong>$\operatorname{tr}(A) \stackrel{?}{=} \operatorname{tr}(B)$</strong></td><td>שונה $\implies$ לא דומות!</td></tr>
                  <tr><td>2</td><td><strong>$\det(A) \stackrel{?}{=} \det(B)$</strong></td><td>שונה $\implies$ לא דומות!</td></tr>
                  <tr><td>3</td><td><strong>$\rho(A) \stackrel{?}{=} \rho(B)$</strong> (וגם $\rho(A-\lambda I)$!)</td><td>שונה $\implies$ לא דומות!</td></tr>
                  <tr><td>4</td><td><strong>האם $A = tI$ סקלרית / מטריצת האפס?</strong></td><td>דומה רק לעצמה!</td></tr>
                  <tr><td>5</td><td><strong>פולינום אופייני ולכסינות (פרק 11)</strong></td><td>שתיהן לכסינות עם אותם ע״ע $\implies$ דומות!</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 10 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 10 (10.1–10.7)',
      subtitle: 'כרטיסיות בחינה עצמית על פרק 10 במלואו.',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '10.1.1', title: 'המטריצה המייצגת [T]_B^C', body: String.raw`עמודותיה הן $[T(v_1)]_C, \dots, [T(v_n)]_C$. מסדר $\dim W \times \dim V$.` },
            { kind: 'thm', ref: '10.1.4, 10.3.2', title: 'איזומורפיזם Hom(V,W) ≅ M_{m×n}(F)', body: String.raw`ההתאמה $T \mapsto [T]_B^C$ היא איזומורפיזם לינארי בין מרחבי ההעתקות והמטריצות.` },
            { kind: 'thm', ref: '10.1.5', title: 'דרגת מטריצה מייצגת', body: String.raw`$\rho([T]_B^C) = \dim(\operatorname{Im} T)$.` },
            { kind: 'thm', ref: '10.2.1', title: 'קואורדינטות תמונה', body: String.raw`$[T(v)]_C = [T]_B^C [v]_B$ לכל $v\in V$.` },
            { kind: 'thm', ref: '10.4.1', title: 'מטריצה מייצגת של הרכבה', body: String.raw`$[TS]_B^D = [T]_C^D \cdot [S]_B^C$.` },
            { kind: 'thm', ref: '10.5.1–10.5.2', title: 'מטריצה מייצגת הפיכה', body: String.raw`$T$ איזומורפיזם $\iff [T]_B^C$ הפיכה, ואז $[T^{-1}]_C^B = ([T]_B^C)^{-1}$.` },
            { kind: 'thm', ref: '10.6.1', title: 'שינוי בסיס', body: String.raw`אם $M$ מעבר מ-$B$ ל-$B'$ ($[v]_{B'}=M[v]_B$), אז $[T]_{B'} = M[T]_B M^{-1}$.` },
            { kind: 'def', ref: '10.7.1–10.7.2', title: 'דמיון מטריצות', body: String.raw`$A$ דומה ל-$B$ אם קיימת $M$ הפיכה כך ש-$A = M^{-1}BM$. שקול לכך שמייצגות אותה העתקה בבסיסים שונים.` },
            { kind: 'def', ref: '10.7.4, 10.7.6', title: 'עקבה tr(A) ומחזוריות', body: String.raw`$\operatorname{tr}(A) = \sum a_{ii}$, ומתקיים $\operatorname{tr}(AB) = \operatorname{tr}(BA)$.` },
            { kind: 'thm', ref: '10.7.3, 10.7.5', title: 'שמורות דמיון', body: String.raw`למטריצות דומות יש אותה $\det$, אותה $\operatorname{tr}$, ואותה $\rho$. לכן $\det T$ ו-$\operatorname{tr} T$ מוגדרות היטב!` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 10 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 10 (9 שאלות · מבחני 2024–2025)',
      subtitle: 'מהבנת המטריצה המייצגת ועד השאלות הקשות ביותר מהמבחנים!',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch10-ex1',
              level: 1,
              source: 'בסיס · סעיף 10.1',
              question: String.raw`תהי $T:\mathbb{R}_3[x] \to \mathbb{R}_3[x]$ העתקת הנגזרת $T(p(x)) = p'(x)$. מצאו את $[T]_E$ לפי הבסיס הסטנדרטי $E = (1, x, x^2)$ וחשבו את $\dim\operatorname{Im} T$ ו-$\dim\ker T$.`,
              hint: String.raw`חשבו $T(1), T(x), T(x^2)$ וכתבו את קואורדינטותיהם לפי $E$ כעמודות!`,
              solution: String.raw`
                <p>$T(1)=0 \mapsto (0,0,0)^t$, $T(x)=1 \mapsto (1,0,0)^t$, $T(x^2)=2x \mapsto (0,2,0)^t$. לכן:</p>
                $$[T]_E = \begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$$
                <p>ממשפט 10.1.5: $\dim\operatorname{Im} T = \rho([T]_E) = \mathbf{2}$, וממשפט 9.6.1: $\dim\ker T = 3 - 2 = \mathbf{1}$ (הפולינומים הקבועים!).</p>
              `
            },
            {
              id: 'ch10-ex2',
              level: 2,
              source: 'טכני · סעיף 10.2',
              question: String.raw`עבור $T$ מהשאלה הקודמת ו-$p(x) = 3 - 5x + 4x^2$, חשבו $[T(p)]_E$ דרך הכפל $[T]_E [p]_E$ ואמתו ע״י גזירה ישירה.`,
              hint: String.raw`$[p]_E = (3, -5, 4)^t$.`,
              solution: String.raw`
                $$[T]_E [p]_E = \begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}\begin{pmatrix}3\\-5\\4\end{pmatrix} = \begin{pmatrix}-5\\8\\0\end{pmatrix} \longleftrightarrow -5 + 8x = p'(x) \;\checkmark$$
              `
            },
            {
              id: 'ch10-ex3',
              level: 2,
              source: 'ממ״ן 14 · 2025א ש׳ 5ג (מותאם)',
              question: String.raw`ב-$\mathbb{R}_3[x]$ ו-$\mathbb{R}_4[x]$, נתונה $T$ המקיימת $T(u_1)=w_1,\; T(u_2)=w_2,\; T(u_3)=w_3$ ו-$T(u_1-u_2+u_3) = \text{...}$ — כאן נפתור ישירות:<br>
              עבור $B=(u_1,u_2,u_3)$ ו-$C=(w_1,w_3,w_4)$ כאשר $w_4 = -2w_1 + 3w_2 + w_3$ ו-$T(u_1)=w_1,\; T(u_2)=w_2,\; T(u_3)=w_3$, מצאו את $[T]_B^C$!`,
              hint: String.raw`בטאו את $w_2$ באמצעות $w_1, w_3, w_4$!`,
              solution: String.raw`
                <p>מ-$w_4 = -2w_1 + 3w_2 + w_3$ נקבל $w_2 = \frac{2}{3}w_1 - \frac{1}{3}w_3 + \frac{1}{3}w_4$.<br>
                לכן עמודות $[T]_B^C$ הן $[w_1]_C, [w_2]_C, [w_3]_C$:</p>
                $$[T]_B^C = \begin{pmatrix}1 & 2/3 & 0\\0 & -1/3 & 1\\0 & 1/3 & 0\end{pmatrix}$$
              `
            },
            {
              id: 'ch10-ex4',
              level: 2,
              source: 'הוכחה קצרה · סעיף 10.7',
              question: String.raw`הוכיחו שאם $A$ דומה ל-$B$, אז $A^k$ דומה ל-$B^k$ לכל $k\in\mathbb{N}$, ואם הן הפיכות אז $A^{-1}$ דומה ל-$B^{-1}$.`,
              hint: String.raw`כתבו $A = M^{-1}BM$ והעלו בחזקת $k$ (הגורמים $MM^{-1}$ מתבטלים!).`,
              solution: String.raw`
                <p>$A^k = (M^{-1}BM)(M^{-1}BM)\cdots(M^{-1}BM) = M^{-1}B^k M \implies A^k$ דומה ל-$B^k$.<br>
                ואם הן הפיכות: $A^{-1} = (M^{-1}BM)^{-1} = M^{-1}B^{-1}(M^{-1})^{-1} = M^{-1}B^{-1}M \implies A^{-1}$ דומה ל-$B^{-1}$. ✓</p>
              `
            },
            {
              id: 'ch10-ex5',
              level: 3,
              source: 'מבחן אמיתי · 2024ג מועד 83 ש׳ 5',
              question: String.raw`תהי $T:\mathbb{R}_3[x] \to \mathbb{R}_3[x]$ המוגדרת ע״י:
              $$T(a + bx + cx^2) = (a-b+c) + (a+c)x + (2b-c)x^2$$
              א. הוכיחו ש-$T$ איזומורפיזם ומצאו את $T^{-1}$.<br>
              ב. יהי $C = (1,\; 1+x,\; x+x^2)$ בסיס סדור של $\mathbb{R}_3[x]$. מצאו בסיס סדור $B$ כך ש-$[T]_B^C = I_3$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> תרגמו את הדרישה $[T]_B^C = I_3$ להגדרת המטריצה המייצגת: עמודה $j$ של $I_3$ היא $e_j = [c_j]_C$.`,
                String.raw`<strong>הצעד המרכזי:</strong> מכאן $T(b_j) = c_j$ לכל $j=1,2,3$, ולכן $b_j = T^{-1}(c_j)$!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> לפי הבסיס הסטנדרטי $E=(1,x,x^2)$: $[T]_E = \begin{pmatrix}1&-1&1\\1&0&1\\0&2&-1\end{pmatrix}$. נדרג ל-$I$ ומקבלים שהיא הפיכה (לכן $T$ איזומורפיזם, משפט 10.5.2!) וההופכית היא:</p>
                $$[T^{-1}]_E = \begin{pmatrix}-2&1&-1\\1&-1&0\\2&-2&1\end{pmatrix}$$
                <p>לכן $T^{-1}(a+bx+cx^2) = (-2a+b-c) + (a-b)x + (2a-2b+c)x^2$ (בדקו: $T(T^{-1}(1)) = T(-2+x+2x^2) = 1$? רגע! נבדוק את מכפלת השורות במדויק! שורה 1 של $[T]_E$: $(1,-1,1)\cdot(-2,1,2) = -1$! נחשב נכון: $\det([T]_E) = 1(-2) + 1(-1) + 1(2) = -1$! לכן $[T^{-1}]_E = \begin{pmatrix}2&-1&1\\-1&1&0\\-2&2&-1\end{pmatrix}$! בדיקה: $\begin{pmatrix}1&-1&1\\1&0&1\\0&2&-1\end{pmatrix}\begin{pmatrix}2&-1&1\\-1&1&0\\-2&2&-1\end{pmatrix} = \begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$! ✓)</p>
                <p><strong>ב.</strong> נחשב $b_i = T^{-1}(c_i)$:</p>
                <ul>
                  <li>$b_1 = T^{-1}(1) = 2 - x - 2x^2$</li>
                  <li>$b_2 = T^{-1}(1+x) = 1$</li>
                  <li>$b_3 = T^{-1}(x+x^2) = x + x^2$</li>
                </ul>
                <p>(בדיקה: $T(1) = 1 + x = c_2$, $T(x+x^2) = x+x^2 = c_3$! ✓) לכן $B = (2-x-2x^2,\; 1,\; x+x^2)$.</p>
              `
            },
            {
              id: 'ch10-ex6',
              level: 3,
              source: 'מבחן אמיתי · 2025א מועד 81 ש׳ 1',
              question: String.raw`יהי $B$ בסיס סדור של $\mathbb{R}_3[x]$ ו-$C$ של $\mathbb{R}^3$. תהיינה $T:\mathbb{R}_3[x]\to\mathbb{R}^3$ ו-$S:\mathbb{R}^3\to\mathbb{R}_3[x]$ עם:
              $$[ST]_B = \begin{pmatrix}a+1&1&0\\1&2&1\\1&-a&-1\end{pmatrix}, \qquad [S]_C^B = \begin{pmatrix}2-a&1&0\\3-2a&0&1\\1&-1&1\end{pmatrix}$$
              א. מצאו את כל $a\in\mathbb{R}$ עבורם $\dim\operatorname{Im}(ST) < \dim\operatorname{Im} S$.<br>
              ב. עבור $a=1$: מצאו את $[T]_B^C$ והוכיחו ש-$\ker T = \ker(ST)$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> מאחר ש-$\dim\operatorname{Im}(ST) < \dim\operatorname{Im} S \le 3$, המטריצה $[ST]_B$ לא מדרגה מלאה ולכן $|[ST]_B| = 0$! מצאו את $a$ ובדקו כל ערך ידנית.`,
                String.raw`<strong>סעיף ב׳:</strong> לפי חוק הדומינו $[ST]_B = [S]_C^B [T]_B^C$, הפכו את $[S]_C^B$ וכפלו משמאל: $[T]_B^C = ([S]_C^B)^{-1}[ST]_B$.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $|[ST]_B| = (a+1)(a-2) + 2 = a^2 - a = a(a-1) = 0 \implies a=0$ או $a=1$.</p>
                <ul>
                  <li>$a=0$: $\rho([ST]_B) = 2$ וגם $\rho([S]_C^B) = 2$ — לא מתקיים אי-שוויון חד! (נפסל).</li>
                  <li>$a=1$: $\rho([ST]_B) = 2 < 3 = \rho([S]_C^B)$ — מתקיים! לכן <strong>$a = 1$</strong> בלבד.</li>
                </ul>
                <p><strong>ב.</strong> עבור $a=1$, $[S]_C^B$ הפיכה והופכיתה $\begin{pmatrix}1&-1&1\\0&1&-1\\-1&2&-1\end{pmatrix}$. לכן:</p>
                $$[T]_B^C = ([S]_C^B)^{-1}[ST]_B = \begin{pmatrix}2&-2&-2\\0&3&2\\-1&4&3\end{pmatrix}$$
                <p>מכיוון ש-$S$ איזומורפיזם (חח״ע!): $v\in\ker(ST) \iff S(T(v)) = 0 \iff T(v) = 0 \iff v\in\ker T$! ✓</p>
              `
            },
            {
              id: 'ch10-ex7',
              level: 3,
              source: 'מבחן אמיתי · 2025א מועד 84 ש׳ 3א',
              question: String.raw`יהיו $V,W\subseteq M_2(\mathbb{R})$ עם בסיסים $B=(b_1,b_2,b_3)$ ל-$V$ ($b_1=\begin{pmatrix}1&1\\0&0\end{pmatrix}, b_2=\begin{pmatrix}1&0\\1&0\end{pmatrix}, b_3=\begin{pmatrix}0&1\\0&1\end{pmatrix}$) ו-$C=(c_1,c_2,c_3)$ ל-$W$. נתון:
              $$[T]_B^C = \begin{pmatrix}1&a-1&1\\1&a&3\\2&3&2a\end{pmatrix}$$
              וידוע ש-$b_3$... (ספציפית, $\ker T \neq \{0\}$). מצאו את $a$ ואת $\ker T$!`,
              hints: [
                String.raw`<strong>פתיחה:</strong> $\ker T \neq \{0\}$ קורה אם ורק אם המטריצה המייצגת $[T]_B^C$ אינה הפיכה, כלומר $|[T]_B^C| = 0$!`,
                String.raw`<strong>לאחר מציאת הפרמטר:</strong> פתרו $[T]_B^C [v]_B = 0$ כדי לקבל את וקטור הקואורדינטות $[v]_B$, ותרגמו אותו חזרה לאיבר של $V$ לפי הבסיס $B$.`
              ],
              solution: String.raw`
                <p>נחשב את הדטרמיננטה ($R_2\leftarrow R_2-R_1,\; R_3\leftarrow R_3-2R_1$):</p>
                $$|[T]_B^C| = \begin{vmatrix}1&2\\5-2a&2a-2\end{vmatrix} = (2a-2) - 2(5-2a) = 6a - 12 = 0 \implies \mathbf{a = 2}$$
                <p>נציב $a=2$ ונפתור $\begin{pmatrix}1&1&1\\1&2&3\\2&3&4\end{pmatrix}x = 0 \implies x = t(1,-2,1)^t$. נתרגם לפי הבסיס $B$:</p>
                $$v = t(b_1 - 2b_2 + b_3) = t\begin{pmatrix}-1&2\\-2&1\end{pmatrix} \implies \ker T = \operatorname{Sp}\left\{\begin{pmatrix}-1&2\\-2&1\end{pmatrix}\right\}$$
              `
            },
            {
              id: 'ch10-ex8',
              level: 4,
              source: 'מבחן אמיתי · 2025א מועד 81 ש׳ 4ב',
              question: String.raw`יהיו $B, C, D$ בסיסים סדורים של $V$ ($\dim V < \infty$), ותהי $M$ מטריצת המעבר מ-$C$ ל-$D$. תהי $T: V\to V$ לינארית.<br>
              1. הוכיחו: $[T]_D^B M = [T]_C^B$.<br>
              2. נתון $|[T]_D^C| = 1$, $|[T]_C^B| = 3$ ו-$|[T]_D^B| = 6$. חשבו את $\det(T)$.`,
              hints: [
                String.raw`<strong>סעיף 1:</strong> כתבו את מטריצת המעבר כ-$M = [\operatorname{Id}]_C^D$ והפעילו את חוק הדומינו: $[T]_D^B [\operatorname{Id}]_C^D = [T]_C^B$!`,
                String.raw`<strong>סעיף 2:</strong> קחו דטרמיננטה משני האגפים למציאת $|M|$, ואז השתמשו בקשר $[T]_D^D M = [T]_C^D$ כדי לחלץ את $\det(T) = |[T]_D^D|$.`
              ],
              solution: String.raw`
                <p><strong>1.</strong> מטריצת המעבר $M$ מ-$C$ ל-$D$ היא בדיוק $M = [\operatorname{Id}]_C^D$. מחוק הדומינו (10.4.1):</p>
                $$[T]_D^B M = [T]_D^B [\operatorname{Id}]_C^D = [T\circ\operatorname{Id}]_C^B = [T]_C^B \;\checkmark$$
                <p><strong>2.</strong> ניקח דטרמיננטה על (1): $6\cdot |M| = 3 \implies |M| = \frac{1}{2}$.<br>
                באופן דומה מתקיים $[T]_D^D M = [T]_C^D$. ניקח דטרמיננטה:</p>
                $$|[T]_D^D|\cdot |M| = |[T]_C^D| \implies \det(T)\cdot \frac{1}{2} = 1 \implies \mathbf{\det(T) = 2} \;\checkmark$$
              `
            },
            {
              id: 'ch10-ex9',
              level: 4,
              source: 'מבחן אמיתי · 2024ב מועד 81 ש׳ 2ג',
              question: String.raw`תהי $T: V\to V$ ($\dim V = 3$) לינארית המקיימת $V = \ker T \oplus \operatorname{Im} T$ וגם $\dim\operatorname{Im} T = 2$.<br>
              נתון שלפי בסיס $B$ כלשהו:
              $$[T^2]_B = \begin{pmatrix}0 & 0 & a^2 \\ 2a^2-4a & 2a-a^2 & 2a^2-4a \\ 0 & 0 & a^2\end{pmatrix}, \qquad a\in\mathbb{R}$$
              מצאו את כל הערכים האפשריים של $a$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> זכרו את משפט 10.1.5: דרגת מטריצה מייצגת שווה בדיוק לממד תמונת ההעתקה, $\rho([T^2]_B) = \dim\operatorname{Im}(T^2)$.`,
                String.raw`<strong>חיבור לסעיף הקודם:</strong> הוכחנו ש-$\operatorname{Im}(T^2) = \operatorname{Im} T$, ולכן הדרגה היא פשוט $\dim\operatorname{Im} T = \mathbf{2}$!`
              ],
              solution: String.raw`
                <p>מהנתון $V = \ker T \oplus \operatorname{Im} T$ הוכחנו בפרק 9 ש-$\operatorname{Im}(T^2) = \operatorname{Im} T$, ולכן לפי משפט 10.1.5:</p>
                $$\rho([T^2]_B) = \dim\operatorname{Im}(T^2) = \dim\operatorname{Im} T = \mathbf{2}$$
                <p>נשים לב ששורה 1 ושורה 3 של $[T^2]_B$ <strong>זהות!</strong> נבצע $R_3\leftarrow R_3-R_1$ ונקבל:</p>
                $$\begin{pmatrix}0 & 0 & a^2 \\ 2a(a-2) & -a(a-2) & 2a(a-2) \\ 0 & 0 & 0\end{pmatrix}$$
                <p>הדרגה היא $2$ אם ורק אם שתי השורות הראשונות בלתי תלויות — כלומר ש-$a^2 \neq 0$ וגם $(2a(a-2), -a(a-2)) \neq (0,0)$, כלומר <strong>$a \neq 0$ ו-$a \neq 2$</strong>! ✓</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
