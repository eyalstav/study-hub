window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch03 = {
  id: 'ch03',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 3 · שקף 1 מתוך 7',
      title: 'מטריצות — מבוא וסרטונים',
      subtitle: 'אלגברה של מטריצות, אי-חילופיות, מטריצות הפיכות, אלמנטריות ומשפט 3.10.6 הגדול.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>בפרק 1 המטריצות היו רק "טבלה מסודרת" של מקדמים. בפרק 3 המטריצות הופכות ל<strong>יצורים אלגבריים בפני עצמם</strong> שאפשר לחבר, לשחלף, לכפול, להעלות בחזקה — ולפעמים להפוך! זה אחד הפרקים הכי חשובים בקורס כי כמעט כל שאלה תיאורטית במבחן משתמשת במכפלות מטריצות, שחלוף ו<strong>משפט 3.10.6</strong>.</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>3.1–3.3 · יסודות ושחלוף</strong>
                <span>שוויון, אלכסון ראשי/משני, מטריצה סימטרית, חיבור וכפל בסקלר.</span>
              </div>
              <div class="roadmap-step">
                <strong>3.4–3.5 · כפל מטריצות</strong>
                <span>הגדרת $AB$, שורות/עמודות של $AB$, $(AB)^t = B^t A^t$ ואין חילופיות!</span>
              </div>
              <div class="roadmap-step">
                <strong>3.6–3.7 · מטריצות ריבועיות</strong>
                <span>מתחלפות, סקלריות (3.6.4), חזקות, אלכסוניות וכתיב וקטורי $Ax=b$.</span>
              </div>
              <div class="roadmap-step">
                <strong>3.8–3.10 · הפיכות ואלמנטריות</strong>
                <span>מציאת $A^{-1}$, מטריצות אלמנטריות ו-11 התנאים השקולים של 3.10.6!</span>
              </div>
            </div>
          `
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 3',
          intro: 'מומלץ לראות את האינטואיציה של 3Blue1Brown לכפל מטריצות ולמטריצות הפיכות יחד עם ההגדרות המדויקות מהטכניון.',
          items: [
            {
              id: 'XkY2DOUCWMU',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Matrix multiplication as composition (Chapter 4)',
              note: 'מסביר בבהירות מדהימה למה כפל מטריצות מוגדר ככה ולמה AB ≠ BA.'
            },
            {
              id: 'V-SKHZWZgMU',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '206 - מטריצות הפיכות - הקדמה',
              note: 'הקדמה מצוינת בעברית למושג ההפיכות והקשר למערכות משוואות.'
            },
            {
              id: 'GTkZVPfEaIc',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '207 - מטריצות הפיכות - הגדרה',
              note: 'הגדרה פורמלית ודוגמאות בסיסיות בעברית למטריצות הפיכות.'
            },
            {
              id: 'uQhTuRlWMxw',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Inverse matrices, column space and null space (Chapter 7)',
              note: 'נותן תמונה שלמה על הפיכות, תלות עמודות והגרעין — מצוין לקראת פרקים 8–9.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: BASICS & TRANSPOSE =================
    {
      tag: 'פרק 3 · שקף 2 מתוך 7',
      title: 'סימון, שחלוף, חיבור וכפל בסקלר (3.1–3.3)',
      subtitle: 'הפעולות שמתנהגות "בדיוק כמו מספרים" — והכוח של המטריצה המשוחלפת.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>נסמן ב-$M_{m\times n}(F)$ את אוסף כל המטריצות מסדר $m\times n$ מעל שדה $F$, וב-$M_n(F)$ את אוסף המטריצות הריבועיות מסדר $n\times n$.</p>
            <div class="two-col">
              <div class="mini-card">
                <h4>הגדרות מבנה (3.2.1–3.2.6)</h4>
                <ul>
                  <li><strong>שורה / עמודה:</strong> $A_{[i]}^r$ השורה ה-$i$, ו-$A_{[j]}^c$ העמודה ה-$j$.</li>
                  <li><strong>המטריצה המשוחלפת $A^t$:</strong> מסדר $n\times m$ המקיימת $[A^t]_{ij} = [A]_{ji}$.</li>
                  <li><strong>אלכסון ראשי:</strong> $(a_{11},a_{22},\dots,a_{nn})$.</li>
                  <li><strong>אלכסון משני:</strong> $(a_{1,n}, a_{2,n-1},\dots,a_{n,1})$.</li>
                  <li><strong>סימטרית:</strong> $A^t = A$ (מחייב ריבועית!).</li>
                </ul>
              </div>
              <div class="mini-card">
                <h4>תכונות השחלוף והחיבור</h4>
                <ul>
                  <li>$(A^t)^t = A$ (טענה 3.2.4).</li>
                  <li>$(sA)^t = sA^t$ ו-$(A+B)^t = A^t + B^t$ (משפט 3.3.7).</li>
                  <li>חיבור וכפל בסקלר מוגדרים <strong>רכיב-רכיב</strong> ומקיימים סגירות, חילופיות, קיבוציות, איבר אפס $O_{m\times n}$, נגדי $-A$ ופילוג (3.3.3, 3.3.5).</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'תכונה קטנה שחוזרת במבחנים: עקבה $\operatorname{tr}(A)$',
          content: String.raw`
            ה<strong>עקבה</strong> של מטריצה ריבועית $A = [a_{ij}]$ היא סכום איברי האלכסון הראשי: $\operatorname{tr}(A) = \sum_{i=1}^n a_{ii}$.<br>
            הכללים החשובים שלה (שמופיעים תדיר במבחני 2024–2025!):
            <br>• $\operatorname{tr}(A+B) = \operatorname{tr}(A) + \operatorname{tr}(B)$ ו-$\operatorname{tr}(cA) = c\,\operatorname{tr}(A)$
            <br>• $\operatorname{tr}(A^t) = \operatorname{tr}(A)$
            <br>• <strong>$\operatorname{tr}(AB) = \operatorname{tr}(BA)$</strong> (אפילו כש-$AB \neq BA$!)
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — שחלוף ועקבה',
          items: [
            {
              id: 'ch03-qc5',
              prompt: String.raw`אם $A$ סימטרית ($A^t = A$) ו-$\operatorname{tr}(A) = 5$, מהי $\operatorname{tr}(3A^t)$?`,
              options: [String.raw`$5$`, String.raw`$15$`, String.raw`$5^3$`, String.raw`לא ניתן לדעת`],
              correct: 1,
              explanation: String.raw`$\operatorname{tr}(3A^t) = 3\operatorname{tr}(A^t) = 3\operatorname{tr}(A) = 15$.`
            },
            {
              id: 'ch03-qc-open3',
              kind: 'open',
              prompt: String.raw`עבור $A = \begin{pmatrix}1&3\\0&-2\end{pmatrix}$, חשבו את $A^t$ ואת $A + A^t$, ואמתו ש-$A + A^t$ סימטרית.`,
              hint: String.raw`החליפו שורות בעמודות לקבלת $A^t$, חברו רכיב-רכיב, ובדקו ש-$(A+A^t)^t = A+A^t$.`,
              solution: String.raw`$A^t = \begin{pmatrix}1&0\\3&-2\end{pmatrix}$, ולכן $A+A^t = \begin{pmatrix}2&3\\3&-4\end{pmatrix}$. השחלוף של התוצאה זהה לעצמה ($\left(\begin{smallmatrix}2&3\\3&-4\end{smallmatrix}\right)^t = \left(\begin{smallmatrix}2&3\\3&-4\end{smallmatrix}\right)$), לכן היא <strong>סימטרית</strong>! ✓`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: MATRIX MULTIPLICATION + LAB =================
    {
      tag: 'פרק 3 · שקף 3 מתוך 7',
      title: 'כפל מטריצות ותכונותיו (3.4–3.5)',
      subtitle: 'שורה × עמודה, למה הסדר קריטי, ואיך עובדים עם למה 3.4.3.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 3.4.2 — מכפלת מטריצות',
          content: String.raw`
            עבור $A = [a_{ij}]$ מסדר $m\times n$ ו-$B = [b_{ij}]$ מסדר $n\times q$ (מספר <strong>העמודות</strong> של $A$ שווה למספר <strong>השורות</strong> של $B$), המכפלה $C = AB$ היא מטריצה מסדר $m\times q$ שבה:
            $$c_{ij} = \sum_{k=1}^n a_{ik} b_{kj} = A_{[i]}^r \cdot B_{[j]}^c$$
          `,
          visual: {
            title: 'המחשה — התאמת ממדים וכפל שורה × עמודה',
            svg: `<svg viewBox="0 0 380 100" width="380" height="100">
              <!-- A: m x n -->
              <rect x="20" y="20" width="84" height="54" rx="5" class="cv-box"/>
              <rect x="20" y="34" width="84" height="14" class="cv-box-hi"/>
              <text x="62" y="45" text-anchor="middle" class="cv-text-primary">שורה i</text>
              <text x="62" y="14" text-anchor="middle" class="cv-text-bold">A (m × n)</text>
              <text x="116" y="51" text-anchor="middle" class="cv-text-bold">·</text>
              <!-- B: n x q -->
              <rect x="130" y="16" width="66" height="62" rx="5" class="cv-box"/>
              <rect x="160" y="16" width="18" height="62" class="cv-box-purple"/>
              <text x="169" y="51" text-anchor="middle" class="cv-text-purple" style="font-size:9px;">cⱼ</text>
              <text x="163" y="11" text-anchor="middle" class="cv-text-bold">B (n × q)</text>
              <text x="212" y="51" text-anchor="middle" class="cv-text-bold">=</text>
              <!-- C: m x q -->
              <rect x="228" y="20" width="76" height="54" rx="5" class="cv-box"/>
              <rect x="262" y="34" width="18" height="14" class="cv-box-green"/>
              <text x="271" y="44" text-anchor="middle" class="cv-text-green" style="font-size:9px;">cᵢⱼ</text>
              <text x="266" y="14" text-anchor="middle" class="cv-text-bold">AB (m × q)</text>
              <!-- inner dims badge -->
              <rect x="44" y="82" width="240" height="16" rx="8" class="cv-box-amber"/>
              <text x="164" y="94" text-anchor="middle" class="cv-text-amber" style="font-size:10px;">הפנימיים (n) חייבים להיות שווים: (m×n)·(n×q)</text>
            </svg>`,
            caption: String.raw`המכפלה הסקלרית של שורה $i$ מ-$A$ בעמודה $j$ מ-$B$ נכנסת בדיוק לתא $(i,j)$ של $AB$.`
          }
        },
        {
          type: 'thm',
          label: 'הכללים המרכזיים של כפל מטריצות (3.4.3–3.5.6)',
          content: String.raw`
            <ul>
              <li><strong>למה 3.4.3:</strong> השורה ה-$i$ של $AB$ היא $A_{[i]}^r \cdot B$. העמודה ה-$j$ של $AB$ היא $A \cdot B_{[j]}^c$.</li>
              <li><strong>מסקנה 3.4.4:</strong> שורת אפסים ב-$A$ יוצרת שורת אפסים ב-$AB$. עמודת אפסים ב-$B$ יוצרת עמודת אפסים ב-$AB$.</li>
              <li><strong>שחלוף מכפלה (3.4.5):</strong> <strong>$(AB)^t = B^t A^t$</strong> (הסדר מתהפך!).</li>
              <li><strong>קיבוציות (3.5.1):</strong> $(AB)C = A(BC)$.</li>
              <li><strong>פילוג (3.5.5):</strong> $A(B+C) = AB + AC$ ו-$(A+B)C = AC + BC$.</li>
              <li><strong>יחידה $I_n$ (3.5.3):</strong> $I_m A_{m\times n} = A_{m\times n} = A_{m\times n} I_n$.</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — בשחלוף מכפלה הסדר מתהפך',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>$(A \cdot B)^t$</strong><span style="font-size:0.78rem;color:var(--text-muted);">$A$ ואז $B$</span></div>
                <div class="cv-arrow">＝</div>
                <div class="cv-card cv-purple-c"><strong>$B^t \cdot A^t$</strong><span style="font-size:0.78rem;color:var(--text-muted);">$B^t$ ואז $A^t$</span></div>
                <div class="cv-card cv-no"><strong>זהירות:</strong>$AB \neq BA$ בדרך כלל!</div>
              </div>
            `,
            caption: String.raw`חשבו על גרביים ונעליים: להפוך פעולה כפולה הופך את סדר המטריצות.`
          }
        },
        {
          type: 'tip',
          label: '⚠️ 3 טעויות קטלניות באלגברה של מטריצות!',
          content: String.raw`
            <ol>
              <li><strong>אין חילופיות:</strong> בדרך כלל $AB \neq BA$! לכן $(A+B)^2 = A^2 + AB + BA + B^2$ (ולא $2AB$!), ו-$(A-B)(A+B) = A^2 + AB - BA - B^2$!</li>
              <li><strong>יש מחלקי אפס:</strong> ייתכן ש-$AB = O$ גם כש-$A \neq O$ ו-$B \neq O$ (נסו את הדוגמה בווידג׳ט!).</li>
              <li><strong>אין צמצום סתם:</strong> מ-$AB = AC$ לא נובע ש-$B = C$, אלא רק אם $A$ <strong>הפיכה</strong> (טענה 3.8.3)!</li>
            </ol>
          `
        },
        {
          type: 'widget',
          name: 'matrix-lab'
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — כפל ושחלוף',
          items: [
            {
              id: 'ch03-qc1',
              prompt: String.raw`אם $A$ מסדר $2\times 3$ ו-$B$ מסדר $3\times 5$, מהו הסדר של $(AB)^t$?`,
              options: [String.raw`$2\times 5$`, String.raw`$5\times 2$`, String.raw`$3\times 3$`, String.raw`לא מוגדר`],
              correct: 1,
              explanation: String.raw`$AB$ מסדר $2\times 5$, ולכן שחלופו $(AB)^t$ מסדר $5\times 2$ (וגם $B^t A^t$ מסדר $(5\times 3)(3\times 2)=5\times 2$).`
            },
            {
              id: 'ch03-qc2',
              prompt: String.raw`האם השוויון $(A + B)^2 = A^2 + 2AB + B^2$ נכון לכל זוג מטריצות ריבועיות $A,B$?`,
              options: [String.raw`כן, תמיד`, String.raw`רק כש-$A$ ו-$B$ הפיכות`, String.raw`רק כש-$A$ ו-$B$ מתחלפות ($AB = BA$)`, String.raw`אף פעם לא`],
              correct: 2,
              explanation: String.raw`$(A+B)^2 = A^2 + AB + BA + B^2$, והוא שווה ל-$A^2+2AB+B^2$ אם ורק אם $AB = BA$!`
            },
            {
              id: 'ch03-qc-open1',
              kind: 'open',
              prompt: String.raw`עבור $A = \begin{pmatrix}1&2\\0&-1\end{pmatrix}$ ו-$B = \begin{pmatrix}2&1\\1&0\end{pmatrix}$, חשבו את $AB$ ואמתו ש-$(AB)^t = B^t A^t$.`,
              hint: String.raw`כפלו שורה בעמודה עבור $AB$, שחלפו אותה, והשוו למכפלת $B^t$ ב-$A^t$!`,
              solution: String.raw`$AB = \begin{pmatrix}4&1\\-1&0\end{pmatrix} \implies (AB)^t = \begin{pmatrix}4&-1\\1&0\end{pmatrix}$. מצד שני $B^t A^t = \begin{pmatrix}2&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\2&-1\end{pmatrix} = \begin{pmatrix}4&-1\\1&0\end{pmatrix}$. ✓`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: SQUARE MATRICES & VECTOR FORM =================
    {
      tag: 'פרק 3 · שקף 4 מתוך 7',
      title: 'מטריצות ריבועיות, מתחלפות וכתיב וקטורי (3.6–3.7)',
      subtitle: 'מטריצות סקלריות, חזקות, אלכסוניות וחיבור $Ax = b$ לפרק 2.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>מטריצות מתחלפות וסקלריות (3.6.2–3.6.4)</h4>
                <p>מטריצות ריבועיות $A, B \in M_n(F)$ נקראות <strong>מתחלפות</strong> אם $AB = BA$.</p>
                <p>כל מטריצה סקלרית $tI$ מתחלפת עם כל מטריצה $A$ (מסקנה 3.6.3).</p>
                <p style="margin:0;"><strong>משפט 3.6.4 (חשוב!):</strong> אם $C\in M_n(F)$ מתחלפת עם <em>כל</em> מטריצה ריבועית מסדר $n$, אז $C$ היא בהכרח <strong>סקלרית</strong> ($C = tI$).</p>
              </div>
              <div class="mini-card">
                <h4>חזקות ואלכסוניות (3.6.5–3.6.8)</h4>
                <p>$A^0 = I$, ו-$A^n = A^{n-1}A$ לכל $n>0$. כל שתי חזקות של אותה מטריצה $A$ מתחלפות: $A^p A^q = A^{p+q} = A^q A^p$.</p>
                <p style="margin:0;">כפל במטריצה <strong>אלכסונית</strong> $B = \operatorname{diag}(b_1,\dots,b_n)$: <strong>מימין</strong> ($AB$) כופל כל <em>עמודה</em> $j$ ב-$b_j$. <strong>משמאל</strong> ($BA$) כופל כל <em>שורה</em> $i$ ב-$b_i$!</p>
              </div>
            </div>
          `
        },
        {
          type: 'def',
          label: 'סעיף 3.7 — הכתיב הווקטורי של מערכת לינארית',
          content: String.raw`
            כל מערכת של $m$ משוואות ב-$n$ נעלמים נכתבת בקיצור כ-
            $$Ax = b$$
            כאשר $A \in M_{m\times n}(F)$, $x \in F^n$ (וקטור עמודה של הנעלמים), ו-$b \in F^m$.
            <br>מכאן מקבלים שתי תכונות קצרות וזהובות:
            <br>• אם $x_1, x_2$ פתרונות של $Ax = 0$ $\implies$ כל צירוף לינארי $s x_1 + t x_2$ פתרון.
            <br>• אם $x_p$ פתרון פרטי של $Ax = b$, אז <strong>כל</strong> פתרון הוא $x = x_p + x_h$ כאשר $Ax_h = 0$!
          `,
          visual: {
            title: 'המחשה — Ax הוא צירוף לינארי של עמודות A',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-matrix-grid" style="grid-template-columns:auto auto;">
                  <span class="cv-cell cv-pivot">c₁</span><span class="cv-cell" style="background:var(--thm-bg);color:var(--thm-label);font-weight:700;">c₂</span>
                  <span class="cv-cell cv-muted">↓</span><span class="cv-cell cv-muted">↓</span>
                </div>
                <span class="cv-arrow">·</span>
                <div class="cv-matrix-grid" style="grid-template-columns:auto;">
                  <span class="cv-cell">x₁</span><span class="cv-cell">x₂</span>
                </div>
                <span class="cv-arrow">＝</span>
                <div class="cv-card cv-ok"><strong>$x_1 \mathbf{c}_1 + x_2 \mathbf{c}_2 = \mathbf{b}$</strong></div>
              </div>
            `,
            caption: String.raw`הנעלמים $x_j$ הם המשקולות של עמודות המטריצה $A$.`
          }
        },
        {
          type: 'tip',
          label: 'טריק הוכחה חוזר: $A$ מתחלפת עם $B$ $\implies$ גם $A$ עם $B^k$',
          content: String.raw`אם $AB = BA$, אז באינדוקציה $AB^k = B^k A$ (ובאופן דומה, אם $B$ הפיכה אז גם $AB^{-1} = B^{-1}A$, פשוט כופלים משמאל ומימין ב-$B^{-1}$!). זה גם נותן $(AB)^k = A^k B^k$ <strong>רק כש-$A$ ו-$B$ מתחלפות!</strong>`
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — מתחלפות וסקלריות',
          items: [
            {
              id: 'ch03-qc6',
              prompt: String.raw`מטריצה $C \in M_n(\mathbb{R})$ מתחלפת עם <strong>כל</strong> מטריצה ב-$M_n(\mathbb{R})$. מה חייב להיות $C$?`,
              options: [String.raw`הפיכה`, String.raw`סימטרית בלבד`, String.raw`סקלרית ($C = tI$)`, String.raw`מטריצת האפס`],
              correct: 2,
              explanation: String.raw`לפי משפט 3.6.4, המטריצות היחידות שמתחלפות עם כל המטריצות הן המטריצות הסקלריות $tI$!`
            },
            {
              id: 'ch03-qc-open4',
              kind: 'open',
              prompt: String.raw`בדקו האם המטריצות $A = \begin{pmatrix}1&2\\0&1\end{pmatrix}$ ו-$B = \begin{pmatrix}1&0\\1&1\end{pmatrix}$ מתחלפות ($AB \stackrel{?}{=} BA$).`,
              hint: String.raw`חשבו גם $AB$ וגם $BA$ והשוו איבר-איבר.`,
              solution: String.raw`$AB = \begin{pmatrix}3&2\\1&1\end{pmatrix}$ בעוד $BA = \begin{pmatrix}1&2\\1&3\end{pmatrix} \neq AB$. לכן הן <strong>אינן מתחלפות</strong>!`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: INVERTIBLE, ELEMENTARY & 3.10.6 =================
    {
      tag: 'פרק 3 · שקף 5 מתוך 7',
      title: 'מטריצות הפיכות, אלמנטריות ומשפט 3.10.6 הגדול (3.8–3.10)',
      subtitle: 'המשפט הכי מצוטט בבחינות באלגברה לינארית 1.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 3.8.2 & 3.9.1 — מטריצה הפיכה ומטריצה אלמנטרית',
          content: String.raw`
            <p><strong>מטריצה הפיכה (רגולרית):</strong> מטריצה ריבועית $A\in M_n(F)$ הפיכה אם קיימת $B\in M_n(F)$ כך ש-$AB = BA = I$. אז $B$ יחידה ומסומנת $A^{-1}$.</p>
            <p style="margin:0;"><strong>מטריצה אלמנטרית $I(\varphi)$:</strong> מטריצה המתקבלת מ-$I_n$ על ידי פעולת שורה אלמנטרית יחידה $\varphi$. <strong>כפל משמאל ב-$I(\varphi)$</strong> מבצע את $\varphi$ על שורות $A$ (טענה 3.9.3): $\varphi(A) = I(\varphi)\cdot A$.</p>
          `,
          visual: {
            title: 'המחשה — הופכית (הלוך וחזור ל-I) ומטריצה אלמנטרית',
            html: String.raw`
              <div class="cv-flow" style="gap:12px;">
                <div class="cv-card cv-hi"><strong>$A \cdot A^{-1} = A^{-1} \cdot A = I$</strong><span style="font-size:0.78rem;color:var(--text-muted);">כפל בהופכית ״מבטל״ את $A$</span></div>
                <div class="cv-arrow">|</div>
                <div class="cv-card cv-purple-c"><strong>$I(\varphi) \cdot A = \varphi(A)$</strong><span style="font-size:0.78rem;color:var(--text-muted);">כפל משמאל מבצע פעולת שורה</span></div>
              </div>
            `,
            caption: String.raw`מטריצה אלמנטרית היא ״אריזה״ של פעולת שורה אחת בתוך מטריצה.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 3.8.4 — חוקי ההופכי (שווה לזכור כמו לוח הכפל)',
          content: String.raw`
            <ul>
              <li>$(A^{-1})^{-1} = A$.</li>
              <li>$A$ הפיכה $\iff A^t$ הפיכה, ואז <strong>$(A^t)^{-1} = (A^{-1})^t$</strong>.</li>
              <li>אם $A,B$ הפיכות מאותו סדר, אז $AB$ הפיכה ו-<strong>$(AB)^{-1} = B^{-1}A^{-1}$</strong> (הסדר מתהפך!).</li>
              <li>עבור $s \neq 0$: $(sA)^{-1} = \frac{1}{s} A^{-1}$.</li>
            </ul>
            <p style="margin:6px 0 0;font-size:0.88rem;"><strong>לזכור גם למבחן:</strong> $B$ שקולת שורה ל-$A$ $\iff$ קיימת מטריצה <strong>הפיכה</strong> $C$ כך ש-$B = CA$ (מסקנה 3.9.9)!</p>
          `,
          visual: {
            title: 'המחשה — פירוק (AB)⁻¹ בסדר הפוך',
            svg: `<svg viewBox="0 0 380 78" width="380" height="78">
              <defs><marker id="ch3-inv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker></defs>
              <rect x="14" y="20" width="60" height="38" rx="9" class="cv-box-hi"/>
              <text x="44" y="43" text-anchor="middle" class="cv-text-primary">x</text>
              <path d="M 76 39 L 116 39" class="cv-primary" stroke-width="1.8" marker-end="url(#ch3-inv)"/>
              <text x="96" y="30" text-anchor="middle" class="cv-text-primary">B</text>
              <rect x="120" y="20" width="60" height="38" rx="9" class="cv-box"/>
              <text x="150" y="43" text-anchor="middle" class="cv-text-bold">Bx</text>
              <path d="M 182 39 L 222 39" class="cv-primary" stroke-width="1.8" marker-end="url(#ch3-inv)"/>
              <text x="202" y="30" text-anchor="middle" class="cv-text-primary">A</text>
              <rect x="226" y="20" width="68" height="38" rx="9" class="cv-box-purple"/>
              <text x="260" y="43" text-anchor="middle" class="cv-text-purple">ABx</text>
              <path d="M 260 60 Q 152 86 44 60" class="cv-green cv-dashed" stroke-width="1.6" fill="none"/>
              <text x="152" y="74" text-anchor="middle" class="cv-text-green">חזרה: קודם A⁻¹, אחר כך B⁻¹ ← B⁻¹A⁻¹</text>
            </svg>`,
            caption: String.raw`מה שהופעל אחרון ($A$) חייב להתבטל ראשון ($A^{-1}$)!`
          }
        },
        {
          type: 'thm',
          label: '⭐ משפט 3.10.6 — 11 האפיונים השקולים של מטריצה הפיכה',
          content: String.raw`
            <p>לכל מטריצה ריבועית $A \in M_n(F)$, כל הטענות הבאות <strong>שקולות זו לזו</strong>:</p>
            <ol style="columns:2;column-gap:26px;font-size:0.9rem;">
              <li>$A$ הפיכה (רגולרית).</li>
              <li>$A$ מכפלה של מטריצות אלמנטריות.</li>
              <li>$A$ שקולת שורה ל-$I_n$.</li>
              <li>קיימת $C$ הפיכה כך ש-$CA = I_n$.</li>
              <li>ההצגה הקנונית של $A$ היא $I_n$.</li>
              <li>לכל $b\in F^n$ יש פתרון <strong>יחיד</strong> ל-$Ax = b$.</li>
              <li>לכל $b\in F^n$ <strong>קיים</strong> פתרון ל-$Ax = b$.</li>
              <li>ל-$Ax = 0$ יש רק פתרון טריוויאלי.</li>
              <li>עמודות $A$ בת״ל ב-$F^n$.</li>
              <li>שורות $A$ בת״ל ב-$F^n$.</li>
              <li>עמודות $A$ (וגם שורותיה) פורשות את $F^n$.</li>
            </ol>
          `,
          visual: {
            title: 'המחשה — כל הדרכים מובילות ל״הפיכה״ (לריבועית A)',
            svg: `<svg viewBox="0 0 380 128" width="380" height="128">
              <!-- Center hub -->
              <rect x="135" y="44" width="110" height="40" rx="12" class="cv-box-green"/>
              <text x="190" y="62" text-anchor="middle" class="cv-text-green">A הפיכה</text>
              <text x="190" y="76" text-anchor="middle" class="cv-muted">(מרובעת n×n)</text>
              <!-- 4 spokes -->
              <line x1="135" y1="54" x2="96" y2="28" class="cv-line"/>
              <line x1="245" y1="54" x2="284" y2="28" class="cv-line"/>
              <line x1="135" y1="74" x2="96" y2="100" class="cv-line"/>
              <line x1="245" y1="74" x2="284" y2="100" class="cv-line"/>
              <rect x="8" y="8" width="106" height="34" rx="8" class="cv-box-hi"/>
              <text x="61" y="29" text-anchor="middle" class="cv-text-primary">RREF(A) = Iₙ</text>
              <rect x="266" y="8" width="106" height="34" rx="8" class="cv-box-purple"/>
              <text x="319" y="29" text-anchor="middle" class="cv-text-purple">Ax=0 → רק x=0</text>
              <rect x="8" y="86" width="106" height="34" rx="8" class="cv-box-amber"/>
              <text x="61" y="107" text-anchor="middle" class="cv-text-amber">שורות/עמודות בסיס</text>
              <rect x="266" y="86" width="106" height="34" rx="8" class="cv-box-hi"/>
              <text x="319" y="107" text-anchor="middle" class="cv-text-primary">Ax=b פתרון יחיד</text>
            </svg>`,
            caption: String.raw`למטריצה ריבועית, כל 11 התנאים קמים ונופלים ביחד: הוכחת אחד = הוכחת את כולם!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — הפיכות ומשפט 3.10.6',
          items: [
            {
              id: 'ch03-qc3',
              prompt: String.raw`אם $A,B \in M_n(F)$ הפיכות, מהו $(AB)^{-1}$?`,
              options: [String.raw`$A^{-1} B^{-1}$`, String.raw`$B^{-1} A^{-1}$`, String.raw`$A^t B^t$`, String.raw`לא בהכרח הפיכה`],
              correct: 1,
              explanation: String.raw`לפי משפט 3.8.4(ג), הסדר מתהפך: $(AB)(B^{-1}A^{-1}) = A I A^{-1} = I$.`
            },
            {
              id: 'ch03-qc4',
              prompt: String.raw`למטריצה ריבועית $A\in M_n(F)$ נתון של-$Ax = 0$ יש פתרון לא טריוויאלי. מה נכון?`,
              options: [String.raw`$A$ הפיכה`, String.raw`$A$ לא הפיכה`, String.raw`$A$ בהכרח מטריצת האפס`, String.raw`שורות $A$ בת״ל`],
              correct: 1,
              explanation: String.raw`לפי משפט 3.10.6, $A$ הפיכה $\iff$ ל-$Ax=0$ יש רק פתרון טריוויאלי!`
            },
            {
              id: 'ch03-qc-open2',
              kind: 'open',
              prompt: String.raw`תהי $A\in M_n(F)$ המקיימת $A^2 = I$. הוכיחו ש-$A$ הפיכה ושהיא שווה להופכית של עצמה!`,
              hint: String.raw`משורה אחת לפי הגדרה 3.8.2!`,
              solution: String.raw`נתון $A\cdot A = I$. לפי הגדרה 3.8.2, המטריצה $B = A$ מקיימת $AB = BA = I$, ולכן $A$ הפיכה ו-$A^{-1} = A$. ✓`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 3 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 3 מהספר',
      subtitle: 'לחץ על כל כרטיסייה לבחינה עצמית (סעיפים 3.1–3.10).',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '3.1.1', title: 'שוויון מטריצות', body: String.raw`אותו סדר $m\times n$ ואותם איברים מתאימים $a_{ij}=b_{ij}$.` },
            { kind: 'def', ref: '3.2.3', title: 'המטריצה המשוחלפת At', body: String.raw`מטריצה מסדר $n\times m$ המקיימת $[A^t]_{ij} = [A]_{ji}$.` },
            { kind: 'thm', ref: '3.2.4, 3.3.7', title: 'תכונות בסיסיות של שחלוף', body: String.raw`$(A^t)^t=A$, $(sA)^t=sA^t$, $(A+B)^t=A^t+B^t$.` },
            { kind: 'def', ref: '3.2.6', title: 'מטריצה סימטרית', body: String.raw`מטריצה ריבועית המקיימת $A^t = A$.` },
            { kind: 'def', ref: '3.4.2', title: 'מכפלת מטריצות AB', body: String.raw`עבור $A_{m\times n}, B_{n\times q}$: $[AB]_{ij} = A_{[i]}^r \cdot B_{[j]}^c = \sum_{k=1}^n a_{ik}b_{kj}$.` },
            { kind: 'cor', ref: '3.4.3–3.4.4', title: 'שורות ועמודות של AB', body: String.raw`שורה $i$ של $AB$ היא $A_{[i]}^r B$; עמודה $j$ של $AB$ היא $AB_{[j]}^c$. שורת/עמודת אפסים נשמרת בהתאמה.` },
            { kind: 'thm', ref: '3.4.5', title: 'שחלוף מכפלה', body: String.raw`$(AB)^t = B^t A^t$ (סדר המכפלה מתהפך!).` },
            { kind: 'thm', ref: '3.5.1, 3.5.5', title: 'קיבוציות ופילוג הכפל', body: String.raw`$(AB)C = A(BC)$, $(A+B)C=AC+BC$, $C(A+B)=CA+CB$.` },
            { kind: 'def', ref: '3.6.2', title: 'מטריצות מתחלפות', body: String.raw`מטריצות ריבועיות $A,B$ מאותו סדר המקיימות $AB = BA$.` },
            { kind: 'thm', ref: '3.6.3–3.6.4', title: 'מטריצות סקלריות', body: String.raw`$C\in M_n(F)$ מתחלפת עם כל $A\in M_n(F)$ $\iff$ $C = tI$ (סקלרית).` },
            { kind: 'def', ref: '3.6.7–3.6.8', title: 'מטריצה אלכסונית', body: String.raw`$a_{ij}=0$ לכל $i\neq j$. כפל בה מימין כופל עמודות, משמאל כופל שורות.` },
            { kind: 'def', ref: '3.8.2', title: 'מטריצה הפיכה (רגולרית)', body: String.raw`ריבועית $A$ שעבורה קיימת $B$ כך ש-$AB = BA = I$.` },
            { kind: 'thm', ref: '3.8.3', title: 'חוק הצמצום להפיכות', body: String.raw`אם $A$ הפיכה: $AB=AC \implies B=C$, ו-$BA=CA \implies B=C$.` },
            { kind: 'thm', ref: '3.8.4', title: 'חוקי ההופכי', body: String.raw`$(A^{-1})^{-1}=A$, $(A^t)^{-1}=(A^{-1})^t$, $(AB)^{-1}=B^{-1}A^{-1}$, $(sA)^{-1}=s^{-1}A^{-1}$.` },
            { kind: 'def', ref: '3.9.1', title: 'מטריצה אלמנטרית', body: String.raw`מטריצה $I(\varphi)$ המתקבלת מ-$I_n$ על ידי פעולת שורה אלמנטרית יחידה $\varphi$.` },
            { kind: 'thm', ref: '3.9.3–3.9.5', title: 'כפל במטריצה אלמנטרית והפיכותה', body: String.raw`$\varphi(A) = I(\varphi)A$, וכל $I(\varphi)$ הפיכה עם $(I(\varphi))^{-1}=I(\varphi^{-1})$.` },
            { kind: 'cor', ref: '3.9.8–3.9.10', title: 'פירוק לאלמנטריות ושקילות שורה', body: String.raw`$A$ הפיכה $\iff$ מכפלה של אלמנטריות $\iff A\sim I$. $B\sim A \iff B=CA$ עם $C$ הפיכה.` },
            { kind: 'thm', ref: '3.10.6', title: '11 תנאים שקולים להפיכות', body: String.raw`הפיכה $\iff$ אלמנטריות $\iff$ שקולה ל-$I$ $\iff Ax=b$ פתרון יחיד לכל $b$ $\iff Ax=b$ קיים פתרון לכל $b$ $\iff Ax=0$ טריוויאלי בלבד $\iff$ שורות/עמודות בת״ל/פורשות.` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 3 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 3 (9 שאלות · ממ״ן 12 ומבחנים)',
      subtitle: 'מרמה בסיסית ועד הוכחות מטריצות בסגנון ממ״ן ומבחן אמיתי.',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch03-ex1',
              level: 1,
              source: 'בסיס · סעיף 3.4',
              question: String.raw`נתונות $A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ ו-$B = \begin{pmatrix} 2 & 1 \\ 3 & 0 \end{pmatrix}$. חשבו את $AB$, $BA$, ו-$(AB)^t$ וודאו ש-$(AB)^t = B^t A^t$.`,
              hint: String.raw`זכרו: האיבר $(i,j)$ של $AB$ הוא מכפלת השורה ה-$i$ של $A$ בעמודה ה-$j$ של $B$.`,
              solution: String.raw`
                $$AB = \begin{pmatrix}1\cdot 2+2\cdot 3 & 1\cdot 1+2\cdot 0\\0\cdot 2+(-1)\cdot 3 & 0\cdot 1+(-1)\cdot 0\end{pmatrix} = \begin{pmatrix}8 & 1\\-3 & 0\end{pmatrix}$$
                $$BA = \begin{pmatrix}2\cdot 1+1\cdot 0 & 2\cdot 2+1\cdot(-1)\\3\cdot 1+0\cdot 0 & 3\cdot 2+0\cdot(-1)\end{pmatrix} = \begin{pmatrix}2 & 3\\3 & 6\end{pmatrix}$$
                $$(AB)^t = \begin{pmatrix}8 & -3\\1 & 0\end{pmatrix}, \quad B^t A^t = \begin{pmatrix}2&3\\1&0\end{pmatrix}\begin{pmatrix}1&0\\2&-1\end{pmatrix} = \begin{pmatrix}8&-3\\1&0\end{pmatrix} \;\checkmark$$
              `
            },
            {
              id: 'ch03-ex2',
              level: 1,
              source: 'בסיס · סעיף 3.8',
              question: String.raw`בדקו האם המטריצה $A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$ הפיכה, ומצאו את $A^{-1}$ על ידי דירוג $[A \mid I]$.`,
              hint: String.raw`המטריצה משולשית עילית עם אחדות על האלכסון — נקו מלמעלה (קודם עמודה 3 ואז עמודה 2)!`,
              solution: String.raw`
                $$\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&3&0&1&0\\0&0&1&0&0&1\end{array}\right) \xrightarrow{R_2\leftarrow R_2-3R_3} \left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&0&0&1&-3\\0&0&1&0&0&1\end{array}\right)$$
                $$\xrightarrow{R_1\leftarrow R_1-2R_2} \left(\begin{array}{ccc|ccc}1&0&0&1&-2&6\\0&1&0&0&1&-3\\0&0&1&0&0&1\end{array}\right) \implies A^{-1} = \begin{pmatrix}1&-2&6\\0&1&-3\\0&0&1\end{pmatrix}$$
                <p>בדיקה: $AA^{-1} = I$ ✓.</p>
              `
            },
            {
              id: 'ch03-ex3',
              level: 2,
              source: 'טכני · סעיף 3.9',
              question: String.raw`כתבו את המטריצה $A = \begin{pmatrix} 1 & 2 \\ 3 & 5 \end{pmatrix}$ כמכפלה של מטריצות אלמנטריות.`,
              hint: String.raw`דרגו את $A$ ל-$I$ תוך שמירת המטריצות האלמנטריות $E_k \cdots E_1 A = I$, ואז הפכו את הסדר: $A = E_1^{-1} \cdots E_k^{-1}$!`,
              solution: String.raw`
                <p>נדרג ל-$I$:</p>
                <ol>
                  <li>$R_2\leftarrow R_2-3R_1$: $E_1 = \begin{pmatrix}1&0\\-3&1\end{pmatrix}$, מתקבל $\begin{pmatrix}1&2\\0&-1\end{pmatrix}$.</li>
                  <li>$R_2\leftarrow -R_2$: $E_2 = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$, מתקבל $\begin{pmatrix}1&2\\0&1\end{pmatrix}$.</li>
                  <li>$R_1\leftarrow R_1-2R_2$: $E_3 = \begin{pmatrix}1&-2\\0&1\end{pmatrix}$, מתקבל $I$.</li>
                </ol>
                <p>לכן $E_3 E_2 E_1 A = I \implies A = E_1^{-1} E_2^{-1} E_3^{-1}$:</p>
                $$A = \begin{pmatrix}1&0\\3&1\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix} \;\checkmark$$
              `
            },
            {
              id: 'ch03-ex4',
              level: 2,
              source: 'טכני · סעיף 3.6',
              question: String.raw`מצאו את כל המטריצות $X\in M_2(\mathbb{R})$ המתחלפות עם $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$.`,
              hint: String.raw`סמנו $X = \begin{pmatrix}a&b\\c&d\end{pmatrix}$, חשבו $AX$ ו-$XA$ והשוו כל איבר!`,
              solution: String.raw`
                $$AX = \begin{pmatrix}a+2c & b+2d\\c & d\end{pmatrix}, \qquad XA = \begin{pmatrix}a & 2a+b\\c & 2c+d\end{pmatrix}$$
                <p>מהשוואת $(1,1)$: $a+2c = a \implies c = 0$.<br>
                מהשוואת $(1,2)$: $b+2d = 2a+b \implies a = d$.<br>
                לכן כל המטריצות המתחלפות עם $A$ הן מהצורה:</p>
                $$X = \begin{pmatrix}a & b\\0 & a\end{pmatrix}, \qquad a, b \in \mathbb{R}$$
              `
            },
            {
              id: 'ch03-ex5',
              level: 2,
              source: 'הוכחה קצרה · סעיף 3.8',
              question: String.raw`תהי $A\in M_n(F)$ המקיימת $A^2 - 3A + I = O$. הוכיחו ש-$A$ הפיכה ובטאו את $A^{-1}$ באמצעות $A$ ו-$I$.`,
              hint: String.raw`בודדו את $I$ בצד אחד והוציאו $A$ גורם משותף!`,
              solution: String.raw`
                $$A^2 - 3A + I = O \implies 3A - A^2 = I \implies A(3I - A) = I$$
                <p>בנוסף $(3I - A)A = 3A - A^2 = I$ (כי $A$ ו-$3I$ מתחלפות!). לכן לפי הגדרה 3.8.2, $A$ הפיכה ומתקיים:</p>
                $$A^{-1} = 3I - A$$
              `
            },
            {
              id: 'ch03-ex6',
              level: 3,
              source: 'ממ״ן 12 · 2025א ש׳ 1',
              question: String.raw`תהיינה $A, B, C$ מטריצות ריבועיות כך ש-$(I + AB)C = I$ וגם $BA = B$.<br>הוכיחו כי $(I - BC)(I + B) = I$.`,
              hint: String.raw`מהנתון הראשון (ומסקנה 4.5.2 / משפט 3.10.6) נובע $C(I+AB)=I$, כלומר $C + CAB = I$ ו-$C + ABC = I$. הציבו $C + ABC = I$ בתוך $B(A - I) = O$!`,
              solution: String.raw`
                <p>מאחר שהמכפלות מוגדרות, $A,B,C$ ריבועיות מאותו סדר. מהנתון $(I+AB)C = I$ נובע גם $C(I+AB)=I$, ובפרט:</p>
                $$(1)\quad C + ABC = I$$
                <p>מהנתון $BA = B$ נקבל $B(A - I) = O$. נציב $I = C + ABC$ מתוך (1):</p>
                $$B(A - C - ABC) = O \implies BA - BC - BABC = O$$
                <p>נחליף את שני המופעים של $BA$ ב-$B$ (לפי הנתון $BA = B$):</p>
                $$B - BC - BBC = O \implies -BC + B(I - BC) = O$$
                <p>נוסיף $I$ לשני האגפים ונוציא גורם משותף $(I - BC)$:</p>
                $$(I - BC) + B(I - BC) = I \implies (I + B)(I - BC) = I$$
                <p>מאחר שמדובר במטריצות ריבועיות מאותו סדר, נקבל גם $(I - BC)(I + B) = I$. ✓</p>
              `
            },
            {
              id: 'ch03-ex7',
              level: 3,
              source: 'ממ״ן 12 · 2025א ש׳ 2',
              question: String.raw`נתונה מטריצה $A\in M_n(\mathbb{R})$ המקיימת $A^2 + A - 2I = O$.<br>
              א. הוכיחו שקיים פתרון לא טריוויאלי ל-$Av = v$ או ל-$Av = -2v$.<br>
              ב. נתון בנוסף שקיים $k\in\mathbb{N}$ כך ש-$A^k = I$. הוכיחו ש-$A = I$.`,
              hint: String.raw`פרקו לגורמים: $(A - I)(A + 2I) = O$! בסעיף ב׳: אם $Av = -2v$, הראו באינדוקציה ש-$A^k v = (-2)^k v$, והשתמשו ב-$A^k = I$ כדי להוכיח ש-$A+2I$ הפיכה!`,
              solution: String.raw`
                <p><strong>א.</strong> נפרק לגורמים (מותר כי $A$ ו-$I$ מתחלפות):</p>
                $$(A - I)(A + 2I) = O$$
                <p>אם שתיהן היו הפיכות, גם מכפלתן הייתה הפיכה — בסתירה לכך ש-$O$ לא הפיכה. לכן $A - I$ או $A + 2I$ לא הפיכה. לפי משפט 3.10.6 (תנאי ז׳), קיים $v \in \mathbb{R}^n,\; v\neq 0$ כך ש-$(A-I)v = 0$ (כלומר $Av=v$) או $(A+2I)v = 0$ (כלומר $Av=-2v$). ✓</p>
                <p><strong>ב.</strong> נוכיח ש-$A+2I$ הפיכה: יהי $v$ המקיים $(A+2I)v = 0$, כלומר $Av = -2v$. באינדוקציה:</p>
                $$A^k v = A^{k-1}(Av) = -2 A^{k-1}v = \dots = (-2)^k v$$
                <p>מצד שני נתון $A^k = I$, ולכן $v = A^k v = (-2)^k v \implies \bigl(1 - (-2)^k\bigr)v = 0$. לכל $k\in\mathbb{N}$ מתקיים $(-2)^k \neq 1$, ולכן בהכרח $v = 0$! כלומר ל-$(A+2I)v=0$ יש רק פתרון טריוויאלי $\implies A+2I$ הפיכה (משפט 3.10.6).</p>
                <p>נכפול את $(A-I)(A+2I) = O$ מימין ב-$(A+2I)^{-1}$ ונקבל $A - I = O \implies \mathbf{A = I}$. ✓</p>
              `
            },
            {
              id: 'ch03-ex8',
              level: 3,
              source: 'ממ״ן 12 · 2025א ש׳ 3',
              question: String.raw`תהיינה $A, B \in M_n(F)$ ונתון שהמטריצות $A, AB, BA$ כולן <strong>סימטריות</strong>.<br>
              א. הוכיחו ש-$A^2$ ו-$B$ מתחלפות.<br>
              ב. נגדיר $C = A^2 B + AB^2$. אם ידוע ש-$C$ הפיכה, הוכיחו ש-$A$ ו-$B$ הפיכות.`,
              hint: String.raw`שחלפו את $AB$ ו-$BA$, הציבו $A^t = A$ — ואז כפלו את המשוואה הראשונה ב-$A$ משמאל ואת השנייה ב-$A$ מימין!`,
              solution: String.raw`
                <p><strong>א.</strong> מהסימטריות של $A, AB, BA$ ($A^t = A$, $(AB)^t = AB$, $(BA)^t = BA$) נקבל:</p>
                $$(1)\; B^t A = B^t A^t = (AB)^t = AB, \qquad (2)\; A B^t = A^t B^t = (BA)^t = BA$$
                <p>נכפול את (1) משמאל ב-$A$: $A B^t A = A^2 B$.<br>נכפול את (2) מימין ב-$A$: $A B^t A = B A^2$.<br>נשווה ונקבל: <strong>$A^2 B = B A^2$</strong>! ✓</p>
                <p><strong>ב.</strong> נפרק את $C$: $C = A^2 B + AB^2 = A(A+B)B$. כיוון ש-$C$ הפיכה, מספיק להוכיח שמכפלה של ריבועיות הפיכה $\iff$ כל גורם הפיך (דרך משפט 3.10.6 או דטרמיננטות מפרק 4: $\det C = \det A \det(A+B) \det B \neq 0 \implies \det A, \det B \neq 0$). לכן $A$ ו-$B$ הפיכות! ✓</p>
              `
            },
            {
              id: 'ch03-ex9',
              level: 4,
              source: 'מבחן אמיתי · 2025א מועד 81 ש׳ 2א',
              question: String.raw`תהי $B\in M_n(\mathbb{R})$ ונתון שהמטריצות $A$ ו-$B$ מתחלפות.<br>
              1. הוכיחו שהמטריצות $A$ ו-$B^2$ מתחלפות.<br>
              2. נתון בנוסף ש-$A$ הפיכה וש-$B^2 = A B A^{-1}$. הוכיחו: $\operatorname{tr}(B^2) = \operatorname{tr}(B)$.`,
              hint: String.raw`בסעיף 1 השתמשו בקיבוציות בלבד: $A(BB) = (AB)B = (BA)B = \dots$. בסעיף 2 השתמשו בתכונת המחזוריות של העקבה $\operatorname{tr}(XY) = \operatorname{tr}(YX)$!`,
              solution: String.raw`
                <p><strong>1.</strong> מהנתון $AB = BA$ ומקיבוציות הכפל:</p>
                $$AB^2 = A(BB) = (AB)B = (BA)B = B(AB) = B(BA) = B^2 A \;\checkmark$$
                <p><strong>2.</strong> נשתמש בתכונת המחזוריות של העקבה $\operatorname{tr}(XY) = \operatorname{tr}(YX)$ עם $X = AB$ ו-$Y = A^{-1}$:</p>
                $$\operatorname{tr}(B^2) = \operatorname{tr}\bigl((AB)A^{-1}\bigr) = \operatorname{tr}\bigl(A^{-1}(AB)\bigr) = \operatorname{tr}(IB) = \operatorname{tr}(B) \;\checkmark$$
                <p style="font-size:0.86rem;color:var(--text-muted);">* זוהי בדיוק ההוכחה לכך שלמטריצות <strong>דומות</strong> (פרק 10!) יש תמיד אותה עקבה: $\operatorname{tr}(PBP^{-1}) = \operatorname{tr}(B)$.</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
