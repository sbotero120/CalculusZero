export const levels = [
  {
    id: 0,
    eyebrow: 'NIVEL 0 · SEMANAS 1',
    title: 'Fundamentos numéricos',
    short: 'Aritmética',
    duration: '6 sesiones',
    description: 'Refuerza las operaciones, fracciones, potencias y números reales. El álgebra será mucho más fácil cuando estos cimientos estén firmes.',
    theory: 'Respeta la jerarquía de operaciones: paréntesis, potencias y raíces, multiplicaciones y divisiones, sumas y restas. Con fracciones, usa un denominador común para sumar; para multiplicar, multiplica numeradores y denominadores.',
    formula: '−(−a) = a   ·   aᵐ · aⁿ = aᵐ⁺ⁿ   ·   |a| = distancia de a a 0',
    video: 'Curso de aritmética desde cero fracciones potencias Mathematics with Juan',
    sessions: ['Suma, resta y ley de signos', 'Multiplicación, división y jerarquía', 'Fracciones y operaciones combinadas', 'Decimales, razones y porcentajes', 'Potencias, raíces y valor absoluto', 'Números reales, intervalos y repaso'],
  },
  {
    id: 1,
    eyebrow: 'NIVEL 1 · SEMANAS 2–3',
    title: 'Álgebra esencial',
    short: 'Álgebra',
    duration: '8 sesiones',
    description: 'Aprende a transformar expresiones y resolver ecuaciones con orden, desde términos semejantes hasta sistemas e inecuaciones.',
    theory: 'Una ecuación conserva la igualdad si realizas la misma operación en ambos lados. Antes de despejar, reduce términos semejantes; al factorizar, busca qué expresiones multiplicadas producen el polinomio.',
    formula: 'a² − b² = (a − b)(a + b)   ·   ax² + bx + c = 0',
    video: 'Álgebra desde cero factorización ecuaciones Profe Alex',
    sessions: ['Variables y términos semejantes', 'Polinomios y productos notables', 'Factor común y diferencia de cuadrados', 'Trinomios y otras factorizaciones', 'Ecuaciones de primer grado', 'Ecuaciones cuadráticas y fórmula general', 'Sistemas de ecuaciones 2 × 2', 'Inecuaciones, radicales y valor absoluto'],
  },
  {
    id: 2,
    eyebrow: 'NIVEL 2 · SEMANAS 4–5',
    title: 'Plano cartesiano y funciones',
    short: 'Funciones',
    duration: '10 sesiones',
    description: 'Interpreta puntos, rectas y funciones, y aprende a encontrar dominios, componer funciones y transformar sus gráficas.',
    theory: 'Una función asigna a cada entrada x un único valor f(x). Revisa el dominio antes de operar: no dividas entre cero y no tomes raíces pares de números negativos en los reales.',
    formula: 'm = (y₂ − y₁)/(x₂ − x₁)   ·   (f ∘ g)(x) = f(g(x))',
    video: 'Dominio rango composición de funciones Khan Academy Español',
    sessions: ['Coordenadas, distancia y punto medio', 'Pendiente y ecuaciones de la recta', 'Concepto de función y prueba de la recta vertical', 'Dominio y rango de funciones', 'Dominio analítico: raíces, fracciones y logaritmos', 'Operaciones y composición de funciones', 'Transformaciones de gráficas', 'Función inversa y prueba de la recta horizontal', 'Rectas paralelas y perpendiculares', 'Repaso de funciones y plano cartesiano'],
  },
  {
    id: 3,
    eyebrow: 'NIVEL 3 · SEMANAS 6–8',
    title: 'Familias de funciones',
    short: 'Funciones II',
    duration: '13 sesiones',
    description: 'Reconoce las funciones que aparecen en cálculo: polinomiales, racionales, trigonométricas, exponenciales y logarítmicas.',
    theory: 'La forma de una función revela su comportamiento. Practica cómo reconocer ceros, interceptos, simetrías, asíntotas, períodos y transformaciones antes de dibujar una gráfica.',
    formula: 'sin²x + cos²x = 1   ·   aˣ = eˣˡⁿᵃ   ·   logₐ(x) = ln(x)/ln(a)',
    video: 'Trigonometría círculo unitario funciones exponenciales logaritmos',
    sessions: ['Funciones lineales y cuadráticas', 'Vértice, interceptos y aplicaciones cuadráticas', 'Polinomios, ceros y multiplicidad', 'Funciones racionales, asíntotas y huecos', 'Valor absoluto y funciones por partes', 'Ángulos y círculo unitario', 'Radianes y valores trigonométricos notables', 'Identidades trigonométricas', 'Gráficas de seno y coseno', 'Funciones trigonométricas inversas', 'Funciones exponenciales y crecimiento', 'Logaritmos, propiedades y ecuaciones', 'Función logística y repaso de familias'],
  },
  {
    id: 4,
    eyebrow: 'NIVEL 4 · SEMANAS 9–10',
    title: 'Límites y continuidad',
    short: 'Límites',
    duration: '10 sesiones',
    description: 'Construye la idea de aproximación, calcula límites con distintas estrategias y distingue los tipos de discontinuidad.',
    theory: 'El límite describe a qué valor se acerca f(x) cuando x se acerca a un punto; no depende necesariamente de f(x) en ese punto. El límite bilateral existe solo si coinciden los límites laterales.',
    formula: 'limₓ→ₐ f(x) = L   ·   limₓ→₀ sin(x)/x = 1',
    video: 'Límites desde cero indeterminación cero sobre cero Khan Academy Español',
    sessions: ['Idea intuitiva de límite con tablas y gráficas', 'Límites laterales y existencia del límite', 'Leyes de los límites', 'Indeterminación 0/0 y factorización', 'Racionalización y simplificación de límites', 'Límites trigonométricos y teorema del sándwich', 'Límites infinitos y asíntotas verticales', 'Límites al infinito y comparación de grados', 'Continuidad y tipos de discontinuidad', 'Propiedades de continuidad y valor intermedio'],
  },
  {
    id: 5,
    eyebrow: 'NIVEL 5 · SEMANA 11',
    title: 'La idea de derivada',
    short: 'Derivada',
    duration: '2 sesiones',
    description: 'Conecta el límite con la pendiente de una tangente y la razón de cambio. La derivada transforma cómo describimos el movimiento.',
    theory: 'La derivada es el límite de las pendientes de las rectas secantes cuando sus puntos se acercan. Geométricamente es pendiente tangente; en movimiento es velocidad instantánea.',
    formula: 'f′(x) = limₕ→₀ [f(x + h) − f(x)]/h',
    video: 'Definición de derivada por límites recta tangente velocidad',
    sessions: ['Definición de derivada mediante un límite', 'Tangente, velocidad y diferenciabilidad'],
  },
  {
    id: 6,
    eyebrow: 'NIVEL 6 · SEMANAS 11–12',
    title: 'Reglas de derivación',
    short: 'Reglas',
    duration: '8 sesiones',
    description: 'Domina las reglas que hacen práctica la derivación: potencia, producto, cociente, cadena, funciones especiales e implícitas.',
    theory: 'Elige la regla según la estructura de la función: suma para términos, producto para factores, cociente para fracciones y cadena cuando una función está dentro de otra.',
    formula: '(fg)′ = f′g + fg′   ·   (f/g)′ = (f′g − fg′)/g²   ·   (f(g(x)))′ = f′(g(x))g′(x)',
    video: 'Regla de la cadena derivadas producto cociente Profe Alex',
    sessions: ['Constantes, potencias y suma de funciones', 'Regla del producto', 'Regla del cociente', 'Derivadas trigonométricas y trigonométricas inversas', 'Derivadas exponenciales y logarítmicas', 'Regla de la cadena y funciones compuestas', 'Derivación implícita y derivadas de orden superior', 'Derivación logarítmica y repaso de reglas'],
  },
  {
    id: 7,
    eyebrow: 'NIVEL 7 · SEMANAS 13–14',
    title: 'Aplicaciones de la derivada',
    short: 'Aplicaciones',
    duration: '15 sesiones',
    description: 'Usa derivadas para estudiar límites, movimiento, máximos, mínimos, gráficas y problemas de optimización del mundo real.',
    theory: 'La primera derivada informa sobre crecimiento y extremos; la segunda, sobre concavidad. En aplicaciones, dibuja un esquema, define variables y comprueba que la respuesta tenga sentido.',
    formula: 'Crecimiento: f′(x) > 0   ·   concavidad: f″(x) > 0   ·   L(x) = f(a) + f′(a)(x − a)',
    video: 'Aplicaciones de la derivada optimización razones relacionadas L’Hôpital',
    sessions: ['Regla de L’Hôpital: formas 0/0 e ∞/∞', 'Otras indeterminaciones y límites', 'Razones de cambio relacionadas', 'Máximos, mínimos y números críticos', 'Crecimiento y criterio de la primera derivada', 'Teoremas de Rolle y del valor medio', 'Concavidad y puntos de inflexión', 'Análisis completo y bosquejo de gráficas', 'Optimización: plantear el modelo', 'Optimización: resolver y verificar', 'Linealización y aproximaciones', 'Diferenciales y estimación del error', 'Aplicaciones de movimiento y tasas', 'Repaso acumulativo de aplicaciones', 'Simulacro de examen de cálculo diferencial'],
  },
  {
    id: 8,
    eyebrow: 'CIERRE · REPASO FINAL',
    title: 'Práctica acumulativa',
    short: 'Repaso final',
    duration: '12 sesiones',
    description: 'Consolida los fundamentos con práctica mixta, simulacros y corrección consciente de errores antes de avanzar a Cálculo Integral.',
    theory: 'Alterna ejercicios de distintas unidades y resuélvelos sin consultar apuntes. Si un procedimiento se atasca, vuelve a la sesión correspondiente, identifica la laguna y luego inténtalo de nuevo.',
    formula: 'Entender → intentar sin ayuda → corregir → explicar el error → volver a intentar',
    video: 'Curso completo cálculo diferencial ejercicios resueltos repaso',
    sessions: ['Repaso de aritmética y álgebra', 'Práctica de ecuaciones y factorización', 'Repaso de funciones y dominios', 'Práctica de trigonometría y logaritmos', 'Límites algebraicos: práctica mixta', 'Continuidad y límites trigonométricos', 'Derivada desde la definición: práctica', 'Reglas de derivación: ejercicios mixtos', 'Cadena, implícita y orden superior', 'Extremos, crecimiento y concavidad', 'Problemas de optimización y aproximación', 'Simulacro final y plan personal de refuerzo'],
  },
];

