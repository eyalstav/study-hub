window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch01 = {
  id: 'ch01',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 1 · שקף 1 מתוך 7',
      title: 'מערכות משוואות לינאריות — מבוא וסרטונים',
      subtitle: 'הבסיס לכל הקורס: שדות, דירוג גאוס, כמות פתרונות ומערכות הומוגניות.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>פרק 1 בונה את <strong>ארגז הכלים הטכני והתיאורטי</strong> שישמש אותך בכל אחד מהפרקים 2–12. כמעט כל שאלה במבחן באלגברה לינארית (בדיקת בת״ל, מציאת גרעין, לכסון, גרם-שמידט) מתרגמת בסוף ל<strong>פתרון מערכת משוואות לינארית</strong>.</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>1.1–1.2 · פעולות ושדות</strong>
                <span>האקסיומות שמגדירות ״מותר לחבר, להחסיר, לכפול ולחלק״ (מעל $\mathbb{R}, \mathbb{Q}, \mathbb{C}, \mathbb{Z}_p$).</span>
              </div>
              <div class="roadmap-step">
                <strong>1.3–1.8 · מערכות ושקילות</strong>
                <span>$n$-יות, מטריצת מקדמים ושלוש פעולות שורה אלמנטריות שמשמרות פתרונות.</span>
              </div>
              <div class="roadmap-step">
                <strong>1.9–1.11 · דירוג גאוס וקנונית</strong>
                <span>אלגוריתם הדירוג, מטריצת מדרגות ויחידות ההצגה הקנונית (RREF).</span>
              </div>
              <div class="roadmap-step">
                <strong>1.12–1.14 · כמות פתרונות</strong>
                <span>בוחן עקביות, שדה אינסופי מול סופי, הומוגניות ומערכות ריבועיות $n\times n$.</span>
              </div>
            </div>
          `
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 1',
          intro: 'מומלץ לצפות בסרטון השדות ובסרטון שיטת גאוס לפני התרגול, ולהשתמש בקישור הישיר אם הדפדפן חוסם הטמעה מקובץ מקומי.',
          items: [
            {
              id: 'XCK7PLV2YoA',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: 'רקע לחשיבות נושא השדה',
              note: 'מבהיר מצוין למה אלגברה לינארית מתחילה מהגדרת שדה ולמה אי אפשר לעבוד סתם מעל שלמים.'
            },
            {
              id: 'YlufuVnt2wQ',
              lang: 'he',
              channel: 'Gool.co.il',
              title: 'פתרון מערכת משוואות בשיטת גאוס — סרטון 1',
              note: 'הדגמה ברורה וטכנית בעברית של מעבר למטריצת מקדמים וביצוע דירוג גאוס.'
            },
            {
              id: 'oXMPQ-6YnGA',
              lang: 'en',
              channel: 'Wrath of Math',
              title: 'Row Echelon Form of the Matrix Explained',
              note: 'סיכום קצר וחד (עם כתוביות) של תנאי מטריצת מדרגות וההבדל ממטריצת מדרגות קנונית.'
            }
          ]
        },
        {
          type: 'tip',
          label: 'המשקל של פרק 1 במבחנים',
          content: String.raw`לרוב לא שואלים במבחן שאלה שכולה ״דרגו מערכת $3\times 3$״, אלא משלבים <strong>דירוג עם פרמטר</strong> (למצוא $a,k$ שעבורם יש פתרון יחיד / אינסוף / אין פתרון), או שאלות תיאורטיות על <strong>כמות פתרונות ומערכות הומוגניות</strong>. אל תזלזל ביסודות כאן — טעות חישוב אחת בדירוג הורסת שאלה של 25 נקודות!`
        }
      ]
    },

    // ================= SLIDE 2: FIELDS =================
    {
      tag: 'פרק 1 · שקף 2 מתוך 7',
      title: 'פעולות על קבוצה ואקסיומות השדה (1.1–1.2)',
      subtitle: 'מה הופך קבוצה עם חיבור וכפל ל״שדה״ שאפשר לפתור בו משוואות?',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>כדי שנוכל לפתור משוואה לינארית מהצורה $ax = b$ (עם $a \neq 0$) חייבת להיות לנו אפשרות לחלק ב-$a$, כלומר לכל איבר שונה מ-0 חייב להיות <strong>הופכי</strong>. <strong>שדה</strong> $(F, +, \cdot)$ הוא בדיוק המבנה האלגברי שמבטיח את כל הכללים הנוחים של חשבון רגיל.</p>
          `
        },
        {
          type: 'def',
          label: 'הגדרה 1.2.1 — אקסיומות השדה (חובה לזכור בעל פה!)',
          content: String.raw`
            <p>קבוצה $F$ עם שתי פעולות $+$ (חיבור) ו-$\cdot$ (כפל) היא <strong>שדה</strong> אם מתקיימות <strong>כל</strong> הדרישות הבאות:</p>
            <ol>
              <li><strong>סגירות:</strong> לכל $a,b \in F$, גם $a+b \in F$ וגם $a\cdot b \in F$.</li>
              <li><strong>קיבוציות (אסוציאטיביות):</strong> לכל $a,b,c \in F$, $(a+b)+c = a+(b+c)$ וגם $(a\cdot b)\cdot c = a\cdot(b\cdot c)$.</li>
              <li><strong>חילופיות (קומוטטיביות):</strong> לכל $a,b \in F$, $a+b = b+a$ וגם $a\cdot b = b\cdot a$.</li>
              <li><strong>איברים ניטרליים:</strong> קיים $0_F \in F$ המקיים $a+0_F = 0_F+a = a$, וקיים $1_F \in F$ המקיים $a\cdot 1_F = 1_F\cdot a = a$ לכל $a\in F$. (לפי משפט 1.1.6 כל איבר ניטרלי הוא <strong>יחיד</strong>.)</li>
              <li><strong>שוני הניטרליים:</strong> $0_F \neq 1_F$. (מונע את המצב המנוון שבו יש רק איבר אחד!)</li>
              <li><strong>פילוג (דיסטריבוטיביות):</strong> לכל $a,b,c \in F$, $a\cdot(b+c) = (a\cdot b)+(a\cdot c)$.</li>
              <li><strong>הפיכים:</strong> לכל $a\in F$ קיים נגדי $-a\in F$ כך ש-$a+(-a)=0_F$. לכל $a\in F$ עם $a\neq 0_F$ קיים הופכי $a^{-1}\in F$ כך ש-$a\cdot a^{-1}=1_F$.</li>
            </ol>
          `,
          visual: {
            title: 'המחשה — שדה סגור ל-4 הפעולות',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>$a, b \in F$</strong>איברים בשדה</div>
                <div class="cv-arrow">→</div>
                <div class="cv-card cv-ok"><strong>$+,\; -$</strong>ניטרלי $0_F$ · נגדי $-a$</div>
                <div class="cv-card cv-purple-c"><strong>$\cdot,\; \div$ ($a\neq 0$)</strong>ניטרלי $1_F$ · הופכי $a^{-1}$</div>
                <div class="cv-arrow">→</div>
                <div class="cv-card cv-hi"><strong>$\in F$</strong>נשארים בפנים!</div>
              </div>
            `,
            caption: String.raw`בשדה מותר לחבר, לחסר, לכפול ולחלק בכל איבר שונה מאפס — ותמיד להישאר בתוך $F$ ($0_F \neq 1_F$).`
          }
        },
        {
          type: 'thm',
          label: 'משפט 1.2.6 — אין מחלקי אפס בשדה',
          content: String.raw`
            <p>בשדה $F$, לכל $a,b \in F$ מתקיים:</p>
            $$ab = 0 \iff a = 0 \text{ או } b = 0$$
            <p>מסקנה 1.2.7: ל-$0_F$ אין איבר הופכי ביחס לכפל. בנוסף, הנגדי $-a$ וההופכי $a^{-1}$ (עבור $a\neq 0$) הם <strong>יחידים</strong> (טענות 1.2.2, 1.2.4).</p>
          `,
          visual: {
            title: 'המחשה — בשדה מול מחלקי אפס',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-ok"><strong>בשדה (למשל $\mathbb{R}, \mathbb{Z}_5$)</strong>$a \cdot b = 0 \implies a=0$ או $b=0$<br><span class="cv-badge-ok">✓ אין מחלקי אפס</span></div>
                <div class="cv-card cv-no"><strong>לא שדה (למשל $\mathbb{Z}_6$)</strong>$2 \cdot_6 3 = 0$ למרות ש-$2,3 \neq 0$<br><span class="cv-badge-no">✗ יש מחלקי אפס</span></div>
              </div>
            `,
            caption: String.raw`ברגע שקיימים $a,b\neq 0$ עם $ab=0$, הקבוצה לא יכולה להיות שדה.`
          }
        },
        {
          type: 'html',
          content: String.raw`
            <h3>דוגמאות מוכרות — מה שדה ומה לא?</h3>
            <div class="math-table-wrap">
              <table class="math-table">
                <thead>
                  <tr><th>קבוצה</th><th>שדה?</th><th>הסיבה / איזו אקסיומה נכשלת</th></tr>
                </thead>
                <tbody>
                  <tr><td>$\mathbb{Q}, \mathbb{R}, \mathbb{C}$</td><td>✅ כן</td><td>מקיימות את כל 7 אקסיומות השדה (שדות אינסופיים).</td></tr>
                  <tr><td>$\mathbb{Z}$ (השלמים)</td><td>❌ לא</td><td>אין הופכי כפלי — למשל ל-$2$ אין הופכי שלם ($1/2 \notin \mathbb{Z}$).</td></tr>
                  <tr><td>$\mathbb{N}$ (הטבעיים)</td><td>❌ לא</td><td>אין נגדי חיבורי (ואין הופכי כפלי).</td></tr>
                  <tr><td>$\mathbb{Z}_p$ ($p$ ראשוני)</td><td>✅ כן</td><td>חשבון מודולו $p$ (נרחיב בפרק 5.1–5.2). שדה סופי עם $p$ איברים!</td></tr>
                  <tr><td>$\mathbb{Z}_6$ (פריק)</td><td>❌ לא</td><td>יש מחלקי אפס! $2 \cdot_6 3 = 0$ למרות ש-$2,3 \neq 0$ (סותר את משפט 1.2.6).</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'איך להפריך טענה שקבוצה היא שדה בממ״ן/מבחן?',
          content: String.raw`
            כדי <strong>להוכיח</strong> שקבוצה היא שדה חייבים להוכיח את <strong>כל</strong> האקסיומות (כולל בדיקת סגירות והדרישה $0_F \neq 1_F$).
            <br>כדי <strong>להפריך</strong> — מספיק למצוא <strong>אקסיומה אחת</strong> שנכשלת עם דוגמה נגדית מספרית מפורשת! החשודות המיידיות בשאלות ממ״ן עם פעולה ״מוזרה״ $a * b$:
            <strong>פילוג</strong> ($a*(b+c) \stackrel{?}{=} (a*b)+(a*c)$), <strong>יחידות ניטרלי</strong>, <strong>קיבוציות</strong> או <strong>קיום הופכי</strong>.
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — שדות',
          items: [
            {
              id: 'ch01-qc1',
              prompt: String.raw`מדוע קבוצת המספרים השלמים $\mathbb{Z}$ (עם חיבור וכפל רגילים) <strong>אינה</strong> שדה?`,
              options: [String.raw`אין איבר ניטרלי לכפל`, String.raw`ל-$2$ אין הופכי כפלי שלם`, String.raw`הכפל אינו חילופי`, String.raw`אין נגדי חיבורי`],
              correct: 1,
              explanation: String.raw`לכל $a\neq 0$ בשדה חייב להיות $a^{-1}$ בתוך השדה; $\frac{1}{2} \notin \mathbb{Z}$.`
            },
            {
              id: 'ch01-qc2',
              prompt: String.raw`בשדה $F$, אם ידוע ש-$ab = 0$ ו-$a \neq 0$, מה נובע בוודאות?`,
              options: [String.raw`$b = 1$`, String.raw`ייתכן שגם $b \neq 0$`, String.raw`$b = 0$`, String.raw`אין מידע על $b$`],
              correct: 2,
              explanation: String.raw`לפי משפט 1.2.6, בשדה אין מחלקי אפס: מכפילים ב-$a^{-1}$ ומקבלים $b = 0$.`
            },
            {
              id: 'ch01-qc-open1',
              kind: 'open',
              prompt: String.raw`נגדיר על $\mathbb{R}$ את החיבור הרגיל וכפל חדש $a \star b = a + b + 1$. מצאו את האיבר הניטרלי של $\star$, והפריכו ב-2 שורות שהמבנה $(\mathbb{R}, +, \star)$ הוא שדה.`,
              hint: String.raw`פתרו $a \star e = a \implies a + e + 1 = a$, ואז בדקו את אקסיומת הפילוג $a \star (b+c) \stackrel{?}{=} (a \star b) + (a \star c)$ עם מספרים פשוטים.`,
              solution: String.raw`ניטרלי: $a + e + 1 = a \implies e = -1$. לאיבר $a = -1$ (שהוא <em>לא</em> אפס הרגיל!), לכל $b$ מתקיים $(-1)\star b = b$, אבל נבדוק את אקסיומת הפילוג: $1\star(0+0) = 1+0+1 = 2$, בעוד $(1\star 0)+(1\star 0) = 2 + 2 = 4 \neq 2$! לכן נכשלת אקסיומת הפילוג והמבנה אינו שדה.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: SYSTEMS & ROW EQUIVALENCE =================
    {
      tag: 'פרק 1 · שקף 3 מתוך 7',
      title: 'n-יות, מערכות לינאריות ומטריצות שקולות שורה (1.3–1.8)',
      subtitle: 'מעבר מסט משוואות לשפת מטריצות ופעולות שורה אלמנטריות.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>מעל שדה $F$, המערכת הכללית של $m$ משוואות לינאריות ב-$n$ נעלמים $x_1,\dots,x_n$ היא:</p>
            $$\begin{cases}
              a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1 \\
              a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n = b_2 \\
              \vdots \\
              a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n = b_m
            \end{cases}$$
            <p>אם כל המקדמים החופשיים $b_1 = \dots = b_m = 0$, המערכת נקראת <strong>הומוגנית</strong> (ותמיד יש לה לפחות פתרון אחד: <strong>הפתרון הטריוויאלי</strong> $(0,0,\dots,0)$). אחרת היא <strong>אי-הומוגנית</strong>.</p>
          `
        },
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>מטריצת המקדמים המורחבת</h4>
                $$[A \mid b] = \left(\begin{array}{ccc|c} a_{11} & \cdots & a_{1n} & b_1 \\ \vdots & \ddots & \vdots & \vdots \\ a_{m1} & \cdots & a_{mn} & b_m \end{array}\right)$$
                <p style="font-size:0.86rem;color:var(--text-muted);margin:0;">החלק $A$ (לפני הקו) הוא <strong>מטריצת המקדמים המצומצמת</strong> (הגדרה 1.13.2).</p>
              </div>
              <div class="mini-card">
                <h4>מערכות שקולות (הגדרה 1.7.1)</h4>
                <p>שתי מערכות לינאריות ב-$n$ משתנים מעל אותו שדה נקראות <strong>שקולות</strong> אם יש להן <strong>בדיוק את אותה קבוצת פתרונות</strong>.</p>
                <p style="font-size:0.86rem;color:var(--text-muted);margin:0;">שים לב: ייתכן שהן נראות שונות לחלוטין ועדיין שקולות!</p>
              </div>
            </div>
          `
        },
        {
          type: 'def',
          label: 'הגדרה 1.7.2 & 1.8.1 — פעולות שורה אלמנטריות ומטריצות שקולות שורה',
          content: String.raw`
            <p><strong>פעולת שורה אלמנטרית</strong> היא אחת משלוש הפעולות הבאות:</p>
            <ol>
              <li><strong>החלפת שתי שורות:</strong> $R_i \leftrightarrow R_j$.</li>
              <li><strong>כפל שורה בסקלר שונה מאפס:</strong> $R_i \leftarrow c R_i$ כאשר $c \in F,\; c \neq 0$.</li>
              <li><strong>הוספת כפולה של שורה לשורה אחרת:</strong> $R_i \leftarrow R_i + c R_j$ כאשר $i \neq j$ ו-$c \in F$ כלשהו.</li>
            </ol>
            <p>מטריצה $A$ <strong>שקולת שורה</strong> ל-$B$ (לפעמים נסמן $A \sim B$) אם קיימת סדרה סופית של פעולות שורה אלמנטריות המובילה מ-$A$ ל-$B$.</p>
          `,
          visual: {
            title: 'המחשה — שלוש הפעולות המותרות',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>1. החלפה</strong>$R_1 \leftrightarrow R_2$<br><span style="color:var(--text-muted);font-size:0.78rem;">הפיכה: החלפה חוזרת</span></div>
                <div class="cv-card cv-purple-c"><strong>2. כפל בסקלר $c\neq 0$</strong>$R_i \leftarrow cR_i$<br><span style="color:var(--text-muted);font-size:0.78rem;">הפיכה: כפל ב-$1/c$</span></div>
                <div class="cv-card cv-ok"><strong>3. צירוף שורה</strong>$R_i \leftarrow R_i + cR_j$<br><span style="color:var(--text-muted);font-size:0.78rem;">הפיכה: חיסור $cR_j$</span></div>
              </div>
            `,
            caption: String.raw`כל פעולה אלמנטרית ניתנת ל״ביטול״ ע״י פעולה אלמנטרית הפוכה — לכן אסור לכפול ב-$0$!`
          }
        },
        {
          type: 'thm',
          label: 'משפט 1.7.3 — שימור קבוצת הפתרונות',
          content: String.raw`
            <p>אם מערכת מתקבלת ממערכת נתונה על ידי סדרה סופית של פעולות שורה אלמנטריות, אז היא <strong>שקולה למערכת המקורית</strong> (אותה קבוצת פתרונות בדיוק). זה עובד כי <strong>כל פעולה אלמנטרית היא הפיכה!</strong></p>
          `,
          visual: {
            title: 'המחשה — הלוך וחזור שומר על אותם פתרונות',
            svg: `<svg viewBox="0 0 380 86" width="380" height="86">
              <defs>
                <marker id="ch1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch1-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker>
              </defs>
              <rect x="14" y="20" width="110" height="46" rx="10" class="cv-box-hi"/>
              <text x="69" y="40" text-anchor="middle" class="cv-text-bold">[A | b]</text>
              <text x="69" y="56" text-anchor="middle" class="cv-muted">פתרונות: S</text>
              <rect x="256" y="20" width="110" height="46" rx="10" class="cv-box-green"/>
              <text x="311" y="40" text-anchor="middle" class="cv-text-bold">[A' | b']</text>
              <text x="311" y="56" text-anchor="middle" class="cv-muted">פתרונות: S' = S</text>
              <path d="M 128 34 L 250 34" class="cv-primary" stroke-width="1.8" marker-end="url(#ch1-arr)"/>
              <text x="190" y="27" text-anchor="middle" class="cv-text-primary">φ (פעולה אלמנטרית)</text>
              <path d="M 250 52 L 128 52" class="cv-green" stroke-width="1.8" marker-end="url(#ch1-arr-g)"/>
              <text x="190" y="68" text-anchor="middle" class="cv-text-green">φ⁻¹ (הפעולה ההפוכה)</text>
            </svg>`,
            caption: String.raw`כי אפשר לחזור אחורה, שום פתרון לא נאבד ושום פתרון מזויף לא מתווסף: $S = S'$.`
          }
        },
        {
          type: 'tip',
          label: 'מלכודת קלאסית בפעולות שורה',
          content: String.raw`
            <strong>אסור</strong> לכפול שורה ב-$0$ ($R_i \leftarrow 0 \cdot R_i$ מוחק משוואה ויכול להוסיף פתרונות מזויפים!).<br>
            <strong>אסור</strong> לעשות $R_i \leftarrow c R_i + d R_j$ ולהחליף את $R_i$ ככה בלי לשים לב ש-$c$ יכול להיות $0$ כאשר יש פרמטר!
            כשיש פרמטר $k$, לפני שמבצעים $R_i \leftarrow \frac{1}{k} R_i$, חייבים לפצל לשני מקרים: $k \neq 0$ ו-$k = 0$!
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — פעולות שורה אלמנטריות',
          items: [
            {
              id: 'ch01-qc5',
              prompt: String.raw`איזו פעולה <strong>אינה</strong> פעולת שורה אלמנטרית חוקית?`,
              options: [String.raw`$R_1 \leftrightarrow R_3$`, String.raw`$R_2 \leftarrow -3R_2$`, String.raw`$R_2 \leftarrow 0\cdot R_2$`, String.raw`$R_3 \leftarrow R_3 + 7R_1$`],
              correct: 2,
              explanation: String.raw`כפל שורה ב-$0$ מוחק משוואה ואינו הפיך — לכן אינו משמר את קבוצת הפתרונות!`
            },
            {
              id: 'ch01-qc-open3',
              kind: 'open',
              prompt: String.raw`כתבו את מטריצת המקדמים המורחבת $[A \mid b]$ עבור המערכת $\begin{cases} x + 2y = 5 \\ 2x + 3y = 8 \end{cases}$ ובצעו את הפעולה האלמנטרית $R_2 \leftarrow R_2 - 2R_1$.`,
              hint: String.raw`העתיקו את המקדמים לשורות המטריצה ואז החסירו פעמיים שורה 1 משורה 2.`,
              solution: String.raw`$\left(\begin{array}{cc|c}1&2&5\\2&3&8\end{array}\right) \xrightarrow{R_2\leftarrow R_2-2R_1} \left(\begin{array}{cc|c}1&2&5\\0&-1&-2\end{array}\right)$ (שקולה למערכת המקורית, ומיד רואים $y=2,\; x=1$!).`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: ROW REDUCTION + WIDGET =================
    {
      tag: 'פרק 1 · שקף 4 מתוך 7',
      title: 'דירוג גאוס, מטריצת מדרגות והצגה קנונית (1.9–1.11)',
      subtitle: 'האלגוריתם, ההגדרות המדויקות ומעבדה אינטראקטיבית להתנסות חיה.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 1.10.1–1.10.4 & 1.11.1 — מטריצת מדרגות ומטריצה קנונית',
          content: String.raw`
            <ul>
              <li><strong>איבר פותח (pivot):</strong> האיבר הראשון משמאל בשורה שאינה שורת אפס.</li>
              <li><strong>מטריצת מדרגות (REF):</strong> (א) בכל שורה שאינה אפס, האיבר הפותח נמצא <strong>מימין</strong> לאיברים הפותחים שמעליו; (ב) כל שורות האפס נמצאות <strong>מתחת</strong> לשורות שאינן אפס.</li>
              <li><strong>משתנה קשור / חופשי:</strong> משתנה שבצידו איבר פותח נקרא <em>קשור</em>. כל משתנה אחר נקרא <em>חופשי</em> (מקבל פרמטר).</li>
              <li><strong>מטריצת מדרגות קנונית (RREF):</strong> מטריצת מדרגות שבה: (1) כל האיברים הפותחים הם $1$; (2) בכל עמודה עם איבר פותח, <strong>כל שאר האיברים הם $0$</strong>.</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — צורת מדרגות (REF) מול קנונית (RREF)',
            html: String.raw`
              <div class="cv-flow" style="gap:16px;">
                <div style="text-align:center;">
                  <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-bottom:4px;">REF (מדורגת)</div>
                  <div class="cv-matrix-grid" style="grid-template-columns:repeat(4,24px);">
                    <span class="cv-cell cv-pivot">2</span><span class="cv-cell">5</span><span class="cv-cell">1</span><span class="cv-cell">3</span>
                    <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-pivot">-4</span><span class="cv-cell">2</span>
                    <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span>
                  </div>
                </div>
                <div class="cv-arrow">→</div>
                <div style="text-align:center;">
                  <div style="font-size:0.78rem;font-weight:700;color:var(--primary);margin-bottom:4px;">RREF (קנונית)</div>
                  <div class="cv-matrix-grid" style="grid-template-columns:repeat(4,24px);">
                    <span class="cv-cell cv-pivot">1</span><span class="cv-cell">∗</span><span class="cv-cell cv-zero">0</span><span class="cv-cell">∗</span>
                    <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-pivot">1</span><span class="cv-cell">∗</span>
                    <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span>
                  </div>
                </div>
              </div>
            `,
            caption: String.raw`המשבצות הכחולות הן <strong>איברים פותחים</strong>. ב-RREF כל פותח הוא $1$ ומעליו ומתחתיו יש רק אפסים.`
          }
        },
        {
          type: 'thm',
          label: 'משפטים 1.10.5, 1.11.2, 1.11.3 — קיום ויחידות ההצגה הקנונית',
          content: String.raw`
            <p><strong>לכל מטריצה מעל כל שדה קיימת הצגה קנונית והיא יחידה!</strong></p>
            <p style="font-size:0.9rem;margin-top:6px;">שימו לב להבדל: למטריצה יש הרבה מטריצות <em>מדרגות</em> (תלוי באיזה סדר דירגתם), אבל <strong>מטריצת מדרגות קנונית יש בדיוק אחת</strong>.</p>
          `,
          visual: {
            title: 'המחשה — הרבה מסלולי דירוג, קנונית אחת בלבד',
            svg: `<svg viewBox="0 0 380 96" width="380" height="96">
              <defs>
                <marker id="ch1-u" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--thm-border)"/></marker>
              </defs>
              <rect x="12" y="28" width="54" height="40" rx="9" class="cv-box-hi"/>
              <text x="39" y="52" text-anchor="middle" class="cv-text-bold">A</text>
              <path d="M 66 38 L 132 18" class="cv-purple" stroke-width="1.5" marker-end="url(#ch1-u)"/>
              <path d="M 66 48 L 132 48" class="cv-purple" stroke-width="1.5" marker-end="url(#ch1-u)"/>
              <path d="M 66 58 L 132 78" class="cv-purple" stroke-width="1.5" marker-end="url(#ch1-u)"/>
              <rect x="136" y="6" width="76" height="24" rx="7" class="cv-box"/>
              <text x="174" y="22" text-anchor="middle" class="cv-text">REF₁</text>
              <rect x="136" y="36" width="76" height="24" rx="7" class="cv-box"/>
              <text x="174" y="52" text-anchor="middle" class="cv-text">REF₂</text>
              <rect x="136" y="66" width="76" height="24" rx="7" class="cv-box"/>
              <text x="174" y="82" text-anchor="middle" class="cv-text">REF₃</text>
              <path d="M 212 18 L 274 42" class="cv-purple" stroke-width="1.5" marker-end="url(#ch1-u)"/>
              <path d="M 212 48 L 274 48" class="cv-purple" stroke-width="1.5" marker-end="url(#ch1-u)"/>
              <path d="M 212 78 L 274 54" class="cv-purple" stroke-width="1.5" marker-end="url(#ch1-u)"/>
              <rect x="278" y="24" width="88" height="48" rx="10" class="cv-box-purple"/>
              <text x="322" y="45" text-anchor="middle" class="cv-text-purple">RREF(A)</text>
              <text x="322" y="62" text-anchor="middle" class="cv-muted">יחידה!</text>
            </svg>`,
            caption: String.raw`לא משנה באיזה סדר פעולות דירגת — בסוף כולם מתכנסים לאותה מטריצה קנונית בדיוק.`
          }
        },
        {
          type: 'widget',
          name: 'row-reducer'
        },
        {
          type: 'tip',
          label: 'טיפ למניעת טעויות בחישוב ידני במבחן',
          content: String.raw`
            נסה לדרג קודם את הדוגמה <strong>״אינסוף פתרונות״</strong> ואז את <strong>״מעל $\mathbb{Z}_5$״</strong> (שים לב ש-$\mathbb{Z}_5$ לקוח ישירות מממ״ן 11 תשפ״ה!). מעל $\mathbb{Z}_5$, חילוק ב-$2$ הוא בעצם <strong>כפל בהופכי של $2$ מודולו $5$, שהוא $3$</strong> (כי $2\cdot 3 = 6 \equiv_5 1$).
          `
        }
      ]
    },

    // ================= SLIDE 5: NUMBER OF SOLUTIONS & HOMOGENEOUS =================
    {
      tag: 'פרק 1 · שקף 5 מתוך 7',
      title: 'כמות פתרונות, מערכות הומוגניות ומערכות n×n (1.12–1.14)',
      subtitle: 'המשפטים הקריטיים שקופצים בכל מבחן + פרוטוקול דיון בפרמטר.',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 1.12.1 — בוחן עקביות',
          content: String.raw`
            <p>מערכת לינארית מדורגת $[A \mid b]$ היא <strong>עקבית</strong> (יש לה לפחות פתרון אחד) אם ורק אם אין בה <strong>שורת סתירה</strong> מהצורה $[0, 0, \dots, 0 \mid c]$ עם $c \neq 0$ (כלומר, אין איבר פותח בעמודה האחרונה).</p>
          `,
          visual: {
            title: 'המחשה — זיהוי שורת סתירה במבט אחד',
            html: String.raw`
              <div class="cv-flow" style="gap:16px;">
                <div style="text-align:center;">
                  <div class="cv-matrix-grid" style="grid-template-columns:repeat(4,24px);">
                    <span class="cv-cell cv-pivot">1</span><span class="cv-cell">2</span><span class="cv-cell">0</span><span class="cv-cell cv-sep-col">4</span>
                    <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-sep-col cv-sign-neg" style="border-left:1.5px solid var(--danger-border);">c≠0</span>
                  </div>
                  <div style="margin-top:5px;"><span class="cv-badge-no">✗ סתירה: 0 = c</span></div>
                </div>
                <div style="text-align:center;">
                  <div class="cv-matrix-grid" style="grid-template-columns:repeat(4,24px);">
                    <span class="cv-cell cv-pivot">1</span><span class="cv-cell">2</span><span class="cv-cell">0</span><span class="cv-cell cv-sep-col">4</span>
                    <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-sep-col cv-zero">0</span>
                  </div>
                  <div style="margin-top:5px;"><span class="cv-badge-ok">✓ תקין: 0 = 0</span></div>
                </div>
              </div>
            `,
            caption: String.raw`שורת אפסים מלאה ($0=0$) מותרת לגמרי; רק שורה מהצורה $[0\cdots 0 \mid c\neq 0]$ פוסלת קיום פתרון.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 1.12.2 & מסקנה 1.12.3 — ספירת פתרונות',
          content: String.raw`
            <p>נניח שהמערכת המדורגת עקבית מעל שדה $F$, ויש בה $k$ משתנים חופשיים:</p>
            <ul>
              <li>אם $k = 0$ (כל המשתנים קשורים) $\implies$ <strong>פתרון יחיד</strong>.</li>
              <li>אם $k \ge 1$ ו-$F$ <strong>שדה אינסופי</strong> (כגון $\mathbb{R}, \mathbb{Q}, \mathbb{C}$) $\implies$ <strong>אינסוף פתרונות</strong>.</li>
              <li>אם $k \ge 1$ ו-$F$ <strong>שדה סופי</strong> עם $|F|$ איברים $\implies$ בדיוק $|F|^k$ <strong>פתרונות</strong>!</li>
            </ul>
            <p style="font-size:0.9rem;">בפרט, מעל $\mathbb{R}$ (או כל שדה אינסופי) יש למערכת לינארית תמיד בדיוק אחת מ-3 אפשרויות: <strong>אין פתרון / פתרון יחיד / אינסוף פתרונות</strong>.</p>
          `,
          visual: {
            title: 'המחשה — שלושת המצבים של שתי משוואות ב-ℝ²',
            svg: `<svg viewBox="0 0 390 108" width="390" height="108">
              <!-- Case 1: No solution -->
              <rect x="6" y="6" width="118" height="96" rx="10" class="cv-box"/>
              <line x1="24" y1="68" x2="106" y2="26" class="cv-red" stroke-width="2"/>
              <line x1="24" y1="84" x2="106" y2="42" class="cv-primary" stroke-width="2"/>
              <text x="65" y="96" text-anchor="middle" class="cv-text-red">אין פתרון (מקבילים)</text>
              <!-- Case 2: Unique solution -->
              <rect x="136" y="6" width="118" height="96" rx="10" class="cv-box"/>
              <line x1="154" y1="74" x2="236" y2="24" class="cv-primary" stroke-width="2"/>
              <line x1="154" y1="28" x2="236" y2="76" class="cv-purple" stroke-width="2"/>
              <circle cx="195" cy="49" r="4.5" fill="var(--ex-border)"/>
              <text x="195" y="96" text-anchor="middle" class="cv-text-green">פתרון יחיד (k = 0)</text>
              <!-- Case 3: Infinitely many -->
              <rect x="266" y="6" width="118" height="96" rx="10" class="cv-box"/>
              <line x1="284" y1="76" x2="366" y2="26" class="cv-primary" stroke-width="4.5" opacity="0.45"/>
              <line x1="284" y1="76" x2="366" y2="26" class="cv-purple cv-dashed" stroke-width="2"/>
              <text x="325" y="96" text-anchor="middle" class="cv-text-purple">אינסוף (k ≥ 1)</text>
            </svg>`,
            caption: String.raw`מעל $\mathbb{R}$ שתי משוואות לא יכולות להיחתך ב-2 נקודות: או מקבילות, או נקודה אחת, או ישר מתלכד.`
          }
        },
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>משפט 1.13.1 — מערכת הומוגנית ״שמנה״</h4>
                <p>במערכת הומוגנית שבה <strong>מספר המשתנים גדול ממספר המשוואות</strong> ($n > m$), יש <strong>תמיד פתרון לא טריוויאלי</strong>.</p>
                <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">למה? יש לכל היותר $m$ שורות $\implies$ לכל היותר $m$ איברים פותחים $< n$ משתנים $\implies$ יש לפחות משתנה חופשי אחד, ומערכת הומוגנית תמיד עקבית!</p>
              </div>
              <div class="mini-card">
                <h4>משפטים 1.14.1–1.14.4 — מערכות ריבועיות $n\times n$</h4>
                <p>עבור מערכת של $n$ משוואות ב-$n$ נעלמים עם מטריצת מקדמים מצומצמת $A$:</p>
                <ul style="font-size:0.86rem;margin-bottom:0;">
                  <li>פתרון יחיד $\iff A$ שקולת שורה ל-$I_n$ (1.14.2).</li>
                  <li>אם ל-$\;Ax=b_0\;$ אחד יש פתרון יחיד, אז לכל $b\in F^n$ יש ל-$Ax=b$ פתרון יחיד (1.14.3).</li>
                  <li>במערכת הומוגנית $Ax=0$: יש פתרון לא טריוויאלי $\iff A$ שקולת שורה למטריצה עם <strong>שורת אפסים</strong> (1.14.4).</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'הפרוטוקול המלא לשאלת דיון בפרמטר (כמו ממ״ן 11)',
          content: String.raw`
            <ol>
              <li>כתוב את המטריצה המורחבת ודרג בצורה נקייה בלי לחלק בביטוי שתלוי בפרמטר! (אפשר להחליף שורות או לפתור רק על המקדמים המספריים תחילה.)</li>
              <li>אם <strong>חייבים</strong> לחלק בביטוי $f(a)$ — רשום בצד בגדול: <strong>מניח $f(a) \neq 0$</strong> והקף בעיגול את הערכים שפסלת!</li>
              <li>במטריצה המדורגת הסופית, זהֵה את הערכים שמאפסים את האיברים על האלכסון/פותחים.</li>
              <li><strong>חובה!</strong> חזור למטריצה שלפני החלוקה, הצב <em>ידנית</em> כל ערך בעייתי בנפרד, דרג וכתוב במפורש: אין פתרון / אינסוף פתרונות (+ הפתרון הכללי עם פרמטר $t$).</li>
              <li>סיים במשפט סיכום מסודר שמחסה את <strong>כל</strong> $a \in \mathbb{R}$.</li>
            </ol>
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — כמות פתרונות והומוגניות',
          items: [
            {
              id: 'ch01-qc3',
              prompt: String.raw`למערכת הומוגנית של $3$ משוואות ב-$5$ נעלמים מעל $\mathbb{R}$ יש:`,
              options: [String.raw`תמיד פתרון יחיד`, String.raw`לפעמים אין פתרון`, String.raw`תמיד אינסוף פתרונות`, String.raw`בדיוק $5^3$ פתרונות`],
              correct: 2,
              explanation: String.raw`הומוגנית תמיד עקבית, ולפי משפט 1.13.1 מאחר ש-$5 > 3$ יש משתנה חופשי $\implies$ מעל $\mathbb{R}$ אינסוף פתרונות!`
            },
            {
              id: 'ch01-qc4',
              prompt: String.raw`מערכת עקבית מעל $\mathbb{Z}_5$ מדורגת עם $2$ משתנים קשורים ו-$2$ משתנים חופשיים. כמה פתרונות יש לה?`,
              options: [String.raw`אינסוף פתרונות`, String.raw`$10$ פתרונות`, String.raw`$25$ פתרונות`, String.raw`$32$ פתרונות`],
              correct: 2,
              explanation: String.raw`לפי משפט 1.12.2: מעל שדה סופי עם $|F|$ איברים ו-$k$ חופשיים יש בדיוק $|F|^k = 5^2 = 25$ פתרונות.`
            },
            {
              id: 'ch01-qc-open2',
              kind: 'open',
              prompt: String.raw`מצאו את כל ערכי $k\in\mathbb{R}$ שעבורם למערכת $\begin{cases} x + 2y = 3 \\ 2x + ky = 5 \end{cases}$ <strong>אין פתרון</strong>.`,
              hint: String.raw`בצעו $R_2 \leftarrow R_2 - 2R_1$ ודרשו שהמקדם של $y$ יתאפס כשהאגף הימני שונה מ-0.`,
              solution: String.raw`לאחר $R_2\leftarrow R_2 - 2R_1$ מקבלים שורה שנייה $[0,\; k-4 \mid -1]$. לכן אין פתרון אם ורק אם $k - 4 = 0 \implies \mathbf{k = 4}$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS & THEOREMS DECK =================
    {
      tag: 'פרק 1 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 1 מהספר',
      subtitle: 'לחץ על כל כרטיסייה (או על ״הסתר הכל״) כדי לבחון את עצמך.',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '1.1.1', title: 'סגירות לגבי פעולה', body: String.raw`קבוצה $A$ סגורה לגבי פעולה $*$ אם לכל $a,b \in A$ מתקיים $a * b \in A$.` },
            { kind: 'def', ref: '1.1.2–1.1.3', title: 'קיבוציות וחילופיות', body: String.raw`<strong>קיבוציות:</strong> $(a*b)*c = a*(b*c)$. <strong>חילופיות:</strong> $a*b = b*a$ לכל $a,b,c \in A$.` },
            { kind: 'def', ref: '1.1.4', title: 'פילוג (דיסטריבוטיביות)', body: String.raw`פעולה $*$ מתפלגת מעל $\&$ אם לכל $a,b,c\in A$: $a*(b\&c) = (a*b)\&(a*c)$.` },
            { kind: 'def', ref: '1.1.5', title: 'איבר ניטרלי', body: String.raw`$e \in A$ הוא ניטרלי ביחס ל-$*$ אם לכל $a\in A$: $a*e = e*a = a$.` },
            { kind: 'thm', ref: '1.1.6–1.1.7', title: 'יחידות האיבר הניטרלי', body: String.raw`לכל פעולה $*$ על $A$ יש לכל היותר איבר ניטרלי אחד.` },
            { kind: 'def', ref: '1.1.8', title: 'איבר הפיך ביחס לפעולה', body: String.raw`$a \in A$ הפיך ביחס ל-$*$ (עם ניטרלי $e$) אם קיים $b \in A$ כך ש-$a*b = b*a = e$.` },
            { kind: 'def', ref: '1.2.1', title: 'שדה (Field)', body: String.raw`קבוצה $F$ עם $+, \cdot$ המקיימת: סגירות, קיבוציות, חילופיות, ניטרליים $0_F \neq 1_F$, פילוג, נגדי לכל איבר והופכי כפלי לכל $a \neq 0_F$.` },
            { kind: 'thm', ref: '1.2.2, 1.2.4', title: 'יחידות הנגדי וההופכי', body: String.raw`בשדה $F$, לכל $a\in F$ נגדי יחיד $-a$, ולכל $a \neq 0_F$ הופכי יחיד $a^{-1}$.` },
            { kind: 'thm', ref: '1.2.6–1.2.7', title: 'אין מחלקי אפס בשדה', body: String.raw`בשדה $F$: $ab = 0 \iff a=0$ או $b=0$. לכן $0_F$ אינו הפיך בכפל.` },
            { kind: 'def', ref: '1.3.1–1.3.4', title: 'n-יות, חיבור וכפל בסקלר', body: String.raw`שוויון רכיב-רכיב; $(a_1,\dots,a_n)+(b_1,\dots,b_n) = (a_1+b_1,\dots,a_n+b_n)$; $t(a_1,\dots,a_n)=(ta_1,\dots,ta_n)$.` },
            { kind: 'def', ref: '1.4.1–1.5.3', title: 'מערכת לינארית והומוגנית', body: String.raw`משוואה מהצורה $a_1x_1+\dots+a_nx_n = b$. מערכת היא <strong>הומוגנית</strong> אם כל המקדמים החופשיים $b_i = 0$.` },
            { kind: 'def', ref: '1.7.1', title: 'מערכות לינאריות שקולות', body: String.raw`שתי מערכות ב-$n$ משתנים מעל אותו שדה שיש להן בדיוק אותה קבוצת פתרונות.` },
            { kind: 'def', ref: '1.7.2 & 1.8.1', title: 'פעולה אלמנטרית ושקילות שורה', body: String.raw`החלפת שורות, כפל שורה בסקלר $c \neq 0$, או הוספת כפולה של שורה לאחרת. $A$ שקולת שורה ל-$B$ אם סדרה סופית מובילה מ-$A$ ל-$B$.` },
            { kind: 'thm', ref: '1.7.3', title: 'פעולות אלמנטריות משמרות פתרונות', body: String.raw`מערכת המתקבלת ממערכת נתונה בסדרה סופית של שינויים אלמנטריים שקולה לה.` },
            { kind: 'def', ref: '1.10.1–1.10.4', title: 'איבר פותח, מדורגת, קשור וחופשי', body: String.raw`איבר פותח: ראשון שונה מ-0 בשורה. מדורגת: כל פותח מימין לקודמו, שורות אפס בתחתית. קשור = בעל פותח; חופשי = בלי פותח.` },
            { kind: 'thm', ref: '1.10.5', title: 'משפט הדירוג', body: String.raw`כל מטריצה מעל כל שדה ניתנת לדירוג.` },
            { kind: 'def', ref: '1.11.1', title: 'מטריצת מדרגות קנונית', body: String.raw`מדורגת שבה כל האיברים הפותחים הם $1$, ובכל עמודת פותח כל שאר האיברים הם $0$.` },
            { kind: 'thm', ref: '1.11.2–1.11.3', title: 'קיום ויחידות ההצגה הקנונית', body: String.raw`כל מטריצה מעל כל שדה שקולת שורה למטריצת מדרגות קנונית <strong>יחידה</strong>.` },
            { kind: 'thm', ref: '1.12.1', title: 'בוחן לעקביות', body: String.raw`מערכת מדורגת עקבית $\iff$ אין שורה $[0,\dots,0 \mid c]$ עם $c \neq 0$.` },
            { kind: 'thm', ref: '1.12.2–1.12.3', title: 'כמות פתרונות', body: String.raw`למערכת עקבית עם $k$ חופשיים: אם $k=0$ פתרון יחיד; אם $k \ge 1$ — אינסוף מעל שדה אינסופי, או $|F|^k$ מעל שדה סופי.` },
            { kind: 'thm', ref: '1.13.1', title: 'הומוגנית עם יותר נעלמים ממשוואות', body: String.raw`אם במערכת הומוגנית $n > m$, יש לה פתרון לא טריוויאלי.` },
            { kind: 'thm', ref: '1.14.1–1.14.4', title: 'מערכות ריבועיות n×n', body: String.raw`פתרון יחיד $\iff A \sim I_n$ $\iff$ להומוגנית $Ax=0$ רק פתרון טריוויאלי $\iff$ לכל $b$ קיים פתרון יחיד.` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES =================
    {
      tag: 'פרק 1 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 1 (כולל ממ״ן 11)',
      subtitle: 'התחל מהבסיס וטפס עד רמת ממ״ן ומבחן. השתמש ברמז לפני חשיפת הפתרון.',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch01-ex1',
              level: 1,
              source: 'בסיס · סעיף 1.12',
              question: String.raw`נתונה מטריצה מורחבת מדורגת של מערכת משוואות ב-4 משתנים $x,y,z,w$:
              $$\left(\begin{array}{cccc|c} 1 & 2 & 0 & -1 & 3 \\ 0 & 0 & 1 & 4 & -2 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right)$$
              א. אילו משתנים קשורים ואילו חופשיים?<br>
              ב. כתבו את קבוצת הפתרונות מעל $\mathbb{R}$.<br>
              ג. אילו הייתה זו מערכת מעל $\mathbb{Z}_5$, כמה פתרונות היו לה?`,
              hint: String.raw`זהו את העמודות שבהן מופיע איבר פותח ($1$ בעמודה 1 ו-$1$ בעמודה 3). כל משתנה אחר הופך לפרמטר.`,
              solution: String.raw`
                <p><strong>א.</strong> האיברים הפותחים נמצאים בעמודות 1 ו-3, לכן $x, z$ הם <strong>קשורים</strong>, ו-$y, w$ הם <strong>חופשיים</strong>.</p>
                <p><strong>ב.</strong> נסמן $y = s,\; w = t$ ($s,t\in\mathbb{R}$). מהשורה השנייה: $z = -2 - 4t$. מהשורה הראשונה: $x = 3 - 2s + t$. לכן:
                $$S = \{(3-2s+t,\; s,\; -2-4t,\; t) \mid s,t \in \mathbb{R}\}$$
                (אינסוף פתרונות מעל $\mathbb{R}$).</p>
                <p><strong>ג.</strong> מעל $\mathbb{Z}_5$ יש 2 משתנים חופשיים, ולפי משפט 1.12.2 יש בדיוק $5^2 = 25$ פתרונות.</p>
              `
            },
            {
              id: 'ch01-ex2',
              level: 2,
              source: 'טכני · סעיף 1.10–1.11',
              question: String.raw`הביאו את המערכת הבאה מעל $\mathbb{R}$ לצורת מדרגות קנונית ומצאו את הפתרון הכללי:
              $$\begin{cases} x + 2y + z = 2 \\ 2x + 4y + 3z = 5 \\ -x - 2y + z = 0 \end{cases}$$`,
              hint: String.raw`אפסו קודם את עמודת $x$ באמצעות השורה הראשונה. שימו לב מה קורה לעמודת $y$!`,
              solution: String.raw`
                $$\left(\begin{array}{ccc|c}1&2&1&2\\2&4&3&5\\-1&-2&1&0\end{array}\right) \xrightarrow{\substack{R_2\leftarrow R_2-2R_1\\R_3\leftarrow R_3+R_1}} \left(\begin{array}{ccc|c}1&2&1&2\\0&0&1&1\\0&0&2&2\end{array}\right)$$
                $$\xrightarrow{R_3\leftarrow R_3-2R_2} \left(\begin{array}{ccc|c}1&2&1&2\\0&0&1&1\\0&0&0&0\end{array}\right) \xrightarrow{R_1\leftarrow R_1-R_2} \left(\begin{array}{ccc|c}1&2&0&1\\0&0&1&1\\0&0&0&0\end{array}\right)$$
                <p>קיבלנו $x,z$ קשורים ו-$y = t$ חופשי. לכן $x = 1 - 2t,\; y = t,\; z = 1$:</p>
                $$S = \{(1-2t,\; t,\; 1) \mid t \in \mathbb{R}\}$$
              `
            },
            {
              id: 'ch01-ex3',
              level: 3,
              source: 'ממ״ן 11 · 2024ב ש׳ 1 + 2025א ש׳ 1א',
              question: String.raw`האם קבוצת המספרים הממשיים $\mathbb{R}$ היא שדה ביחס לפעולת החיבור הרגילה ולפעולת הכפל $*$ המוגדרת על ידי $a * b = (ab)^3$?<br>אם כן — הוכיחו. אם לא — הפריכו בדרך קצרה ונקייה.`,
              hint: String.raw`נסו להפריך או את חוק הפילוג (דוגמה נגדית פשוטה כמו $a=b=c=2$) או את יחידות האיבר הניטרלי בכפל!`,
              solution: String.raw`
                <p><strong>לא</strong> — $\mathbb{R}$ אינה שדה ביחס לפעולות אלו. הנה שתי הפרכות תקפות (מספיק להביא אחת מהן!):</p>
                <p><strong>דרך א (סתירת פילוג — 2024ב):</strong> נבחר $a = b = c = 2$:</p>
                $$a*(b+c) = 2*(2+2) = (2\cdot 4)^3 = 8^3 = 512$$
                $$(a*b)+(a*c) = (2\cdot 2)^3 + (2\cdot 2)^3 = 64 + 64 = 128$$
                <p>מאחר ש-$512 \neq 128$, חוק הפילוג נכשל.</p>
                <p><strong>דרך ב (סתירת יחידות הניטרלי בכפל — 2025א):</strong> אם $e$ היה ניטרלי לכפל, אז לכל $a$ היה צריך להתקיים $(ae)^3 = a$. עבור $a=2$: $e = \frac{1}{\sqrt[3]{4}}$, ועבור $a=3$: $e = \frac{1}{\sqrt[3]{9}}$ — סתירה למשפט 1.1.6 (יחידות הניטרלי).</p>
              `
            },
            {
              id: 'ch01-ex4',
              level: 3,
              source: 'ממ״ן 11 · 2024ב ש׳ 2ב',
              question: String.raw`פתרו מעל $\mathbb{R}$ את המערכת הלא-לינארית הבאה:
              $$\begin{cases} x^2 + y^2 + z^2 = 6 \\ x^2 - y^2 + 2z^2 = 2 \\ 2x^2 + y^2 - z^2 = 3 \end{cases}$$`,
              hint: String.raw`הגדירו משתני עזר $X=x^2,\; Y=y^2,\; Z=z^2$, פתרו את המערכת הלינארית, ואל תשכחו לקחת $\pm$ בשלב החזרה!`,
              solution: String.raw`
                <p>נסמן $X = x^2,\; Y = y^2,\; Z = z^2$. מתקבלת המערכת הלינארית:</p>
                $$\left(\begin{array}{ccc|c}1&1&1&6\\1&-1&2&2\\2&1&-1&3\end{array}\right) \xrightarrow{\substack{R_2\leftarrow R_2-R_1\\R_3\leftarrow R_3-2R_1}} \left(\begin{array}{ccc|c}1&1&1&6\\0&-2&1&-4\\0&-1&-3&-9\end{array}\right)$$
                $$\xrightarrow{R_2\leftrightarrow R_3} \left(\begin{array}{ccc|c}1&1&1&6\\0&-1&-3&-9\\0&-2&1&-4\end{array}\right) \xrightarrow{\substack{R_2\leftarrow -R_2\\R_3\leftarrow R_3+2R_2}} \left(\begin{array}{ccc|c}1&1&1&6\\0&1&3&9\\0&0&7&14\end{array}\right)$$
                <p>מהשורה השלישית $Z = 2$. בשורה השנייה $Y = 9 - 3(2) = 3$. בשורה הראשונה $X = 6 - 3 - 2 = 1$.</p>
                <p>קיבלנו $x^2 = 1,\; y^2 = 3,\; z^2 = 2$, ולכן יש בדיוק $2^3 = 8$ פתרונות ממשיים:
                $$(x,y,z) = (\pm 1,\; \pm\sqrt{3},\; \pm\sqrt{2})$$</p>
                <p style="font-size:0.84rem;color:var(--text-muted);">* שים לב: לו אחד ממשתני העזר היה יוצא שלילי, לא היו פתרונות ממשיים כלל!</p>
              `
            },
            {
              id: 'ch01-ex5',
              level: 3,
              source: 'ממ״ן 11 · 2025א ש׳ 4',
              question: String.raw`נתונה מערכת המשוואות מעל $\mathbb{R}$:
              $$\begin{cases} x_1 + x_2 + x_3 = a - 1 \\ (a-1)x_1 + 2(a-2)x_2 + a(a-1)x_3 = (a-1)^2 \\ 6x_1 + 2ax_2 + (a^2 + 3a - 4)x_3 = 5a - 2 \end{cases}$$
              קבעו את ערכי $a\in\mathbb{R}$ עבורם למערכת יש: (1) פתרון יחיד, (2) אינסוף פתרונות (+ פתרון כללי), (3) אין פתרון.`,
              hint: String.raw`בצעו $R_2 \leftarrow R_2 - (a-1)R_1$ ו-$R_3 \leftarrow R_3 - 6R_1$. בדקו באיזה ערך של $a$ האיבר השני בשורה 2 מתאפס וטפלו בו בנפרד!`,
              solution: String.raw`
                <p>לאחר איפוס העמודה הראשונה:</p>
                $$\left(\begin{array}{ccc|c}1&1&1&a-1\\0&a-3&(a-1)^2&0\\0&2(a-3)&a^2+3a-10&4-a\end{array}\right)$$
                <p><strong>מקרה $a = 3$:</strong> מציבים מיד (לפני חלוקה/חיסור לא בטוח) ומקבלים:</p>
                $$\left(\begin{array}{ccc|c}1&1&1&2\\0&0&4&0\\0&0&8&1\end{array}\right) \xrightarrow{R_3\leftarrow R_3-2R_2} \left(\begin{array}{ccc|c}1&1&1&2\\0&0&4&0\\0&0&0&1\end{array}\right)$$
                <p>שורת סתירה $\implies$ <strong>אין פתרון</strong> עבור $a=3$.</p>
                <p><strong>מקרה $a \neq 3$:</strong> נבצע $R_3 \leftarrow R_3 - 2R_2$ (מותר אפילו בלי לחלק ב-$(a-3)$!):</p>
                $$\left(\begin{array}{ccc|c}1&1&1&a-1\\0&a-3&(a-1)^2&0\\0&0&-a^2+7a-12&4-a\end{array}\right)$$
                <p>נפרק את פינה $(3,3)$: $-a^2+7a-12 = -(a-3)(a-4)$.</p>
                <ul>
                  <li>אם $a \neq 3, 4$: יש 3 איברים פותחים (לפי משפט 1.14.2) $\implies$ <strong>פתרון יחיד</strong>.</li>
                  <li>אם $a = 4$: מקבלים שורת אפסים $[0,0,0\mid 0]$ ומהשורה השנייה $x_2 + 9x_3 = 0 \implies x_2 = -9t,\; x_1 = 3 - x_2 - x_3 = 3 + 8t$. לכן <strong>אינסוף פתרונות</strong>:
                  $$S = \{(3+8t,\; -9t,\; t) \mid t\in\mathbb{R}\}$$</li>
                </ul>
              `
            },
            {
              id: 'ch01-ex6',
              level: 4,
              source: 'רמת מבחן / ממ״ן 11 · 2025א ש׳ 3',
              question: String.raw`נתונות שתי מערכות משוואות מעל $\mathbb{R}$:
              $$(M)\;\begin{cases} x + ay - 2z = 6 \\ 2x - ay - az = 3 \end{cases}, \qquad (N)\;\begin{cases} ax + 2y - 3z = 9 \\ 3x - 4y + az = -3 \\ 5x - ay - 4z = 12 \end{cases}$$
              מצאו את הערך של $a \in \mathbb{R}$ עבורו המערכות $(M)$ ו-$(N)$ <strong>שקולות זו לזו</strong>.`,
              hint: String.raw`פתרו את $(M)$ (טפלו בנפרד ב-$a=0$ וב-$a\neq 0$). בחרו פתרון פרטי נוח של $(M)$ (למשל ע״י הצבת $t=0$) והציבו אותו במערכת $(N)$ כדי לקבל מועמד יחיד ל-$a$ — ואז <strong>חובה</strong> לוודא ששתי קבוצות הפתרונות ממש זהות!`,
              solution: String.raw`
                <p><strong>מקרה $a \neq 0$:</strong> נדרג את $(M)$:</p>
                $$\left(\begin{array}{ccc|c}1&a&-2&6\\2&-a&-a&3\end{array}\right) \xrightarrow{R_2\leftarrow R_2-2R_1} \left(\begin{array}{ccc|c}1&a&-2&6\\0&-3a&4-a&-9\end{array}\right)$$
                <p>מכאן $z = t \implies y = \frac{3}{a} + \frac{4-a}{3a}t,\; x = 3 + \frac{a+2}{3}t$. בפרט, עבור $t = 0$, הווקטור $\left(3, \frac{3}{a}, 0\right)$ הוא פתרון של $(M)$.</p>
                <p>אם $(M)$ שקולה ל-$(N)$, הפתרון הזה חייב לקיים גם את $(N)$. מהמשוואה השנייה ב-$(N)$:
                $$3\cdot 3 - 4\cdot\frac{3}{a} + 0 = -3 \implies \frac{12}{a} = 12 \implies a = 1$$
                (בודקים ורואים ש-$a=1$ מקיים גם את משוואה 1 ו-3 ב-$(N)$.)</p>
                <p><strong>בדיקת שקילות מלאה עבור $a=1$:</strong><br>
                ב-$(M)$: $S_M = \{(3,3,0) + t(1,1,1) \mid t\in\mathbb{R}\}$.<br>
                ב-$(N)$ נדרג את $\left(\begin{smallmatrix}1&2&-3&9\\3&-4&1&-3\\5&-1&-4&12\end{smallmatrix}\right)$ ומקבלים $\left(\begin{smallmatrix}1&0&-1&3\\0&1&-1&3\\0&0&0&0\end{smallmatrix}\right)$, כלומר $S_N = \{(3,3,0) + t(1,1,1) \mid t\in\mathbb{R}\} = S_M$! ✓</p>
                <p><strong>מקרה $a = 0$:</strong> במערכת $(M)$ יש משתנה חופשי ($y$), לכן אינסוף פתרונות. במערכת $(N)$ מקבלים 3 איברים פותחים (פתרון יחיד). לכן לא שקולות.</p>
                <p><strong>תשובה סופית:</strong> $a = 1$ בלבד.</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
