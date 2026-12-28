window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch04 = {
  id: 'ch04',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 4 · שקף 1 מתוך 7',
      title: 'דטרמיננטות — מבוא וסרטונים (4.1–4.6)',
      subtitle: 'המספר הקסום שמזהה ברגע אם מטריצה הפיכה, איך מחשבים אותו מהר, וכלל קרמר.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>לכל מטריצה ריבועית $A\in M_n(F)$ מוצמד סקלר יחיד בשדה $F$ הנקרא <strong>הדטרמיננטה</strong> של $A$ ומסומן $\det(A)$ או $|A|$. היתרון העצום: $\det(A)$ מתנהגת נהדר תחת פעולות שורה, עמודות, שחלוף וכפל — והיא <strong>בוחן מהיר ומדויק להפיכות</strong> ($\det A \neq 0 \iff A$ הפיכה).</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>4.1–4.2 · הגדרה ומשפט הפיתוח</strong>
                <span>1×1, 2×2, מינורים ופיתוח לפי כל שורה או כל עמודה.</span>
              </div>
              <div class="roadmap-step">
                <strong>4.3 · תכונות הדטרמיננטה</strong>
                <span>שחלוף, החלפת שורות, כפל בסקלר, מולטי-לינאריות ומשולשיות.</span>
              </div>
              <div class="roadmap-step">
                <strong>4.4–4.5 · התאפסות וכפליות</strong>
                <span>$A$ הפיכה $\iff |A|\neq 0$, $|AB|=|A||B|$, $|A^{-1}| = 1/|A|$.</span>
              </div>
              <div class="roadmap-step">
                <strong>4.6 · כלל קרמר</strong>
                <span>נוסחה מפורשת לפתרון יחיד של מערכת $n\times n$ בעזרת דטרמיננטות.</span>
              </div>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'התאמה לסילבוס המלא שלך',
          content: String.raw`סעיפים <strong>4.7–4.9</strong> (המטריצה המצורפת $\operatorname{adj}$, תמורות ודטרמיננטה כפונקציית נפח) הוגדרו כרשות ואינם כלולים בסיכום ובתרגול כאן.`
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 4',
          intro: '3Blue1Brown מספק את ההבנה הגיאומטרית (פקטור שינוי שטח/נפח) והטכניון מסביר את ההגדרה האלגברית המדויקת.',
          items: [
            {
              id: 'Ip3X9LOh2dk',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'The determinant (Chapter 6)',
              note: 'ההסבר הוויזואלי הכי טוב בעולם לדטרמיננטה ולמה det(AB) = det(A)det(B) ו-det=0 ⇔ לא הפיכה.'
            },
            {
              id: 'BdIprQCaBjc',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '233 - דטרמיננטים - הגדרה',
              note: 'הגדרה פורמלית בעברית וחישובים ראשונים.'
            },
            {
              id: 'mvrwNQrsV7M',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '234 - דטרמיננטים - הגדרה, המשך',
              note: 'המשך מסודר של משפט הפיתוח ודוגמאות בעברית.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: DEFINITION & LAPLACE EXPANSION =================
    {
      tag: 'פרק 4 · שקף 2 מתוך 7',
      title: 'הגדרה ומשפט הפיתוח לפי שורה/עמודה (4.1–4.2)',
      subtitle: 'מרקורסיה 1×1 → 2×2 → n×n בעזרת מינורים וסימני לוח שחמט.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 4.1.1–4.1.4 — דטרמיננטה ומינור',
          content: String.raw`
            <ul>
              <li><strong>$1\times 1$:</strong> $\det([a]) = a$.</li>
              <li><strong>$2\times 2$:</strong> $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$.</li>
              <li><strong>מינור $M_{ij}(A)$:</strong> המטריצה המתקבלת מ-$A$ על ידי <strong>מחיקת השורה ה-$i$ והעמודה ה-$j$</strong>. הדטרמיננטה $|M_{ij}(A)|$ נקראת <em>המינור ה-$(i,j)$</em>.</li>
              <li><strong>הגדרה כללית ($n\ge 2$):</strong> פיתוח לפי העמודה הראשונה:
              $$|A| = \sum_{i=1}^n (-1)^{i+1} a_{i1} |M_{i1}(A)|$$</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — שטח המקבילית (2×2) ומחיקת שורה/עמודה למינור (3×3)',
            svg: `<svg viewBox="0 0 380 108" width="380" height="108">
              <!-- 2x2 area -->
              <rect x="8" y="8" width="166" height="92" rx="10" class="cv-box"/>
              <polygon points="32,82 104,70 132,28 60,40" class="cv-primary-fill"/>
              <text x="82" y="59" text-anchor="middle" class="cv-text-primary">שטח = |ad−bc|</text>
              <text x="91" y="94" text-anchor="middle" class="cv-muted">a=(a,c), b=(b,d)</text>
              <!-- 3x3 minor M_12 -->
              <rect x="192" y="8" width="180" height="92" rx="10" class="cv-box"/>
              <text x="282" y="23" text-anchor="middle" class="cv-text-bold">M₁₂: מחק שורה 1, עמודה 2</text>
              <g transform="translate(230,30)">
                <rect x="0" y="0" width="30" height="18" class="cv-box-red" opacity="0.5"/>
                <rect x="34" y="0" width="30" height="18" class="cv-box-amber"/>
                <rect x="68" y="0" width="30" height="18" class="cv-box-red" opacity="0.5"/>
                <rect x="0" y="21" width="30" height="18" class="cv-box-green"/>
                <rect x="34" y="21" width="30" height="18" class="cv-box-red" opacity="0.5"/>
                <rect x="68" y="21" width="30" height="18" class="cv-box-green"/>
                <rect x="0" y="42" width="30" height="18" class="cv-box-green"/>
                <rect x="34" y="42" width="30" height="18" class="cv-box-red" opacity="0.5"/>
                <rect x="68" y="42" width="30" height="18" class="cv-box-green"/>
                <text x="49" y="13" text-anchor="middle" class="cv-text-amber">a₁₂</text>
                <line x1="0" y1="9" x2="98" y2="9" class="cv-red" stroke-width="1.3"/>
                <line x1="49" y1="0" x2="49" y2="60" class="cv-red" stroke-width="1.3"/>
              </g>
            </svg>`,
            caption: String.raw`המשבצות הירוקות שנותרות אחרי מחיקת שורה $i$ ועמודה $j$ יוצרות את המינור $M_{ij}(A)$.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 4.2.1 — משפט הפיתוח (לפי כל שורה או כל עמודה!)',
          content: String.raw`
            לכל $1\le i \le n$ (פיתוח לפי שורה $i$) ולכל $1\le j \le n$ (פיתוח לפי עמודה $j$):
            $$|A| = \sum_{j=1}^n (-1)^{i+j} a_{ij} |M_{ij}(A)| = \sum_{i=1}^n (-1)^{i+j} a_{ij} |M_{ij}(A)|$$
            <p style="margin:6px 0 0;font-size:0.9rem;">תמיד כדאי לפתח לפי השורה או העמודה עם <strong>הכי הרבה אפסים</strong>! טבלת הסימנים $(-1)^{i+j}$ נראית כמו לוח שחמט:
            $$\begin{pmatrix} + & - & + & - \\ - & + & - & + \\ + & - & + & - \\ - & + & - & + \end{pmatrix}$$
            מסקנה 4.2.2: אם יש ב-$A$ <strong>שורת אפסים או עמודת אפסים</strong>, אז $|A| = 0$.</p>
          `,
          visual: {
            title: 'המחשה — לוח השחמט של הסימנים (−1)^(i+j)',
            html: String.raw`
              <div class="cv-flow" style="gap:16px;">
                <div class="cv-matrix-grid" style="grid-template-columns:repeat(3,26px);">
                  <span class="cv-cell cv-sign-pos">+</span><span class="cv-cell cv-sign-neg">−</span><span class="cv-cell cv-sign-pos">+</span>
                  <span class="cv-cell cv-sign-neg">−</span><span class="cv-cell cv-sign-pos">+</span><span class="cv-cell cv-sign-neg">−</span>
                  <span class="cv-cell cv-sign-pos">+</span><span class="cv-cell cv-sign-neg">−</span><span class="cv-cell cv-sign-pos">+</span>
                </div>
                <div class="cv-card cv-warn"><strong>בחרו את השורה/עמודה עם הכי הרבה $0$!</strong>כל איבר $0$ חוסך מינור שלם!</div>
              </div>
            `,
            caption: String.raw`פינה שמאלית עליונה תמיד $+$, ומכאן הסימנים מתחלפים לסירוגין בכל צעד.`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — סימני פיתוח ומינורים',
          items: [
            {
              id: 'ch04-qc5',
              prompt: String.raw`בפיתוח דטרמיננטה לפי שורה $2$ עמודה $3$, מהו סימן הגורם $(-1)^{i+j}$?`,
              options: [String.raw`$+1$`, String.raw`$-1$`, String.raw`תלוי בערכי $A$`, String.raw`$0$`],
              correct: 1,
              explanation: String.raw`$(-1)^{2+3} = (-1)^5 = -1$!`
            },
            {
              id: 'ch04-qc-open1',
              kind: 'open',
              prompt: String.raw`חשבו את $\begin{vmatrix}1&0&2\\-1&3&1\\0&0&4\end{vmatrix}$ בדרך המהירה ביותר.`,
              hint: String.raw`פתחו לפי השורה השלישית (2 אפסים!).`,
              solution: String.raw`פיתוח לפי שורה 3: $+4\begin{vmatrix}1&0\\-1&3\end{vmatrix} = 4\cdot 3 = \mathbf{12}$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: PROPERTIES + EXPLORER =================
    {
      tag: 'פרק 4 · שקף 3 מתוך 7',
      title: 'תכונות הדטרמיננטה (4.3) + חוקר אינטראקטיבי',
      subtitle: 'הדרך המהירה לחשב דטרמיננטה: תפסו שורות/עמודות במקום לפתוח 24 מחוברים!',
      blocks: [
        {
          type: 'thm',
          label: 'תכונות הזהב של הדטרמיננטה (משפטים 4.3.1–4.3.8)',
          content: String.raw`
            <div class="math-table-wrap">
              <table class="math-table">
                <thead>
                  <tr><th>מספר</th><th>פעולה / מבנה</th><th>השפעה על $|A|$</th></tr>
                </thead>
                <tbody>
                  <tr><td>4.3.1</td><td>שחלוף $A^t$</td><td><strong>לא משתנה!</strong> $|A^t| = |A|$ (לכן כל כלל על שורות נכון גם לעמודות!)</td></tr>
                  <tr><td>4.3.2</td><td>החלפת שתי שורות $R_i \leftrightarrow R_j$ (או עמודות)</td><td><strong>משנה סימן:</strong> $|B| = -|A|$</td></tr>
                  <tr><td>4.3.3</td><td>כפל <em>שורה אחת</em> (או עמודה אחת) בסקלר $t$</td><td><strong>מוכפל ב-$t$:</strong> $|B| = t|A|$<br><span style="color:var(--danger-text);font-size:0.84rem;">⚠️ לכן לכל המטריצה מסדר $n$: <strong>$|tA| = t^n |A|$</strong>!</span></td></tr>
                  <tr><td>4.3.4</td><td>לינאריות בשורה/עמודה יחידה</td><td>אם שורה $i$ של $C$ היא סכום שורות $i$ של $A,B$ (והשאר זהות): $|C| = |A| + |B|$.</td></tr>
                  <tr><td>4.3.5</td><td>שתי שורות שוות (או עמודות שוות / פרופורציונליות)</td><td><strong>$|A| = 0$</strong>!</td></tr>
                  <tr><td>4.3.6</td><td>הוספת כפולה של שורה לאחרת $R_i \leftarrow R_i + cR_j$</td><td><strong>לא משתנה!</strong> $|B| = |A|$</td></tr>
                  <tr><td>4.3.8</td><td>מטריצה משולשית (עילית / תחתית / אלכסונית)</td><td>מכפלת איברי האלכסון הראשי: $a_{11}a_{22}\cdots a_{nn}$.</td></tr>
                </tbody>
              </table>
            </div>
          `,
          visual: {
            title: 'המחשה — כך כל פעולת שורה משפיעה על |A|',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-no"><strong>$R_i \leftrightarrow R_j$</strong>כופל ב-<strong>$-1$</strong></div>
                <div class="cv-card cv-warn"><strong>$R_i \leftarrow cR_i$</strong>כופל ב-<strong>$c$</strong><br><span style="font-size:0.75rem;">לכל $A$: $|cA|=c^n|A|$</span></div>
                <div class="cv-card cv-ok"><strong>$R_i \leftarrow R_i + cR_j$</strong><strong>ללא שינוי!</strong> ($\times 1$)</div>
              </div>
            `,
            caption: String.raw`בדירוג לחישוב $|A|$: כל $R_i\leftarrow R_i+cR_j$ חינמית! רק החלפות וכפלים צריך לקזז.`
          }
        },
        {
          type: 'widget',
          name: 'det-explorer'
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — תכונות הדטרמיננטה',
          items: [
            {
              id: 'ch04-qc1',
              prompt: String.raw`תהי $A\in M_4(\mathbb{R})$ עם $|A| = 3$. מהו $|2A|$?`,
              options: [String.raw`$6$`, String.raw`$12$`, String.raw`$24$`, String.raw`$48$`],
              correct: 3,
              explanation: String.raw`מכיוון ש-$A$ מסדר $n = 4$, מוציאים $2$ מכל אחת מ-4 השורות: $|2A| = 2^4 |A| = 16 \cdot 3 = 48$!`
            },
            {
              id: 'ch04-qc2',
              prompt: String.raw`איזו פעולת שורה <strong>אינה</strong> משנה כלל את ערך הדטרמיננטה?`,
              options: [String.raw`$R_1 \leftrightarrow R_2$`, String.raw`$R_1 \leftarrow 3R_1$`, String.raw`$R_2 \leftarrow R_2 - 5R_1$`, String.raw`שכפול שורה`],
              correct: 2,
              explanation: String.raw`לפי משפט 4.3.6, הוספת כפולה של שורה אחת לשורה אחרת אינה משנה את הדטרמיננטה כלל.`
            },
            {
              id: 'ch04-qc-open3',
              kind: 'open',
              prompt: String.raw`נתון $\begin{vmatrix}a&b\\c&d\end{vmatrix} = 5$. בעזרת תכונות הדטרמיננטה (4.3) בלבד, מצאו את $\begin{vmatrix}c&d\\2a&2b\end{vmatrix}$.`,
              hint: String.raw`הוציאו סקלר משורה 2 והחליפו בין שתי השורות.`,
              solution: String.raw`הוצאת $2$ משורה 2 (4.3.3): $2\begin{vmatrix}c&d\\a&b\end{vmatrix}$. החלפת שורות (4.3.2): $-2\begin{vmatrix}a&b\\c&d\end{vmatrix} = -2\cdot 5 = \mathbf{-10}$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: INVERTIBILITY, PRODUCT & CRAMER =================
    {
      tag: 'פרק 4 · שקף 4 מתוך 7',
      title: 'התאפסות, כפליות וכלל קרמר (4.4–4.6)',
      subtitle: 'הגשר הסופי בין דטרמיננטות, הפיכות ומערכות משוואות.',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 4.4.1 — המבחן המהיר להפיכות',
          content: String.raw`
            מטריצה ריבועית $A\in M_n(F)$ היא <strong>הפיכה אם ורק אם $\det(A) \neq 0$</strong>!
            <br>(באופן שקול: $A$ לא הפיכה $\iff |A| = 0$ $\iff$ למערכת ההומוגנית $Ax=0$ יש פתרון לא טריוויאלי.)
            <br>למה 4.4.2: אם $A$ שקולת שורה ל-$B$, אז $|A|=0 \iff |B|=0$.
          `,
          visual: {
            title: 'המחשה — רמזור ההפיכות של דטרמיננטה',
            html: String.raw`
              <div class="cv-flow" style="gap:14px;">
                <div class="cv-card cv-ok"><strong>$|A| \neq 0$</strong><span class="cv-badge-ok">✓ הפיכה</span><br><span style="font-size:0.78rem;color:var(--text-muted);">שטח/נפח לא קרס → פתרון יחיד</span></div>
                <div class="cv-card cv-no"><strong>$|A| = 0$</strong><span class="cv-badge-no">✗ לא הפיכה</span><br><span style="font-size:0.78rem;color:var(--text-muted);">המישור/מרחב קרס → יש שורת אפסים</span></div>
              </div>
            `,
            caption: String.raw`דטרמיננטה $0$ פירושה ש-$A$ "מעכה" את המרחב לממד נמוך יותר — ולכן אי אפשר לחזור אחורה.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 4.5.1 ומסקנות 4.5.2–4.5.4 — כפליות הדטרמיננטה',
          content: String.raw`
            עבור מטריצות ריבועיות $A, B \in M_n(F)$:
            <ul>
              <li><strong>$|AB| = |A|\cdot |B|$</strong> (כפליות — אבל היזהרו! <strong>$|A+B| \neq |A|+|B|$</strong> כמעט תמיד!).</li>
              <li><strong>מסקנה 4.5.2 (סופר שימושי!):</strong> אם $A,B$ ריבועיות ו-$AB = I$, אז <strong>שתיהן הפיכות</strong> ו-$BA = I$ (כלומר $B = A^{-1}$). לא צריך לבדוק את שני הכיוונים!</li>
              <li><strong>מסקנה 4.5.3:</strong> $|A^k| = |A|^k$ לכל $k\ge 1$.</li>
              <li><strong>מסקנה 4.5.4:</strong> אם $A$ הפיכה, אז <strong>$|A^{-1}| = \dfrac{1}{|A|}$</strong>.</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — מכפלת גורמי קנה מידה (נפח)',
            svg: `<svg viewBox="0 0 380 76" width="380" height="76">
              <defs><marker id="ch4-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker></defs>
              <rect x="20" y="24" width="32" height="32" class="cv-box"/>
              <text x="36" y="44" text-anchor="middle" class="cv-muted">1</text>
              <path d="M 58 40 L 122 40" class="cv-primary" stroke-width="1.8" marker-end="url(#ch4-m)"/>
              <text x="90" y="31" text-anchor="middle" class="cv-text-primary">B (×|B|)</text>
              <rect x="130" y="18" width="44" height="44" class="cv-box-hi"/>
              <text x="152" y="44" text-anchor="middle" class="cv-text-primary">|B|</text>
              <path d="M 182 40 L 246 40" class="cv-purple" stroke-width="1.8" marker-end="url(#ch4-m)"/>
              <text x="214" y="31" text-anchor="middle" class="cv-text-purple">A (×|A|)</text>
              <rect x="254" y="10" width="96" height="58" rx="4" class="cv-box-green"/>
              <text x="302" y="44" text-anchor="middle" class="cv-text-green">|A| · |B| = |AB|</text>
            </svg>`,
            caption: String.raw`הפעלת $B$ ואז $A$ מכפילה את הנפח ב-$|B|$ ואז ב-$|A|$ — לכן $|AB| = |A|\cdot|B|$.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 4.6.1 — כלל קרמר',
          content: String.raw`
            אם $A\in M_n(F)$ מקיימת $|A| \neq 0$, אז למערכת $Ax = b$ יש פתרון יחיד $(c_1,\dots,c_n)^t$ הנתון על ידי:
            $$c_k = \frac{|A_k|}{|A|} \qquad (1\le k \le n)$$
            כאשר $A_k$ מתקבלת מ-$A$ על ידי <strong>החלפת העמודה ה-$k$ בווקטור $b$</strong>.
          `,
          visual: {
            title: 'המחשה — בניית Aₖ לכל נעלם xₖ',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>$x_1 = |A_1|/|A|$</strong><div class="cv-matrix-grid" style="grid-template-columns:repeat(3,18px);margin-top:4px;"><span class="cv-cell cv-pivot">b</span><span class="cv-cell">c₂</span><span class="cv-cell">c₃</span></div></div>
                <div class="cv-card cv-purple-c"><strong>$x_2 = |A_2|/|A|$</strong><div class="cv-matrix-grid" style="grid-template-columns:repeat(3,18px);margin-top:4px;"><span class="cv-cell">c₁</span><span class="cv-cell cv-pivot">b</span><span class="cv-cell">c₃</span></div></div>
                <div class="cv-card cv-ok"><strong>$x_3 = |A_3|/|A|$</strong><div class="cv-matrix-grid" style="grid-template-columns:repeat(3,18px);margin-top:4px;"><span class="cv-cell">c₁</span><span class="cv-cell">c₂</span><span class="cv-cell cv-pivot">b</span></div></div>
              </div>
            `,
            caption: String.raw`כדי לחלץ את $x_k$, פשוט מחליפים את עמודה $k$ בווקטור התוצאות $b$ ומחלקים ב-$|A|$.`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — כפליות והפיכות',
          items: [
            {
              id: 'ch04-qc3',
              prompt: String.raw`אם $|A| = 2$ ו-$|B| = 5$ (שתיהן מסדר $3$), מהו $|A^{-1} B^t|$?`,
              options: [String.raw`$10$`, String.raw`$\frac{5}{2}$`, String.raw`$\frac{2}{5}$`, String.raw`לא ניתן לדעת`],
              correct: 1,
              explanation: String.raw`$|A^{-1} B^t| = |A^{-1}||B^t| = \frac{1}{|A|}\cdot |B| = \frac{5}{2}$.`
            },
            {
              id: 'ch04-qc4',
              prompt: String.raw`אם $A, B \in M_n(F)$ מקיימות $AB = I$, האם צריך לבדוק גם $BA = I$?`,
              options: [String.raw`כן, תמיד`, String.raw`לא — ממסקנה 4.5.2 נובע אוטומטית ש-$BA = I$`, String.raw`רק כש-$n$ זוגי`, String.raw`רק מעל $\mathbb{R}$`],
              correct: 1,
              explanation: String.raw`למטריצות ריבועיות, $AB=I \implies |A||B|=1 \implies$ שתיהן הפיכות ו-$BA=I$ (מסקנה 4.5.2).`
            },
            {
              id: 'ch04-qc-open2',
              kind: 'open',
              prompt: String.raw`עבור $A,B\in M_3(\mathbb{R})$ עם $|A| = 3$ ו-$|B| = -2$, חשבו את $|3A^{-1}B^t|$.`,
              hint: String.raw`שימו לב לסדר $n = 3$ כשמוציאים את הסקלר $3$!`,
              solution: String.raw`$|3A^{-1}B^t| = 3^3 \cdot \frac{1}{|A|} \cdot |B| = 27 \cdot \frac{1}{3} \cdot (-2) = \mathbf{-18}$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: EXAM STRATEGIES FOR n×n DETERMINANTS =================
    {
      tag: 'פרק 4 · שקף 5 מתוך 7',
      title: 'אסטרטגיות לחישוב דטרמיננטות $n\times n$ ופרמטרים במבחן',
      subtitle: 'הטריקים שחוזרים כמעט בכל בחינה ובממ״ן 12.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>טריק 1: סכום שורות / עמודות קבוע</h4>
                <p>כשבכל שורה מופיעים אותם מספרים בסדר שונה (למשל אלכסון $a$ ושאר האיברים $b$), הוסיפו את כל העמודות לעמודה הראשונה ($C_1 \leftarrow C_1+\dots+C_n$), הוציאו את הסכום המשותף, ואפסו את שאר השורות עם $R_i \leftarrow R_i - R_1$!</p>
              </div>
              <div class="mini-card">
                <h4>טריק 2: הפחתת שורה/עמודה אחרונה</h4>
                <p>כשיש תבנית דומה בשורות סמוכות (כמו $n, n+1$), הפחיתו מכל שורה/עמודה את האחרונה ($C_i \leftarrow C_i - C_n$) ורוב המטריצה הופכת לאפסים!</p>
              </div>
              <div class="mini-card">
                <h4>טריק 3: הוצאת גורמים ופילוג (4.3.3–4.3.4)</h4>
                <p>זכרו להוציא סקלר משורה/עמודה שלמה <strong>רק פעם אחת לכל שורה</strong>. כששורה היא סכום של שני וקטורים פשוטים — פצלו לשתי דטרמיננטות קלות!</p>
              </div>
              <div class="mini-card">
                <h4>טריק 4: מתי $A$ לא הפיכה עם פרמטר?</h4>
                <p>במקום דירוג מלא עם מקרים, לפעמים מהיר פי 5 לפתור את המשוואה <strong>$|A| = 0$</strong>! זה נותן מיד את הערכים המדויקים של $k$ שבהם אין פתרון יחיד.</p>
              </div>
            </div>
          `
        },
        {
          type: 'example',
          label: 'דוגמה קלאסית: דטרמיננטה סימטרית עם $a$ על האלכסון ו-$b$ מחוץ לו',
          content: String.raw`
            $$\begin{vmatrix}a&b&\cdots&b\\b&a&\cdots&b\\\vdots&\vdots&\ddots&\vdots\\b&b&\cdots&a\end{vmatrix} \xrightarrow{C_1\leftarrow \sum C_j} \bigl(a+(n-1)b\bigr)\begin{vmatrix}1&b&\cdots&b\\1&a&\cdots&b\\\vdots&\vdots&\ddots&\vdots\\1&b&\cdots&a\end{vmatrix}$$
            $$\xrightarrow{\substack{R_i\leftarrow R_i-R_1\\2\le i\le n}} \bigl(a+(n-1)b\bigr)\begin{vmatrix}1&b&\cdots&b\\0&a-b&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&a-b\end{vmatrix} = \bigl(a+(n-1)b\bigr)(a-b)^{n-1}$$
            <p style="margin:6px 0 0;font-size:0.86rem;">שווה לזכור את התוצאה כאימות מהיר לבדיקה במבחן (אך בהוכחה לכתוב את 2 השלבים!).</p>
          `
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 4 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 4 (4.1–4.6)',
      subtitle: 'כרטיסיות בחינה עצמית על כל ההגדרות והמשפטים שבסילבוס (ללא 4.7–4.9).',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '4.1.1–4.1.2', title: 'דטרמיננטה 1×1 ו-2×2', body: String.raw`$|[a]| = a$; $\begin{vmatrix}a&b\\c&d\end{vmatrix} = ad - bc$.` },
            { kind: 'def', ref: '4.1.3', title: 'מטריצה מינורית ומינור', body: String.raw`$M_{ij}(A)$ מתקבלת ממחיקת שורה $i$ ועמודה $j$; $|M_{ij}(A)|$ הוא המינור ה-$(i,j)$.` },
            { kind: 'thm', ref: '4.2.1', title: 'משפט הפיתוח', body: String.raw`לכל שורה $i$ (או עמודה $j$): $|A| = \sum (-1)^{i+j} a_{ij} |M_{ij}(A)|$.` },
            { kind: 'cor', ref: '4.2.2', title: 'שורת או עמודת אפסים', body: String.raw`אם ב-$A$ שורת אפסים או עמודת אפסים, אז $|A| = 0$.` },
            { kind: 'thm', ref: '4.3.1', title: 'דטרמיננטה של שחלוף', body: String.raw`$|A^t| = |A|$ לכל מטריצה ריבועית $A$.` },
            { kind: 'thm', ref: '4.3.2', title: 'החלפת שורות/עמודות', body: String.raw`החלפת שתי שורות (או עמודות) הופכת את סימן הדטרמיננטה: $|B| = -|A|$.` },
            { kind: 'thm', ref: '4.3.3', title: 'כפל שורה/עמודה בסקלר', body: String.raw`כפל שורה/עמודה אחת ב-$t$ מכפיל את $|A|$ ב-$t$. לכל המטריצה: $|tA| = t^n |A|$.` },
            { kind: 'thm', ref: '4.3.4', title: 'אדיטיביות בשורה/עמודה אחת', body: String.raw`אם $A,B$ נבדלות רק בשורה $i$ ושורת $i$ של $C$ היא סכומן, אז $|C|=|A|+|B|$.` },
            { kind: 'thm', ref: '4.3.5', title: 'שורות או עמודות שוות', body: String.raw`אם ב-$A$ שתי שורות שוות או שתי עמודות שוות, אז $|A| = 0$.` },
            { kind: 'thm', ref: '4.3.6', title: 'הוספת כפולה של שורה/עמודה', body: String.raw`הפעולה $R_i\leftarrow R_i+cR_j$ (או עמודות) אינה משנה את הדטרמיננטה.` },
            { kind: 'thm', ref: '4.3.7–4.3.8', title: 'מטריצה משולשית', body: String.raw`הדטרמיננטה של משולשית עילית/תחתית היא מכפלת איברי האלכסון הראשי.` },
            { kind: 'thm', ref: '4.4.1–4.4.2', title: 'התאפסות הדטרמיננטה והפיכות', body: String.raw`$A$ הפיכה $\iff |A| \neq 0$. אם $A\sim B$ אז $|A|=0 \iff |B|=0$.` },
            { kind: 'thm', ref: '4.5.1', title: 'כפליות הדטרמיננטה', body: String.raw`$|AB| = |A|\cdot |B|$ לכל $A,B \in M_n(F)$.` },
            { kind: 'cor', ref: '4.5.2', title: 'מספיק לבדוק צד אחד ל-AB=I', body: String.raw`אם $A,B$ ריבועיות ו-$AB = I$, אז שתיהן הפיכות ו-$BA = I$.` },
            { kind: 'cor', ref: '4.5.3–4.5.4', title: 'חזקה והופכית', body: String.raw`$|A^k| = |A|^k$, ואם $A$ הפיכה אז $|A^{-1}| = \frac{1}{|A|}$.` },
            { kind: 'thm', ref: '4.6.1', title: 'כלל קרמר', body: String.raw`אם $|A|\neq 0$, הפתרון היחיד ל-$Ax=b$ הוא $x_k = |A_k|/|A|$, כש-$A_k$ מחליפה עמודה $k$ ב-$b$.` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 4 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 4 (9 שאלות · ממ״ן 12 ומבחנים)',
      subtitle: 'מהיסודות עד דטרמיננטות $n\times n$ ושאלות מבחן אמיתיות.',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch04-ex1',
              level: 1,
              source: 'בסיס · סעיף 4.2',
              question: String.raw`חשבו את $\begin{vmatrix} 2 & 0 & -1 \\ 3 & 4 & 5 \\ 0 & 1 & 2 \end{vmatrix}$ על ידי פיתוח לפי השורה הראשונה, ואז אמתו על ידי פיתוח לפי העמודה השנייה.`,
              hint: String.raw`שימו לב לאפסים ולסימני לוח השחמט: $(+,-,+)$ בשורה 1, $(-,+,-)$ בעמודה 2.`,
              solution: String.raw`
                <p><strong>שורה 1:</strong> $2\begin{vmatrix}4&5\\1&2\end{vmatrix} - 0 + (-1)\begin{vmatrix}3&4\\0&1\end{vmatrix} = 2(8-5) - 1(3-0) = 6 - 3 = \mathbf{3}$.</p>
                <p><strong>עמודה 2:</strong> $-0 + 4\begin{vmatrix}2&-1\\0&2\end{vmatrix} - 1\begin{vmatrix}2&-1\\3&5\end{vmatrix} = 4(4) - (10+3) = 16 - 13 = \mathbf{3}$. ✓</p>
              `
            },
            {
              id: 'ch04-ex2',
              level: 1,
              source: 'בסיס · סעיף 4.5',
              question: String.raw`יהיו $A, B \in M_3(\mathbb{R})$ כך ש-$|A| = 2$ ו-$|B| = -3$. חשבו:<br>
              א. $|2A|$ &nbsp;&nbsp; ב. $|A^t B^{-1} A^2|$ &nbsp;&nbsp; ג. $|(-AB)^2|$`,
              hint: String.raw`זכרו ש-$n=3$, לכן $|tA| = t^3 |A|$!`,
              solution: String.raw`
                <ul>
                  <li><strong>א.</strong> $|2A| = 2^3 |A| = 8\cdot 2 = \mathbf{16}$.</li>
                  <li><strong>ב.</strong> $|A^t B^{-1} A^2| = |A|\cdot \frac{1}{|B|}\cdot |A|^2 = \frac{2^3}{-3} = \mathbf{-\frac{8}{3}}$.</li>
                  <li><strong>ג.</strong> $|(-AB)^2| = |(-AB)|^2 = \bigl((-1)^3 |A||B|\bigr)^2 = (-(-6))^2 = \mathbf{36}$.</li>
                </ul>
              `
            },
            {
              id: 'ch04-ex3',
              level: 2,
              source: 'טכני · סעיף 4.6',
              question: String.raw`פתרו את המערכת הבאה באמצעות <strong>כלל קרמר</strong> בלבד:
              $$\begin{cases} 2x + y = 5 \\ x - 3y = -1 \end{cases}$$`,
              hint: String.raw`חשבו את $|A|$, $|A_1|$ (החליפו עמודה 1 ב-$\binom{5}{-1}$), ו-$|A_2|$.`,
              solution: String.raw`
                $$|A| = \begin{vmatrix}2&1\\1&-3\end{vmatrix} = -6-1 = -7$$
                $$|A_1| = \begin{vmatrix}5&1\\-1&-3\end{vmatrix} = -15+1 = -14 \implies x = \frac{-14}{-7} = \mathbf{2}$$
                $$|A_2| = \begin{vmatrix}2&5\\1&-1\end{vmatrix} = -2-5 = -7 \implies y = \frac{-7}{-7} = \mathbf{1}$$
                <p>בדיקה: $2(2)+1=5$, $2-3(1)=-1$. ✓</p>
              `
            },
            {
              id: 'ch04-ex4',
              level: 2,
              source: 'טכני · סעיף 4.4',
              question: String.raw`מצאו את כל ערכי $k\in\mathbb{R}$ שעבורם המטריצה $A = \begin{pmatrix} k & 1 & 1 \\ 1 & k & 1 \\ 1 & 1 & k \end{pmatrix}$ <strong>אינה הפיכה</strong>.`,
              hint: String.raw`השתמשו בטריק סכום העמודות השווה ($k+2$) ודרשו $|A|=0$!`,
              solution: String.raw`
                <p>נחבר את כל העמודות ל-$C_1$, נוציא $(k+2)$, ואז $R_2\leftarrow R_2-R_1,\; R_3\leftarrow R_3-R_1$:</p>
                $$|A| = (k+2)\begin{vmatrix}1&1&1\\0&k-1&0\\0&0&k-1\end{vmatrix} = (k+2)(k-1)^2$$
                <p>לפי משפט 4.4.1, $A$ לא הפיכה $\iff |A| = 0 \iff \mathbf{k = 1}$ או $\mathbf{k = -2}$.</p>
              `
            },
            {
              id: 'ch04-ex5',
              level: 2,
              source: 'הוכחה קצרה · סעיף 4.3 & 4.5',
              question: String.raw`תהי $A\in M_n(\mathbb{R})$ מטריצה <strong>אנטי-סימטרית</strong> (כלומר $A^t = -A$) כאשר $n$ <strong>אי-זוגי</strong>. הוכיחו ש-$A$ אינה הפיכה.`,
              hint: String.raw`קחו דטרמיננטה משני האגפים של $A^t = -A$ והשתמשו ב-$|A^t| = |A|$ וב-$|-A| = (-1)^n |A|$!`,
              solution: String.raw`
                $$|A| = |A^t| = |-A| = (-1)^n |A|$$
                <p>מכיוון ש-$n$ אי-זוגי, $(-1)^n = -1$, ולכן $|A| = -|A| \implies 2|A| = 0 \implies |A| = 0$ (מעל $\mathbb{R}$ מותר לחלק ב-$2$!). לפי משפט 4.4.1, $A$ אינה הפיכה. ✓</p>
              `
            },
            {
              id: 'ch04-ex6',
              level: 3,
              source: 'ממ״ן 12 · 2025א ש׳ 4',
              question: String.raw`נתון:
              $$|A| = \begin{vmatrix}2e & b & 2 \\ 2d & a & 1 \\ 2f & c & 3\end{vmatrix} = 4, \qquad |B| = \begin{vmatrix}2b & 2c & 2a \\ 3 & 4 & 2 \\ 3e & 3f & 3d\end{vmatrix} = 6$$
              חשבו את $\det(C) = \begin{vmatrix}a & 1 & d \\ b & 3 & e \\ c & 5 & f\end{vmatrix}$.`,
              hint: String.raw`פשטו את $|A|$ ל-$|A_1| = \begin{vmatrix}a&1&d\\b&2&e\\c&3&f\end{vmatrix}$, ואת $|B|$ (דרך $|B^t|$!) ל-$|B_1| = \begin{vmatrix}a&2&d\\b&3&e\\c&4&f\end{vmatrix}$. אז שימו לב ש-$(1,3,5)^t = 3(1,2,3)^t - (2,3,4)^t$!`,
              solution: String.raw`
                <p><strong>חישוב $|A_1|$:</strong> נוציא $2$ מ-$C_1$, נחליף $R_1\leftrightarrow R_2$ ($-$), נחליף $C_1\leftrightarrow C_2$ ($+$), ונחליף $C_2\leftrightarrow C_3$ ($-$):</p>
                $$4 = |A| = -2\begin{vmatrix}a&1&d\\b&2&e\\c&3&f\end{vmatrix} \implies |A_1| = -2$$
                <p><strong>חישוב $|B_1|$:</strong> ניקח שחלוף $|B| = |B^t|$, נוציא $2$ מ-$C_1$ ו-$3$ מ-$C_3$, ונחליף שורות ($R_2\leftrightarrow R_3$, ואז $R_1\leftrightarrow R_2$, שני חילופים = $+$):</p>
                $$6 = |B| = 6\begin{vmatrix}a&2&d\\b&3&e\\c&4&f\end{vmatrix} \implies |B_1| = 1$$
                <p><strong>שילוב (משפטים 4.3.3–4.3.4):</strong> כיוון ש-$(1,3,5)^t = 3(1,2,3)^t + (-1)(2,3,4)^t$:</p>
                $$|C| = 3|A_1| - |B_1| = 3(-2) - 1 = \mathbf{-7} \;\checkmark$$
              `
            },
            {
              id: 'ch04-ex7',
              level: 3,
              source: 'ממ״ן 12 · 2025א ש׳ 5',
              question: String.raw`חשבו את הדטרמיננטה מסדר $n\times n$ מעל $\mathbb{R}$:
              $$D_n = \begin{vmatrix} n+1 & n & n & \cdots & n \\ n & n+1 & n & \cdots & n \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ n & n & \cdots & n+1 & n \\ n+1 & n+1 & \cdots & n+1 & n+2 \end{vmatrix}$$`,
              hint: String.raw`הפחיתו את העמודה האחרונה $C_n$ מכל העמודות $C_1,\dots,C_{n-1}$, ואז חברו את כל השורות אל השורה האחרונה!`,
              solution: String.raw`
                <p>נבצע $C_i \leftarrow C_i - C_n$ לכל $1\le i \le n-1$:</p>
                $$D_n = \begin{vmatrix} 1 & 0 & \cdots & 0 & n \\ 0 & 1 & \cdots & 0 & n \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & 0 & \cdots & 1 & n \\ -1 & -1 & \cdots & -1 & n+2 \end{vmatrix}$$
                <p>כעת נבצע $R_n \leftarrow R_n + R_1 + R_2 + \dots + R_{n-1}$. ב-$n-1$ התאים הראשונים בשורה $n$ נקבל $0$, ובפינה $(n,n)$ נקבל $(n+2) + (n-1)\cdot n = n^2 + 2$:</p>
                $$D_n = \begin{vmatrix} 1 & 0 & \cdots & 0 & n \\ 0 & 1 & \cdots & 0 & n \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & 0 & \cdots & 1 & n \\ 0 & 0 & \cdots & 0 & n^2+2 \end{vmatrix} = \mathbf{n^2 + 2} \;\checkmark$$
              `
            },
            {
              id: 'ch04-ex8',
              level: 3,
              source: 'ממ״ן 12 · 2025א ש׳ 6',
              question: String.raw`נתונה המטריצה $A = \begin{pmatrix} a^2+x & ab & ac \\ ab & b^2+x & bc \\ ac & bc & c^2+x \end{pmatrix}$ כאשר $a,b,c \in\mathbb{R}\setminus\{0\}$.<br>מצאו את כל ערכי $x\in\mathbb{R}$ עבורם למערכת ההומוגנית $Ax=0$ יש אינסוף פתרונות.`,
              hint: String.raw`הוציאו $a$ משורה 1, $b$ משורה 2, $c$ משורה 3 — ואז הכפילו עמודה 1 ב-$a$, עמודה 2 ב-$b$, עמודה 3 ב-$c$! זה קסם!`,
              solution: String.raw`
                <p>למערכת $Ax=0$ מעל $\mathbb{R}$ אינסוף פתרונות $\iff |A| = 0$. נוציא $a,b,c$ מהשורות ונחזיר לעמודות:</p>
                $$|A| = abc\begin{vmatrix}a+\frac{x}{a}&b&c\\a&b+\frac{x}{b}&c\\a&b&c+\frac{x}{c}\end{vmatrix} = \begin{vmatrix}a^2+x&b^2&c^2\\a^2&b^2+x&c^2\\a^2&b^2&c^2+x\end{vmatrix}$$
                <p>נבצע $C_1 \leftarrow C_1 + C_2 + C_3$, נוציא $(a^2+b^2+c^2+x)$, ונבצע $R_2\leftarrow R_2-R_1,\; R_3\leftarrow R_3-R_1$:</p>
                $$|A| = (a^2+b^2+c^2+x)\begin{vmatrix}1&b^2&c^2\\0&x&0\\0&0&x\end{vmatrix} = x^2(a^2+b^2+c^2+x)$$
                <p>לכן $|A| = 0 \iff \mathbf{x = 0}$ או $\mathbf{x = -(a^2+b^2+c^2)}$.</p>
              `
            },
            {
              id: 'ch04-ex9',
              level: 4,
              source: 'מבחן אמיתי · 2024ג מועד 83 ש׳ 3ב (מותאם)',
              question: String.raw`תהי $A\in M_n(\mathbb{R})$ מטריצה המקיימת $A A^t = I$.<br>
              1. הוכיחו: $\det(A + I) = \det(A)\cdot\det(A + I)$.<br>
              2. הוכיחו כי אם $\det(A) = -1$ (למשל כאשר $A$ היא שיקוף או $-I$ בסדר אי-זוגי), אז בהכרח $A + I$ <strong>אינה הפיכה</strong>.`,
              hint: String.raw`בסעיף 1: קחו $|A+I| = |(A+I)^t| = |A^t + I|$, הכפילו ב-$|A|$ והשתמשו ב-$AA^t = I$! בסעיף 2 הציבו $|A|=-1$ במשוואה מסעיף 1!`,
              solution: String.raw`
                <p><strong>1.</strong> מהנתון $AA^t = I$ נקבל $|A|\cdot |A^t| = |I| = 1 \implies |A|^2 = 1$ (ולכן $|A|=\pm 1$). כמו כן:</p>
                $$\det(A)\cdot\det(A+I) = \det(A)\cdot\det\bigl((A+I)^t\bigr) = \det(A)\cdot\det(A^t + I)$$
                $$= \det\bigl(A(A^t + I)\bigr) = \det(AA^t + A) = \det(I + A) = \det(A + I) \;\checkmark$$
                <p><strong>2.</strong> נציב $\det(A) = -1$ בזהות מסעיף 1:</p>
                $$\det(A + I) = -\det(A + I) \implies 2\det(A + I) = 0 \implies \det(A + I) = 0$$
                <p>לפי משפט 4.4.1, מכיוון שהדטרמיננטה מתאפסת, המטריצה <strong>$A + I$ אינה הפיכה</strong>! (בפרק 11 תראה שזה אומר ש-$-1$ הוא ערך עצמי של $A$.) ✓</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