const sessionExplanations = [
  [
    'Los enteros pueden ser positivos, negativos o cero. Al sumar signos distintos, resta sus valores absolutos y conserva el signo del número con mayor valor absoluto.',
    'En una multiplicación o división, signos iguales dan positivo y signos distintos dan negativo. En operaciones combinadas resuelve primero paréntesis, luego potencias, después multiplicaciones y divisiones, y finalmente sumas y restas.',
    'Para sumar o restar fracciones, usa un denominador común y opera los numeradores. Para multiplicar, multiplica numerador con numerador; para dividir, multiplica por el recíproco.',
    'Una fracción, un decimal y un porcentaje pueden representar la misma cantidad. Para pasar de decimal a porcentaje multiplica por 100; para pasar de porcentaje a decimal divide entre 100.',
    'Una potencia representa multiplicaciones repetidas; los exponentes negativos indican el recíproco. Una raíz deshace una potencia, y el valor absoluto mide distancia sin signo.',
    'Los reales se ordenan en la recta numérica. Un intervalo con corchete incluye su extremo; uno con paréntesis lo excluye. Una desigualdad cambia de sentido al multiplicar o dividir por un número negativo.',
  ],
  [
    'Una variable representa un número. Solo puedes combinar términos semejantes: deben tener las mismas variables con los mismos exponentes.',
    'Suma y resta polinomios reuniendo términos semejantes; multiplica cada término de un factor por todos los del otro y ordena el resultado por grado.',
    'Los productos notables son patrones de multiplicación. Por ejemplo, (a+b)² = a²+2ab+b²; reconocerlos permite expandir y factorizar más rápido.',
    'La factorización expresa una suma como producto. Comienza buscando factor común; para a²−b² usa (a−b)(a+b), y comprueba multiplicando de vuelta.',
    'Para un trinomio cuadrático busca dos números cuyo producto y suma coincidan con los coeficientes adecuados. Si no funciona, considera agrupación u otras identidades.',
    'Para despejar en una ecuación lineal, simplifica ambos lados y aplica operaciones inversas a ambos lados de la igualdad, una a la vez.',
    'La fórmula general resuelve ax²+bx+c=0. El discriminante b²−4ac indica si hay dos raíces reales, una raíz repetida o raíces complejas.',
    'En sistemas, sustituye una ecuación en otra o elimina una variable. En inecuaciones, despeja con cuidado los signos; al multiplicar por negativo, inviértelos.',
  ],
  [
    'Un punto del plano se identifica con (x,y). La distancia usa Pitágoras y el punto medio promedia por separado las coordenadas de los extremos.',
    'La pendiente mide cambio vertical por cambio horizontal. En y=mx+b, m es la pendiente y b el cruce con el eje y.',
    'Una función asigna exactamente una salida a cada entrada. En una gráfica, la prueba de la recta vertical detecta si alguna entrada tendría más de una salida.',
    'El dominio reúne las entradas permitidas y el rango, las salidas posibles. Puedes leerlos en una gráfica observando sus proyecciones sobre los ejes.',
    'Una raíz par exige radicando no negativo, un denominador no puede ser cero y el argumento de un logaritmo debe ser positivo. Combina todas las restricciones.',
    'Suma, resta y multiplica funciones punto a punto; al dividir, excluye los ceros del denominador. En la composición f(g(x)), calcula primero g(x).',
    'Sumar o restar fuera de f desplaza la gráfica verticalmente; hacerlo dentro cambia el desplazamiento horizontal. Un signo negativo refleja la gráfica.',
    'Una función tiene inversa si es uno a uno. Intercambia x e y, despeja y y verifica la prueba de la recta horizontal y las restricciones del dominio.',
    'Las rectas paralelas tienen la misma pendiente. Si ambas pendientes están definidas, dos rectas perpendiculares tienen pendientes recíprocas negativas.',
    'En este repaso combina coordenadas, pendientes, dominio y operaciones de funciones. Explica qué condición revisas antes de calcular.',
  ],
  [
    'Una función lineal tiene tasa de cambio constante; una cuadrática es una parábola. Identifica su forma y sus interceptos para anticipar la gráfica.',
    'El vértice de ax²+bx+c tiene coordenada x=−b/(2a). El signo de a indica si la parábola abre hacia arriba o hacia abajo.',
    'El grado y el coeficiente principal determinan el comportamiento de un polinomio en los extremos. La multiplicidad de una raíz indica si la gráfica cruza o rebota.',
    'En una función racional, los ceros del denominador señalan restricciones. Tras simplificar, distingue las asíntotas verticales de los huecos removibles.',
    'Una función por partes usa reglas distintas en intervalos distintos. Evalúa cada entrada con la regla correspondiente y revisa qué ocurre en las fronteras.',
    'El círculo unitario tiene radio uno y relaciona cada ángulo con el punto (cos θ, sen θ). Esto conecta los ángulos con las razones trigonométricas.',
    'Una vuelta completa mide 360° o 2π radianes. Convierte con 180° = π rad y usa simetrías del círculo para obtener valores notables.',
    'Las identidades trigonométricas son igualdades válidas en sus dominios. La identidad pitagórica sen²x+cos²x=1 ayuda a simplificar expresiones.',
    'En y=A sen(Bx−C)+D, |A| es la amplitud, el período es 2π/|B|, y C/B y D determinan desplazamientos.',
    'Las funciones trigonométricas inversas devuelven un ángulo principal. Sus rangos se restringen para que cada valor de entrada tenga una sola salida.',
    'En aˣ, la base determina crecimiento o decrecimiento. La función eˣ es su caso natural y su derivada conserva la misma forma.',
    'Un logaritmo pregunta a qué exponente elevar la base. Usa las propiedades para convertir productos en sumas y resolver ecuaciones con argumentos positivos.',
    'El modelo logístico describe crecimiento limitado: comienza lento, se acelera cerca del punto medio y vuelve a frenarse al aproximarse a su capacidad máxima.',
  ],
  [
    'Un límite describe el valor al que se aproxima la salida cuando la entrada se acerca a un punto. Una tabla por ambos lados ayuda a formular una conjetura.',
    'Calcula los límites laterales por separado. El bilateral existe solamente cuando ambos se acercan al mismo valor finito.',
    'Los límites respetan reglas de suma, producto, cociente y potencias cuando los límites involucrados existen y no se divide entre cero.',
    'La forma 0/0 no es un resultado: indica que hay que transformar la expresión. Factoriza numerador y denominador y cancela factores comunes antes de sustituir.',
    'Cuando aparecen raíces, multiplica por el conjugado para eliminar la diferencia de radicales y revelar factores que se puedan simplificar.',
    'Cerca de cero, sen(x)/x tiende a uno si x está en radianes. El teorema del sándwich encierra otra función entre dos con el mismo límite.',
    'Si la función crece sin cota cerca de un punto, hay un límite infinito y puede existir una asíntota vertical. Comprueba los lados por separado.',
    'Para x que tiende a infinito, compara los grados de un cociente de polinomios: domina el mayor grado; si empatan, compara coeficientes principales.',
    'Una función es continua en a si está definida allí, existe el límite y ambos valores coinciden. Las discontinuidades pueden ser removibles, de salto o infinitas.',
    'Las funciones continuas conservan continuidad bajo operaciones y composición donde estén definidas. El teorema del valor intermedio garantiza valores entre los extremos.',
  ],
  [
    'La derivada se construye como el límite de una razón de cambio promedio. Para f(x)=x², simplificar el cociente incremental deja 2x+h; al hacer h→0 queda 2x.',
    'La derivada en un punto es la pendiente de la tangente y la razón de cambio instantánea. La recta normal es perpendicular; en movimiento, derivar posición da velocidad.',
  ],
  [
    'La derivada de una constante es cero y la regla de la potencia convierte xⁿ en nxⁿ⁻¹. La suma se deriva término a término.',
    'Para un producto de dos funciones deriva una por vez: f′g+fg′. No derives ambos factores y los multipliques.',
    'Para un cociente usa (f′g−fg′)/g². Antes de empezar, revisa dónde el denominador original puede ser cero.',
    'La derivada de sen(x) es cos(x) y la de cos(x) es −sen(x). Usa radianes y revisa la regla correspondiente para cada función trigonométrica.',
    'La derivada de eˣ es eˣ; la de aˣ es aˣ ln(a). La derivada de ln(x) es 1/x, con x positivo.',
    'La regla de la cadena deriva primero la función exterior y multiplica por la derivada de la función interior. Repítela para composiciones anidadas.',
    'En derivación implícita deriva ambos lados respecto a x y trata y como y(x), por lo que aparece y′. Reordena para aislarla; vuelve a derivar para órdenes superiores.',
    'La derivación logarítmica toma ln de ambos lados para simplificar productos, cocientes y potencias variables; deriva y despeja y′ al final.',
  ],
  [
    'L’Hôpital permite derivar numerador y denominador en las formas 0/0 e ∞/∞ si se cumplen sus condiciones. Comprueba la forma indeterminada antes de aplicarla.',
    'Reescribe 0·∞ como cociente, combina ∞−∞ y usa logaritmos para potencias indeterminadas antes de aplicar L’Hôpital.',
    'En razones relacionadas, dibuja la situación, escribe una relación entre variables y deriva respecto al tiempo. Sustituye los datos después de derivar.',
    'Los extremos pueden aparecer en puntos críticos donde f′=0 o no existe, además de los extremos del intervalo. Evalúa candidatos en el contexto correcto.',
    'El signo de f′ indica crecimiento y decrecimiento. Un cambio de signo en un punto crítico ayuda a clasificar un máximo o mínimo local.',
    'Rolle requiere continuidad en [a,b], derivabilidad en (a,b) y f(a)=f(b). El teorema del valor medio asegura una pendiente tangente igual a la secante.',
    'La segunda derivada informa sobre concavidad: positiva indica cóncava hacia arriba y negativa, hacia abajo. Un punto de inflexión requiere cambio de concavidad.',
    'Para bosquejar, reúne dominio, interceptos, asíntotas, signos de f′ y f″, extremos e inflexiones antes de dibujar.',
    'En optimización define variables, dibuja y traduce las restricciones. Escribe la cantidad que se maximiza o minimiza como función de una variable.',
    'Deriva la función objetivo, encuentra candidatos y verifica que sean extremos y respeten el dominio y las restricciones del problema.',
    'La linealización aproxima f(x) cerca de a usando la recta tangente: f(a)+f′(a)(x−a). La aproximación mejora cuando x está cerca de a.',
    'El diferencial dy=f′(x)dx estima un cambio pequeño en y. Compara dy con el cambio real para entender el tamaño del error.',
    'En movimiento, posición, velocidad y aceleración son derivadas sucesivas. Relaciona cada signo con dirección y cambio de rapidez.',
    'En problemas mixtos, decide si buscas límites, tasas, extremos o forma de gráfica antes de elegir una técnica de derivación.',
    'El simulacro final reúne los conceptos clave. Resuélvelo sin apuntes, registra los errores y vuelve a las sesiones que quieras reforzar.',
  ],
  [
    'Repasa operaciones, fracciones, signos y potencias. Si un cálculo se atasca, vuelve a escribirlo con pasos explícitos antes de continuar.',
    'Practica ecuaciones y factorización comprobando cada respuesta al sustituirla en la expresión original.',
    'Combina dominio, rango, transformaciones e inversas. Anota restricciones antes de componer o invertir funciones.',
    'Alterna círculo unitario, identidades, exponentes y logaritmos; justifica los valores notables en vez de memorizarlos sin contexto.',
    'Resuelve límites algebraicos sin elegir un método de antemano: primero identifica si puedes sustituir o si aparece una indeterminación.',
    'Comprueba límites laterales, continuidad y límites trigonométricos, cuidando usar radianes y distinguir el valor de la función de su límite.',
    'Deriva una función desde el cociente incremental y comprueba si el resultado concuerda con la pendiente geométrica.',
    'Elige entre regla de potencia, producto, cociente o cadena identificando la estructura antes de escribir los pasos.',
    'Mezcla funciones compuestas e implícitas. Deja visible la función interior y cada término con y′ para no perder factores.',
    'Usa f′ para crecimiento y extremos y f″ para concavidad. Comprueba cambios de signo, no solo ceros.',
    'Formula problemas de optimización y aproximación con unidades. Al final verifica que el valor tenga sentido en la situación.',
    'Haz una evaluación mixta, anota tus temas fuertes y débiles y diseña el siguiente paso de estudio antes de comenzar Cálculo Integral.',
  ],
];

