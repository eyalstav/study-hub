window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.ch11 = {
  id: 'ch11',
  slides: [
    // ================= SLIDE 1: INTRO & VIDEOS =================
    {
      tag: 'פרק 11 · שקף 1 מתוך 7',
      title: 'ערכים עצמיים ולכסינות — מבוא וסרטונים (11.1–11.5)',
      subtitle: 'הכיוונים שהמטריצה רק מותחת או מכווצת — הפולינום האופייני ומבחן הלכסינות!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>מטריצה כללית מסובבת ומעוותת וקטורים לכל כיוון. <strong>וקטורים עצמיים</strong> הם הכיוונים המיוחדים שבהם $Av = \lambda v$ — כלומר ההעתקה רק <strong>מותחת/מכווצת</strong> את הווקטור פי $\lambda$! אם יש מספיק וקטורים עצמיים לבנות מהם בסיס, המטריצה הופכת ל<strong>אלכסונית</strong> (לכסינה) — ואז חישוב $A^{100}$ לוקח שנייה אחת!</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>11.1–11.3 · ע״ע, ו״ע ולכסינות</strong>
                <span>$Av = \lambda v$ ($v\neq 0$), ו״ע של ע״ע שונים בת״ל (11.2.4), $P^{-1}AP$ אלכסונית.</span>
              </div>
              <div class="roadmap-step">
                <strong>11.4 · הפולינום האופייני</strong>
                <span>$P_A(t) = \det(tI - A)$ — שורשיו הם בדיוק הע״ע!</span>
              </div>
              <div class="roadmap-step">
                <strong>11.5 · ריבוי אלגברי מול גיאומטרי</strong>
                <span>$1 \le g_\lambda \le a_\lambda$ — ולכסינה $\iff$ פירוק מלא וגם $g_\lambda = a_\lambda$ לכל $\lambda$!</span>
              </div>
            </div>
          `
        },
        {
          type: 'videos',
          heading: '🎬 סרטוני יוטיוב מומלצים לפרק 11',
          intro: 'פרק 14 המדהים של 3Blue1Brown + ההרצאות הפורמליות של הטכניון בעברית.',
          items: [
            {
              id: 'PFDu9oVAE-g',
              lang: 'en',
              channel: '3Blue1Brown',
              title: 'Eigenvectors and eigenvalues (Chapter 14)',
              note: 'ההסבר הוויזואלי הטוב ביותר שנעשה לערכים ווקטורים עצמיים!'
            },
            {
              id: 'kxPEs-ZPQIA',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '341 - ערכים עצמיים - הקדמה',
              note: 'מוטיבציה ודוגמאות פתיחה ברורות בעברית.'
            },
            {
              id: 'r59etp9AstY',
              lang: 'he',
              channel: 'הטכניון מלמדים',
              title: '342 - ערכים עצמיים - הגדרה',
              note: 'הגדרה פורמלית ותנאים בסיסיים בעברית.'
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: EIGENVALUES & EXPLORER =================
    {
      tag: 'פרק 11 · שקף 2 מתוך 7',
      title: 'ערכים עצמיים, וקטורים עצמיים ומרחבים עצמיים (11.1–11.3)',
      subtitle: 'סובב את הווקטור v וראה מתי Av מתיישר בדיוק על אותו ישר!',
      blocks: [
        {
          type: 'def',
          label: 'הגדרות 11.2.1–11.2.2 & 11.3.1 — ע״ע, ו״ע ומרחב עצמי',
          content: String.raw`
            <ul>
              <li>סקלר $\lambda \in F$ הוא <strong>ערך עצמי (ע״ע)</strong> של $A\in M_n(F)$ (או של $T:V\to V$) אם קיים וקטור <strong>שונה מאפס ($v \neq 0$)</strong> כך ש-$Av = \lambda v$. (שים לב: <strong>$\lambda = 0$ יכול להיות ע״ע!</strong> — קורה $\iff A$ לא הפיכה. אבל <strong>$v = 0$ לעולם אינו ו״ע!</strong>)</li>
              <li><strong>המרחב העצמי $V_\lambda$:</strong> אוסף כל הפתרונות של $(\lambda I - A)v = 0$ (כלומר $\ker(\lambda I - A)$, כולל את $0$ כדי שיהיה תת-מרחב!).</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — ו״ע נשאר על אותו ישר; וקטור רגיל זז הצידה',
            svg: `<svg viewBox="0 0 360 108" width="360" height="108">
              <defs>
                <marker id="ch11-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ex-border)"/></marker>
                <marker id="ch11-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/></marker>
                <marker id="ch11-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger-border)"/></marker>
              </defs>
              <!-- Eigenvector -->
              <rect x="8" y="6" width="164" height="96" rx="10" class="cv-box"/>
              <line x1="20" y1="80" x2="160" y2="24" class="cv-green cv-dashed" stroke-width="1.2"/>
              <circle cx="38" cy="73" r="3" fill="var(--text)"/>
              <line x1="38" y1="73" x2="146" y2="30" class="cv-green" stroke-width="2" marker-end="url(#ch11-g)"/>
              <line x1="38" y1="73" x2="88" y2="53" class="cv-primary" stroke-width="3" marker-end="url(#ch11-p)"/>
              <text x="86" y="45" class="cv-text-primary">v</text>
              <text x="132" y="23" class="cv-text-green">Av = λv</text>
              <text x="90" y="95" text-anchor="middle" class="cv-text-green">✓ נשאר על הישר (רק נמתח!)</text>
              <!-- Non-eigenvector -->
              <rect x="188" y="6" width="164" height="96" rx="10" class="cv-box"/>
              <circle cx="218" cy="74" r="3" fill="var(--text)"/>
              <line x1="218" y1="74" x2="310" y2="68" class="cv-primary" stroke-width="2.6" marker-end="url(#ch11-p)"/>
              <line x1="218" y1="74" x2="294" y2="26" class="cv-red" stroke-width="2.2" marker-end="url(#ch11-r)"/>
              <text x="312" y="72" class="cv-text-primary">u</text>
              <text x="300" y="27" class="cv-text-red">Au</text>
              <text x="270" y="95" text-anchor="middle" class="cv-text-red">✗ הסתובב מחוץ לישר</text>
            </svg>`,
            caption: String.raw`וקטור עצמי $v\neq 0$ משמר את הכיוון שלו תחת $A$ — הוא רק מוכפל בסקלר $\lambda$.`
          }
        },
        {
          type: 'thm',
          label: 'משפטים 11.2.4–11.2.6 & 11.3.6–11.3.7',
          content: String.raw`
            <ul>
              <li>וקטורים עצמיים השייכים ל<strong>ע״ע שונים</strong> הם תמיד <strong>בלתי תלויים לינארית</strong>! (11.2.4)</li>
              <li>אם ל-$A\in M_n(F)$ יש <strong>$n$ ע״ע שונים ב-$F$</strong>, אז $A$ בהכרח <strong>לכסינה</strong> מעל $F$! (11.3.6 — תנאי <em>מספיק</em> אבל לא הכרחי!)</li>
              <li><strong>המטריצה המלכסנת $P$ (11.3.7):</strong> $P^{-1}AP = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$ $\iff$ עמודות $P$ הן $n$ ו״ע בת״ל המתאימים ל-$\lambda_1,\dots,\lambda_n$ <strong>באותו סדר!</strong></li>
            </ul>
          `,
          visual: {
            title: 'המחשה — התאמת סדר בין עמודות P לאלכסון של D',
            html: String.raw`
              <div class="cv-flow">
                <div style="text-align:center;">
                  <div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);margin-bottom:3px;">P (עמודות = ו״ע)</div>
                  <div class="cv-matrix-grid" style="grid-template-columns:repeat(3,28px);">
                    <span class="cv-cell cv-pivot">v₁</span><span class="cv-cell" style="background:var(--thm-bg);color:var(--thm-label);font-weight:700;">v₂</span><span class="cv-cell" style="background:var(--ex-bg);color:var(--ex-label);font-weight:700;">v₃</span>
                  </div>
                </div>
                <span class="cv-arrow">⟷</span>
                <div style="text-align:center;">
                  <div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);margin-bottom:3px;">D = P⁻¹AP (אותו סדר!)</div>
                  <div class="cv-matrix-grid" style="grid-template-columns:repeat(3,28px);">
                    <span class="cv-cell cv-pivot">λ₁</span><span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span>
                    <span class="cv-cell cv-zero">0</span><span class="cv-cell" style="background:var(--thm-bg);color:var(--thm-label);font-weight:700;">λ₂</span><span class="cv-cell cv-zero">0</span>
                    <span class="cv-cell cv-zero">0</span><span class="cv-cell cv-zero">0</span><span class="cv-cell" style="background:var(--ex-bg);color:var(--ex-label);font-weight:700;">λ₃</span>
                  </div>
                </div>
              </div>
            `,
            caption: String.raw`החלפת עמודות ב-$P$ מחייבת בדיוק את אותה החלפה על האלכסון של $D$!`
          }
        },
        {
          type: 'widget',
          name: 'eigen-2d'
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — ע״ע וו״ע',
          items: [
            {
              id: 'ch11-qc1',
              prompt: String.raw`מתי $\lambda = 0$ הוא ערך עצמי של מטריצה ריבועית $A$?`,
              options: [String.raw`אף פעם לא`, String.raw`תמיד`, String.raw`אם ורק אם $A$ לא הפיכה ($\det A = 0$)`],
              correct: 2,
              explanation: String.raw`$Av = 0\cdot v = 0$ בעל פתרון $v\neq 0 \iff A$ לא הפיכה (משפט 3.10.6)!`
            },
            {
              id: 'ch11-qc2',
              prompt: String.raw`אם $v$ ו״ע של $A$ שייך לע״ע $\lambda = 3$, מהו $A^4 v$?`,
              options: [String.raw`$12v$`, String.raw`$81v$`, String.raw`$3v^4$`, String.raw`לא ניתן לדעת`],
              correct: 1,
              explanation: String.raw`באינדוקציה: $A^k v = \lambda^k v = 3^4 v = 81v$!`
            },
            {
              id: 'ch11-qc-open1',
              kind: 'open',
              prompt: String.raw`בדקו ישירות לפי הגדרה 11.2.1 האם $v = \begin{pmatrix}1\\2\end{pmatrix}$ הוא וקטור עצמי של $A = \begin{pmatrix}3&1\\0&5\end{pmatrix}$, ואם כן — מהו הערך העצמי $\lambda$ המתאים לו?`,
              hint: String.raw`פשוט חשבו את $Av$ ובדקו האם התוצאה היא כפולה סקלרית $\lambda v$!`,
              solution: String.raw`$Av = \begin{pmatrix}3&1\\0&5\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix} = \begin{pmatrix}5\\10\end{pmatrix} = 5\begin{pmatrix}1\\2\end{pmatrix} = 5v$. כיוון ש-$v\neq 0$, הוא <strong>כן ו״ע</strong> והע״ע שלו הוא <strong>$\lambda = 5$</strong>!`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: CHARACTERISTIC POLYNOMIAL =================
    {
      tag: 'פרק 11 · שקף 3 מתוך 7',
      title: 'הפולינום האופייני $P_A(t) = \det(tI - A)$ (11.4)',
      subtitle: 'הקשר המיידי בין דטרמיננטות, עקבה, דמיון וע״ע!',
      blocks: [
        {
          type: 'thm',
          label: 'משפט 11.4.1–11.4.3 — הפולינום האופייני',
          content: String.raw`
            <p>$P_A(t) = \det(tI - A)$ הוא פולינום מתוקן ממעלה $n$ מעל $F$:</p>
            <ul>
              <li>$\lambda\in F$ הוא ע״ע של $A \iff \det(\lambda I - A) = 0 \iff \lambda$ שורש של $P_A(t)$!</li>
              <li><strong>למטריצות דומות יש אותו פולינום אופייני</strong> (11.4.3) — ואותם ע״ע!</li>
              <li><strong>בדיקה מהירה ל-$2\times 2$:</strong> $P_A(t) = t^2 - \operatorname{tr}(A)\,t + \det(A)$.</li>
              <li><strong>כלל עזר לכל $n$:</strong> סכום הע״ע (עם ריבויים) = $\operatorname{tr}(A)$, ומכפלת הע״ע = $\det(A)$!</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — השרשרת למציאת ערכים עצמיים',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>$Av = \lambda v$</strong>$v \neq 0$</div>
                <div class="cv-arrow">⟺</div>
                <div class="cv-card cv-purple-c"><strong>$(\lambda I - A)v = 0$</strong>לא טריוויאלי</div>
                <div class="cv-arrow">⟺</div>
                <div class="cv-card cv-ok"><strong>$\det(\lambda I - A) = 0$</strong>שורשי $P_A(t)$</div>
              </div>
            `,
            caption: String.raw`בדיקת שפיות ב-3 שניות: סכום השורשים חייב לצאת $\operatorname{tr}(A)$, ומכפלתם $\det(A)$!`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — פולינום אופייני',
          items: [
            {
              id: 'ch11-qc3',
              prompt: String.raw`אם הפולינום האופייני של $A\in M_2(\mathbb{R})$ הוא $t^2 + 1$, האם $A$ לכסינה מעל $\mathbb{R}$? ומעל $\mathbb{C}$?`,
              options: [String.raw`לכסינה בשניהם`, String.raw`לא לכסינה מעל $\mathbb{R}$, כן לכסינה מעל $\mathbb{C}$`, String.raw`לא לכסינה באף אחד מהם`],
              correct: 1,
              explanation: String.raw`מעל $\mathbb{R}$ ל-$t^2+1$ אין שורשים כלל! מעל $\mathbb{C}$ יש 2 שורשים שונים ($i, -i$) $\implies$ לכסינה מעל $\mathbb{C}$!`
            },
            {
              id: 'ch11-qc4',
              prompt: String.raw`למטריצה $A\in M_3(\mathbb{R})$ ע״ע $2, -1, 5$. מהם $\operatorname{tr}(A)$ ו-$\det(A)$?`,
              options: [String.raw`$\operatorname{tr}=6,\; \det=-10$`, String.raw`$\operatorname{tr}=-10,\; \det=6$`, String.raw`$\operatorname{tr}=8,\; \det=10$`],
              correct: 0,
              explanation: String.raw`סכום: $2+(-1)+5 = 6$. מכפלה: $2\cdot(-1)\cdot 5 = -10$!`
            },
            {
              id: 'ch11-qc-open3',
              kind: 'open',
              prompt: String.raw`חשבו את הפולינום האופייני $P_A(t) = \det(tI-A)$ של $A = \begin{pmatrix}2&1\\0&4\end{pmatrix}$, מצאו את הע״ע, ואמתו שסכומם $=\operatorname{tr}(A)$ ומכפלתם $=\det(A)$.`,
              hint: String.raw`כתבו $tI - A = \begin{pmatrix}t-2&-1\\0&t-4\end{pmatrix}$ — היא משולשית עילית!`,
              solution: String.raw`$P_A(t) = (t-2)(t-4) = t^2 - 6t + 8$. הע״ע הם $\mathbf{2, 4}$. בדיקה: סכום $2+4 = 6 = \operatorname{tr}(A)$, מכפלה $2\cdot 4 = 8 = \det(A)$. ✓`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: MULTIPLICITIES & DIAGONALIZABILITY =================
    {
      tag: 'פרק 11 · שקף 4 מתוך 7',
      title: 'ריבוי אלגברי, ריבוי גיאומטרי ומבחן הלכסינות (11.5)',
      subtitle: 'המשפט המרכזי של פרק 11 — מופיע כמעט בכל מועד (שאלה 5ב ב-2025א)!',
      blocks: [
        {
          type: 'def',
          label: 'הגדרה 11.5.2 & משפט 11.5.3 — ריבוי אלגברי (mₐ) וריבוי גיאומטרי (m₉)',
          content: String.raw`
            <ul>
              <li><strong>ריבוי אלגברי</strong> של $\lambda$: הריבוי של $\lambda$ כשורש של הפולינום האופייני $P_A(t)$.</li>
              <li><strong>ריבוי גיאומטרי</strong> של $\lambda$: ממד המרחב העצמי, כלומר:
              $$\dim V_\lambda = \dim\ker(\lambda I - A) = n - \rho(\lambda I - A)$$</li>
              <li><strong>אי-שוויון היסוד (11.5.3):</strong> לכל ע״ע $\lambda$: <strong>$1 \le \dim V_\lambda \le m_a(\lambda)$</strong>!</li>
            </ul>
          `,
          visual: {
            title: 'המחשה — מד הריבויים לכל ע״ע λ',
            svg: `<svg viewBox="0 0 360 72" width="360" height="72">
              <line x1="36" y1="36" x2="324" y2="36" class="cv-axis" stroke-width="3"/>
              <circle cx="56" cy="36" r="6" fill="var(--text-muted)"/>
              <text x="56" y="60" text-anchor="middle" class="cv-text-bold">1</text>
              <circle cx="212" cy="36" r="7" fill="var(--primary)"/>
              <text x="212" y="18" text-anchor="middle" class="cv-text-primary">m₉ = dim V_λ</text>
              <circle cx="296" cy="36" r="7" fill="var(--ex-border)"/>
              <text x="296" y="18" text-anchor="middle" class="cv-text-green">mₐ (שורש)</text>
              <text x="180" y="60" text-anchor="middle" class="cv-muted">לכסינות: הכחול (m₉) חייב להגיע עד הירוק (mₐ) עבור כל λ!</text>
            </svg>`,
            caption: String.raw`תמיד $1 \le m_g(\lambda) \le m_a(\lambda)$. חסר אפילו וקטור עצמי אחד ($\exists\lambda: m_g < m_a$) $\implies$ לא לכסינה.`
          }
        },
        {
          type: 'thm',
          label: '⭐ משפט 11.5.4 / 11.5.4׳ — התנאי ההכרחי והמספיק ללכסינות',
          content: String.raw`
            מטריצה $A\in M_n(F)$ (או העתקה $T:V\to V$) היא <strong>לכסינה מעל $F$ אם ורק אם</strong> מתקיימים <strong>שני</strong> התנאים:
            <ol>
              <li>הפולינום האופייני $P_A(t)$ <strong>מתפרק לגורמים לינאריים מעל $F$</strong> (כלומר כל שורשיו ב-$F$, וסכום הריבויים האלגבריים = $n$).</li>
              <li>לכל ע״ע $\lambda$: <strong>הריבוי הגיאומטרי שווה לריבוי האלגברי</strong> ($\dim V_\lambda = m_a(\lambda)$, כלומר $\rho(\lambda I - A) = n - m_a(\lambda)$)!</li>
            </ol>
          `,
          visual: {
            title: 'המחשה — שני המנעולים של לכסינות (A = PDP⁻¹)',
            html: String.raw`
              <div class="cv-flow">
                <div class="cv-card cv-hi"><strong>מנעול 1: פירוק מלא ב-$F$</strong>$\sum m_a(\lambda_i) = n$</div>
                <div class="cv-arrow">+</div>
                <div class="cv-card cv-purple-c"><strong>מנעול 2: אין מחסור בו״ע</strong>$\forall \lambda:\; m_g(\lambda) = m_a(\lambda)$</div>
                <div class="cv-arrow">⟺</div>
                <div class="cv-card cv-ok"><strong>$A = P D P^{-1}$</strong>לכסינה מעל $F$!</div>
              </div>
            `,
            caption: String.raw`כש-$A=PDP^{-1}$, חזקות קלות מיד: $A^k = P D^k P^{-1}$ (פשוט מעלים את האלכסון בחזקת $k$).`
          }
        },
        {
          type: 'quick_check',
          title: '⚡ מיני-תרגול מהיר — מבחן הלכסינות',
          items: [
            {
              id: 'ch11-qc5',
              prompt: String.raw`מטריצה $A\in M_4(\mathbb{R})$ בעלת $P_A(t) = (t-2)^3(t+1)$. מהי הדרישה על $\rho(2I - A)$ כדי ש-$A$ תהיה לכסינה?`,
              options: [String.raw`$\rho(2I - A) = 3$`, String.raw`$\rho(2I - A) = 1$`, String.raw`$\rho(2I - A) = 0$`],
              correct: 1,
              explanation: String.raw`הריבוי האלגברי של $2$ הוא $3$, ולכן נדרוש $\dim V_2 = 4 - \rho(2I-A) = 3 \implies \rho(2I-A) = 1$!`
            },
            {
              id: 'ch11-qc6',
              prompt: String.raw`האם המטריצה $A = \begin{pmatrix}3&1\\0&3\end{pmatrix}$ לכסינה מעל $\mathbb{C}$?`,
              options: [String.raw`כן`, String.raw`לא — $m_a(3)=2$, אבל $\rho(3I-A)=1 \implies \dim V_3 = 1 < 2$`, String.raw`תלוי ב-$P$`],
              correct: 1,
              explanation: String.raw`$3I - A = \begin{pmatrix}0&-1\\0&0\end{pmatrix}$ מדרגה $1$, לכן ריבוי גיאומטרי $1 < 2$ — לא לכסינה מעל אף שדה!`
            },
            {
              id: 'ch11-qc-open2',
              kind: 'open',
              prompt: String.raw`למטריצה $A\in M_3(\mathbb{R})$ פולינום אופייני $P_A(t) = (t-1)^2(t-4)$ ונתון $\rho(I-A) = 2$. האם $A$ לכסינה?`,
              hint: String.raw`חשבו את הריבוי הגיאומטרי של $\lambda = 1$ והשוו לריבוי האלגברי ($2$)!`,
              solution: String.raw`<strong>לא!</strong> $m_a(1)=2$, אך $\dim V_1 = 3 - \rho(I-A) = 3 - 2 = 1 < 2$. לפי משפט 11.5.4׳, $A$ אינה לכסינה!`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: DIAGONALIZATION RECIPE =================
    {
      tag: 'פרק 11 · שקף 5 מתוך 7',
      title: 'המתכון לליכסון מטריצה ושימוש בדמיון לאלכסונית',
      subtitle: 'שלבי העבודה הנקיים + למה זה פותר שאלות דמיון ברגע!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="roadmap-grid">
              <div class="roadmap-step"><strong>1. פולינום אופייני</strong><span>חשבו $P_A(t) = \det(tI-A)$ ובדקו אם כל השורשים בשדה $F$.</span></div>
              <div class="roadmap-step"><strong>2. מרחבים עצמיים</strong><span>לכל שורש $\lambda$, פתרו $(\lambda I - A)v = 0$ ומצאו בסיס ל-$V_\lambda$.</span></div>
              <div class="roadmap-step"><strong>3. מבחן ספירה</strong><span>אם סך הו״ע שנאספו הוא $n$ $\implies$ לכסינה! אחרת לא לכסינה!</span></div>
              <div class="roadmap-step"><strong>4. בניית $P$ ו-$D$</strong><span>שימו את הו״ע כעמודות $P$, ואת ה-$\lambda$-ות באותו סדר על האלכסון של $D=P^{-1}AP$.</span></div>
            </div>
          `
        },
        {
          type: 'tip',
          label: '🔥 הטריק של שאלה 5א (מועד 84): הוכחת דמיון דרך לכסינות!',
          content: String.raw`אם $A$ ו-$B$ שתיהן בעלות $n$ ע״ע <strong>שונים</strong> וזהים, אז שתיהן לכסינות ושתיהן דומות ל<em>אותה</em> מטריצה אלכסונית $D = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$! מטרנזיטיביות הדמיון, <strong>$A$ דומה ל-$B$</strong>!`
        }
      ]
    },

    // ================= SLIDE 6: DEFINITIONS DECK =================
    {
      tag: 'פרק 11 · שקף 6 מתוך 7',
      title: 'סיכום כל ההגדרות והמשפטים של פרק 11 (11.1–11.5)',
      subtitle: 'כרטיסיות בחינה עצמית על כל ההגדרות והמשפטים בפרק 11.',
      blocks: [
        {
          type: 'definitions_deck',
          items: [
            { kind: 'def', ref: '11.1.1, 11.3.4', title: 'לכסינות (העתקה ומטריצה)', body: String.raw`$T$ לכסינה אם קיים בסיס שבו $[T]_B$ אלכסונית. $A$ לכסינה אם קיימת $P$ הפיכה כך ש-$P^{-1}AP$ אלכסונית.` },
            { kind: 'def', ref: '11.2.1, 11.3.1', title: 'ע״ע וו״ע', body: String.raw`$v\neq 0$ המקיים $Av=\lambda v$ (מותר $\lambda=0$, אסור $v=0$).` },
            { kind: 'def', ref: '11.2.2', title: 'מרחב עצמי V_λ', body: String.raw`$V_\lambda = \{v\mid Av=\lambda v\} = \ker(\lambda I - A)$.` },
            { kind: 'thm', ref: '11.2.4', title: 'ו״ע של ע״ע שונים בת״ל', body: String.raw`וקטורים עצמיים השייכים לערכים עצמיים שונים הם תמיד בת״ל.` },
            { kind: 'cor', ref: '11.2.5–11.2.6, 11.3.6', title: 'n ע״ע שונים ⇒ לכסינה', body: String.raw`למטריצה מסדר $n$ יש לכל היותר $n$ ע״ע שונים; אם יש בדיוק $n$ ב-$F$, היא לכסינה.` },
            { kind: 'thm', ref: '11.3.2, 11.3.5', title: 'T לכסינה ⇔ [T]_B לכסינה', body: String.raw`ל-$T$ ול-$[T]_B$ אותם ע״ע; $v$ ו״ע של $T \iff [v]_B$ ו״ע של $[T]_B$.` },
            { kind: 'thm', ref: '11.3.7', title: 'עמודות המלכסנת P', body: String.raw`$P$ מלכסנת את $A \iff$ עמודותיה הן $n$ ו״ע בת״ל של $A$.` },
            { kind: 'def', ref: '11.4.1–11.4.3', title: 'הפולינום האופייני', body: String.raw`$P_A(t)=\det(tI-A)$. שורשיו = ע״ע של $A$. שמור תחת דמיון.` },
            { kind: 'def', ref: '11.5.2', title: 'ריבוי אלגברי וגיאומטרי', body: String.raw`אלגברי = ריבוי כשורש של $P_A(t)$. גיאומטרי = $\dim V_\lambda = n - \rho(\lambda I - A)$.` },
            { kind: 'thm', ref: '11.5.3–11.5.4׳', title: 'המבחן המלא ללכסינות', body: String.raw`$1 \le g_\lambda \le m_a$. לכסינה מעל $F \iff$ $P_A(t)$ מתפרק לגורמים לינאריים ב-$F$ ו-$g_\lambda = m_a$ לכל ע״ע.` }
          ]
        }
      ]
    },

    // ================= SLIDE 7: EXERCISES (9 QUESTIONS) =================
    {
      tag: 'פרק 11 · שקף 7 מתוך 7',
      title: 'תרגול מדורג — פרק 11 (9 שאלות · ממ״ן 15 ומבחני 2025א)',
      subtitle: 'מליכסון בסיסי ועד שאלות הפרמטרים, הדמיון והלכסינות מהמבחנים האמיתיים!',
      blocks: [
        {
          type: 'exercises',
          items: [
            {
              id: 'ch11-ex1',
              level: 1,
              source: 'בסיס · סעיף 11.4–11.5',
              question: String.raw`מצאו ע״ע, ו״ע, מטריצה מלכסנת $P$ ומטריצה אלכסונית $D$ עבור $A = \begin{pmatrix}4&1\\2&3\end{pmatrix}$.`,
              hint: String.raw`$P_A(t) = t^2 - 7t + 10$.`,
              solution: String.raw`
                <p>$P_A(t) = t^2 - 7t + 10 = (t-5)(t-2) \implies \lambda_1=5,\; \lambda_2=2$.</p>
                <ul>
                  <li>$\lambda_1 = 5$: $5I-A = \begin{pmatrix}1&-1\\-2&2\end{pmatrix} \implies v_1 = \binom{1}{1}$.</li>
                  <li>$\lambda_2 = 2$: $2I-A = \begin{pmatrix}-2&-1\\-2&-1\end{pmatrix} \implies v_2 = \binom{1}{-2}$.</li>
                </ul>
                <p>לכן $P = \begin{pmatrix}1&1\\1&-2\end{pmatrix}$ ו-$D = \begin{pmatrix}5&0\\0&2\end{pmatrix}$ ($P^{-1}AP = D$ ✓).</p>
              `
            },
            {
              id: 'ch11-ex2',
              level: 2,
              source: 'יישום חזקות · סעיף 11.3',
              question: String.raw`עבור $A = \begin{pmatrix}4&1\\2&3\end{pmatrix}$ מהשאלה הקודמת, מצאו נוסחה סגורה ל-$A^n$.`,
              hint: String.raw`$A^n = P D^n P^{-1}$!`,
              solution: String.raw`
                <p>$P^{-1} = \frac{1}{-3}\begin{pmatrix}-2&-1\\-1&1\end{pmatrix} = \frac{1}{3}\begin{pmatrix}2&1\\1&-1\end{pmatrix}$. לכן:</p>
                $$A^n = \frac{1}{3}\begin{pmatrix}1&1\\1&-2\end{pmatrix}\begin{pmatrix}5^n&0\\0&2^n\end{pmatrix}\begin{pmatrix}2&1\\1&-1\end{pmatrix} = \frac{1}{3}\begin{pmatrix}2\cdot 5^n + 2^n & 5^n - 2^n \\ 2\cdot 5^n - 2\cdot 2^n & 5^n + 2\cdot 2^n\end{pmatrix}$$
              `
            },
            {
              id: 'ch11-ex3',
              level: 2,
              source: 'הוכחה קצרה · סעיף 11.2',
              question: String.raw`תהי $A\in M_n(F)$ המקיימת $A^2 = A$ (מטריצת הטלה). הוכיחו שכל ע״ע אפשרי של $A$ הוא $0$ או $1$.`,
              hint: String.raw`קחו $v\neq 0$ המקיים $Av = \lambda v$, הפעילו $A$ שוב והשוו!`,
              solution: String.raw`
                <p>יהי $v\neq 0$ ו״ע המתאים ל-$\lambda$, כלומר $Av = \lambda v$. אז $\lambda^2 v = A^2 v = Av = \lambda v \implies (\lambda^2 - \lambda)v = 0$. כיוון ש-$v\neq 0$: $\lambda(\lambda-1) = 0 \implies \mathbf{\lambda = 0}$ או $\mathbf{\lambda = 1}$. ✓</p>
              `
            },
            {
              id: 'ch11-ex4',
              level: 3,
              source: 'ממ״ן 15 · 2025א ש׳ 1 (א׳–ד׳)',
              question: String.raw`נתונות $A,B\in M_n(\mathbb{R})$ המקיימות $AB = (A-I)(A+2I)$, ונתון ש-$B$ הפיכה.<br>
              א. הוכיחו ש-$1$ ו-$-2$ אינם ע״ע של $A$.<br>
              ב. הוכיחו ש-$A$ ו-$B$ מתחלפות.<br>
              ג. אם ל-$A$ ול-$B$ יש ע״ע משותף $\lambda$ לאותו ו״ע $v$, מצאו את $\lambda$.<br>
              ד. הוכיחו שאם $A$ לכסינה, אז גם $B$ לכסינה.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> פתחו סוגריים ב-$(A-I)(A+2I) = AB$, העבירו את $AB$ אגף, ובודדו את $2I$ כדי לכתוב $A(\cdots) = I$ (וכך תוכיחו ש-$A$ הפיכה!).`,
                String.raw`<strong>המשך (ב׳–ד׳):</strong> ממסקנה 4.5.2 גם $(\cdots)A = I$ — השוו כדי לקבל $AB = BA$! ואז הפעילו את המשוואה על ו״ע $v$ של $A$ כדי להוכיח ש-$v$ הוא גם ו״ע של $B$.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $A^2 + A - 2I = AB \implies A\!\left(\frac{1}{2}A - \frac{1}{2}B + \frac{1}{2}I\right) = I \implies$ ממסקנה 4.5.2, $A$ הפיכה! ניקח דטרמיננטה: $0 \neq |A||B| = |A-I||A+2I| \implies |A-I|\neq 0$ ו-$|A+2I|\neq 0 \implies$ $1$ ו-$-2$ אינם ע״ע של $A$. ✓</p>
                <p><strong>ב.</strong> ממסקנה 4.5.2 גם $\left(\frac{1}{2}A - \frac{1}{2}B + \frac{1}{2}I\right)A = I \implies A^2 - BA + A = 2I = A^2 - AB + A \implies \mathbf{AB = BA}$. ✓</p>
                <p><strong>ג.</strong> נפעיל על $v\neq 0$: $(A^2+A-2I)v = ABv \implies (\lambda^2+\lambda-2)v = \lambda^2 v \implies (\lambda-2)v = 0 \implies \mathbf{\lambda = 2}$. ✓</p>
                <p><strong>ד.</strong> יהי $\{v_1,\dots,v_n\}$ בסיס ו״ע של $A$ עם $Av_i = \lambda_i v_i$ ($\lambda_i \neq 0$ כי $A$ הפיכה). נציב ב-$BAv_i = (A^2+A-2I)v_i$:
                $$\lambda_i(Bv_i) = (\lambda_i^2 + \lambda_i - 2)v_i \implies Bv_i = \left(\lambda_i + 1 - \frac{2}{\lambda_i}\right)v_i$$
                כלומר אותו בסיס $\{v_1,\dots,v_n\}$ מורכב מו״ע של $B$ $\implies B$ לכסינה! ✓</p>
              `
            },
            {
              id: 'ch11-ex5',
              level: 3,
              source: 'ממ״ן 15 · 2025א ש׳ 2',
              question: String.raw`נתונות מטריצות דומות $A = \begin{pmatrix}6&4&36\\0&b&0\\0&a&2\end{pmatrix}$ ו-$B = \begin{pmatrix}8&0&-2\\-9&a&3\\4&0&c\end{pmatrix}$ ($a\neq 4$).<br>
              מצאו את כל האפשרויות ל-$(a,b,c)$ והוכיחו שבכולן הן לכסינות.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> חשבו את הפולינום האופייני של כל מטריצה בנפרד: $P_A(t) = (t-6)(t-b)(t-2)$ ו-$P_B(t) = (t-a)(t^2 - (8+c)t + 8c + 8)$.`,
                String.raw`<strong>הצעד המרכזי:</strong> מטריצות דומות חייבות להיות בעלות אותו פולינום אופייני — השוו שורשים/מקדמים וקבלו מקרים בודדים ל-$a,b,c$!`
              ],
              solution: String.raw`
                <p>ממשפט 11.4.3: $P_A(t) = P_B(t)$. כיוון ש-$a\neq 4$, האפשרויות ל-$a$ הן $a=2$ או $a=6$ (כמו כן $a=b$ לאפשרויות שונות):</p>
                <ul>
                  <li><strong>$a = 2$:</strong> $t=6$ שורש של $t^2-(8+c)t+(8c+8) \implies 36-48-6c+8c+8=0 \implies 2c=4 \implies c=2$. הגורם הריבועי הוא $t^2-10t+24=(t-6)(t-4) \implies \mathbf{b = 4}$.</li>
                  <li><strong>$a = 6$:</strong> $t=2$ שורש של הגורם הריבועי $\implies 4-16-2c+8c+8=0 \implies 6c=4 \implies c=\frac{2}{3}$. השורש הנוסף הוא $8+c-2 = 6\frac{2}{3} \implies \mathbf{b = 6\frac{2}{3}}$.</li>
                </ul>
                <p>בשני המקרים מתקבלים 3 ע״ע שונים במטריצה $3\times 3$, ולפי משפט 11.3.6 הן לכסינות! ✓</p>
              `
            },
            {
              id: 'ch11-ex6',
              level: 3,
              source: 'ממ״ן 15 · 2025א ש׳ 3',
              question: String.raw`הוכיחו או הפריכו: קיימת העתקה לינארית $T:V\to V$ ($\dim V < \infty$) מעל $\mathbb{R}$ המקיימת גם $T^2 - 3T + 2I = O$ וגם $T^4 - 2T^3 + T^2 = I$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> מהמשוואה הראשונה, אם $Tv = \lambda v$ ($v\neq 0$), מקבלים תנאי ריבועי על $\lambda$ שמשאיר רק את $\lambda \in \{1, 2\}$!`,
                String.raw`<strong>המשך:</strong> מעל $\mathbb{C}$ קיים לפחות ע״ע אחד (המשפט היסודי של האלגברה!) — הציבו כל אפשרות $\lambda = 1, 2$ במשוואה השנייה.`
              ],
              solution: String.raw`
                <p><strong>לא קיימת!</strong> מהמשוואה הראשונה $(T-I)(T-2I)=O$. מעל $\mathbb{C}$ (או ע״י מעבר למטריצה מייצגת), יש ל-$T$ לפחות ע״ע אחד $\lambda\in\mathbb{C}$ המקיים $(\lambda-1)(\lambda-2)=0$, כלומר $\lambda\in\{1, 2\}$.</p>
                <p>אם $Tv = \lambda v$ ($v\neq 0$), נציב במשוואה השנייה: $(\lambda^4 - 2\lambda^3 + \lambda^2)v = v \implies \lambda^4 - 2\lambda^3 + \lambda^2 - 1 = 0$.</p>
                <ul>
                  <li>עבור $\lambda=1$: $1 - 2 + 1 - 1 = -1 \neq 0$!</li>
                  <li>עבור $\lambda=2$: $16 - 16 + 4 - 1 = 3 \neq 0$!</li>
                </ul>
                <p>סתירה! לכן לא קיימת העתקה $T$ כזו. ✓</p>
              `
            },
            {
              id: 'ch11-ex7',
              level: 3,
              source: 'לכסינות מעל Q / R / C',
              question: String.raw`הציגו דוגמה למטריצה $A\in M_2(\mathbb{R})$ שלכסינה מעל $\mathbb{C}$ אך לא מעל $\mathbb{R}$, ודוגמה למטריצה שאינה לכסינה אפילו מעל $\mathbb{C}$.`,
              hints: [
                String.raw`<strong>טיפ ראשון:</strong> למטריצה לא לכסינה מעל $\mathbb{R}$ אבל כן מעל $\mathbb{C}$, חשבו על מטריצת סיבוב ב-$90^\circ$ ($P(t) = t^2 + 1$).`,
                String.raw`<strong>טיפ שני:</strong> למטריצה לא לכסינה מעל אף שדה, קחו בלוק ז׳ורדן $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ ($m_a(0)=2$, $m_g(0)=1$).`
              ],
              solution: String.raw`
                <ul>
                  <li><strong>לכסינה מעל $\mathbb{C}$ בלבד:</strong> $A = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$ עם $P_A(t) = t^2 + 1$ (שורשים $\pm i \notin \mathbb{R}$, אבל 2 שורשים שונים ב-$\mathbb{C}$!).</li>
                  <li><strong>לא לכסינה אף מעל $\mathbb{C}$:</strong> $B = \begin{pmatrix}0&1\\0&0\end{pmatrix}$ עם $P_B(t) = t^2$, $m_a(0)=2$ אבל $\dim V_0 = 2 - \rho(B) = 1 < 2$!</li>
                </ul>
              `
            },
            {
              id: 'ch11-ex8',
              level: 4,
              source: 'מבחן אמיתי · 2025א מועד 81 ש׳ 5ב',
              question: String.raw`מצאו את <strong>כל</strong> הערכים של $a\in\mathbb{R}$ שעבורם המטריצה הבאה <strong>אינה לכסינה</strong> מעל $\mathbb{R}$:
              $$A = \begin{pmatrix}a & 4 & -4 \\ 4 & 4 & 2 \\ 4 & 2 & 4\end{pmatrix}$$`,
              hints: [
                String.raw`<strong>פתיחה:</strong> חשבו את הפולינום האופייני $P_A(t) = |tI - A|$ — פעולת עמודות $C_2\leftarrow C_2 + C_3$ מוציאה גורם מיד!`,
                String.raw`<strong>מבחן לכסינות:</strong> תקבלו $P_A(t) = (t-a)(t-2)(t-6)$. עבור $a\notin\{2,6\}$ יש 3 ע״ע שונים $\implies$ לכסינה מיד! בדקו ידנית רק את $a=2$ ו-$a=6$ (דרשו $\rho(aI-A)=1$).`
              ],
              solution: String.raw`
                <p>בפולינום האופייני, נבצע $C_2\leftarrow C_2+C_3$ ואז $R_3\leftarrow R_3-R_2$:</p>
                $$P_A(t) = \begin{vmatrix}t-a&-4&4\\-4&t-4&-2\\-4&-2&t-4\end{vmatrix} = (t-6)\begin{vmatrix}t-a&0&4\\-4&1&-2\\0&0&t-2\end{vmatrix} = (t-a)(t-2)(t-6)$$
                <ul>
                  <li>אם $a\neq 2, 6$: יש 3 ע״ע שונים $\implies$ <strong>לכסינה</strong> (משפט 11.3.6).</li>
                  <li>אם $a = 6$: $m_a(6) = 2$. המטריצה $6I - A = \begin{pmatrix}0&-4&4\\-4&2&-2\\-4&-2&2\end{pmatrix}$ מדרגה $2 \implies \dim V_6 = 3 - 2 = 1 < 2 \implies$ <strong>לא לכסינה</strong>!</li>
                  <li>עבור $a = 2$: $m_a(2) = 2$. המטריצה $2I - A = \begin{pmatrix}0&-4&4\\-4&-2&-2\\-4&-2&-2\end{pmatrix}$ מדרגה $2 \implies \dim V_2 = 3 - 2 = 1 < 2 \implies$ <strong>לא לכסינה</strong>!</li>
                </ul>
                <p><strong>תשובה:</strong> $A$ אינה לכסינה אם ורק אם <strong>$a = 2$ או $a = 6$</strong>! ✓</p>
              `
            },
            {
              id: 'ch11-ex9',
              level: 4,
              source: 'מבחן אמיתי · 2025א מועד 84 ש׳ 5א',
              question: String.raw`מצאו את <strong>כל</strong> הערכים של $a\in\mathbb{C}$ שעבורם המטריצות הבאות <strong>דומות</strong> מעל $\mathbb{C}$:
              $$A = \begin{pmatrix}a&-a&a-1\\0&a^2&-a\\a&0&a\end{pmatrix}, \qquad B = \begin{pmatrix}a^2&-2a&a\\-a&0&a\\-a&-2a&2a\end{pmatrix}$$`,
              hints: [
                String.raw`<strong>סינון מהיר:</strong> התחילו משמורת הדטרמיננטה $|A| = |B|$ (ומ-$\operatorname{tr}(A)=\operatorname{tr}(B)$) כדי לצמצם מועמדים בודדים ל-$a$.`,
                String.raw`<strong>בדיקה סופית:</strong> לכל מועמד $a$, השוו פולינום אופייני ולכסינות — אם שתיהן לכסינות עם אותם ע״ע, הן דומות לאותה אלכסונית $D$ ולכן דומות זו לזו!`
              ],
              solution: String.raw`
                <p>נחשב דטרמיננטות (פיתוח לפי עמודה 1 ב-$A$, ושורה 2 ב-$B$):</p>
                $$|A| = 2a^3, \qquad |B| = 2a^4 \implies 2a^3(1 - a) = 0 \implies a = 0 \text{ או } a = 1$$
                <ul>
                  <li><strong>$a = 0$:</strong> $B = O$, אבל $A = \begin{pmatrix}0&0&-1\\0&0&0\\0&0&0\end{pmatrix} \neq O$. מטריצת האפס דומה רק לעצמה $\implies$ <strong>לא דומות</strong>!</li>
                  <li><strong>$a = 1$:</strong> מחשבים פולינום אופייני לשתיהן ומקבלים:
                  $$P_A(t) = P_B(t) = (t-2)(t^2 - t + 1)$$
                  לפולינום זה $3$ שורשים שונים ב-$\mathbb{C}$ ($2,\; \frac{1\pm i\sqrt{3}}{2}$), לכן גם $A$ וגם $B$ לכסינות ודומות לאותה מטריצה אלכסונית $\implies$ <strong>דומות!</strong></li>
                </ul>
                <p><strong>תשובה:</strong> רק עבור <strong>$a = 1$</strong>! ✓</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
