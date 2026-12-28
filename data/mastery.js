window.CHAPTER_DATA = window.CHAPTER_DATA || {};

window.CHAPTER_DATA.tf_arena = {
  id: 'tf_arena',
  slides: [
    // ================= SLIDE 1: 30 TRUE/FALSE STATEMENTS =================
    {
      tag: 'אמת/שקר + אסטרטגיה · שקף 1 מתוך 3',
      title: 'זירת ״הוכח או הפרך״ — 30 טענות המבחן של 20109',
      subtitle: 'המלכודות הכי נפוצות באלגברה לינארית 1 — בחר אמת או שקר וגלה את ההוכחה או הדוגמה הנגדית!',
      blocks: [
        {
          type: 'tf_arena',
          items: [
            // Ch 1
            {
              id: 'tf-01',
              chapter: 'פרק 1',
              statement: String.raw`קבוצת המספרים השלמים $\mathbb{Z}$ עם חיבור וכפל רגילים היא שדה.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> לא קיים הופכי כפלי לכל איבר שונה מ-0: למשל ל-$2$ אין הופכי שלם ($\frac{1}{2}\notin\mathbb{Z}$).`
            },
            {
              id: 'tf-02',
              chapter: 'פרק 1',
              statement: String.raw`מעל שדה סופי $F$ עם $q$ איברים, למערכת לינארית עקבית עם $k \ge 1$ משתנים חופשיים יש בדיוק $q^k$ פתרונות.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (משפט 1.12.2) לכל משתנה חופשי בוחרים ערך אחד מבין $q$ איברי השדה באופן בלתי תלוי.`
            },
            {
              id: 'tf-03',
              chapter: 'פרק 1',
              statement: String.raw`אם מערכת לינארית הומוגנית מכילה יותר נעלמים ממשוואות ($n > m$), אז יש לה תמיד פתרון לא טריוויאלי.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (משפט 1.13.1) הומוגנית תמיד עקבית, ומספר הפותחים $\le m < n$, לכן יש לפחות משתנה חופשי אחד.`
            },
            // Ch 2
            {
              id: 'tf-04',
              chapter: 'פרק 2',
              statement: String.raw`ב-$\mathbb{R}^4$, ייתכן שקבוצה בת $5$ וקטורים שונים תהיה בלתי תלויה לינארית.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> (משפט 2.6.6) ב-$\mathbb{F}^n$, כל קבוצה של $k > n$ וקטורים היא תמיד תלויה לינארית.`
            },
            {
              id: 'tf-05',
              chapter: 'פרק 2',
              statement: String.raw`כל קבוצה של וקטורים הכוללת את וקטור האפס $\mathbf{0}$ היא בהכרח תלויה לינארית.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (טענה 2.6.4) קיים צירוף לינארי לא טריוויאלי: $1\cdot\mathbf{0} = \mathbf{0}$.`
            },
            {
              id: 'tf-06',
              chapter: 'פרק 2',
              statement: String.raw`ב-$\mathbb{F}^n$, כל קבוצה בת $n$ וקטורים בלתי תלויים לינארית היא בהכרח בסיס של $\mathbb{F}^n$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (משפט 2.7.8 / 2.7.11) לקבוצה בגודל בדיוק $n$ ב-$\mathbb{F}^n$: בת״ל $\iff$ פורשת $\iff$ בסיס.`
            },
            // Ch 3
            {
              id: 'tf-07',
              chapter: 'פרק 3',
              statement: String.raw`לכל שתי מטריצות $A, B \in M_n(\mathbb{R})$: אם $AB = O$, אז בהכרח $A = O$ או $B = O$.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> יש מחלקי אפס במטריצות! דוגמה נגדית: $\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix} = \begin{pmatrix}0&0\\0&0\end{pmatrix}$.`
            },
            {
              id: 'tf-08',
              chapter: 'פרק 3',
              statement: String.raw`אם $A, B \in M_n(F)$ (מטריצות ריבועיות) מקיימות $AB = I$, אז בהכרח גם $BA = I$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (מסקנה 4.5.2 / משפט 3.10.6) עבור מטריצות ריבועיות, הפיכות מצד אחד גוררת הפיכות משני הצדדים ו-$B = A^{-1}$.`
            },
            {
              id: 'tf-09',
              chapter: 'פרק 3',
              statement: String.raw`לכל שתי מטריצות $A, B$ שהמכפלה $AB$ מוגדרת, מתקיים $(AB)^t = A^t B^t$.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> (משפט 3.4.5) הסדר מתהפך: $(AB)^t = B^t A^t$! (לעתים $A^t B^t$ אפילו לא מוגדר מבחינת סדרים.)`
            },
            {
              id: 'tf-10',
              chapter: 'פרק 3',
              statement: String.raw`לכל שתי מטריצות ריבועיות $A, B \in M_n(F)$, מתקיים $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ (גם אם $AB \neq BA$).`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (תכונת המחזוריות 10.7.6) $\operatorname{tr}(AB) = \sum_{i,j} a_{ij}b_{ji} = \operatorname{tr}(BA)$.`
            },
            // Ch 4
            {
              id: 'tf-11',
              chapter: 'פרק 4',
              statement: String.raw`לכל שתי מטריצות ריבועיות $A, B \in M_n(F)$, מתקיים $\det(A + B) = \det(A) + \det(B)$.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> דוגמה נגדית: $A = B = I_2$. אז $|I_2 + I_2| = |2I_2| = 4 \neq 1 + 1 = 2$.`
            },
            {
              id: 'tf-12',
              chapter: 'פרק 4',
              statement: String.raw`אם $A \in M_n(F)$ ו-$t \in F$, אז $\det(tA) = t\cdot \det(A)$.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> (משפט 4.3.3) הסקלר יוצא מכל אחת מ-$n$ השורות: $\det(tA) = t^n \det(A)$!`
            },
            {
              id: 'tf-13',
              chapter: 'פרק 4',
              statement: String.raw`כל מטריצה אנטי-סימטרית ($A^t = -A$) מסדר $3\times 3$ מעל <em>כל</em> שדה $F$ אינה הפיכה.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> מלכודת $\mathbb{Z}_2$! ההוכחה $|A| = (-1)^3|A| = -|A| \implies 2|A|=0$ נכשלת ב-$\mathbb{Z}_2$ (שם $2=0$)! דוגמה: $I_3$ מעל $\mathbb{Z}_2$ היא אנטי-סימטרית והפיכה.`
            },
            // Ch 5
            {
              id: 'tf-14',
              chapter: 'פרק 5',
              statement: String.raw`המבנה $(\mathbb{Z}_9, +_9, \cdot_9)$ הוא שדה.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> $9 = 3\cdot 3$ פריק, לכן ב-$\mathbb{Z}_9$ יש מחלקי אפס ($3\cdot_9 3 = 0$) ואינה שדה.`
            },
            // Ch 6
            {
              id: 'tf-15',
              chapter: 'פרק 6',
              statement: String.raw`מספר מרוכב $z \in \mathbb{C}$ הוא ממשי אם ורק אם $z = \bar{z}$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (6.4.2) אם $z = a+bi$, אז $a+bi = a-bi \iff 2bi = 0 \iff b = 0 \iff z\in\mathbb{R}$.`
            },
            {
              id: 'tf-16',
              chapter: 'פרק 6',
              statement: String.raw`לכל פולינום שונה מ-0 ממעלה $n$ מעל <em>כל</em> שדה $F$, יש לכל היותר $n$ שורשים שונים ב-$F$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (מסקנה 6.8.3) זה נכון מעל $\mathbb{R}, \mathbb{Q}, \mathbb{C}$ וגם מעל כל $\mathbb{Z}_p$!`
            },
            {
              id: 'tf-17',
              chapter: 'פרק 6',
              statement: String.raw`אם $P(x) \in \mathbb{R}[x]$ (מקדמים ממשיים) ו-$z \in \mathbb{C}$ שורש של $P$, אז גם $\bar{z}$ שורש של $P$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> כי $P(\bar{z}) = \overline{P(z)} = \bar{0} = 0$ (המקדמים ממשיים ולכן צמודם הוא עצמם).`
            },
            {
              id: 'tf-18',
              chapter: 'פרק 6',
              statement: String.raw`אם $P(c) = 0$ וגם $P'(c) = 0$, אז $c$ הוא שורש פשוט של $P(x)$.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> (טענה 6.11.5) ההפך הוא הנכון: $c$ שורש פשוט $\iff P'(c) \neq 0$. כאן הריבוי הוא לפחות $2$.`
            },
            // Ch 7
            {
              id: 'tf-19',
              chapter: 'פרק 7',
              statement: String.raw`איחוד של שני תת-מרחבים $U \cup W$ של מרחב לינארי $V$ הוא תמיד תת-מרחב של $V$.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> דוגמה נגדית ב-$\mathbb{R}^2$: ציר $x$ וציר $y$. $(1,0),(0,1)\in U\cup W$, אך סכומם $(1,1)\notin U\cup W$. (נכון רק כשאחד מוכל בשני!)`
            },
            {
              id: 'tf-20',
              chapter: 'פרק 7',
              statement: String.raw`חיתוך של שני תת-מרחבים $U \cap W$ של מרחב לינארי $V$ הוא תמיד תת-מרחב של $V$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (משפט 7.3.3) $0_V$ נמצא בשניהם, ושניהם סגורים לחיבור ולכפל בסקלר — לכן גם החיתוך סגור.`
            },
            {
              id: 'tf-21',
              chapter: 'פרק 7',
              statement: String.raw`אם $U_1, U_2, U_3$ תת-מרחבים של $V$ המקיימים $U_1\cap U_2 = U_1\cap U_3 = U_2\cap U_3 = \{0\}$, אז $U_1+U_2+U_3$ הוא סכום ישר.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> (מלכודת 7.7.5) דוגמה נגדית ב-$\mathbb{R}^2$: $U_1=\operatorname{Sp}\{(1,0)\}$, $U_2=\operatorname{Sp}\{(0,1)\}$, $U_3=\operatorname{Sp}\{(1,1)\}$. חותכים בזוגות רק ב-$\{0\}$, אך $(1,0)+(0,1)-(1,1)=0$!`
            },
            // Ch 8
            {
              id: 'tf-22',
              chapter: 'פרק 8',
              statement: String.raw`לכל שני תת-מרחבים $U, W$ של מרחב סוף-ממדי, מתקיים $\dim(U+W) = \dim U + \dim W$.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> חסר חיסור החיתוך! לפי משפט הממדים 8.3.6: $\dim(U+W) = \dim U + \dim W - \dim(U\cap W)$. (שוויון רק בסכום ישר!)`
            },
            {
              id: 'tf-23',
              chapter: 'פרק 8',
              statement: String.raw`ממד המרחב $\mathbb{C}^3$ כמרחב לינארי <strong>מעל $\mathbb{R}$</strong> הוא $3$.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> (משפט 8.7.1) $\dim_{\mathbb{C}}\mathbb{C}^3 = 3$, אך מעל $\mathbb{R}$ הממד מוכפל: $\dim_{\mathbb{R}}\mathbb{C}^3 = 2\cdot 3 = 6$!`
            },
            {
              id: 'tf-24',
              chapter: 'פרק 8',
              statement: String.raw`אם $U$ תת-מרחב של מרחב סוף-ממדי $V$ ומתקיים $\dim U = \dim V$, אז בהכרח $U = V$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (משפט 8.3.4ב׳) בסיס של $U$ הוא קבוצה בת״ל בגודל $\dim V$ ב-$V$, ולכן הוא בסיס של כל $V$.`
            },
            // Ch 9
            {
              id: 'tf-25',
              chapter: 'פרק 9',
              statement: String.raw`אם פונקציה $T: \mathbb{R}^2 \to \mathbb{R}^2$ מקיימת $T(0,0) = (0,0)$, אז היא בהכרח העתקה לינארית.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> $T(0)=0$ הוא תנאי הכרחי בלבד, לא מספיק! דוגמה נגדית: $T(x,y) = (x^2, y)$.`
            },
            {
              id: 'tf-26',
              chapter: 'פרק 9',
              statement: String.raw`לכל שתי העתקות לינאריות $S: U\to V$ ו-$T: V\to W$, מתקיים $\ker S \subseteq \ker(TS)$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> אם $u\in\ker S$, אז $S(u)=0_V$, ולכן $(TS)(u) = T(0_V) = 0_W \implies u\in\ker(TS)$.`
            },
            // Ch 10
            {
              id: 'tf-27',
              chapter: 'פרק 10',
              statement: String.raw`אם לשתי מטריצות $A, B \in M_n(\mathbb{R})$ יש אותה עקבה, אותה דטרמיננטה ואותו פולינום אופייני, אז הן בהכרח דומות.`,
              answer: false,
              explanation: String.raw`<strong>שקר!</strong> דוגמה נגדית: $I_2 = \begin{pmatrix}1&0\\0&1\end{pmatrix}$ ו-$J = \begin{pmatrix}1&1\\0&1\end{pmatrix}$. שתיהן $\operatorname{tr}=2$, $\det=1$, $P(t)=(t-1)^2$, אך $I_2$ דומה רק לעצמה!`
            },
            // Ch 11
            {
              id: 'tf-28',
              chapter: 'פרק 11',
              statement: String.raw`הסקלר $\lambda = 0$ יכול להיות ערך עצמי של מטריצה ריבועית $A$, אך וקטור האפס $v = 0$ לעולם אינו וקטור עצמי.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> $\lambda=0$ הוא ע״ע $\iff \det A = 0$ ($A$ לא הפיכה). לעומת זאת, הגדרה 11.2.1 דורשת במפורש $v \neq 0$.`
            },
            {
              id: 'tf-29',
              chapter: 'פרק 11',
              statement: String.raw`אם למטריצה $A \in M_n(F)$ יש $n$ ערכים עצמיים שונים בשדה $F$, אז $A$ בהכרח לכסינה מעל $F$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (משפט 11.3.6) ו״ע של ע״ע שונים הם בת״ל, כך שמתקבלים $n$ ו״ע בת״ל = בסיס למרחב!`
            },
            // Ch 12
            {
              id: 'tf-30',
              chapter: 'פרק 12',
              statement: String.raw`לכל תת-מרחב $U \subseteq \mathbb{R}^n$, מתקיים $\mathbb{R}^n = U \oplus U^\perp$, ובפרט $\dim U + \dim U^\perp = n$.`,
              answer: true,
              explanation: String.raw`<strong>אמת!</strong> (משפט 12.3.2) אם $v\in U\cap U^\perp$ אז $v\cdot v = 0 \implies v=0$, ומבסיס אורתונורמלי מקבלים כל וקטור ב-$\mathbb{R}^n$.`
            }
          ]
        }
      ]
    },

    // ================= SLIDE 2: 12 CLASSIC COUNTEREXAMPLES =================
    {
      tag: 'אמת/שקר + אסטרטגיה · שקף 2 מתוך 3',
      title: 'בנק 12 הדוגמאות הנגדיות הקלאסיות למבחן',
      subtitle: 'האוסף הקטן שמפריך חצי מטענות ה״נכון/לא נכון״ בקורס!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>1. $I_2$ מול $J = \begin{pmatrix}1&1\\0&1\end{pmatrix}$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״אותן $\det, \operatorname{tr}, P_A(t)$ $\implies$ דומות״.<br>
                $I_2$ סקלרית ולכן דומה רק לעצמה! גם מפריכה ״כל מטריצה לכסינה מעל $\mathbb{C}$״ ($J$ לא לכסינה).</p>
              </div>
              <div class="mini-card">
                <h4>2. נילפוטנטית $N = \begin{pmatrix}0&1\\0&0\end{pmatrix}$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״$A^2 = O \implies A = O$״ וגם ״$AB=O \implies A=O$ או $B=O$״.<br>
                $N \neq O$, אבל $N^2 = O$! (גם ע״ע יחיד $0$, ולא לכסינה.)</p>
              </div>
              <div class="mini-card">
                <h4>3. $A = \begin{pmatrix}1&0\\0&0\end{pmatrix},\; B = \begin{pmatrix}0&0\\0&1\end{pmatrix}$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״$\det(A+B) = \det A + \det B$״, וגם ״מטריצות עם $\det=0$ הן תת-מרחב״.<br>
                $A, B$ סינגולריות ($\det=0$) אך $A+B = I_2$ ($\det=1$)! גם $AB = O$.</p>
              </div>
              <div class="mini-card">
                <h4>4. לא מתחלפות: $E_{12}, E_{21}$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״$AB = BA$״ וגם ״$(A+B)^2 = A^2+2AB+B^2$״ וגם ״$\operatorname{tr}(AB)=0 \implies \operatorname{tr}(A)=0$ או $\operatorname{tr}(B)=0$״.<br>
                $E_{12}E_{21} = E_{11} \neq E_{22} = E_{21}E_{12}$!</p>
              </div>
              <div class="mini-card">
                <h4>5. סיבוב $R = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״לכל מטריצה ממשית יש ע״ע ממשי״.<br>
                $P_R(t) = t^2 + 1$ — אין שורשים ב-$\mathbb{R}$, אך לכסינה מעל $\mathbb{C}$ ($\lambda = \pm i$).</p>
              </div>
              <div class="mini-card">
                <h4>6. השדה $\mathbb{Z}_2$ (שבו $1+1=0,\; -1=1$)</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״כל מטריצה אנטי-סימטרית מסדר אי-זוגי לא הפיכה״.<br>
                מעל $\mathbb{Z}_2$: $I_3^t = I_3 = -I_3$, אך $\det(I_3) = 1 \neq 0$!</p>
              </div>
              <div class="mini-card">
                <h4>7. שדה לא-שדה: $\mathbb{Z}_6$ (או $\mathbb{Z}_4, \mathbb{Z}_9$)</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״$\mathbb{Z}_n$ שדה לכל $n$״ וגם ״צמצום תמיד מותר״.<br>
                ב-$\mathbb{Z}_6$: $2\cdot 3 \equiv 0$, ו-$2\cdot 2 \equiv 2\cdot 5 \equiv 4$ למרות ש-$2\neq 5$!</p>
              </div>
              <div class="mini-card">
                <h4>8. איחוד שני צירים ב-$\mathbb{R}^2$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״איחוד תת-מרחבים הוא תת-מרחב״.<br>
                $(1,0) \in U$, $(0,1) \in W$, אבל $(1,1) \notin U\cup W$!</p>
              </div>
              <div class="mini-card">
                <h4>9. שלושה ישרים ב-$\mathbb{R}^2$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״חיתוך זוגי $\{0\} \implies$ סכום ישר״.<br>
                $\operatorname{Sp}\{(1,0)\}, \operatorname{Sp}\{(0,1)\}, \operatorname{Sp}\{(1,1)\}$: חותכים בזוגות ב-$\{0\}$, אך סכומם אינו ישר!</p>
              </div>
              <div class="mini-card">
                <h4>10. נגזרת $D:\mathbb{R}_3[x]\to\mathbb{R}_3[x]$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״$T^2 = O \implies T = O$״ וגם ״$\ker T \oplus \operatorname{Im} T = V$ תמיד״.<br>
                $D(x) = 1 \in \ker D \cap \operatorname{Im} D \neq \{0\}$!</p>
              </div>
              <div class="mini-card">
                <h4>11. פולינום $P(x) = x^2 - x \in \mathbb{Z}_2[x]$</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״אם $P(c)=Q(c)$ לכל $c\in F$, אז $P=Q$״ (נכון רק בשדה <em>אינסופי</em>!).<br>
                מעל $\mathbb{Z}_2$: $P(0)=P(1)=0$ כמו פולינום האפס, אבל $P \neq 0$!</p>
              </div>
              <div class="mini-card">
                <h4>12. $T(x,y) = (x^2, y)$ (או $(x+1, y)$)</h4>
                <p style="font-size:0.86rem;margin:0;"><strong>מפריכה:</strong> ״$T(0)=0 \implies T$ לינארית״ ($(x^2,y)$ מקיימת $T(0)=0$ אך $T(2,0)=(4,0)\neq 2T(1,0)$).<br>
                ו-$(x+1,y)$ נופלת מיד ב-$T(0,0) = (1,0) \neq (0,0)$!</p>
              </div>
            </div>
          `
        }
      ]
    },

    // ================= SLIDE 3: "SEE X -> DO Y" CHEAT SHEET =================
    {
      tag: 'אמת/שקר + אסטרטגיה · שקף 3 מתוך 3',
      title: 'מדריך ״רואים X בשאלה ← שולפים Y״ (מפת אסטרטגיה ל-20109)',
      subtitle: 'דף אחד שמחבר את כל 12 הפרקים — בדיוק איך לפתוח כל שאלת מבחן!',
      blocks: [
        {
          type: 'html',
          content: String.raw`
            <div class="two-col">
              <div class="mini-card">
                <h4>1. ״מצאו ערכי פרמטר $k$ לפתרון יחיד / אינסוף / אין״</h4>
                <p style="font-size:0.86rem;margin:0;">← <strong>למרובעת:</strong> פתרו $|A| = 0$! הערכים שלא מאפסים = פתרון יחיד.<br>
                ← את הערכים שכן מאפסים (ובמערכת לא ריבועית — גם כל ערך שמחלקים בו!) <strong>הציבו ידנית</strong> במטריצה ודרגו מחדש!</p>
              </div>
              <div class="mini-card">
                <h4>2. ״הוכיחו שקבוצה $W$ היא תת-מרחב״</h4>
                <p style="font-size:0.86rem;margin:0;">← <strong>הדרך הכי קצרה:</strong> כתבו $W = \operatorname{Sp}(\dots)$ (משפט 7.5.1) או $W = \ker T$ (למה 9.3.5)!<br>
                ← <strong>אחרת:</strong> משפט 7.3.2: (1) $0_V\in W$, (2) סגירות לחיבור, (3) סגירות לכפל בסקלר.</p>
              </div>
              <div class="mini-card">
                <h4>3. ״הוכיחו ש-$U = W$״ (שוויון תת-מרחבים)</h4>
                <p style="font-size:0.86rem;margin:0;">← <strong>הטריק הכי חסכוני:</strong> הוכיחו רק הכלה אחת ($U\subseteq W$) + שוויון ממדים ($\dim U = \dim W$) — משפט 8.3.4ב׳!<br>
                ← במבחנים של 20109 זה קצר פי 3 מהוכחת שתי הכלות.</p>
              </div>
              <div class="mini-card">
                <h4>4. ״הוכיחו ש-$V = U \oplus W$״ (סכום ישר)</h4>
                <p style="font-size:0.86rem;margin:0;">← <strong>לשניים:</strong> $U\cap W = \{0\}$ + $\dim U + \dim W = \dim V$ (מסקנה 8.3.7)!<br>
                ← <strong>ל-3 ומעלה:</strong> אל תבדקו רק זוגות! בדקו $\sum u_i = 0 \implies$ כל $u_i = 0$ (או חיתוך של כל אחד עם סכום <em>כל השאר</em>).</p>
              </div>
              <div class="mini-card">
                <h4>5. ״הוכיחו שמטריצה $A$ הפיכה״ (נתון פולינום ב-$A$!)</h4>
                <p style="font-size:0.86rem;margin:0;">← העבירו את $I$ לצד אחד והוציאו $A$ כגורם: $A(\cdots) = I$! אז ממסקנה 4.5.2, $A$ הפיכה וגם ההופכית כבר ביד שלכם!<br>
                ← או הראו של-$Ax = 0$ יש רק פתרון טריוויאלי $x=0$ (משפט 3.10.6).</p>
              </div>
              <div class="mini-card">
                <h4>6. ״הוכיחו ש-$T: V \to W$ איזומורפיזם״</h4>
                <p style="font-size:0.86rem;margin:0;">← <strong>קודם בדקו: $\dim V \stackrel{?}{=} \dim W$!</strong><br>
                ← אם שווים (מסקנה 9.6.2): מספיק להוכיח <strong>רק</strong> $\ker T = \{0\}$ (הכי קל!) <strong>או</strong> $\operatorname{Im} T = W$!</p>
              </div>
              <div class="mini-card">
                <h4>7. ״האם מטריצות $A, B$ דומות?״</h4>
                <p style="font-size:0.86rem;margin:0;">← <strong>בסדר הזה:</strong> (1) $\operatorname{tr}(A)\stackrel{?}{=}\operatorname{tr}(B)$ ← (2) $\det(A)\stackrel{?}{=}\det(B)$ ← (3) $\rho(A)\stackrel{?}{=}\rho(B)$ ← (4) האם אחת סקלרית $tI$? ← (5) $P_A(t)$ ולכסינות (פרק 11)!</p>
              </div>
              <div class="mini-card">
                <h4>8. ״מצאו האם $A$ לכסינה (עם פרמטר!)״</h4>
                <p style="font-size:0.86rem;margin:0;">← חשבו $P_A(t) = \det(tI-A)$. ודאו שכל השורשים ב-$F$ (פירוק מלא!).<br>
                ← לכל ע״ע מריבוי אלגברי $m_a \ge 2$, דרשו <strong>$\rho(\lambda I - A) = n - m_a$</strong> (כלומר $m_g = m_a$)!<br>
                ← ע״ע עם $m_a = 1$ תמיד תקין ($1 \le m_g \le 1$).</p>
              </div>
              <div class="mini-card">
                <h4>9. ״הוכיחו ש-$v$ מרוכב / ביטוי $w$ ממשי (או $|z|=1$)״</h4>
                <p style="font-size:0.86rem;margin:0;">← <strong>ממשי:</strong> הוכיחו $\bar{w} = w$ (אל תפתחו ל-$x+yi$!).<br>
                ← <strong>$|z|=1$:</strong> החליפו מיד $z\bar{z} = 1$ או $\bar{z} = 1/z$!<br>
                ← <strong>חזקה גדולה / שורשים:</strong> עברו להצגה קוטבית $r\operatorname{cis}\theta$ ודה-מואבר!</p>
              </div>
              <div class="mini-card">
                <h4>10. ״בסיס אורתונורמלי ל-$U$ / $U^\perp$ או היטל״</h4>
                <p style="font-size:0.86rem;margin:0;">← <strong>$U^\perp$:</strong> שימו בסיס של $U$ כשורות ופתרו $Ax = 0$!<br>
                ← <strong>אורתוגונלי:</strong> גרם-שמידט ($u_i^* = u_i - \sum \frac{u_i\cdot u_p^*}{\|u_p^*\|^2}u_p^*$); מותר להכפיל בסקלר חיובי להיפטר משברים לפני השלב הבא, ולנרמל רק בסוף!<br>
                ← <strong>בדיקה מהירה:</strong> מכפלה סקלרית של כל זוג = $0$, ואורך כל וקטור = $1$.</p>
              </div>
            </div>
          `
        },
        {
          type: 'tip',
          label: 'הסדר המומלץ ללילה שלפני המבחן',
          content: String.raw`
            1. עברו על <strong>זירת האמת/שקר</strong> (שקף 1) וסמנו בכוכב ⭐ כל טענה שטעיתם בה.<br>
            2. פתחו את <strong>מרתון חיזוק החולשות</strong> בתפריט הצד ונקו את כל הפריטים המסומנים.<br>
            3. הציצו ב-<strong>12 הדוגמאות הנגדיות</strong> (שקף 2) ובנוסחאון X→Y כאן, ואז פתרו בחינה מלאה אחת על זמן (180 דק׳).
          `
        }
      ]
    }
  ]
};

window.CHAPTER_DATA.review_hub = {
  id: 'review_hub',
  slides: [
    {
      tag: 'חיזוק חולשות · מרתון אישי',
      title: 'מרתון חיזוק חולשות',
      subtitle: 'כל התרגילים, הכרטיסיות וטענות האמת/שקר שסימנת לחזרה (או טעית בהם) — במקום אחד.',
      blocks: [
        {
          type: 'review_hub'
        }
      ]
    }
  ]
};