const recommendedVideoIds = [
  '6f40XK7nssY', '9uXLSnFLf7Y', 'WMKpGa2jLFE', 'NdD1_cYgRwg', 'kN1lgy6fPVU', 'yhdmoH_lyeU',
  '_0vaN7XMUsg', 'G-ym95yl3Es', 'esbREDCXTpM', 'xZHGl-RUqHs', 'IHblqjW8RY8', 'ZC67c5ar9mA',
  'k-7tBku8l9E', 'p8NP1YjPY-E', 'Lro3Sk4M21s', 'TO-cXk8UckA', 'DJM23R7gJik', 'O6QqU-J6iO4',
  'TbzqWgvfh4Y', 'tPma8FP9igI', 'IPEh_-JYBh0', '9zXjR45lOUo', 'fD_u6mZzFRM', 'edE5Y1kOgFw',
  'gnAdna_tLK0', 'iZ4guTg3tXg', 'IVdyREpp8HI', 'AfEqhXwdkNI', '4s5lJ6Le4Mo', 'rldGZ2jgr5A',
  'L5GNg9a_gSc', 'PbvKVSWyvpI', 'NmXZNzQWi0o', '8zVW0U2jn8U', 'LMRNeeBzC3M', 'pZTuEHrnOMg',
  'P1IsGa6aKjs', '0sQBMRuvOMA', '_QG5OjqoSVw', 'AhkCVhHNLoM', 'anzGLXxZnDg', '7c4wBd2Iko8',
  'GIJbt2flg9Q', 'YSlhfvVjXdQ', 'mFFOqukc-wU', '1YeuMzwNfOs', 'GVHjAG2ELCs', 'U7onW7mMzLM',
  'KoiboctCpDU', 'aVNa-J8iB5I', 'nTY64wRlczA', 'Qy43IpOBB0o', 'cQuWrhTArgA', '-ERPBH3KAPY',
  'm_5-WS9Nd68', 'jvfhWPiaNbc', 'DGs3yMfWffA', '-FHBpB7Uw_c', 'c-dalVbuZtc', 't7uD6sqjQT0',
  'sE5jdoJd97g', 'e8Bm3HvfTM0', '5iawHvi-RQk', 'Vwsptj6MtwI', 'FwbkU23Pv7s', 'wj5aafr8dqI',
  'rRj-n4rTW74', 'ZmMQFgyOmXU', 'gioBBELJ-6U', '9jdFX9yxcr0', '97sXPGfuOfk', '4NWw3D6LNJk',
  'sicLZegG2eY', 'BygK11QxQnA', 'ZKArjt8qFZw', 'kcWwLcvb2-4', 'uLtdTbNeZpw', 'SCbkQD9LcRs',
  'U7onW7mMzLM', 'aVNa-J8iB5I', 'gKcX4_cWJyY', '_069dqLKsxQ', 'xTE5Sxuhgb4', '6wAYfCoBMfU',
];

