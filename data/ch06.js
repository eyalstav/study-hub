window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch06 = {
  id: 'ch06',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 6 · שקף 1 מתוך 7',
      title: 'שדה המספרים המרוכבים ופולינומים — מבוא וסרטונים',
      subtitle: 'המספרים המרוכבים $\mathbb{C}$, צמוד, הצגה קוטבית, שורשים, פולינומים והמשפט היסודי של האלגברה.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>למה אנחנו צריכים את $\mathbb{C}$ באלגברה לינארית? כי במבחן תיתקל גם במערכות ומטריצות מעל $\mathbb{C}$, ובעיקר ב<strong>פרק 11 (ערכים עצמיים)</strong> שבו צריך למצוא שורשים של הפולינום האופייני! בפרק הזה משלימים את כל הכלים של $\mathbb{C}$ ושל <strong>פולינומים מעל שדה כללי</strong>.</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>6.2–6.4 · שדה $\mathbb{C}$, צמוד וערך מוחלט</strong>
                <span>$a+bi$, $i^2=-1$, $\bar{z}$, $|z|^2=z\bar{z}$, חילוק מרוכבים.</span>
              </div>
              <div class="roadmap-step">
                <strong>6.5–6.6 · הצגה קוטבית ושורשים</strong>
                <span>$r\operatorname{cis}\theta$, משפט דה-מואבר, ושורשים מסדר $n$ (מצולע משוכלל!).</span>
              </div>
              <div class="roadmap-step">
                <strong>6.7–6.8 · פולינומים וחילוק עם שארית</strong>
                <span>מעלה, פולינום מתוקן, חילוק ארוך, משפט השורש ולכל היותר $n$ שורשים.</span>
              </div>
              <div class="roadmap-step">
                <strong>6.9, 6.11 · המשפט היסודי והנגזרת</strong>
                <span>פירוק מעל $\mathbb{C}$, ריבוי שורש ובוחן הנגזרת $P'(c)\neq 0$.</span>
              </div>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'התאמה לסילבוס המלא שלך',
          content: String.raw`סעיפים <strong>6.1</strong> (הרחבת שדות) ו-<strong>6.10</strong> (שורשים רציונליים / הלמה של גאוס) הוגדרו כרשות ואינם כלולים כאן.`
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 6',
          intro: 'שלושה סרטונים ברורים בעברית שמכסים מרוכבים, הצגה קוטבית וחילוק פולינומים.',
          items: [
            {
              id: '0Jkb-YD8GwY',
              lang: 'he',
              channel: 'עובד לב ארי',
              title: 'מספרים מרוכבים - שיעור 1: הכרת המספר המרוכב',
              note: 'פתיחה מצוינת ואינטואיטיבית למבנה a+bi ולמשמעות i² = -1.'
            },
            {
              id: 'Cle9XYQHBmY',
              lang: 'he',
              channel: 'עובד לב ארי',
              title: 'מספרים מרוכבים - ההצגה הקוטבית (טריגונומטרית)',
              note: 'המעבר בין a+bi ל-r·cis(θ), כפל, חילוק והכנה למשפט דה-מואבר.'
            },
            {
              id: 'osfWbC8hS44',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: 'חלוקת פולינומים - דוגמה',
              note: 'הדגמה טכנית מדויקת בעברית של חילוק פולינומים עם שארית.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: C, CONJUGATE & MODULUS =================
    {
      tag: 'פרק 6 · שקף 2 מתוך 7',
      title: 'שדה $\mathbb{C}$, צמוד וערך מוחלט (6.2–6.4)',
      subtitle: 'כל הזהויות שמופיעות בשאלה 1 של ממ״ן 13 ובמבחנים!',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 6.2.2, 6.3.1, 6.4.1, 6.4.3',
          content: String.raw`
            <p>מספר מרוכב הוא $z = a + bi$ ($a,b\in\mathbb{R}$, $i^2 = -1$).</p>
            <ul>
              <li><strong>חלק ממשי ומדומה:</strong> $\operatorname{Re}(z) = a$, $\operatorname{Im}(z) = b$ (שימו לב: <strong>$\operatorname{Im}(z)$ הוא מספר ממשי בלי $i$!</strong>).</li>
              <li><strong>צמוד (conjugate):</strong> $\bar{z} = a - bi$.</li>
              <li><strong>ערך מוחלט (מודולוס):</strong> $|z| = \sqrt{a^2 + b^2} \ge 0$ (מרחק מ-$0$ במישור המרוכב).</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — המישור המרוכב: z, הצמוד z̄ והמודולוס |z|',
            svg: `<svg viewBox="0 0 340 130" width="340" height="130">
              <line x1="30" y1="66" x2="310" y2="66" class="cv-axis"/>
              <line x1="120" y1="12" x2="120" y2="120" class="cv-axis"/>
              <text x="302" y="59" text-anchor="end" class="cv-muted">Re</text>
              <text x="128" y="18" class="cv-muted">Im</text>
              <!-- dashed guides -->
              <line x1="230" y1="24" x2="230" y2="108" class="cv-dashed cv-line"/>
              <line x1="120" y1="24" x2="230" y2="24" class="cv-dashed cv-line"/>
              <line x1="120" y1="108" x2="230" y2="108" class="cv-dashed cv-line"/>
              <!-- vectors -->
              <line x1="120" y1="66" x2="230" y2="24" class="cv-primary" stroke-width="2.4"/>
              <line x1="120" y1="66" x2="230" y2="108" class="cv-purple" stroke-width="2" stroke-dasharray="4 3"/>
              <circle cx="230" cy="24" r="4.5" fill="var(--primary)"/>
              <circle cx="230" cy="108" r="4.5" fill="var(--thm-border)"/>
              <text x="238" y="25" class="cv-text-primary">z = a + bi</text>
              <text x="238" y="112" class="cv-text-purple">z̄ = a − bi (שיקוף!)</text>
              <text x="168" y="39" class="cv-text-green">|z| = √(a²+b²)</text>
              <text x="108" y="28" text-anchor="end" class="cv-muted">b</text>
              <text x="108" y="112" text-anchor="end" class="cv-muted">−b</text>
              <text x="236" y="79" class="cv-muted">a</text>
            </svg>`,
            caption: String.raw`הצמוד $\bar{z}$ הוא השתקפות של $z$ ביחס לציר $\operatorname{Re}$, ולכן $|z| = |\bar{z}|$.`
          }
        },
        {
          type: 'thm',
          label: 'משפטים 6.4.2, 6.4.4, 6.4.5 & טענה 6.4.6 — ארגז הכלים של צמוד וערך מוחלט',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>תכונות הצמוד (6.4.2)</h4>
                <ul style="font-size:0.89rem;margin:0;">
                  <li>$\overline{\bar{z}} = z$</li>
                  <li>$\overline{z_1 + z_2} = \bar{z}_1 + \bar{z}_2$, $\overline{z_1 z_2} = \bar{z}_1 \bar{z}_2$</li>
                  <li>$\overline{z_1/z_2} = \bar{z}_1/\bar{z}_2$ ($z_2\neq 0$)</li>
                  <li><strong>$z + \bar{z} = 2\operatorname{Re}(z)$</strong></li>
                  <li><strong>$z - \bar{z} = 2i\operatorname{Im}(z)$</strong></li>
                  <li>$z\in\mathbb{R} \iff z = \bar{z}$!</li>
                </ul>
              </div>
              <div class="mini-card">
                <h4>תכונות הערך המוחלט (6.4.4–6.4.6)</h4>
                <ul style="font-size:0.89rem;margin:0;">
                  <li><strong>$z\bar{z} = |z|^2$</strong> (הזהות הכי שימושית בפרק!)</li>
                  <li>$|\bar{z}| = |-z| = |z|$</li>
                  <li>$|z_1 z_2| = |z_1||z_2|$ (לכן $|z^n| = |z|^n$!)</li>
                  <li>$|z_1 + z_2| \le |z_1| + |z_2|$ (אי-שוויון המשולש)</li>
                  <li><strong>הופכי / חילוק ($z\neq 0$):</strong> $z^{-1} = \dfrac{\bar{z}}{|z|^2}$</li>
                </ul>
              </div>
            </div>
          `,
          visual: {
            title: 'המחשה — אי-שוויון המשולש במישור המרוכב',
            svg: `<svg viewBox="0 0 340 94" width="340" height="94">
              <defs>
                <marker id="ch6-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch6-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker>
                <marker id="ch6-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--thm-border)"/></marker>
              </defs>
              <circle cx="48" cy="72" r="3" fill="var(--text)"/>
              <line x1="48" y1="72" x2="178" y2="62" class="cv-primary" stroke-width="2.2" marker-end="url(#ch6-1)"/>
              <line x1="180" y1="62" x2="274" y2="18" class="cv-green" stroke-width="2.2" marker-end="url(#ch6-2)"/>
              <line x1="48" y1="72" x2="271" y2="19" class="cv-purple" stroke-width="2.5" marker-end="url(#ch6-3)"/>
              <text x="112" y="83" text-anchor="middle" class="cv-text-primary">|z₁|</text>
              <text x="242" y="49" class="cv-text-green">|z₂|</text>
              <text x="145" y="34" text-anchor="middle" class="cv-text-purple">|z₁ + z₂| ≤ |z₁| + |z₂|</text>
            </svg>`,
            caption: String.raw`הדרך הישירה ($|z_1+z_2|$) תמיד קצרה או שווה למסלול דרך שתי הצלעות ($|z_1|+|z_2|$).`
          }
        },
        {
          type: 'tip',
          label: 'הטריק הכי חשוב להוכחות מרוכבים (ממ״ן 13!)',
          content: String.raw`
            כשנתון <strong>$|z| = 1$</strong>, החליפו מיד $z\bar{z} = 1$ (או $\bar{z} = 1/z$)!<br>
            כשצריך להוכיח שביטוי $w$ הוא <strong>ממשי</strong>, הוכיחו <strong>$\bar{w} = w$</strong> — זה כמעט תמיד קצר פי 3 מהצבת $x+yi$!
          `
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — צמוד וערך מוחלט',
          items: [
            {
              id: 'ch06-qc1',
              prompt: String.raw`אם $z = 3 - 4i$, מהו הערך של $z\bar{z}$?`,
              options: [String.raw`$25$`, String.raw`$5$`, String.raw`$-7$`, String.raw`$9 - 16i$`],
              correct: 0,
              explanation: String.raw`$z\bar{z} = |z|^2 = 3^2 + (-4)^2 = 9 + 16 = 25$.`
            },
            {
              id: 'ch06-qc2',
              prompt: String.raw`מהו $\operatorname{Im}(5 - 7i)$?`,
              options: [String.raw`$-7i$`, String.raw`$-7$`, String.raw`$7$`, String.raw`$5$`],
              correct: 1,
              explanation: String.raw`החלק המדומה הוא המקדם הממשי של $i$ — בלי ה-$i$ עצמו! כלומר $-7$.`
            },
            {
              id: 'ch06-qc-open1',
              kind: 'open',
              prompt: String.raw`חשבו בצורה $a + bi$ את $\dfrac{2 + i}{1 + 2i}$.`,
              hint: String.raw`כפלו מונה ומכנה בצמוד $1 - 2i$.`,
              solution: String.raw`$\dfrac{(2+i)(1-2i)}{1^2+2^2} = \dfrac{2 - 4i + i + 2}{5} = \mathbf{\dfrac{4}{5} - \dfrac{3}{5}i}$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: POLAR & ROOTS + WIDGET =================
    {
      tag: 'פרק 6 · שקף 3 מתוך 7',
      title: 'ההצגה הקוטבית, דה-מואבר ושורשים מסדר n (6.5–6.6)',
      subtitle: 'כפל הופך לסיבוב ומתיחה — ושורשים הופכים למצולע משוכלל על מעגל!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>כל מספר מרוכב $z \neq 0$ נכתב ב<strong>הצגה קוטבית</strong>:
            $$z = r(\cos\theta + i\sin\theta) = r\operatorname{cis}\theta$$
            כאשר $r = |z| > 0$ ו-$\theta = \arg(z)$ היא הזווית מהכיוון החיובי של ציר $\operatorname{Re}$.</p>
            <div class="two-col">
              <div class="mini-card">
                <h4>כפל, חילוק ודה-מואבר</h4>
                <ul style="font-size:0.89rem;margin:0;">
                  <li>$(r_1\operatorname{cis}\theta_1)(r_2\operatorname{cis}\theta_2) = (r_1 r_2)\operatorname{cis}(\theta_1+\theta_2)$</li>
                  <li>$\dfrac{r_1\operatorname{cis}\theta_1}{r_2\operatorname{cis}\theta_2} = \dfrac{r_1}{r_2}\operatorname{cis}(\theta_1-\theta_2)$</li>
                  <li><strong>דה-מואבר:</strong> $(r\operatorname{cis}\theta)^n = r^n \operatorname{cis}(n\theta)$ לכל $n\in\mathbb{Z}$.</li>
                </ul>
              </div>
              <div class="mini-card">
                <h4>נוסחת השורשים מסדר $n$ (6.6)</h4>
                <p style="font-size:0.89rem;">לכל $w = r\operatorname{cis}\theta \neq 0$ ולכל $n\in\mathbb{N}$, למשוואה $z^n = w$ יש <strong>בדיוק $n$ שורשים שונים</strong>:</p>
                <p style="margin:0;font-size:0.88rem;direction:ltr;text-align:center;">$$z_k = \sqrt[n]{r}\,\operatorname{cis}\!\left(\frac{\theta + 2\pi k}{n}\right), \quad k=0,1,\dots,n-1$$</p>
              </div>
            </div>
          `
        },
        {
          type: 'widget',
          name: 'complex-roots'
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — הצגה קוטבית ושורשים',
          items: [
            {
              id: 'ch06-qc5',
              prompt: String.raw`כמה שורשים שונים ב-$\mathbb{C}$ יש למשוואה $z^5 = -32$?`,
              options: [String.raw`$1$ (רק $-2$)`, String.raw`$2$`, String.raw`$5$`, String.raw`אין פתרונות`],
              correct: 2,
              explanation: String.raw`לכל $w \neq 0$, למשוואה $z^n = w$ יש בדיוק $n = 5$ שורשים שונים במעגל ברדיוס $\sqrt[5]{32} = 2$!`
            },
            {
              id: 'ch06-qc-open3',
              kind: 'open',
              prompt: String.raw`כתבו את $z = 1 + i$ בהצגה קוטבית $r\operatorname{cis}\theta$, והשתמשו בדה-מואבר כדי לחשב את $(1 + i)^4$.`,
              hint: String.raw`$r = \sqrt{1^2+1^2}$ ו-$\theta = \frac{\pi}{4}$.`,
              solution: String.raw`$z = \sqrt{2}\operatorname{cis}\!\left(\frac{\pi}{4}\right)$. מנוסחת דה-מואבר: $z^4 = (\sqrt{2})^4\operatorname{cis}\!\left(4\cdot\frac{\pi}{4}\right) = 4\operatorname{cis}(\pi) = \mathbf{-4}$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: POLYNOMIALS & DIVISION =================
    {
      tag: 'פרק 6 · שקף 4 מתוך 7',
      title: 'פולינומים וחילוק פולינומים עם שארית (6.7–6.8)',
      subtitle: 'הגדרות מדויקות, מעלות, משפט החילוק ומגבלת כמות השורשים.',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 6.7.1–6.7.14 — פולינום, מעלה, מתוקן ושורש',
          content: String.raw`
            <ul>
              <li>$F[x]$ הוא אוסף כל הפולינומים מעל שדה $F$; $F_n[x]$ הוא אוסף הפולינומים ש<strong>מעלתם קטנה מ-$n$</strong> (כלומר עד $x^{n-1}$ כולל!). שים לב לסימון הזה של האו״פ — $\mathbb{R}_4[x]$ כולל $a+bx+cx^2+dx^3$ (ממד 4!).</li>
              <li><strong>מעלה:</strong> האינדקס המרבי $k$ שבו $a_k \neq 0$. עבור פולינום האפס: $\deg(0) = -\infty$.</li>
              <li><strong>מתוקן (monic):</strong> המקדם העליון $a_n = 1$.</li>
              <li><strong>כללי מעלה:</strong> $\deg(P+Q) \le \max(\deg P, \deg Q)$ (6.7.6); $\deg(PQ) = \deg P + \deg Q$ (6.7.11).</li>
              <li><strong>שורש:</strong> $c\in F$ הוא שורש של $P(x)$ אם $P(c) = 0$.</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — אנטומיה של פולינום (ודיוק סימון האו״פ)',
            html: String.raw`
              <div class="cv-flow" style="gap:10px;">
                <div class="cv-card cv-hi"><strong>$P(x) = \underbrace{1}_{\text{מתוקן}} x^{\overbrace{3}^{\deg=3}} - 2x + 5$</strong><span style="font-size:0.78rem;color:var(--text-muted);">מקדם עליון $a_3 = 1 \implies$ מתוקן</span></div>
                <div class="cv-card cv-warn"><strong>שימו לב: $\mathbb{R}_4[x]$</strong><span style="font-size:0.78rem;">עד $x^3$ בלבד ($\deg &lt; 4$)<br>ממד = $4$!</span></div>
              </div>
            `,
            caption: String.raw`זכרו את מלכודת הסימון של האו״פ: ב-$\mathbb{R}_n[x]$ החזקה המרבית היא $n-1$.`
          }
        },
        {
          type: 'thm',
          label: 'משפט 6.8.1, למה 6.8.2 ומסקנות 6.8.3–6.8.4',
          content: String.raw`
            <ul>
              <li><strong>חילוק עם שארית (6.8.1):</strong> לכל $A, B \in F[x]$ ($B\neq 0$) קיים זוג יחיד $Q, R \in F[x]$ כך ש:
              $$A(x) = Q(x)B(x) + R(x) \qquad \text{וגם} \qquad \deg(R) < \deg(B)$$</li>
              <li><strong>למה 6.8.2 (משפט השורש):</strong> $c\in F$ שורש של $P(x)$ $\iff$ $(x - c)$ מחלק את $P(x)$ (כלומר השארית בחילוק ב-$x-c$ היא $P(c) = 0$!).</li>
              <li><strong>מסקנה 6.8.3 (מבחן קלאסי!):</strong> לפולינום שונה מ-0 ממעלה $n$ מעל <em>כל</em> שדה $F$ יש <strong>לכל היותר $n$ שורשים שונים</strong> ב-$F$.</li>
              <li><strong>מסקנה 6.8.4:</strong> מעל שדה <strong>אינסופי</strong>, אם $P(c) = Q(c)$ לכל $c\in F$, אז $P(x) = Q(x)$ (אותם מקדמים!).</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — השארית בחילוק ב-(x−c) היא בדיוק P(c)',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>$P(x) = Q(x)\cdot(x - c) + R$</strong><span style="font-size:0.78rem;color:var(--text-muted);">$\deg R &lt; 1 \implies R$ קבוע!</span></div>
                <div class="cv-arrow">$\xrightarrow{x = c}$</div>
                <div class="cv-card cv-ok"><strong>$P(c) = Q(c)\cdot 0 + R = R$</strong><span style="font-size:0.78rem;color:var(--text-muted);">שורש $\iff R = 0$</span></div>
              </div>
            `,
            caption: String.raw`אין צורך לחלק חילוק ארוך כשמחלקים ב-$(x-c)$ — פשוט מציבים $c$!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — פולינומים ושורשים',
          items: [
            {
              id: 'ch06-qc3',
              prompt: String.raw`מהו הממד (מספר המקדמים החופשיים) של מרחב הפולינומים $\mathbb{R}_4[x]$ לפי סימון האו״פ?`,
              options: [String.raw`$5$ (עד $x^4$)`, String.raw`$4$ (עד $x^3$)`, String.raw`$3$ (עד $x^2$)`, String.raw`אינסופי`],
              correct: 1,
              explanation: String.raw`לפי סימון 6.7.4 של האו״פ, $F_n[x]$ מכיל פולינומים שמעלתם <strong>קטנה</strong> מ-$n$ — כלומר $\mathbb{R}_4[x] = \{a+bx+cx^2+dx^3\}$.`
            },
            {
              id: 'ch06-qc4',
              prompt: String.raw`מהי השארית בחילוק $P(x) = x^5 + 2x^2 - 1$ ב-$(x - 1)$?`,
              options: [String.raw`$0$`, String.raw`$2$`, String.raw`$3$`, String.raw`$-1$`],
              correct: 1,
              explanation: String.raw`לפי משפט החילוק ($P(x) = Q(x)(x-1) + r$), הצבת $x=1$ נותנת את השארית: $r = P(1) = 1 + 2 - 1 = 2$!`
            },
            {
              id: 'ch06-qc-open2',
              kind: 'open',
              prompt: String.raw`מצאו את השארית בחילוק $P(x) = x^3 + 2x - 1$ ב-$(x + 1)$ בלי לבצע חילוק ארוך.`,
              hint: String.raw`הציבו את השורש של $x+1$, שהוא $x = -1$!`,
              solution: String.raw`$r = P(-1) = (-1)^3 + 2(-1) - 1 = -1 - 2 - 1 = \mathbf{-4}$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: FTA, MULTIPLICITY & DERIVATIVE =================
    {
      tag: 'פרק 6 · שקף 5 מתוך 7',
      title: 'המשפט היסודי של האלגברה, ריבוי והנגזרת (6.9, 6.11)',
      subtitle: 'הבסיס הישיר להבנת הפולינום האופייני והריבוי האלגברי בפרק 11!',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 6.9.1 & משפט 6.9.8 — המשפט היסודי של האלגברה ופירוק מלא מעל C',
          content: String.raw`
            <p><strong>לכל פולינום ממשי/מרוכב ממעלה גדולה מ-0 יש לפחות שורש אחד ב-$\mathbb{C}$!</strong></p>
            <p style="margin:0;">לכן כל פולינום $P(x) \neq 0$ ממעלה $n$ מעל $\mathbb{C}$ מתפרק באופן יחיד (עד כדי סדר) לגורמים לינאריים:
            $$P(x) = d(x - c_1)^{k_1}(x - c_2)^{k_2}\cdots (x - c_m)^{k_m}$$
            כאשר $d$ המקדם העליון, $c_1,\dots,c_m$ השורשים השונים, $k_i$ ה<strong>ריבוי</strong> של $c_i$, ומתקיים <strong>$k_1 + k_2 + \dots + k_m = n$</strong>!</p>
          `,
          visual: {
            title: 'המחשה — פולינום ממשי מתפרק מעל ℂ לזוגות צמודים',
            svg: `<svg viewBox="0 0 360 100" width="360" height="100">
              <rect x="10" y="10" width="170" height="80" rx="10" class="cv-box"/>
              <line x1="25" y1="50" x2="165" y2="50" class="cv-axis"/>
              <line x1="95" y1="18" x2="95" y2="82" class="cv-axis"/>
              <circle cx="58" cy="50" r="4.5" fill="var(--ex-border)"/>
              <circle cx="132" cy="28" r="4.5" fill="var(--thm-border)"/>
              <circle cx="132" cy="72" r="4.5" fill="var(--thm-border)"/>
              <line x1="132" y1="28" x2="132" y2="72" class="cv-purple cv-dashed" stroke-width="1.2"/>
              <text x="58" y="66" text-anchor="middle" class="cv-text-green">r₁</text>
              <text x="142" y="30" class="cv-text-purple">c</text>
              <text x="142" y="75" class="cv-text-purple">c̄</text>
              <rect x="196" y="16" width="154" height="68" rx="10" class="cv-box-hi"/>
              <text x="273" y="38" text-anchor="middle" class="cv-text-primary">מעל ℂ (תמיד מלא!):</text>
              <text x="273" y="56" text-anchor="middle" class="cv-text-bold cv-mono">d·(x−c₁)^k₁…(x−cₘ)^kₘ</text>
              <text x="273" y="73" text-anchor="middle" class="cv-muted">k₁ + k₂ + … + kₘ = deg(P)</text>
            </svg>`,
            caption: String.raw`שורשים לא-ממשיים של פולינום ממשי מגיעים תמיד בזוגות סימטריים ($c, \bar{c}$).`
          }
        },
        {
          type: 'def',
          label: 'הגדרה 6.9.5 & למה 6.9.6 & טענה 6.11.5 — ריבוי שורש ובוחן הנגזרת',
          content: String.raw`
            <ul>
              <li><strong>ריבוי שורש:</strong> המספר הטבעי המרבי $k$ עבורו $(x-c)^k \mid P(x)$. שקול לקיום $Q(x)$ כך ש-$P(x) = (x-c)^k Q(x)$ ו-$Q(c)\neq 0$.</li>
              <li><strong>שורש פשוט</strong> = שורש מריבוי $1$.</li>
              <li><strong>בוחן הנגזרת (6.11.5):</strong> עבור שורש $c$ של $P(x)$, $c$ הוא <strong>שורש פשוט $\iff P'(c) \neq 0$</strong>! (בהתאמה, $c$ שורש מריבוי $\ge 2 \iff P(c) = P'(c) = 0$.)</li>
            </ul>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-muted);">* הערה: הנגזרת הפורמלית מוגדרת מעל <em>כל</em> שדה $F$ ומקיימת לינאריות וכלל המכפלה $(PQ)' = P'Q + PQ'$.</p>
          `,
          visual: {
            title: 'המחשה — שורש פשוט (חוצה) מול שורש מרובה (משיק)',
            svg: `<svg viewBox="0 0 360 100" width="360" height="100">
              <!-- Simple root -->
              <rect x="10" y="8" width="160" height="84" rx="10" class="cv-box"/>
              <line x1="22" y1="54" x2="158" y2="54" class="cv-axis"/>
              <path d="M 42 78 Q 88 52 134 20" class="cv-green" stroke-width="2.2" fill="none"/>
              <circle cx="90" cy="52" r="4.5" fill="var(--ex-border)"/>
              <text x="90" y="84" text-anchor="middle" class="cv-text-green">פשוט: P(c)=0, P'(c)≠0</text>
              <!-- Double root -->
              <rect x="190" y="8" width="160" height="84" rx="10" class="cv-box"/>
              <line x1="202" y1="58" x2="338" y2="58" class="cv-axis"/>
              <path d="M 218 22 Q 270 94 322 22" class="cv-purple" stroke-width="2.2" fill="none"/>
              <circle cx="270" cy="58" r="4.5" fill="var(--thm-border)"/>
              <text x="270" y="84" text-anchor="middle" class="cv-text-purple">ריבוי ≥ 2: P(c)=P'(c)=0</text>
            </svg>`,
            caption: String.raw`בשורש פשוט הגרף חוצה את ציר $x$ בשיפוע לא-אפס; בשורש כפול הוא <strong>משיק</strong> לציר ($P'(c)=0$).`
          }
        },
        {
          type: 'tip',
          label: 'טריק פרקטי: שורשים צמודים של פולינום ממשי!',
          content: String.raw`אם $P(x) \in \mathbb{R}[x]$ (כל המקדמים <strong>ממשיים</strong>) ו-$c \in \mathbb{C}$ הוא שורש של $P$, אז גם <strong>הצמוד $\bar{c}$ הוא שורש של $P$</strong>! (מוכיחים בשורה אחת: $0 = \overline{0} = \overline{P(c)} = P(\bar{c})$ כי הצמוד של ממשי הוא עצמו!).`
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — המשפט היסודי ונגזרת',
          items: [
            {
              id: 'ch06-qc6',
              prompt: String.raw`אם $P(x)\in\mathbb{R}[x]$ מקיים $P(2) = 0$ ו-$P'(2) = 0$, מה אפשר להסיק על השורש $c = 2$?`,
              options: [String.raw`הוא שורש פשוט`, String.raw`הריבוי שלו הוא לפחות $2$`, String.raw`הריבוי שלו בדיוק $3$`, String.raw`אי אפשר לדעת`],
              correct: 1,
              explanation: String.raw`לפי טענה 6.11.5, שורש $c$ הוא פשוט $\iff P'(c) \neq 0$. לכן $P'(2)=0 \implies$ ריבוי $\ge 2$!`
            },
            {
              id: 'ch06-qc-open4',
              kind: 'open',
              prompt: String.raw`עבור הפולינום $P(x) = x^3 - 3x^2 + 3x - 1$, חשבו את $P(1)$ ו-$P'(1)$ וקבעו האם $c=1$ הוא שורש פשוט או מריבוי $\ge 2$.`,
              hint: String.raw`גזרו את $P(x)$ והשתמשו בבוחן הנגזרת (6.11.5).`,
              solution: String.raw`$P(1) = 1-3+3-1 = 0$, ו-$P'(x) = 3x^2 - 6x + 3 \implies P'(1) = 3-6+3 = 0$. לכן לפי טענה 6.11.5, $c=1$ הוא שורש <strong>מריבוי $\ge 2$</strong> (ואכן $P(x)=(x-1)^3$, ריבוי $3$).`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 6 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 6 (6.2–6.9, 6.11)',
      subtitle: 'כרטיסיות בחינה עצמית (ללא 6.1 ו-6.10 שהוגדרו רשות).',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '6.2.2–6.3.1', title: 'C, חלק ממשי וחלק מדומה', body: String.raw`$\mathbb{C} = \{a+bi \mid a,b\in\mathbb{R}\}$ עם $i^2=-1$. $\operatorname{Re}(z)=a$, $\operatorname{Im}(z)=b$.` },
            { kind: 'def', ref: '6.4.1', title: 'הצמוד z̄', body: String.raw`עבור $z=a+bi$, הצמוד הוא $\bar{z} = a - bi$.` },
            { kind: 'thm', ref: '6.4.2', title: 'תכונות הצמוד', body: String.raw`צמוד שומר על חיבור, כפל וחילוק; $z+\bar{z}=2\operatorname{Re}(z)$; $z-\bar{z}=2i\operatorname{Im}(z)$; $z\in\mathbb{R}\iff z=\bar{z}$.` },
            { kind: 'def', ref: '6.4.3', title: 'ערך מוחלט |z|', body: String.raw`$|a+bi| = \sqrt{a^2+b^2} = \sqrt{(\operatorname{Re} z)^2+(\operatorname{Im} z)^2}$.` },
            { kind: 'thm', ref: '6.4.4–6.4.6', title: 'זהויות ערך מוחלט והופכי', body: String.raw`$z\bar{z}=|z|^2$, $|z_1 z_2|=|z_1||z_2|$, $|z_1+z_2|\le|z_1|+|z_2|$, $z^{-1}=\frac{\bar{z}}{|z|^2}$.` },
            { kind: 'def', ref: '6.5–6.6', title: 'הצגה קוטבית ושורשים מסדר n', body: String.raw`$z=r\operatorname{cis}\theta$; $(r\operatorname{cis}\theta)^n=r^n\operatorname{cis}(n\theta)$; $z_k = r^{1/n}\operatorname{cis}\!\left(\frac{\theta+2\pi k}{n}\right)$.` },
            { kind: 'def', ref: '6.7.3–6.7.4', title: 'מעלה וסימון Fn[x]', body: String.raw`$F_n[x]$ = פולינומים שמעלתם קטנה מ-$n$. $\deg(0)=-\infty$. $\deg(PQ)=\deg P+\deg Q$.` },
            { kind: 'def', ref: '6.7.10, 6.7.14', title: 'פולינום מתוקן ושורש', body: String.raw`מתוקן: מקדם עליון $1$. $c$ שורש של $P$ אם $P(c)=0$.` },
            { kind: 'thm', ref: '6.8.1', title: 'חילוק פולינומים עם שארית', body: String.raw`ל-$A,B$ ($B\neq 0$) זוג יחיד $Q,R$ כך ש-$A=QB+R$ ו-$\deg R < \deg B$.` },
            { kind: 'cor', ref: '6.8.2–6.8.4', title: 'שורש, גורם ומספר שורשים', body: String.raw`$P(c)=0 \iff (x-c)\mid P$. לפולינום ממעלה $n$ יש $\le n$ שורשים שונים ב-$F$.` },
            { kind: 'thm', ref: '6.9.1, 6.9.8', title: 'המשפט היסודי של האלגברה', body: String.raw`כל $P\in\mathbb{C}[x]$ ממעלה $n>0$ מתפרק ל-$d\prod (x-c_i)^{k_i}$ עם $\sum k_i = n$.` },
            { kind: 'def', ref: '6.9.5–6.9.6', title: 'ריבוי שורש', body: String.raw`$k$ המרבי כך ש-$(x-c)^k\mid P(x)$; שקול ל-$P=(x-c)^k Q$ ו-$Q(c)\neq 0$.` },
            { kind: 'thm', ref: '6.11.5', title: 'בוחן הנגזרת לשורש פשוט', body: String.raw`שורש $c$ של $P$ הוא שורש פשוט $\iff P'(c) \neq 0$.` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 6 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 6 (9 שאלות · ממ״ן 13 ומבחנים)',
      subtitle: 'מחישובים מרוכבים ושורשים ועד שאלות ממ״ן ומבחן אמיתיות.',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch06-ex1',
              level: 1,
              source: 'בסיס · סעיף 6.4',
              question: String.raw`כתבו בצורה $a + bi$: &nbsp; א. $\dfrac{3 + 2i}{1 - i}$ &nbsp;&nbsp; ב. $(1 + i)^{10}$`,
              hint: String.raw`בא׳ כפלו מונה ומכנה בצמוד $1+i$. בב׳ העלו קודם בריבוע: $(1+i)^2 = 2i$!`,
              solution: String.raw`
                <ul>
                  <li><strong>א.</strong> $\dfrac{(3+2i)(1+i)}{(1-i)(1+i)} = \dfrac{3+3i+2i-2}{1+1} = \mathbf{\dfrac{1}{2} + \dfrac{5}{2}i}$.</li>
                  <li><strong>ב.</strong> $(1+i)^2 = 2i \implies (1+i)^{10} = (2i)^5 = 32 i^5 = \mathbf{32i}$.</li>
                </ul>
              `
            },
            {
              id: 'ch06-ex2',
              level: 1,
              source: 'בסיס · סעיף 6.6',
              question: String.raw`מצאו את כל הפתרונות ב-$\mathbb{C}$ של המשוואה $z^3 = -8i$ (הציגו גם קוטבית וגם אלגברית!).`,
              hint: String.raw`$-8i = 8\operatorname{cis}(270^\circ)$.`,
              solution: String.raw`
                <p>מתקיים $\sqrt[3]{8} = 2$ ו-$\theta_k = \frac{270^\circ + 360^\circ k}{3} = 90^\circ + 120^\circ k$:</p>
                <ul>
                  <li>$k=0$: $z_0 = 2\operatorname{cis}(90^\circ) = \mathbf{2i}$</li>
                  <li>$k=1$: $z_1 = 2\operatorname{cis}(210^\circ) = \mathbf{-\sqrt{3} - i}$</li>
                  <li>$k=2$: $z_2 = 2\operatorname{cis}(330^\circ) = \mathbf{\sqrt{3} - i}$</li>
                </ul>
              `
            },
            {
              id: 'ch06-ex3',
              level: 2,
              source: 'טכני · סעיף 6.8',
              question: String.raw`בצעו חילוק פולינומים עם שארית של $A(x) = x^4 - 2x^3 + x - 5$ ב-$B(x) = x^2 + 1$ מעל $\mathbb{R}$.`,
              hint: String.raw`ודאו ש-$\deg(R) < 2$. אפשר גם לאמת את $R(x)$ על ידי הצבת $x = i$!`,
              solution: String.raw`
                <p>חילוק ארוך:
                <br>• $x^4 / x^2 = x^2 \implies A - x^2(x^2+1) = -2x^3 - x^2 + x - 5$.
                <br>• $-2x^3 / x^2 = -2x \implies -x^2 + 3x - 5$.
                <br>• $-x^2 / x^2 = -1 \implies 3x - 4$.</p>
                <p>לכן <strong>$Q(x) = x^2 - 2x - 1$</strong> ו-<strong>$R(x) = 3x - 4$</strong>.</p>
                <p style="font-size:0.86rem;color:var(--text-muted);">בדיקה מהירה עם $x=i$: $A(i) = 1 + 2i + i - 5 = -4 + 3i = R(i)$! ✓</p>
              `
            },
            {
              id: 'ch06-ex4',
              level: 2,
              source: 'טכני · סעיף 6.11',
              question: String.raw`קבעו האם $c = 1$ הוא שורש פשוט של $P(x) = x^4 - 3x^3 + 3x^2 - x$, ומצאו את <strong>ריבויו</strong>.`,
              hint: String.raw`בדקו $P(1), P'(1)$ — או הוציאו גורם משותף $x$ ופרקו $(x-1)^3$!`,
              solution: String.raw`
                <p>$P(1) = 1 - 3 + 3 - 1 = 0$, לכן $1$ שורש. נגזור: $P'(x) = 4x^3 - 9x^2 + 6x - 1$, $P'(1) = 0 \implies$ <strong>אינו שורש פשוט</strong> (לפי 6.11.5).</p>
                <p>נפרק: $P(x) = x(x^3 - 3x^2 + 3x - 1) = x(x-1)^3$. מאחר ש-$Q(x)=x$ מקיים $Q(1)=1\neq 0$, הריבוי של $c=1$ הוא <strong>$3$</strong> (למה 6.9.6).</p>
              `
            },
            {
              id: 'ch06-ex5',
              level: 2,
              source: 'הוכחה קצרה · סעיף 6.8',
              question: String.raw`הוכיחו: אם $P(x)\in\mathbb{R}[x]$ ממעלה 2 מקיים $P(1) = P(2) = P(3) = 5$, אז $P(x) = 5$ (הפולינום הקבוע).`,
              hint: String.raw`הגדירו $Q(x) = P(x) - 5$ והשתמשו במסקנה 6.8.3!`,
              solution: String.raw`
                <p>נגדיר $Q(x) = P(x) - 5$. מתקיים $\deg(Q) \le 2$, ובנוסף ל-$Q$ יש $3$ שורשים שונים: $1, 2, 3$.</p>
                <p>לפי מסקנה 6.8.3, פולינום <em>שונה מאפס</em> ממעלה $\le 2$ יכול להכיל לכל היותר $2$ שורשים שונים! לכן בהכרח $Q(x) = 0$, כלומר <strong>$P(x) = 5$</strong>. ✓</p>
              `
            },
            {
              id: 'ch06-ex6',
              level: 3,
              source: 'ממ״ן 13 · 2025א ש׳ 1',
              question: String.raw`נתון $z\in\mathbb{C}\setminus\{1\}$ המקיים $|z| = 1$, ונגדיר $w = \dfrac{2z}{1 - z}$. הוכיחו כי $\operatorname{Re}(w) = -1$.`,
              hint: String.raw`השתמשו בנוסחה $\operatorname{Re}(w) = \frac{1}{2}(w + \bar{w})$, בצמוד של מנה, ובנתון $z\bar{z} = |z|^2 = 1$!`,
              solution: String.raw`
                $$\operatorname{Re}(w) = \frac{1}{2}(w + \bar{w}) = \frac{z}{1-z} + \frac{\bar{z}}{1-\bar{z}} = \frac{z(1-\bar{z}) + \bar{z}(1-z)}{(1-z)(1-\bar{z})}$$
                $$= \frac{z + \bar{z} - 2z\bar{z}}{1 - z - \bar{z} + z\bar{z}} \overset{z\bar{z}=1}{=} \frac{z + \bar{z} - 2}{2 - z - \bar{z}} = \mathbf{-1} \;\checkmark$$
                <p style="font-size:0.86rem;color:var(--text-muted);">* שים לב כמה זה נקי וקצר — בלי צורך לפתוח ל-$x+yi$!</p>
              `
            },
            {
              id: 'ch06-ex7',
              level: 3,
              source: 'ממ״ן 13 · 2025א ש׳ 2',
              question: String.raw`תהי $A = \begin{pmatrix} a & i & -i \\ \bar{a} & \bar{a} & i \\ 1 & i & 1 \end{pmatrix} \in M_3(\mathbb{C})$.<br>
              א. הוכיחו שלכל $a\in\mathbb{C}$, הדטרמיננטה $|A|$ היא מספר <strong>ממשי</strong>.<br>
              ב. מצאו את כל הערכים $a\in\mathbb{C}$ המקיימים $\operatorname{Re}(a) = 0$ וגם $|A| = 0$.<br>
              ג. עבור $a = i$, פתרו את $Ax = (2i, -2i, 0)^t$ מעל $\mathbb{C}$.`,
              hint: String.raw`פתחו לפי עמודה 1! כנסו את הביטויים עם $a\bar{a} = |a|^2$ ו-$a+\bar{a} = 2\operatorname{Re}(a)$.`,
              solution: String.raw`
                <p><strong>א.</strong> נפתח לפי עמודה 1:</p>
                $$|A| = a(\bar{a} + 1) - \bar{a}(i - 1) + 1(-1 + \bar{a}i) = a\bar{a} + a + \bar{a} - 1 = \mathbf{|a|^2 + 2\operatorname{Re}(a) - 1}$$
                <p>מאחר ש-$|a|^2$ ו-$\operatorname{Re}(a)$ ממשיים, $|A|\in\mathbb{R}$ לכל $a\in\mathbb{C}$! ✓</p>
                <p><strong>ב.</strong> אם $\operatorname{Re}(a)=0$ ו-$|A|=0$, נקבל $|a|^2 = 1$ ו-$a$ מדומה טהור $\implies \mathbf{a = i}$ או $\mathbf{a = -i}$.</p>
                <p><strong>ג.</strong> נציב $a=i$ ונדרג (שימו לב: $R_1\leftarrow -iR_1,\; R_2\leftarrow iR_2$!):</p>
                $$\left(\begin{array}{ccc|c}i&i&-i&2i\\-i&-i&i&-2i\\1&i&1&0\end{array}\right) \to \left(\begin{array}{ccc|c}1&1&-1&2\\0&0&0&0\\0&i-1&2&-2\end{array}\right) \to \left(\begin{array}{ccc|c}1&0&i&1-i\\0&1&-1-i&1+i\\0&0&0&0\end{array}\right)$$
                <p>נציב $x_3 = t\in\mathbb{C}$ ונקבל: $S = \{(1-i,\; 1+i,\; 0) + t(-i,\; 1+i,\; 1) \mid t\in\mathbb{C}\}$.</p>
              `
            },
            {
              id: 'ch06-ex8',
              level: 3,
              source: 'משוואת פולינום · סעיף 6.9',
              question: String.raw`נתון ש-$z = 1 + i$ הוא שורש של הפולינום הממשי $P(x) = x^4 - 4x^3 + 7x^2 - 6x + 2$. מצאו את <strong>כל</strong> שורשיו ב-$\mathbb{C}$.`,
              hint: String.raw`בגלל ש-$P\in\mathbb{R}[x]$, גם הצמוד $1-i$ הוא שורש! כפלו $(x-(1+i))(x-(1-i)) = x^2 - 2x + 2$ וחלקו את $P$ בו!`,
              solution: String.raw`
                <p>מכיוון שהמקדמים ממשיים ו-$1+i$ שורש, גם $\overline{1+i} = 1-i$ שורש. לכן $P$ מתחלק ב:</p>
                $$(x - (1+i))(x - (1-i)) = (x-1)^2 + 1 = x^2 - 2x + 2$$
                <p>בחילוק ארוך נקבל $P(x) = (x^2 - 2x + 2)(x^2 - 2x + 1) = (x^2 - 2x + 2)(x - 1)^2$.</p>
                <p>לכן כל השורשים ב-$\mathbb{C}$ הם: <strong>$1+i$ (ריבוי 1), $1-i$ (ריבוי 1), ו-$1$ (ריבוי 2)</strong>!</p>
              `
            },
            {
              id: 'ch06-ex9',
              level: 4,
              source: 'מבחן אמיתי · 2024ג מועד 83 ש׳ 3א (מותאם)',
              question: String.raw`פתרו את המשוואה מעל $\mathbb{C}$:
              $$9z\,|z|\,\bar{z} = 1$$`,
              hint: String.raw`שימו לב ש-$z\bar{z} = |z|^2$! הציבו ושימו לב שהזווית $\theta$ של $z$ מצטמצמת לגמרי!`,
              solution: String.raw`
                <p>נשתמש בזהות $z\bar{z} = |z|^2$ ונקבל:</p>
                $$9\,|z|^3 = 1 \implies |z|^3 = \frac{1}{9} \implies |z| = \frac{1}{\sqrt[3]{9}}$$
                <p>מאחר ש-$|z|\cdot(z\bar{z}) = |z|^3$ הוא מספר <em>ממשי חיובי</em> שתלוי רק ב-$|z|$ ולא בזווית $\theta$, <strong>כל</strong> מספר מרוכב שעל המעגל $|z| = \frac{1}{\sqrt[3]{9}}$ פותר את המשוואה! כלומר:</p>
                $$S = \left\{z\in\mathbb{C} \;\middle|\; |z| = \frac{1}{\sqrt[3]{9}}\right\} = \left\{\frac{1}{\sqrt[3]{9}}\operatorname{cis}\theta \;\middle|\; 0 \le \theta < 2\pi\right\}$$
                <p style="font-size:0.86rem;color:var(--text-muted);">* זו מלכודת מבחן נהדרת: אם היו כותבים $9z^2|z| = 1$ היינו מוצאים רק 2 פתרונות, אבל עם $\bar{z}$ הזווית מצטמצמת לגמרי וכל המעגל הוא פתרון!</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
