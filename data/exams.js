window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.exams = {
  id: 'exams',
  slides: [
    // ================= SLIDE 1: STRATEGY GUIDE =================
    {
      tag: 'סימולציות ומבחנים · שקף 1 מתוך 6',
      title: 'אזור מבחנים אמיתיים — אסטרטגיה ל-20109',
      subtitle: '5 בחינות אמיתיות מלאות (2023–2025, 25 שאלות!) · בחירת 4 מתוך 5 · 3 שעות.',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <p>כאן תוכל לתרגל <strong>5 בחינות אמיתיות מלאות (25 שאלות עם פתרונות רשמיים!)</strong>: שתי בחינות 2025א (כולל שאלה 5 של הסילבוס המלא), 2024ב מועד 81, 2024ג מועד 83, ו-2023ב מועד 82 (סילבוס מלא עם גרם-שמידט, ע״ע ולכסון ו-$\mathbb{Z}_5$!). שים טיימר, בחר 4 שאלות מתוך 5, פתור על דף ואמת מול הפתרון!</p>
            <div class="roadmap-grid">
              <div class="roadmap-step">
                <strong>10 דקות ראשונות</strong>
                <span>קרא את כל 5 השאלות! סמן את השאלה שהכי פחות ברורה וותר עליה — תתחיל מהשאלה הכי ״טכנית״ ובטוחה (למשל שאלה 1 או 3).</span>
              </div>
              <div class="roadmap-step">
                <strong>~38 דקות לשאלה</strong>
                <span>אל תיתקע יותר מ-40 דקות על שאלה אחת! אם נתקעת בסעיף ב׳ — עבור לשאלה הבאה ותחזור בסוף.</span>
              </div>
              <div class="roadmap-step">
                <strong>נימוק כל משפט</strong>
                <span>באו״פ מורידים נקודות על דילוג! ציין תמיד ״ממשפט 9.6.1״ / ״מהגדרה 7.3.2״ / ״מכיוון ש-$A$ הפיכה״.</span>
              </div>
              <div class="roadmap-step">
                <strong>15 דקות בקרה</strong>
                <span>בדוק חישובי דירוג, הצב פתרונות חזרה במשוואה המקורית, וודא שסעיפי ״אם ורק אם״ מוכיחים שני כיוונים!</span>
              </div>
            </div>
          `
        },
        {
          type: 'widget',
          name: 'exam-timer',
          minutes: 180
        }
      ]
    },

    // ================= SLIDE 2: 2025a MOED 81 =================
    {
      tag: 'בחינה מלאה 1 · 2025א מועד א1 / 81',
      title: 'בחינה מלאה: 2025א מועד 81 (סילבוס מלא)',
      subtitle: 'ענו על 4 שאלות מתוך 5 בלבד · משקל כל שאלה: 25 נקודות.',
      blocks: [
        {
          type: 'widget',
          name: 'exam-timer',
          minutes: 180
        },
        {
          type: 'exercises',
          items: [
            {
              id: 'exam81-q1',
              level: 4,
              source: '2025א מועד 81 · שאלה 1 (25 נק׳)',
              question: String.raw`יהי $B$ בסיס סדור של $\mathbb{R}_3[x]$ ו-$C$ של $\mathbb{R}^3$. תהיינה $T:\mathbb{R}_3[x]\to\mathbb{R}^3$ ו-$S:\mathbb{R}^3\to\mathbb{R}_3[x]$ לינאריות. נתון $\dim\operatorname{Im}(ST) < \dim\operatorname{Im} S$, וגם:
              $$[ST]_B = \begin{pmatrix}a+1&1&0\\1&2&1\\1&-a&-1\end{pmatrix}, \qquad [S]_C^B = \begin{pmatrix}2-a&1&0\\3-2a&0&1\\1&-1&1\end{pmatrix},\quad a\in\mathbb{R}$$
              א. (13 נק׳) מצאו את כל ערכי $a$ המקיימים את תנאי השאלה.<br>
              ב. (12 נק׳) הציבו $a=1$: (1) מצאו את $[T]_B^C$, (2) הוכיחו ש-$\ker T = \ker(ST)$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> מאחר ש-$\dim\operatorname{Im}(ST) < \dim\operatorname{Im} S \le 3$, בהכרח $|[ST]_B| = 0 \implies a\in\{0,1\}$. בדקו את דרגת שתי המטריצות לכל אחד מהערכים!`,
                String.raw`<strong>סעיף ב׳:</strong> הציבו $a=1$, הפכו את $[S]_C^B$, וכפלו משמאל: $[T]_B^C = ([S]_C^B)^{-1}[ST]_B$. ב-2: שימו לב ש-$S$ חח״ע!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $|[ST]_B| = (a+1)(a-2)+2 = a^2 - a = 0 \implies a=0$ או $a=1$.<br>
                • $a=0$: $\rho([ST]_B) = 2$ וגם $\rho([S]_C^B) = 2 \implies$ סתירה לאי-שוויון החד.<br>
                • $a=1$: $\rho([ST]_B) = 2 < 3 = \rho([S]_C^B) \implies$ מתקיים! תשובה: <strong>$a = 1$</strong> בלבד.</p>
                <p><strong>ב.1.</strong> עבור $a=1$: $\bigl([S]_C^B\bigr)^{-1} = \begin{pmatrix}1&-1&1\\0&1&-1\\-1&2&-1\end{pmatrix}$, ולכן:
                $$[T]_B^C = \bigl([S]_C^B\bigr)^{-1}[ST]_B = \begin{pmatrix}2&-2&-2\\0&3&2\\-1&4&3\end{pmatrix}$$</p>
                <p><strong>ב.2.</strong> כיוון ש-$\rho([S]_C^B)=3$, $S$ איזומורפיזם (חח״ע). לכן $v\in\ker(ST) \iff S(T(v))=0 \iff T(v)=0 \iff v\in\ker T$, כלומר <strong>$\ker T = \ker(ST)$</strong>. ✓</p>
              `
            },
            {
              id: 'exam81-q2',
              level: 4,
              source: '2025א מועד 81 · שאלה 2 (25 נק׳)',
              question: String.raw`נתונות מטריצות ריבועיות $A, C \in M_n(\mathbb{R})$. נגדיר $U = \{X\in M_n(\mathbb{R}) \mid AX + XA = C\}$.<br>
              א. (13 נק׳) תהי $B\in U$ ונתון ש-$A$ ו-$C$ מתחלפות (ובפתרון הרשמי של המועד: $B$ ו-$C$ מתחלפות).<br>
              &nbsp;&nbsp;1. הוכיחו ש-$A$ ו-$B^2$ מתחלפות.<br>
              &nbsp;&nbsp;2. נתון בנוסף ש-$A$ הפיכה וש-$A^2\in U$ (כלומר $2A^3=C$, ובפתרון הרשמי $AB^2+B^2A = 2AB$). הוכיחו ש-$\operatorname{tr}(B^2) = \operatorname{tr}(B)$.<br>
              ב. (12 נק׳) ללא קשר לסעיף א׳: מצאו את כל המטריצות $C$ עבורן $U$ תת-מרחב לינארי של $M_n(\mathbb{R})$, והוכיחו זאת.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> ב-1: כפלו את $AB + BA = C$ פעם משמאל ופעם מימין ב-$B$, פתחו ובודדו $AB^2$ מול $B^2 A$ (והיעזרו ב-$CB=BC$).`,
                String.raw`<strong>סעיף ב׳:</strong> כל תת-מרחב חייב להכיל את $X = O$! הציבו $X=O$ בתנאי כדי למצוא $C$, ואז בדקו את 3 תנאי משפט 7.3.2.`
              ],
              solution: String.raw`
                <p><strong>א.1.</strong> $B\in U \implies AB = C - BA$. נחשב:
                $$AB^2 = (AB)B = (C - BA)B = CB - B(AB) = CB - B(C - BA) = CB - BC + B^2A \overset{CB=BC}{=} B^2A \;\checkmark$$</p>
                <p><strong>א.2.</strong> לפי הנתון בפתרון הרשמי, מקבלים מהשוואת $B\in U$ ו-$B^2\in U$ ש-$A(B^2 - B) = BA$ (דמיון לאחר הכפלה ב-$A^{-1}$: $B^2 - B = A^{-1}BA$), ולפי טענה 10.7.5 (דמיון משמר עקבה): $\operatorname{tr}(B^2 - B) = \operatorname{tr}(B) \implies \operatorname{tr}(B^2) = \mathbf{2\operatorname{tr}(B)}$ (או עם $A(B^2-B)A^{-1}=B$: $\operatorname{tr}(B^2-B)=\operatorname{tr}(B)$). ✓</p>
                <p><strong>ב.</strong> הכרחי: $O\in U \implies AO + OA = C \implies \mathbf{C = O}$.<br>
                מספיק: עבור $C=O$, בודקים 3 תנאי משפט 7.3.2: (1) $O\in U$, (2) $A(X+Y)+(X+Y)A = (AX+XA)+(AY+YA) = O$, (3) $A(\lambda X)+(\lambda X)A = \lambda(AX+XA) = O$. ✓</p>
              `
            },
            {
              id: 'exam81-q3',
              level: 4,
              source: '2025א מועד 81 · שאלה 3 (25 נק׳)',
              question: String.raw`יהי $U = \{a+(a+b)x+(b+c)x^2+(a-b+c)x^3 \mid a,b,c\in\mathbb{R}\} \subseteq \mathbb{R}_4[x]$.<br>
              א. (9 נק׳) מצאו בסיס וממד ל-$U$.<br>
              ב. (6 נק׳) נגדיר $T:U\to\mathbb{R}^3$ ע״י $T(a+(a+b)x+(b+c)x^2+(a-b+c)x^3) = (a+b+c, a+b, a+c)$. הוכיחו ש-$T$ איזומורפיזם.<br>
              ג. (10 נק׳) מצאו נוסחה מפורשת ל-$T^{-1}((a,b,c))$.`,
              hints: [
                String.raw`<strong>סעיפים א׳–ב׳:</strong> הוציאו את המקדמים $a,b,c$ כווקטורי בסיס של $U$ ($\dim U = 3$), ואז בדקו $\ker T = \{0\}$ ומסקנה 9.6.2.`,
                String.raw`<strong>סעיף ג׳:</strong> השוו $(a+b+c, a+b, a+c) = (\alpha,\beta,\gamma)$, חלצו את $a,b,c$ במונחי $\alpha,\beta,\gamma$ והציבו חזרה בפולינום (מופיע גם בפרק 9 שאלה 5).`
              ],
              solution: String.raw`
                <p><strong>א.</strong> בסיס: $B = \{1+x+x^3,\; x+x^2-x^3,\; x^2+x^3\}$ (מדורג ובת״ל בקואורדינטות), $\dim U = \mathbf{3}$.</p>
                <p><strong>ב.</strong> $\ker T$: $a+b+c=a+b=a+c=0 \implies a=b=c=0 \implies \ker T = \{0\}$. כיוון ש-$\dim U = \dim\mathbb{R}^3 = 3$, ממסקנה 9.6.2 $T$ איזומורפיזם! ✓</p>
                <p><strong>ג.</strong> $T^{-1}((a,b,c)) = \mathbf{(-a+b+c) + bx + (2a-b-c)x^2 + (-a+2c)x^3}$. ✓</p>
              `
            },
            {
              id: 'exam81-q4',
              level: 4,
              source: '2025א מועד 81 · שאלה 4 (25 נק׳)',
              question: String.raw`א. (13 נק׳) יהי $V$ מרחב מעל $\mathbb{R}$, ו-$\{v_1,\dots,v_k\}$ פורשת את $V$. נתון של-$(1)\; x_1v_1+\dots+x_kv_k = u$ יש אינסוף פתרונות, ול-$(2)\; x_1v_1+\dots+x_{k-1}v_{k-1} = w$ אין פתרון. הוכיחו ש-$\{v_1,\dots,v_{k-1}\}$ ת״ל.<br>
              ב. (12 נק׳) יהיו $B,C,D$ בסיסים סדורים של $V$, ו-$M$ מטריצת המעבר מ-$C$ ל-$D$. הוכיחו (1) $[T]_D^B M = [T]_C^B$. (2) אם $|[T]_D^C|=1, |[T]_C^B|=3, |[T]_D^B|=6$, חשבו $\det(T)$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> חסרו שני פתרונות שונים של (1) לקבלת צ״ל לא טריוויאלי $\sum \lambda_i v_i = 0$. הניחו בשלילה $\lambda_k \neq 0$ וצרו סתירה למערכת (2)!`,
                String.raw`<strong>סעיף ב׳:</strong> כתבו $M = [\operatorname{Id}]_C^D$ והפעילו את חוק הדומינו $[T]_D^B M = [T]_C^B$. ב-2 קחו דטרמיננטה משני האגפים.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> מחיסור 2 פתרונות שונים של (1) נקבל $\sum_{i=1}^k \lambda_i v_i = 0$ לא טריוויאלי. אילו $\lambda_k \neq 0$, ניתן היה לבטא את $v_k$ ע״י $v_1,\dots,v_{k-1}$, כך ש-$\{v_1,\dots,v_{k-1}\}$ הייתה פורשת את $V$ — בסתירה לכך של-(2) אין פתרון! לכן $\lambda_k = 0$, וקיבלנו צ״ל לא טריוויאלי של $v_1,\dots,v_{k-1}$ השווה ל-$0$ $\implies$ ת״ל. ✓</p>
                <p><strong>ב.1.</strong> $M = [\operatorname{Id}]_C^D \implies [T]_D^B M = [T]_D^B[\operatorname{Id}]_C^D = [T]_C^B$. ✓<br>
                <strong>ב.2.</strong> $6|M| = 3 \implies |M| = \frac{1}{2}$. מ-$[T]_D^D M = [T]_C^D$ נקבל $\det(T)\cdot\frac{1}{2} = 1 \implies \mathbf{\det(T) = 2}$. ✓</p>
              `
            },
            {
              id: 'exam81-q5',
              level: 4,
              source: '2025א מועד 81 · שאלה 5 (סילבוס מלא · 25 נק׳)',
              question: String.raw`א. (10 נק׳) יהיו $U,V$ תת-מרחבים של $\mathbb{R}^n$ עם $U^\perp \cap V^\perp \neq \{0\}$. הוכיחו ש-$U + V \neq \mathbb{R}^n$.<br>
              ב. (15 נק׳) מצאו את כל ערכי $a\in\mathbb{R}$ שעבורם $A = \begin{pmatrix}a&4&-4\\4&4&2\\4&2&4\end{pmatrix}$ <strong>לא לכסינה</strong> מעל $\mathbb{R}$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> קחו $0\neq w\in U^\perp\cap V^\perp$, הניחו בשלילה $w\in U+V$, כתבו $w=u+v$ וחשבו $w\cdot w = w\cdot u + w\cdot v$.`,
                String.raw`<strong>סעיף ב׳:</strong> חשבו $P_A(t) = \det(tI-A)$ (פעולת עמודות מפשטת!) לקבלת $(t-a)(t-2)(t-6)$, ואז בדקו רק $a=2$ ו-$a=6$.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> קיים $0\neq w\in U^\perp\cap V^\perp$. אילו $U+V = \mathbb{R}^n$, אז $w=u+v$ ($u\in U, v\in V$), ואז $w\cdot w = w\cdot u + w\cdot v = 0 \implies w=0$, סתירה! ✓</p>
                <p><strong>ב.</strong> $P_A(t) = (t-a)(t-2)(t-6)$. עבור $a\neq 2,6$ יש 3 ע״ע שונים $\implies$ לכסינה.<br>
                עבור $a=6$: $\rho(6I-A)=2 \implies \dim V_6 = 1 < 2 \implies$ לא לכסינה.<br>
                עבור $a=2$: $\rho(2I-A)=2 \implies \dim V_2 = 1 < 2 \implies$ לא לכסינה.<br>
                תשובה: <strong>$a = 2$ או $a = 6$</strong>. ✓</p>
              `
            }
          ]
        }
      ]
    },

    // ================= SLIDE 3: 2025a MOED 84 =================
    {
      tag: 'בחינה מלאה 2 · 2025א מועד א2 / 84',
      title: 'בחינה מלאה: 2025א מועד 84 (סילבוס מלא)',
      subtitle: 'ענו על 4 שאלות מתוך 5 בלבד · משקל כל שאלה: 25 נקודות.',
      blocks: [
        {
          type: 'widget',
          name: 'exam-timer',
          minutes: 180
        },
        {
          type: 'exercises',
          items: [
            {
              id: 'exam84-q1',
              level: 4,
              source: '2025א מועד 84 · שאלה 1 (25 נק׳)',
              question: String.raw`א. (15 נק׳) ב-$\mathbb{R}_4[x]$, יהיו $U = \operatorname{Sp}\{1-x,\; x-x^2,\; x^2-x^3\}$ ו-$W = \{p\in\mathbb{R}_4[x] \mid p(2)-p(1)=p(2)+p(1)=0\}$.<br>
              &nbsp;&nbsp;1. מצאו בסיס וממד ל-$W$. &nbsp;&nbsp; 2. האם $U\cup W$ תת-מרחב לינארי?<br>
              ב. (10 נק׳) תהיינה $A,B\in M_n(\mathbb{R})$ המקיימות $A^2 + AB = I$. הוכיחו: $\rho(A^2 - B^2) = \rho(A - B)$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> בדקו באיזה נקודות כל הפולינומים היוצרים מתאפסים (למשל $x=1$ ו-$x=2$!), כדי להראות הכלה בתת-מרחב שמתאפס שם.`,
                String.raw`<strong>סעיף ב׳:</strong> מהנתון כתבו $A(A+B) = I$; ממסקנה 4.5.2 גם $(A+B)A = I$! פתחו סוגריים והשוו לקבלת $AB = BA$.`
              ],
              solution: String.raw`
                <p><strong>א.1.</strong> התנאי שקול ל-$p(1)=p(2)=0$. נציב ונחלץ $a=2c+6d,\; b=-3c-7d$. לכן בסיס ל-$W$: $\{2-3x+x^2,\; 6-7x+x^3\}$, $\dim W = \mathbf{2}$.</p>
                <p><strong>א.2. כן!</strong> נשים לב: $2-3x+x^2 = 2(1-x) - (x-x^2) \in U$, וגם $6-7x+x^3 = 6(1-x) - (x-x^2) - (x^2-x^3) \in U$! לכן $W \subseteq U$, ומכאן $U\cup W = U$ שהוא תת-מרחב לינארי! ✓</p>
                <p><strong>ב.</strong> מ-$A(A+B)=I$ (מסקנה 4.5.2) נובע ש-$A+B$ הפיכה ו-$(A+B)A = I = A(A+B) \implies BA = AB$. לכן $A^2 - B^2 = (A+B)(A-B)$. מאחר ש-$A+B$ הפיכה, כפל בה משמר דרגה: <strong>$\rho(A^2-B^2) = \rho(A-B)$</strong>! ✓</p>
              `
            },
            {
              id: 'exam84-q2',
              level: 4,
              source: '2025א מועד 84 · שאלה 2 (25 נק׳)',
              question: String.raw`ב-$\mathbb{C}^3$: $A = \{u_1=(1,i,1),\; u_2=(i,1,a),\; u_3=(1+ai,0,1)\}$, $a\in\mathbb{C}$.<br>
              א. (13 נק׳) מצאו את כל $a$ עבורם $A$ ת״ל, ורשמו את $u_3$ כצ״ל של $u_1, u_2$.<br>
              ב. (12 נק׳) בדקו עבור $a=1,\; a=0,\; a=-1$ האם קיימת $T:\mathbb{C}^3\to M_2(\mathbb{C})$ לינארית עם $T(u_1)=T(u_2)=T(u_3)=\begin{pmatrix}1&i\\2&1\end{pmatrix}$.`,
              hints: [
                String.raw`<strong>פתיחה:</strong> שימו את שלושת הווקטורים כעמודות במטריצה מסדר $3\times 3$ וחשבו את הדטרמיננטה — מתקבל $1 - a^2$.`,
                String.raw`<strong>ניתוח מקרים:</strong> כש-$a=0$ הקבוצה בת״ל (בסיס $\implies$ קיימת $T$ יחידה). כש-$a=\pm 1$, מצאו את הצ״ל $u_3 = \alpha u_1 + \beta u_2$ ובדקו אם $\alpha + \beta = 1$!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $|[u_1,u_2,u_3]| = 1 - a^2 = 0 \iff \mathbf{a = 1}$ או $\mathbf{a = -1}$.<br>
                • $a=1$: $u_3 = \frac{1}{1-i}u_1 - \frac{i}{1-i}u_2$.<br>
                • $a=-1$: $u_3 = \frac{1}{1+i}u_1 - \frac{i}{1+i}u_2$.</p>
                <p><strong>ב.</strong> • $a=1$: סכום המקדמים $\frac{1-i}{1-i}=1 \implies$ <strong>קיימת</strong>!<br>
                • $a=0$: $A$ בסיס $\implies$ <strong>קיימת ויחידה</strong> (משפט 9.4.2)!<br>
                • $a=-1$: סכום המקדמים $\frac{1-i}{1+i}=-i\neq 1 \implies$ <strong>לא קיימת</strong>! ✓</p>
              `
            },
            {
              id: 'exam84-q3',
              level: 4,
              source: '2025א מועד 84 · שאלה 3 (25 נק׳)',
              question: String.raw`יהיו $V,W\subseteq M_2(\mathbb{R})$ עם בסיסים $B=(b_1=\begin{pmatrix}1&1\\0&0\end{pmatrix}, b_2=\begin{pmatrix}1&0\\1&0\end{pmatrix}, b_3=\begin{pmatrix}0&1\\0&1\end{pmatrix})$ ו-$C=(c_1=\begin{pmatrix}1&2\\1&0\end{pmatrix}, c_2=\begin{pmatrix}0&1\\1&0\end{pmatrix}, c_3)$.<br>
              נתון $[T]_B^C = \begin{pmatrix}1&a-1&1\\1&a&3\\2&3&2a\end{pmatrix}$ וגם $c_3\in\ker T$ (בפרט $\ker T\neq\{0\}$).<br>
              א. (13 נק׳) מצאו את $a$ ואת $\ker T$.<br>
              ב. (12 נק׳) בהנחה ש-$V=W$ (ו-$c_3$ הוא הווקטור מ-$\ker T$), מצאו בסיס וממד ל-$V\cap W$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> $\ker T \neq \{0\} \iff |[T]_B^C| = 0$. חשבו את הדטרמיננטה: $6a - 12 = 0 \implies a = 2$.`,
                String.raw`<strong>סעיף ב׳:</strong> בדקו אילו צ״ל של וקטורי $C$ נופלים בתוך $V$: שימו לב ש-$c_3 = \begin{pmatrix}-1&2\\-2&1\end{pmatrix}\in V\cap W$ וגם $c_1-c_2 = b_1 \in V\cap W$!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $|[T]_B^C| = 6a - 12 = 0 \implies \mathbf{a = 2}$. פתרון $[T]_B^C x = 0$ נותן $x = t(1,-2,1)^t$, ולכן $\ker T = \operatorname{Sp}\left\{\begin{pmatrix}-1&2\\-2&1\end{pmatrix}\right\}$.</p>
                <p><strong>ב.</strong> גם $c_3 = \begin{pmatrix}-1&2\\-2&1\end{pmatrix} \in V\cap W$ וגם $c_1 - c_2 = \begin{pmatrix}1&1\\0&0\end{pmatrix} = b_1 \in V\cap W$. הם בת״ל ולכן $\dim(V\cap W) \ge 2$. כיוון ש-$c_1\notin V$, $V\neq W \implies \dim(V\cap W) < 3$. לכן $\dim(V\cap W) = \mathbf{2}$ והבסיס הוא $\left\{\begin{pmatrix}1&1\\0&0\end{pmatrix},\; \begin{pmatrix}-1&2\\-2&1\end{pmatrix}\right\}$! ✓</p>
              `
            },
            {
              id: 'exam84-q4',
              level: 4,
              source: '2025א מועד 84 · שאלה 4 (25 נק׳)',
              question: String.raw`א. (12 נק׳) יהי $V$ מרחב מעל $\mathbb{C}$ ווקטורים $v_1,\dots,v_k,u,w\in V$. נתון של-$(1)\; x_1v_1+\dots+x_kv_k = u$ אינסוף פתרונות, ול-$(2)\; x_1v_1+\dots+x_{k-1}v_{k-1} = w$ פתרון יחיד. קבעו כמה פתרונות יש ל-$(3)\; x_1v_1+\dots+x_{k-1}v_{k-1} = u$.<br>
              ב. (13 נק׳) נתונות $A_{m\times n},\; C_{n\times n},\; B_{n\times m}$ כך ש-$ACB$ הפיכה. הוכיחו או הפריכו:<br>
              &nbsp;&nbsp;1. אם $C$ הפיכה אז $AB$ הפיכה.<br>
              &nbsp;&nbsp;2. אם $C$ לא הפיכה אז $m < n$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> מ-(1) הסיקו שכל הקבוצה $\{v_1,\dots,v_k\}$ ת״ל; מ-(2) הסיקו ש-$\{v_1,\dots,v_{k-1}\}$ בת״ל $\implies$ $v_k$ צ״ל יחיד של השאר!`,
                String.raw`<strong>סעיף ב׳:</strong> ב-1 חפשו דוגמה נגדית פשוטה ב-$m=1, n=2$. ב-2 השתמשו באי-שוויון הדרגות: $m = \rho(ACB) \le \rho(C) < n$!`
              ],
              solution: String.raw`
                <p><strong>א. פתרון יחיד!</strong> מ-(2) הקבוצה $K=\{v_1,\dots,v_{k-1}\}$ בת״ל. מ-(1) הקבוצה $K\cup\{v_k\}$ ת״ל. לכן $v_k$ צ״ל של $K$! נציב זאת בפתרון של (1) ונקבל פתרון ל-(3). בגלל ש-$K$ בת״ל, הפתרון הוא <strong>יחיד</strong>! ✓</p>
                <p><strong>ב.1. לא נכון!</strong> דוגמה נגדית ($m=1, n=2$): $A=(1\;\;0),\; C=\begin{pmatrix}0&1\\1&0\end{pmatrix},\; B=\binom{0}{1}$. אז $ACB=(1)$ הפיכה ו-$C$ הפיכה, אבל $AB=(0)$ אינה הפיכה! ✓</p>
                <p><strong>ב.2. נכון!</strong> $ACB$ הפיכה מסדר $m\times m$, לכן $m = \rho(ACB) \le \rho(C)$. מאחר ש-$C$ ($n\times n$) אינה הפיכה, $\rho(C) < n$. לכן <strong>$m < n$</strong>! ✓</p>
              `
            },
            {
              id: 'exam84-q5',
              level: 4,
              source: '2025א מועד 84 · שאלה 5 (סילבוס מלא · 25 נק׳)',
              question: String.raw`א. (15 נק׳) מצאו את כל $a\in\mathbb{C}$ עבורם $A = \begin{pmatrix}a&-a&a-1\\0&a^2&-a\\a&0&a\end{pmatrix}$ ו-$B = \begin{pmatrix}a^2&-2a&a\\-a&0&a\\-a&-2a&2a\end{pmatrix}$ דומות.<br>
              ב. (10 נק׳) תהי $T:\mathbb{R}^n\to\mathbb{R}^n$ לינארית. הוכיחו שאם $\ker T = (\operatorname{Im} T)^\perp$ אז $\ker T = \ker(T^2)$.`,
              hints: [
                String.raw`<strong>סעיף א׳ (דמיון עם פרמטר):</strong> התחילו משמורת הדטרמיננטה $|A| = |B|$ כדי למצוא מועמדים בודדים ל-$a$, ואז השוו עקבה/פולינום אופייני ולכסינות.`,
                String.raw`<strong>סעיף ב׳ (מכפלה סקלרית):</strong> ממשפט 12.3.2 מקבלים $\operatorname{Im} T \cap \ker T = \{0\}$ — קחו $v\in\ker(T^2)$ והביטו על $T(v)$! (פירוט מלא גם בפרק 11 ש׳ 9 ובפרק 12 ש׳ 8.)`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $|A| = 2a^3$, $|B| = 2a^4 \implies a=0$ או $a=1$.<br>
                • $a=0$: $B=O \neq A \implies$ לא דומות.<br>
                • $a=1$: לשתיהן פולינום אופייני $(t-2)(t^2-t+1)$ עם 3 שורשים שונים ב-$\mathbb{C} \implies$ שתיהן דומות לאותה אלכסונית $\implies$ דומות! תשובה: <strong>$a = 1$</strong>. ✓</p>
                <p><strong>ב.</strong> ממשפט 12.3.2: $\operatorname{Im} T \oplus \ker T = \mathbb{R}^n \implies \operatorname{Im} T \cap \ker T = \{0\}$. אם $v\in\ker(T^2)$, אז $T(v)\in\operatorname{Im} T \cap \ker T = \{0\} \implies v\in\ker T$. ביחד עם $\ker T \subseteq \ker(T^2)$ מקבלים <strong>$\ker T = \ker(T^2)$</strong>. ✓</p>
              `
            }
          ]
        }
      ]
    },

    // ================= SLIDE 4: 2024b MOED 81 =================
    {
      tag: 'בחינה מלאה 3 · 2024ב מועד א1 / 81',
      title: 'בחינה מלאה: 2024ב מועד 81',
      subtitle: 'ענו על 4 שאלות מתוך 5 בלבד · משקל כל שאלה: 25 נקודות.',
      blocks: [
        {
          type: 'widget',
          name: 'exam-timer',
          minutes: 180
        },
        {
          type: 'exercises',
          items: [
            {
              id: 'exam24b81-q1',
              level: 4,
              source: '2024ב מועד 81 · שאלה 1 (25 נק׳)',
              question: String.raw`א. (13 נק׳) יהיו $U,V,W$ תת-מרחבים של אותו מרחב. נתון $U+V+W = U\oplus V$. הוכיחו או הפריכו: אם $U+V+W$ אינו סכום ישר, אז $U\cap W\neq\{0\}$ או $V\cap W\neq\{0\}$.<br>
              ב. (12 נק׳) נתונות $A_{m\times n},\; C_{n\times n},\; B_{n\times m}$ כך ש-$ACB$ הפיכה ו-$n \le m$. הוכיחו ש-$C$ הפיכה.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> הטענה שקרית! בנו דוגמה נגדית במישור $\mathbb{R}^2$ עם 3 ישרים שונים דרך הראשית.`,
                String.raw`<strong>סעיף ב׳:</strong> השתמשו בשרשרת אי-שוויוני הדרגה: $m = \rho(I_m) = \rho(ACB) \le \min(\rho(A),\rho(C),\rho(B)) \le \min(m,n) \le n$!`
              ],
              solution: String.raw`
                <p><strong>א. לא נכון!</strong> ב-$\mathbb{R}^2$, נבחר $U=\operatorname{Sp}\{(1,0)\},\; V=\operatorname{Sp}\{(0,1)\},\; W=\operatorname{Sp}\{(1,1)\}$. אז $U\oplus V = \mathbb{R}^2 = U+V+W$, הסכום אינו ישר כי $(1,0)+(0,1)-(1,1)=0$, אבל $U\cap W = V\cap W = \{(0,0)\}$! ✓</p>
                <p><strong>ב.</strong> $ACB$ הפיכה מסדר $m\times m$, לכן $m = \rho(ACB) \le \min(\rho(A),\rho(C),\rho(B)) \le \rho(C) \le n$. יחד עם הנתון $n \le m$ מקבלים $m = n$ וגם $\rho(C) = n$, ולכן $C$ ($n\times n$) הפיכה! ✓</p>
              `
            },
            {
              id: 'exam24b81-q2',
              level: 4,
              source: '2024ב מועד 81 · שאלה 2 (25 נק׳)',
              question: String.raw`יהי $V$ מרחב מממד $3$, ו-$T:V\to V$ לינארית כך ש-$V = \ker T + \operatorname{Im} T$.<br>
              א. (5 נק׳) הוכיחו: $V = \ker T \oplus \operatorname{Im} T$.<br>
              ב. (10 נק׳) הוכיחו: $\operatorname{Im} T = \operatorname{Im}(T^2)$.<br>
              ג. (10 נק׳) נתון בנוסף $T^2 = T$, ו-$[T^2]_B = \begin{pmatrix}0&0&a^2\\2a^2-4a&2a-a^2&2a^2-4a\\0&0&a^2\end{pmatrix}$. מצאו את כל הערכים האפשריים של $a\in\mathbb{R}$.`,
              hints: [
                String.raw`<strong>סעיפים א׳–ב׳:</strong> הוכיחו $V = \ker T \oplus \operatorname{Im} T$ דרך משפט 9.6.1 ומסקנה 8.3.7, והסיקו $\operatorname{Im}(T^2) = \operatorname{Im} T$.`,
                String.raw`<strong>סעיף ג׳:</strong> מתכונת ההטלה $T^2 = T$ נובע שגם המטריצה המייצגת מקיימת $([T^2]_B)^2 = [T^2]_B$ — חשבו את האיבר $(1,3)$ במכפלה!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> ממשפט 9.6.1: $\dim\ker T + \dim\operatorname{Im} T = \dim V$, ויחד עם $V=\ker T+\operatorname{Im} T$ ומסקנה 8.3.7 $\implies V = \ker T\oplus\operatorname{Im} T$. ✓</p>
                <p><strong>ב.</strong> $\operatorname{Im}(T^2)\subseteq\operatorname{Im} T$ ברור. לכיוון השני: $T(u) \in \operatorname{Im} T$; נפרק $u = k + T(w)$ ($k\in\ker T$), ואז $T(u) = T(k)+T^2(w) = T^2(w)\in\operatorname{Im}(T^2)$. ✓</p>
                <p><strong>ג.</strong> נסמן $A = [T^2]_B = [T]_B$. מ-$A^2 = A$, נבדוק איבר $(1,3)$: $a^4 = a^2 \implies a\in\{0, 1, -1\}$.<br>
                • $a=0$: $A=O$, מתקיים $O^2=O$. ✓<br>
                • $a=1$: $A = \begin{pmatrix}0&0&1\\-2&1&-2\\0&0&1\end{pmatrix}$, בחישוב ישיר $A^2 = A$. ✓<br>
                • $a=-1$: $A = \begin{pmatrix}0&0&1\\6&-3&6\\0&0&1\end{pmatrix}$, $A^2 \neq A$ (נפסל!).<br>
                תשובה: <strong>$a = 0$ או $a = 1$</strong>. ✓</p>
              `
            },
            {
              id: 'exam24b81-q3',
              level: 4,
              source: '2024ב מועד 81 · שאלה 3 (25 נק׳)',
              question: String.raw`א. (10 נק׳) נתונה $A\in M_n(\mathbb{C})$ שאינה הפיכה. הוכיחו שלכל $v\in\mathbb{C}^n$, הסדרה $(Av, A^2v, \dots, A^n v)$ תלויה לינארית.<br>
              ב. (15 נק׳) נתונות $u_1=\begin{pmatrix}1&1\\1&1\end{pmatrix}, u_2=\begin{pmatrix}1&0\\-1&0\end{pmatrix}, u_3=\begin{pmatrix}0&1\\0&-1\end{pmatrix}$ ו-$U=\operatorname{Sp}\{u_1,u_2,u_3\}$.<br>
              &nbsp;&nbsp;1. הוכיחו ש-$B=(u_1,u_2,u_3)$ בסיס של $U$.<br>
              &nbsp;&nbsp;2. יהי $C=(v_1,v_2,v_3)$ בסיס של $U$ כך ש-$M=\begin{pmatrix}1&0&1\\0&1&1\\0&1&0\end{pmatrix}$ היא מטריצת המעבר מ-$B$ ל-$C$. מצאו את $C$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> שימו לב שכל וקטור $A^k v$ נמצא במרחב העמודות של $A$, ואם $\rho(A) < n$ אז הוא לא יכול לפרוש את כל $\mathbb{R}^n$!`,
                String.raw`<strong>סעיף ב׳:</strong> קראו ישירות מעמודות מטריצת המעבר $M$ את הביטויים של $u_1,u_2,u_3$ לפי $v_1,v_2,v_3$ (או חשבו $M^{-1}$).`
              ],
              solution: String.raw`
                <p><strong>א.</strong> לכל $k\ge 1$, $A^k v = A(A^{k-1}v)$ נמצא במרחב העמודות $W_C(A)$ (למה 3.4.3). מאחר ש-$A$ לא הפיכה, $\dim W_C(A) = \rho(A) < n$. בסדרה יש $n$ וקטורים בתוך מרחב שממדו $< n$, ולפי משפט 8.3.2 הסדרה תלויה לינארית! ✓</p>
                <p><strong>ב.1.</strong> עוברים לקואורדינטות לפי $E=(E_{11},E_{12},E_{21},E_{22})$ ומדרגים את 3 השורות — מקבלים 3 שורות שונות מאפס $\implies$ בת״ל ופורשות, לכן בסיס של $U$! ✓</p>
                <p><strong>ב.2.</strong> $v_1 = u_1 = \begin{pmatrix}1&1\\1&1\end{pmatrix}$, $v_2 = u_3 - u_1 = \begin{pmatrix}-1&0\\-1&-2\end{pmatrix}$, $v_3 = u_2 - v_2 = \begin{pmatrix}2&0\\0&2\end{pmatrix}$. ✓</p>
              `
            },
            {
              id: 'exam24b81-q4',
              level: 4,
              source: '2024ב מועד 81 · שאלה 4 (25 נק׳)',
              question: String.raw`יהי $U = \{a+(a+b)x+(b+c)x^2+(a-b+c)x^3 \mid a,b,c\in\mathbb{R}\}\subseteq\mathbb{R}_4[x]$, ותהי $T:\mathbb{R}_4[x]\to\mathbb{R}_4[x]$ המוגדרת ע״י:
              $$T(a+bx+cx^2+dx^3) = a+(a+b)x+(b+c+d)x^2+(a-b+c+d)x^3$$
              א. (10 נק׳) מצאו בסיס וממד ל-$U$. &nbsp;&nbsp; ב. (5 נק׳) האם $T$ איזומורפיזם? &nbsp;&nbsp; ג. (10 נק׳) האם $\ker T \oplus U = \mathbb{R}_4[x]$?`,
              hints: [
                String.raw`<strong>סעיפים א׳–ב׳:</strong> פתחו את ההגדרה של $T$ ושימו לב שהמשתנים $c$ ו-$d$ מופיעים רק דרך הסכום $c + d$, לכן $\operatorname{Im} T = U$.`,
                String.raw`<strong>סעיף ג׳:</strong> מצאו $\ker T = \operatorname{Sp}\{x^2 - x^3\}$ והשתמשו בקואורדינטות כדי לבדוק אם 4 הווקטורים בת״ל!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $B = \{1+x+x^3,\; x+x^2-x^3,\; x^2+x^3\}$, $\dim U = \mathbf{3}$.</p>
                <p><strong>ב. לא!</strong> הוצאת פרמטרים ב-$T$ מראה ש-$\operatorname{Im} T = U$, כך ש-$\dim\operatorname{Im} T = 3 < 4$ — $T$ לא על ואינה איזומורפיזם.</p>
                <p><strong>ג. כן!</strong> $\ker T$: $a=0,\; b=0,\; d=-c \implies \ker T = \operatorname{Sp}\{x^2 - x^3\}$ ($\dim\ker T = 1$). בדירוג קואורדינטות של $\{u_1,u_2,u_3,x^2-x^3\}$ מקבלים דרגה $4$ (לכן סכומם הוא $\mathbb{R}_4[x]$). כיוון ש-$1+3=4$, ממסקנה 8.3.7: <strong>$\ker T \oplus U = \mathbb{R}_4[x]$</strong>! ✓</p>
              `
            },
            {
              id: 'exam24b81-q5',
              level: 4,
              source: '2024ב מועד 81 · שאלה 5 (25 נק׳)',
              question: String.raw`א. (10 נק׳) תהי $A\in M_5(\mathbb{R})$. נתון שהווקטורים $(-1,2,2,0,-1)^t$ ו-$(-2,4,-6,0,2)^t$ הם פתרונות של $Ax=0$. הוכיחו שבמטריצה $A$ יש עמודת אפסים.<br>
              ב. (15 נק׳) נתונה $A_k = \begin{pmatrix}k&1&1\\1&k^2&1\\1&k&k\end{pmatrix}$. (1) מצאו את כל $k\in\mathbb{R}$ עבורם $P(A_k)\neq\{0\}$. (2) מצאו את חיתוך מרחבי הפתרונות שמצאתם.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> היעזרו בשני הפתרונות הנתונים: חסרו כפול $2$ של הפתרון הראשון מהפתרון השני כדי לקבל פתרון להומוגנית או לחלץ קשר בין העמודות!`,
                String.raw`<strong>סעיף ב׳:</strong> חשבו את הדטרמיננטה $|A_k| = (k-1)^2(k+1)^2$, וזכרו לפצל ולהציב ידנית את הערכים שמאפסים אותה ($k=\pm 1$).`
              ],
              solution: String.raw`
                <p><strong>א.</strong> מכל משוואה במערכת $a_1x_1+a_2x_2+a_3x_3+a_4x_4+a_5x_5 = 0$, הצבת שני הפתרונות נותנת:</p>
                $$-a_1 + 2a_2 + 2a_3 - a_5 = 0, \qquad -2a_1 + 4a_2 - 6a_3 + 2a_5 = 0$$
                <p>נכפיל את המשוואה הראשונה ב-$2$ ונחסר מהשנייה: $-10a_3 = 0 \implies \mathbf{a_3 = 0}$ לכל שורה! כלומר <strong>העמודה השלישית</strong> של $A$ היא עמודת אפסים! ✓</p>
                <p><strong>ב.1.</strong> $|A_k| = (k+1)^2(k-1)^2 = 0 \iff \mathbf{k = 1}$ או $\mathbf{k = -1}$.<br>
                <strong>ב.2.</strong> $P(A_1) = \operatorname{Sp}\{(-1,1,0),\; (-1,0,1)\}$, ו-$P(A_{-1}) = \operatorname{Sp}\{(0,-1,1)\}$. נשים לב ש-$(0,-1,1) = (-1,0,1) - (-1,1,0) \in P(A_1)$, לכן <strong>$P(A_1) \cap P(A_{-1}) = \operatorname{Sp}\{(0,-1,1)\}$</strong>! ✓</p>
              `
            }
          ]
        }
      ]
    },

    // ================= SLIDE 5: 2024c MOED 83 =================
    {
      tag: 'בחינה מלאה 4 · 2024ג מועד א / 83',
      title: 'בחינה מלאה: 2024ג מועד 83',
      subtitle: 'ענו על 4 שאלות מתוך 5 בלבד · משקל כל שאלה: 25 נקודות.',
      blocks: [
        {
          type: 'widget',
          name: 'exam-timer',
          minutes: 180
        },
        {
          type: 'exercises',
          items: [
            {
              id: 'exam24c83-q1',
              level: 4,
              source: '2024ג מועד 83 · שאלה 1 (25 נק׳)',
              question: String.raw`א. (12 נק׳) ב-$\mathbb{R}_3[x]$, הוכיחו ש-$\operatorname{Sp}\{a_1+b_1x+c_1x^2, a_2+b_2x+c_2x^2, a_3+b_3x+c_3x^2\} = \mathbb{R}_3[x]$ אם ורק אם $\operatorname{Sp}\{a_1+a_2x+a_3x^2, b_1+b_2x+b_3x^2, c_1+c_2x+c_3x^2\} = \mathbb{R}_3[x]$.<br>
              ב. (13 נק׳) תהי $O\neq A\in M_3(\mathbb{R})$ כך ש-$W_A^R \cap W_A^C = \{0\}$. הוכיחו ש-$\rho(A) = 1$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> בנו מטריצה $M$ שעמודותיה הן הקואורדינטות של הקבוצה הראשונה — שימו לב שהמשוחלפת $M^t$ מייצגת בדיוק את הקבוצה השנייה ($\rho(M)=\rho(M^t)$)!`,
                String.raw`<strong>סעיף ב׳:</strong> שני המרחבים $W_R, W_C$ מוכלים ב-$\mathbb{R}^3$. הפעילו משפט הממדים 8.3.6 כדי לקבל $2\rho(A) \le 3$!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> נסמן $M = \begin{pmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{pmatrix}$. הקבוצה הראשונה פורשת $\iff \rho(M) = 3 \iff \rho(M^t) = 3 \iff$ הקבוצה השנייה פורשת (משפט 8.5.2 ו-3.10.6)! ✓</p>
                <p><strong>ב.</strong> ממשפט הממדים 8.3.6: $\dim(W_A^R + W_A^C) = \dim W_A^R + \dim W_A^C - 0 = 2\rho(A) \le 3 \implies \rho(A) \le 1.5$. מאחר ש-$A\neq O$, $\rho(A) \ge 1$, ולכן <strong>$\rho(A) = 1$</strong>! ✓</p>
              `
            },
            {
              id: 'exam24c83-q2',
              level: 4,
              source: '2024ג מועד 83 · שאלה 2 (25 נק׳)',
              question: String.raw`א. (12 נק׳) תהי $B\in M_n(\mathbb{R})$, ו-$U = \{X\in M_n(\mathbb{R}) \mid XB = X\}$. (1) הוכיחו ש-$U$ תת-מרחב. (2) הוכיחו שאם $B$ לא הפיכה אז כל $X\in U$ לא הפיכה.<br>
              ב. (13 נק׳) תהי $T:\mathbb{R}^3\to\mathbb{R}^3$ ($T\neq 0$) עם $\dim\operatorname{Im} T < \dim\ker T$. הוכיחו שמתקיים $T^2 = 0$ או $\operatorname{Im} T \oplus \ker T = \mathbb{R}^3$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> ב-2 קחו דטרמיננטה משני אגפי $XB = X$ כדי לקבוע האם $X$ או $B-I$ הפיכות!`,
                String.raw`<strong>סעיף ב׳:</strong> ממשפט 9.6.1 סכום הממדים הוא $3$; בשילוב אי-השוויון הנתון נקבע מיד ש-$\dim\operatorname{Im} T = 1$ ו-$\dim\ker T = 2$.`
              ],
              solution: String.raw`
                <p><strong>א.1.</strong> $OB=O\implies O\in U$. ואם $X,Y\in U$: $(\alpha X+\beta Y)B = \alpha XB + \beta YB = \alpha X+\beta Y \in U$ (משפט 7.3.2׳). ✓<br>
                <strong>א.2.</strong> $XB = X \implies |X|\cdot |B| = |X|$. מאחר ש-$|B|=0$, מקבלים $|X|=0 \implies X$ לא הפיכה! ✓</p>
                <p><strong>ב.</strong> מ-$9.6.1$ ו-$T\neq 0$ נקבל $\dim\operatorname{Im} T = 1,\; \dim\ker T = 2$.<br>
                • אם $\operatorname{Im} T \cap \ker T = \{0\}$: מסקנה 8.3.7 נותנת $\operatorname{Im} T \oplus \ker T = \mathbb{R}^3$.<br>
                • אם $\operatorname{Im} T \cap \ker T \neq \{0\}$: כיוון ש-$\dim\operatorname{Im} T = 1$, מקבלים $\operatorname{Im} T \subseteq \ker T$, כלומר לכל $v$: $T(v)\in\ker T \implies T^2(v)=0 \implies \mathbf{T^2 = 0}$! ✓</p>
              `
            },
            {
              id: 'exam24c83-q3',
              level: 4,
              source: '2024ג מועד 83 · שאלה 3 (25 נק׳)',
              question: String.raw`א. (10 נק׳) פתרו מעל $\mathbb{C}$ את המשוואה $9z\,|z| = -i$.<br>
              ב. (15 נק׳) תהי $A\in M_n(\mathbb{R})$ המקיימת $AA^t = I$.<br>
              &nbsp;&nbsp;1. הוכיחו: $\det(A+I) = \det A \cdot \det(A+I)$.<br>
              &nbsp;&nbsp;2. נתון בנוסף $A(A+I) = 2I$ ו-$n = 3$. חשבו את $\det A$ ואת $\det(A+I)$.`,
              hints: [
                String.raw`<strong>סעיף א׳ (מרוכבים):</strong> קחו ערך מוחלט משני האגפים ($|9z|z|| = |-i| = 1$) כדי לחלץ מיד את $|z| = \frac{1}{3}$, ואז הציבו בחזרה במשוואה!`,
                String.raw`<strong>סעיף ב׳ (מטריצות):</strong> מהנתון כתבו $A(A+I) = 2I$, הסיקו ש-$A+I$ הפיכה ($\det(A+I)\neq 0$) וכך פסלו את $\lambda = -1$ וקבלו $|A|=1$.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> ניקח ערך מוחלט משני האגפים: $9|z|^2 = |-i| = 1 \implies |z| = \frac{1}{3}$.<br>
                נציב $|z| = \frac{1}{3}$ במשוואה המקורית: $3z = -i \implies \mathbf{z = -\frac{1}{3}i}$.<br>
                בדיקה: $9\left(-\frac{i}{3}\right)\left(\frac{1}{3}\right) = -i$. ✓</p>
                <p><strong>ב.1.</strong> $\det(A+I) = \det(A+AA^t) = \det A \cdot \det(I+A^t) = \det A \cdot \det((A+I)^t) = \det A\cdot\det(A+I)$. ✓<br>
                <strong>ב.2.</strong> מ-$A(A+I)=2I$ נובע ש-$A+I$ הפיכה, לכן $|A+I|\neq 0$. מצמצמים בסעיף 1 ומקבלים <strong>$\det A = 1$</strong>. כעת לוקחים $\det$ על $A(A+I)=2I$: $|A|\cdot|A+I| = 2^3 = 8 \implies \mathbf{\det(A+I) = 8}$! ✓</p>
              `
            },
            {
              id: 'exam24c83-q4',
              level: 4,
              source: '2024ג מועד 83 · שאלה 4 (25 נק׳)',
              question: String.raw`א. (15 נק׳) יהיו $v_1,v_2,v_3,v_4\in\mathbb{R}^4$. נסמן $A = (v_1\mid v_2\mid v_3)$ ו-$B = (v_1\mid v_2\mid v_3\mid v_4)$.<br>
              &nbsp;&nbsp;1. האם ייתכן ש-$B$ הפיכה ולמערכת $Ax = v_4$ יש פתרון? נמקו.<br>
              &nbsp;&nbsp;2. הוכיחו או הפריכו: אם ל-$Ax = v_4$ אינסוף פתרונות אז $\rho(B) \le 2$.<br>
              ב. (10 נק׳) תהיינה $S,T:V\to V$ לינאריות ($\dim V < \infty$) כך ש-$\dim\operatorname{Im} T = \dim\operatorname{Im}(ST)$. הוכיחו ש-$\ker S \cap \operatorname{Im} T = \{0\}$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> תרגמו $Ax = v_4$ לשפת צירוף לינארי של עמודות (משפט 2.5.3): המערכת פתירה $\iff v_4$ צ״ל של $v_1,v_2,v_3 \iff$ עמודות $B$ ת״ל!`,
                String.raw`<strong>סעיף ב׳:</strong> השתמשו במשפט 9.6.1 כדי להראות $\dim\ker(ST) = \dim\ker T$, הסיקו $\ker(ST) = \ker T$ (כיוון ש-$\ker T \subseteq \ker(ST)$), ואז סגרו את החיתוך.`
              ],
              solution: String.raw`
                <p><strong>א.1. לא ייתכן!</strong> אם $Ax=v_4$ פתירה, $v_4$ צ״ל של $v_1,v_2,v_3$, ולכן עמודות $B$ ת״ל $\implies B$ אינה הפיכה (סתירה!). ✓<br>
                <strong>א.2. נכון!</strong> למערכת $Ax=v_4$ יש $3$ נעלמים ואינסוף פתרונות $\implies$ יש לפחות משתנה חופשי אחד $\implies$ לכל היותר $2$ איברים פותחים בצורה המדורגת של $[A\mid v_4] = B \implies \rho(B) \le 2$! ✓</p>
                <p><strong>ב.</strong> ממשפט 9.6.1 וההכלה $\ker T \subseteq \ker(ST)$ מקבלים $\dim\ker T = \dim\ker(ST) \implies \ker T = \ker(ST)$. אם $w = T(v) \in \ker S \cap \operatorname{Im} T$, אז $ST(v)=S(w)=0 \implies v\in\ker(ST)=\ker T \implies w=T(v)=0$. ✓</p>
              `
            },
            {
              id: 'exam24c83-q5',
              level: 4,
              source: '2024ג מועד 83 · שאלה 5 (25 נק׳)',
              question: String.raw`תהי $T:\mathbb{R}_3[x]\to\mathbb{R}_3[x]$, $T(a+bx+cx^2) = (a-b+c)+(a+c)x+(2b-c)x^2$.<br>
              א. (10 נק׳) הוכיחו ש-$T$ איזומורפיזם. &nbsp;&nbsp; ב. (8 נק׳) מצאו נוסחה ל-$T^{-1}$.<br>
              ג. (7 נק׳) עבור $C=(1+x,\; 1+x^2,\; x+x^2)$, מצאו בסיס סדור $B$ כך ש-$[T]_B^C = I_3$.`,
              hints: [
                String.raw`<strong>סעיפים א׳–ב׳:</strong> חשבו את עמודות המטריצה המייצגת $[T]_B^C$ ובדקו הפיכות דרך הדטרמיננטה או דירוג.`,
                String.raw`<strong>סעיף ג׳:</strong> כדי ש-$[T]_B^C = I_3$ נדרוש $T(b_i) = c_i$ לכל $i=1,2,3$, כלומר פשוט <strong>$b_i = T^{-1}(c_i)$</strong>!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $[T]_E = \begin{pmatrix}1&-1&1\\1&0&1\\0&2&-1\end{pmatrix}$ עם $\det([T]_E) = -1 \neq 0 \implies T$ איזומורפיזם (משפט 10.5.2)! ✓</p>
                <p><strong>ב.</strong> $[T^{-1}]_E = ([T]_E)^{-1} = \begin{pmatrix}2&-1&1\\-1&1&0\\-2&2&-1\end{pmatrix}$, ולכן:
                $$T^{-1}(a+bx+cx^2) = (2a-b+c) + (-a+b)x + (-2a+2b-c)x^2 \;\checkmark$$</p>
                <p><strong>ג.</strong> $b_1 = T^{-1}(1+x) = 1$, $b_2 = T^{-1}(1+x^2) = 3 - x - 3x^2$, $b_3 = T^{-1}(x+x^2) = x + x^2$.<br>
                בסיס: <strong>$B = (1,\; 3-x-3x^2,\; x+x^2)$</strong>. ✓</p>
              `
            }
          ]
        }
      ]
    },

    // ================= SLIDE 6: 2023b MOED 82 (FULL SYLLABUS!) =================
    {
      tag: 'בחינה מלאה 5 · 2023ב מועד א1 / 82',
      title: 'בחינה מלאה: 2023ב מועד 82 (סילבוס מלא!)',
      subtitle: 'ענו על 4 שאלות מתוך 5 בלבד · כולל גרם-שמידט, ע״ע ולכסון, עקבה ו-ℤ₅[x]!',
      blocks: [
        {
          type: 'widget',
          name: 'exam-timer',
          minutes: 180
        },
        {
          type: 'exercises',
          items: [
            {
              id: 'exam23b82-q1',
              level: 4,
              source: '2023ב מועד 82 · שאלה 1 (25 נק׳)',
              question: String.raw`א. הוכיחו או הפריכו עבור $A,B\in M_2(\mathbb{R})$:<br>
              &nbsp;&nbsp;1. אם $A, B, A-B$ הפיכות אז $A^2-B^2$ הפיכה.<br>
              &nbsp;&nbsp;2. אם $A+B$ ו-$A-B$ הפיכות אז $A^2-B^2$ הפיכה.<br>
              ב. יהיו $v_1,v_2,v_3\in\mathbb{R}^n$ כך ש-$\|v_1\|^2=\|v_2\|^2=\|v_3\|^2=4$, $v_2\cdot v_3 = 1$, ו-$v_1\cdot v_2 = v_1\cdot v_3 = 0$. מצאו את $\dim U$ ($U=\operatorname{Sp}\{v_1,v_2,v_3\}$) ובסיס אורתוגונלי ל-$U$ במונחי $v_1,v_2,v_3$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> כדי להפריך $\operatorname{tr}(AB)=0 \implies \operatorname{tr}(A)=0$ או $\operatorname{tr}(B)=0$, נסו $A = \begin{pmatrix}0&0\\1&0\end{pmatrix}$ ו-$B = \begin{pmatrix}0&1\\0&0\end{pmatrix}$ (מטריצות יחידה לא אלכסוניות!).`,
                String.raw`<strong>סעיף ב׳:</strong> הפעילו גרם-שמידט שלב-אחר-שלב ישירות על $v_1, v_2, v_3$ — וודאו אורתוגונליות של כל זוג בסוף.`
              ],
              solution: String.raw`
                <p><strong>א.1. לא נכון!</strong> $A=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\; B=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$: שלושתן הפיכות, אבל $A^2-B^2 = I - I = O$. ✓<br>
                <strong>א.2. לא נכון!</strong> $A=\begin{pmatrix}0&0\\1&0\end{pmatrix},\; B=\begin{pmatrix}0&1\\0&0\end{pmatrix}$: $A+B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ו-$A-B=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ שתיהן הפיכות, אבל $A^2 = B^2 = O \implies A^2-B^2 = O$! ✓</p>
                <p><strong>ב.</strong> נפעיל גרם-שמידט: $u_1^* = v_1$, $u_2^* = v_2 - 0 = v_2$, $u_3^* = v_3 - 0 - \frac{v_3\cdot v_2}{\|v_2\|^2}v_2 = \mathbf{v_3 - \frac{1}{4}v_2}$ (ומכיוון ש-$v_3\neq\frac{1}{4}v_2$ כי $\|v_3\|^2=4\neq\frac{1}{4}$, $u_3^*\neq 0$!). לכן $\dim U = \mathbf{3}$ והבסיס האורתוגונלי הוא <strong>$\{v_1,\; v_2,\; v_3 - \frac{1}{4}v_2\}$</strong>! ✓</p>
              `
            },
            {
              id: 'exam23b82-q2',
              level: 4,
              source: '2023ב מועד 82 · שאלה 2 (25 נק׳)',
              question: String.raw`א. תהיינה $A,B\in M_n(\mathbb{R})$ המקיימות $AB - BA = A$. הוכיחו ש-$\operatorname{tr}(A) = 0$ וגם $\det(A) = 0$.<br>
              ב. נתונה $A = \begin{pmatrix}2&-a&1-a\\0&a+3&a\\0&-a-2&1-a\end{pmatrix}$, $a\in\mathbb{R}$.<br>
              &nbsp;&nbsp;1. הוכיחו שלכל $a\in\mathbb{R}$, $A$ לכסינה.<br>
              &nbsp;&nbsp;2. חשבו את $\det(A)$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> קחו עקבה משני האגפים! ואז הניחו בשלילה ש-$A$ הפיכה, כפלו משמאל ב-$A^{-1}$ וקחו עקבה שוב כדי לקבל סתירה.`,
                String.raw`<strong>סעיף ב׳:</strong> בחישוב הפולינום האופייני $\det(tI-A)$, בצעו תחילה $R_2\leftarrow R_2+R_3$ כדי לחשוף גורם משותף מיד!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $\operatorname{tr}(A) = \operatorname{tr}(AB) - \operatorname{tr}(BA) = 0$ (למה 10.7.6).<br>
                נניח בשלילה ש-$A$ הפיכה ($\det A \neq 0$). נכפול משמאל ב-$A^{-1}$: $B - A^{-1}BA = I$. ניקח עקבה: $\operatorname{tr}(B) - \operatorname{tr}(A^{-1}BA) = \operatorname{tr}(I) = n \implies 0 = n$ — סתירה! לכן <strong>$\det A = 0$</strong>. ✓</p>
                <p><strong>ב.1.</strong> $P_A(t) = (t-1)(t-2)(t-3)$ (ה-$a$ מצטמצם לגמרי!). 3 ע״ע שונים למטריצה $3\times 3 \implies$ לכסינה לכל $a$ (משפט 11.3.6)! ✓<br>
                <strong>ב.2.</strong> מכפלת הע״ע: $\det(A) = 1\cdot 2\cdot 3 = \mathbf{6}$! ✓</p>
              `
            },
            {
              id: 'exam23b82-q3',
              level: 4,
              source: '2023ב מועד 82 · שאלה 3 (25 נק׳)',
              question: String.raw`א. יהי $V$ מרחב לינארי ו-$v_1,\dots,v_m,w\in V$. הוכיחו שאם $\{v_1,\dots,v_m\}$ בת״ל ואילו $\{v_1-w,\dots,v_m-w\}$ ת״ל, אז $w\in\operatorname{Sp}\{v_1,\dots,v_m\}$.<br>
              ב. תהי $T:V\to V$ לינארית מעל $\mathbb{C}$ ($\dim V < \infty$) המקיימת $T^2 + T - 2I = O$.<br>
              &nbsp;&nbsp;1. הוכיחו של-$T$ לכל היותר 2 ע״ע שונים ומצאו אותם.<br>
              &nbsp;&nbsp;2. נתון בנוסף שקיים $n\in\mathbb{N}$ כך ש-$T^n = I$. הוכיחו ש-$T = I$.`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> הניחו $\sum \alpha_i(v_i - w) = 0$, פתחו סוגריים ל-$\sum \alpha_i v_i - (\sum \alpha_i)w = 0$, והשתמשו בכך ש-$w$ אינו צ״ל של $v_i$!`,
                String.raw`<strong>סעיף ב׳:</strong> פרקו לגורמים $(T+2I)(T-I)=O$ לקבלת ע״ע אפשריים $\lambda\in\{-2,1\}$. הפעילו $T^n v = (-2)^n v$ כדי לפסול את $\lambda = -2$!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> קיימים $\alpha_1,\dots,\alpha_m$ לא כולם 0 כך ש-$\sum \alpha_i(v_i-w)=0 \implies \sum \alpha_i v_i = (\sum \alpha_i)w$. אילו $\sum\alpha_i = 0$, נקבל $\sum\alpha_i v_i = 0$ — סתירה לבת״ל! לכן $\sum\alpha_i \neq 0$, מחלקים ומקבלים $w \in \operatorname{Sp}\{v_1,\dots,v_m\}$. ✓</p>
                <p><strong>ב.1.</strong> אם $Tv=\lambda v$ ($v\neq 0$), אז $(\lambda^2+\lambda-2)v=0 \implies (\lambda+2)(\lambda-1)=0 \implies \lambda\in\{1, -2\}$. ✓<br>
                <strong>ב.2.</strong> אילו $\lambda=-2$ היה ע״ע, אז $(-2)^n$ היה ע״ע של $T^n = I$, בסתירה לכך ש-$\lambda=1$ הוא הע״ע היחיד של $I$. לכן $-2$ אינו ע״ע $\implies T+2I$ הפיכה! כופלים $(T+2I)(T-I)=O$ ב-$(T+2I)^{-1}$ ומקבלים <strong>$T = I$</strong>! ✓</p>
              `
            },
            {
              id: 'exam23b82-q4',
              level: 4,
              source: '2023ב מועד 82 · שאלה 4 (25 נק׳)',
              question: String.raw`א. נתונות $A_{n\times m}$ ו-$B_{m\times k}$ ($m<n$) כך ש-$\rho(A)=m$. הוכיחו ש-$\rho(AB) = \rho(B)$.<br>
              ב. ב-$\mathbb{R}^4$, נתונים $U=\operatorname{Sp}\{(1,1,1,1),\; (a,2a+1,1,2a+1),\; (a,a,1,a^2)\}$ ו-$W=\operatorname{Sp}\{(1,2,1,a+2),\; (1,1,2,1)\}$.<br>
              &nbsp;&nbsp;1. מצאו את $\dim U$ לכל $a\in\mathbb{R}$. &nbsp;&nbsp; 2. לאילו ערכי $a$ מתקיים $U\oplus W = \mathbb{R}^4$?`,
              hints: [
                String.raw`<strong>סעיף א׳:</strong> מאחר של-$A$ דרגה מלאה ($m$), מתקיים $P(A) = \{0\}$ ולכן $P(AB) = P(B)$ — השתמשו במשפט 8.6.1!`,
                String.raw`<strong>סעיף ב׳:</strong> שימו את שלושת הווקטורים כשורות במטריצה ודרגו כדי למצוא בסיס נקי ל-$W$ ואת $\dim W$.`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $\rho(A)=m \implies P(A)=\{0\} \implies (ABx=0 \iff Bx=0) \implies P(AB)=P(B) \implies \rho(AB) = k-\dim P(AB) = k-\dim P(B) = \rho(B)$! ✓</p>
                <p><strong>ב.1.</strong> בדירוג מקבלים: עבור $a\neq 1$ מתקבל $\dim U = \mathbf{3}$; עבור $a=1$ מתקבל $\dim U = \mathbf{2}$.<br>
                <strong>ב.2.</strong> תמיד $\dim W = 2$. כדי ש-$\dim U + \dim W = 4$ נדרש $a=1$. בדיקת דירוג 4 הווקטורים עבור $a=1$ מניבה דרגה $4$, לכן <strong>רק עבור $a = 1$</strong> מתקיים $U\oplus W = \mathbb{R}^4$! ✓</p>
              `
            },
            {
              id: 'exam23b82-q5',
              level: 4,
              source: '2023ב מועד 82 · שאלה 5 (25 נק׳)',
              question: String.raw`א. מעל $\mathbb{F} = \mathbb{Z}_5$, הוכיחו שלכל $a\in\mathbb{Z}_5$, הקבוצה $B = \{u_1=1+ax^2,\; u_2=ax+x^2,\; u_3=1+(a+1)x\}$ היא בסיס של $\mathbb{Z}_5[x]_3$ (פולינומים ממעלה $< 3$).<br>
              ב. תהי $T:\mathbb{F}_3[x]\to\mathbb{F}_3[x]$ המקיימת $T(u_1)=1-x,\; T(u_2)=-1-x^2,\; T(u_3)=-2x+x^2$ (מעל $\mathbb{R}$). הוכיחו ש-$T$ איזומורפיזם.`,
              hints: [
                String.raw`<strong>סעיף א׳ (מעל $\mathbb{Z}_5$):</strong> חשבו את הדטרמיננטה מודולו $5$ (מתקבל $-a^2 - a - 1 \equiv_5 4a^2+4a+4$), והציבו את כל 5 הערכים $a=0,1,2,3,4$!`,
                String.raw`<strong>סעיף ב׳:</strong> כתבו את תמונות איברי הבסיס כעמודות ובדקו האם הדטרמיננטה שונה מאפס מודולו $5$!`
              ],
              solution: String.raw`
                <p><strong>א.</strong> $\det\begin{pmatrix}1&0&a\\0&a&1\\1&a+1&0\end{pmatrix} = -a^2 - a - 1$. נבדוק לכל $a\in\mathbb{Z}_5$: $a=0\mapsto 4$; $a=1\mapsto 2$; $a=2\mapsto 3$; $a=3\mapsto 2$; $a=4\mapsto 3$. אף ערך לא נותן $0$! לכן המטריצה הפיכה לכל $a\in\mathbb{Z}_5$, והקבוצה $B$ בסיס! ✓</p>
                <p><strong>ב.</strong> דטרמיננטת קואורדינטות התמונות לפי $E=(1,x,x^2)$ היא $\begin{vmatrix}1&-1&0\\-1&0&-2\\0&-1&1\end{vmatrix} = -3 \neq 0$ (מעל $\mathbb{R}$). לכן $\{T(u_1),T(u_2),T(u_3)\}$ בסיס $\implies \operatorname{Im} T = \mathbb{R}_3[x] \implies$ ממסקנה 9.6.2 $T$ איזומורפיזם! ✓</p>
              `
            }
          ]
        }
      ]
    }
  ]
};