let nextNumber = 1;
export const sessions = levels.flatMap((level) => level.sessions.map((title, index) => {
  const number = nextNumber++;
  const videoId = recommendedVideoIds[number - 1];
  if (!videoId) throw new Error(`Falta el video recomendado para la sesión ${number}.`);
  return {
    id: `session-${number}`,
    number,
    level: level.id,
    title,
    videoId,
    explanation: sessionExplanations[level.id][index],
    objective: `Al terminar podrás resolver ejercicios de ${title.toLowerCase()} con un procedimiento que puedas explicar sin mirar la solución.`,
  };
}));

export const weeklyPlan = [
  ['1', 'Aritmética y fundamentos'],
  ['2', 'Álgebra: expresiones y factorización'],
  ['3', 'Ecuaciones, sistemas e inecuaciones'],
  ['4', 'Plano cartesiano y dominio de funciones'],
  ['5', 'Operaciones, composición y funciones inversas'],
  ['6', 'Polinomios, racionales y trigonometría'],
  ['7–8', 'Trigonometría, exponenciales y logaritmos'],
  ['9', 'Límites y formas indeterminadas'],
  ['10', 'Límites al infinito y continuidad'],
  ['11', 'Definición y primeras reglas de derivación'],
  ['12', 'Reglas de derivación y regla de la cadena'],
  ['13', 'L’Hôpital, tasas relacionadas y extremos'],
  ['14', 'Gráficas, optimización y simulacro final'],
];

const question = (prompt, answer, solution) => ({ prompt, answer, solution });
export function makeExercises(level, sessionNumber) {
  if (level === 8) {
    return Array.from({ length: 10 }, (_, index) => makeExercises(index % 8, sessionNumber)[index % 10]);
  }

  const n = (sessionNumber * 3) % 7 + 3;
  const m = (sessionNumber * 5) % 6 + 2;

  if (level === 0) {
    const operations = [
      question(`Calcula ${n} + ${m}.`, n + m, `${n} + ${m} = ${n + m}.`),
      question(`Calcula ${n + 4} − ${m}.`, n + 4 - m, `${n + 4} − ${m} = ${n + 4 - m}.`),
      question(`Calcula (−${n}) × (−${m}).`, n * m, `Dos negativos multiplicados dan positivo: ${n} × ${m} = ${n * m}.`),
      question(`Calcula ${n * 2} ÷ (−${2}).`, -n, `${n * 2} ÷ (−2) = −${n}.`),
      question('Calcula 1/2 + 1/4 y escribe el resultado decimal.', 0.75, `1/2 = 2/4; entonces 2/4 + 1/4 = 3/4 = 0.75.`),
      question(`¿Cuánto es el ${m * 10}% de ${n * 10}?`, n * m, `${m * 10}% = ${m}/10; ${n * 10} × ${m}/10 = ${n * m}.`),
      question(`Calcula 2³ + ${m}.`, 8 + m, `2³ + ${m} = 8 + ${m} = ${8 + m}.`),
      question(`Calcula √${n * n}.`, n, `La raíz cuadrada principal de ${n * n} es ${n}.`),
      question(`Calcula |−${n}| − ${m}.`, Math.abs(-n) - m, `|−${n}| = ${n}; ${n} − ${m} = ${n - m}.`),
      question(`Calcula ${n} + 2 × ${m}.`, n + 2 * m, `Primero la multiplicación: ${n} + ${2 * m} = ${n + 2 * m}.`),
    ];
    return operations;
  }

  if (level === 1) {
    const root = n - 2;
    return [
      question(`Reduce 3x + 2x. ¿Cuál es el coeficiente de x?`, 5, `3x + 2x = 5x.`),
      question(`Evalúa 2x² − 3x + 1 cuando x = 2.`, 3, `2(2²) − 3(2) + 1 = 8 − 6 + 1 = 3.`),
      question(`Evalúa (x + 3)² cuando x = 2.`, 25, `(2 + 3)² = 5² = 25.`),
      question(`La ecuación x² − ${m * m} = 0 tiene dos raíces. ¿Cuál es la raíz positiva?`, m, `x² = ${m * m}; por tanto, x = ±${m} y la raíz positiva es ${m}.`),
      question(`Resuelve ${m}x + 2 = ${m * root + 2}. Escribe x.`, root, `${m}x = ${m * root}; x = ${root}.`),
      question(`¿Cuál es la raíz mayor de (x − ${m})(x − ${n}) = 0?`, Math.max(m, n), `Las raíces son ${m} y ${n}; la mayor es ${Math.max(m, n)}.`),
      question(`Si x + y = 7 y y = 3, ¿cuánto vale x?`, 4, `Sustituye y = 3: x + 3 = 7; x = 4.`),
      question(`Resuelve 2x − 4 < 8. ¿Cuál es el límite superior de x?`, 6, `2x < 12; al dividir entre 2: x < 6.`),
      question(`Resuelve √(x + 4) = 3. Escribe x.`, 5, `Eleva al cuadrado: x + 4 = 9; x = 5.`),
      question(`La solución mayor de |x − 2| = 3, ¿cuál es?`, 5, `x − 2 = 3 o −3; las soluciones son 5 y −1. La mayor es 5.`),
    ];
  }

  if (level === 2) {
    return [
      question('¿Cuál es la distancia entre (0, 0) y (3, 4)?', 5, `d = √(3² + 4²) = √25 = 5.`),
      question('¿Cuál es la coordenada x del punto medio entre (2, 1) y (8, 5)?', 5, `(2 + 8)/2 = 5.`),
      question('Calcula la pendiente entre (1, 2) y (3, 8).', 3, `m = (8 − 2)/(3 − 1) = 6/2 = 3.`),
      question(`Si y = ${m}x + 2, ¿cuánto vale y cuando x = 3?`, m * 3 + 2, `${m}(3) + 2 = ${m * 3 + 2}.`),
      question(`Si f(x) = x² + ${m}, calcula f(3).`, 9 + m, `f(3) = 3² + ${m} = ${9 + m}.`),
      question('Si f(x) = 2x + 1 y g(x) = x + 3, ¿cuánto vale f(g(2))?', 11, `g(2) = 5; f(5) = 2(5) + 1 = 11.`),
      question(`¿Qué valor de x se excluye del dominio de f(x) = 1/(x − ${m})?`, m, `El denominador no puede ser cero: x − ${m} ≠ 0, así que x ≠ ${m}.`),
      question(`Si g(x) = x² y h(x) = g(x) + 4, ¿cuánto vale h(3)?`, 13, `h(3) = 3² + 4 = 13.`),
      question(`Si f(x) = 2x + 3, ¿qué x produce f(x) = 11?`, 4, `2x + 3 = 11; 2x = 8; x = 4.`),
      question('¿Cuál es la pendiente de una recta paralela a y = 4x − 2?', 4, `Las rectas paralelas tienen la misma pendiente: 4.`),
    ];
  }

  if (level === 3) {
    return [
      question('¿Cuál es la coordenada x del vértice de f(x) = x² − 6x + 5?', 3, `xᵥ = −b/(2a) = 6/2 = 3.`),
      question('Evalúa x³ − 2x cuando x = 2.', 4, `2³ − 2(2) = 8 − 4 = 4.`),
      question(`¿En qué x tiene asíntota vertical f(x) = 1/(x − ${m})?`, m, `El denominador se anula en x = ${m}.`),
      question('Evalúa |x − 2| cuando x = 7.', 5, `|7 − 2| = 5.`),
      question('¿Cuánto vale sen(30°)? Escribe un decimal.', 0.5, `sen(30°) = 1/2 = 0.5.`),
      question('¿Cuántos grados son π/3 radianes?', 60, `(π/3) × (180°/π) = 60°.`),
      question('Si sen²(x) + cos²(x) = ?, escribe el valor.', 1, `La identidad pitagórica da sen²(x) + cos²(x) = 1.`),
      question('Calcula 2³.', 8, `2³ = 2 × 2 × 2 = 8.`),
      question('Si log₂(8) = x, ¿cuánto vale x?', 3, `2³ = 8, así que log₂(8) = 3.`),
      question('Una función logística va de 0 a L. ¿Qué fracción de L alcanza en su punto medio?', 0.5, `En el punto medio de la curva logística simétrica, el valor es L/2; como fracción de L, es 0.5.`),
    ];
  }

  if (level === 4) {
    return [
      question(`Calcula lim x→${m} (x² + 2x).`, m * m + 2 * m, `El polinomio es continuo: ${m}² + 2(${m}) = ${m * m + 2 * m}.`),
      question(`Calcula lim x→${m} (x² − ${m * m})/(x − ${m}).`, 2 * m, `Factoriza: (x − ${m})(x + ${m}); al cancelar, queda x + ${m}. El límite es ${2 * m}.`),
      question('Calcula lim x→4 (x − 4)/(√x − 2).', 4, `Racionaliza o factoriza: (x − 4) = (√x − 2)(√x + 2); el límite es 2 + 2 = 4.`),
      question('Calcula lim x→0 sen(4x)/(2x).', 2, `Reescribe como 2 · sen(4x)/(4x); el límite notable es 2.`),
      question('Calcula lim x→∞ (3x² + 1)/(2x² − 4).', 1.5, `Los grados son iguales; el límite es el cociente de coeficientes principales: 3/2 = 1.5.`),
      question('Una función tiene límite por izquierda 2 y por derecha 5. ¿Existe el límite bilateral? (1 = sí, 0 = no)', 0, `Los límites laterales no coinciden (2 ≠ 5), así que no existe el bilateral.`),
      question('¿Cuál es el límite por la derecha de 1/(x − 2) cuando x→2⁺? (1 = +∞, −1 = −∞)', 1, `A la derecha de 2, x − 2 es positivo y muy pequeño; el cociente tiende a +∞.`),
      question('Si f(x) = (x² − 1)/(x − 1) para x ≠ 1, ¿qué valor debe tener f(1) para ser continua?', 2, `Para x ≠ 1, f(x) = x + 1; el límite en 1 es 2.`),
      question('Calcula lim x→0 x² sen(1/x).', 0, `−x² ≤ x²sen(1/x) ≤ x²; por el teorema del sándwich, el límite es 0.`),
      question('¿Cuál es lim x→3 (2x + 1)?', 7, `Sustituye en el polinomio: 2(3) + 1 = 7.`),
    ];
  }

  if (level === 5) {
    return [
      question(`Usa la definición: si f(x)=x², ¿cuánto vale f′(${m})?`, 2 * m, `[((${m}+h)² − ${m}²)/h] = 2${m} + h; al tomar h→0 queda ${2 * m}.`),
      question('¿Cuál es la pendiente tangente a f(x) = x³ en x = 2?', 12, `f′(x) = 3x²; f′(2) = 12.`),
      question('Si la pendiente tangente es 2 en x = 1, ¿cuál es la pendiente de la normal?', -0.5, `La pendiente normal es el recíproco negativo: −1/2 = −0.5.`),
      question('Si s(t) = t² + 3t, ¿cuál es la velocidad instantánea cuando t = 2?', 7, `v(t) = s′(t) = 2t + 3; v(2) = 7.`),
      question('Si f(x) = 2x + 1, ¿cuánto vale f′(4)?', 2, `La pendiente de la recta y = 2x + 1 es constante: 2.`),
      question('¿Cuál es la pendiente de la tangente a y = |x| por la derecha en x = 0?', 1, `Para x > 0, |x| = x; la pendiente por la derecha es 1.`),
      question('Calcula la pendiente secante de f(x) = x² entre x = 1 y x = 3.', 4, `(f(3) − f(1))/(3 − 1) = (9 − 1)/2 = 4.`),
      question('Si s(t) = t³, ¿cuál es la aceleración cuando t = 2?', 12, `v = 3t² y a = 6t; a(2) = 12.`),
      question('Si f es diferenciable en x = 2 y f(2) = 9, ¿cuánto vale lim x→2 f(x)?', 9, `La diferenciabilidad implica continuidad: el límite es f(2) = 9.`),
      question('¿Cuál es la derivada de una función constante?', 0, `Una constante no cambia; su razón de cambio es 0.`),
    ];
  }

  if (level === 6) {
    return [
      question('Si f(x) = 3x⁴, ¿cuánto vale f′(2)?', 96, `f′(x) = 12x³; f′(2) = 96.`),
      question('Si f(x)=x² y g(x)=x+1, ¿cuánto vale (fg)′(1)?', 5, `f′g + fg′ = 2(2) + 1(1) = 5.`),
      question('Si f(x)=x²/(x+1), ¿cuánto vale f′(1)?', 0.75, `[(2x)(x+1) − x²]/(x+1)² en x=1 = 3/4 = 0.75.`),
      question('¿Cuánto vale (sen x)′ cuando x = 0?', 1, `La derivada de sen x es cos x; cos(0) = 1.`),
      question('¿Cuánto vale la derivada de e^(2x) cuando x = 0?', 2, `Por regla de la cadena: 2e^(2x); en 0 da 2.`),
      question('¿Cuánto vale la derivada de ln(x) cuando x = e?', 1 / Math.E, `d(ln x)/dx = 1/x; en e es 1/e ≈ 0.36788.`),
      question('¿Cuánto vale la derivada de (3x + 1)² cuando x = 1?', 24, `2(3x + 1)·3; en x=1: 2(4)(3) = 24.`),
      question('En x² + y² = 25, ¿cuánto vale dy/dx en (3, 4)?', -0.75, `2x + 2y·y′ = 0; y′ = −x/y = −3/4 = −0.75.`),
      question('Si f(x) = x⁴, ¿cuánto vale f″(2)?', 48, `f′ = 4x³ y f″ = 12x²; f″(2) = 48.`),
      question('¿Cuánto vale la derivada de x³ ln(x) en x = 1?', 1, `3x²ln(x) + x²; en 1: 0 + 1 = 1.`),
    ];
  }

  return [
    question('Calcula lim x→0 sen(x)/x.', 1, `Es el límite trigonométrico notable: 1.`),
    question('Si A = πr², ¿cuánto vale dA/dt cuando r = 2 y dr/dt = 3?', 12 * Math.PI, `dA/dt = 2πr·dr/dt = 2π(2)(3) = 12π.`),
    question('¿Cuál es el número crítico de f(x) = x² − 6x?', 3, `f′ = 2x − 6 = 0; x = 3.`),
    question('Para f(x)=x² en [0,2], ¿cuál es la pendiente del valor medio?', 2, `(f(2)−f(0))/(2−0) = 4/2 = 2.`),
    question('¿Es f(x)=x² creciente en x=2? (1 = sí, −1 = no)', 1, `f′(2) = 4 > 0; la función crece localmente.`),
    question('¿Es f(x)=x³ cóncava hacia arriba en x=2? (1 = sí, −1 = no)', 1, `f″(x)=6x; f″(2)=12 > 0.`),
    question('¿En qué x tiene punto de inflexión f(x)=x³?', 0, `f″(x)=6x cambia de signo en x=0.`),
    question('Un rectángulo tiene perímetro 20. ¿Cuánto mide cada lado si su área es máxima?', 5, `El máximo ocurre en el cuadrado: cada lado es 20/4 = 5.`),
    question('Linealiza f(x)=x² cerca de x=2. ¿Qué valor aproximado obtienes para f(2.1)?', 4.4, `L(x)=4+4(x−2); L(2.1)=4.4.`),
    question('Si y=x², ¿cuánto vale dy cuando x=3 y dx=0.1?', 0.6, `dy = 2x·dx = 2(3)(0.1) = 0.6.`),
  ];
}

export function makeLevelExam(levelId) {
  const bank = sessions
    .filter((session) => session.level === levelId)
    .flatMap((session) => makeExercises(levelId, session.number).map((exercise) => ({ ...exercise, sessionTitle: session.title })));

  if (bank.length < 10) return [];
  return Array.from({ length: 10 }, (_, index) => bank[Math.floor(index * bank.length / 10)]);
}

export function getVideoLinks(session) {
  return [{
    id: session.videoId,
    label: 'Ver video recomendado en YouTube',
    href: `https://www.youtube.com/watch?v=${session.videoId}`,
  }];
}