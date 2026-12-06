// English is the exam language. Arabic supports understanding, not question translation.
const EXAM_TERMS={};
function term(id,en,ar,aliases=[]){EXAM_TERMS[id]={id,en,ar,aliases};}
term('ai','Artificial Intelligence (AI)','المجال الأوسع للأنظمة التي تؤدي مهام تحتاج ذكاءً.', ['الذكاء الاصطناعي']);
term('kbs','Knowledge-Based System (KBS)','نظام يفصل المعرفة الرمزية عن آلية الاستدلال.',['نظام قائم على المعرفة','النظم القائمة على المعرفة']);
term('es','Expert System (ES)','برنامج يستخدم خبرة متخصصة لحل مشكلات في مجال محدد.',['النظام الخبير','النظم الخبيرة','نظام خبير','نظم خبيرة']);
term('ml','Machine Learning','تعلّم الأنماط من أمثلة وبيانات بدل كتابة كل قاعدة صراحةً.',['تعلّم الآلة','التعلم الآلي']);
term('kb','Knowledge Base','مخزن حقائق المجال وعلاقاته وقواعده؛ هو ما يعرفه النظام.',['قاعدة المعرفة','قاعدة معرفة','مخزن المعرفة']);
term('engine','Inference Engine','الجزء الذي يطبق القواعد على الحقائق للوصول إلى نتائج.',['محرك الاستدلال']);
term('ui','User Interface','جسر إدخال المستخدم للمعلومات وعرض نتائج النظام.',['واجهة المستخدم']);
term('wm','Working Memory','حقائق الحالة الحالية وما اشتقه النظام أثناء حلها.',['الذاكرة العاملة','الذاكرة الحالية']);
term('factual','Factual Knowledge','حقائق ومعرفة مقبولة لدى خبراء المجال.',['المعرفة الواقعية','المعرفة الحقائقية']);
term('heuristic','Heuristic Knowledge','تقديرات وقواعد عملية مستمدة من خبرة المختص.',['المعرفة الاستكشافية']);
term('shell','Expert System Shell','أدوات جاهزة لبناء نظام خبير، تضيف لها معرفة المجال.');
term('explanation','Explanation Facility','يوضح كيف وصل النظام للنتيجة ولماذا طرح سؤالًا.',['وحدة التفسير','نظام التفسير']);
term('facts','Facts','معلومات معلومة عن المجال أو الحالة الحالية.',['الحقائق']);
term('rules','Rules','شروط تربط الحقائق باستنتاج أو إجراء.',['القواعد']);
term('ke','Knowledge Engineering','استخراج خبرة المختص وتمثيلها وتنفيذها واختبارها في نظام.',['هندسة المعرفة','هندسة معرفة']);
term('acquisition','Knowledge Acquisition','الحصول على الحقائق والقواعد والاستراتيجيات من خبراء ومصادر.',['اكتساب المعرفة','استخراج المعرفة']);
term('kr','Knowledge Representation','صياغة المعرفة بصورة يستطيع الكمبيوتر تخزينها واستخدامها.',['تمثيل المعرفة','تمثيل معرفة']);
term('knowledgeEngineer','Knowledge Engineer','الشخص الذي يسأل الخبير ويحوّل خبرته لتمثيل قابل للتنفيذ.',['مهندس المعرفة']);
term('domainExpert','Domain Expert','المتخصص الذي يمتلك خبرة المجال المطلوب.',['خبير المجال']);
term('problemDomain','Problem Domain','المشكلة أو مجال التطبيق الذي تريد حلّه.',['مجال المشكلة']);
term('knowledgeDomain','Knowledge Domain','المعلومات والخبرة اللازمة لحل المشكلة.',['مجال المعرفة']);
term('productions','Production Rules','تمثيل المعرفة بصيغة IF condition THEN conclusion/action.',['قواعد الإنتاج']);
term('frames','Frames','تمثيل الأشياء بنماذج لها خصائص وقيم وقيم افتراضية.',['الأطر','الإطارات']);
term('semantic','Semantic Networks','عقد للمفاهيم وروابط مسمّاة للعلاقات بينها.',['الشبكات الدلالية','الشبكة الدلالية','شبكة دلالية']);
term('ontology','Ontology','تعريف منظم لمفاهيم المجال والعلاقات بينها.');
term('verification','Verification','هل نُفّذ النظام وفق المواصفات؟');
term('validation','Validation','هل يحل النظام المشكلة المقصودة بصورة مقبولة واقعيًا؟',['التحقق من الصلاحية']);
term('data','Data','قيم ومشاهدات خام قبل تنظيمها ووضعها في سياق.',['البيانات','بيانات']);
term('information','Information','بيانات أعطتها المعالجة والسياق معنى مفيدًا.',['المعلومات','معلومات','المعلومة']);
term('knowledge','Knowledge','فهم وخبرة وبصيرة تتيح استخدام المعلومات.',['المعرفة','معرفة']);
term('wisdom','Wisdom','استخدام المعرفة والحكم لاختيار تصرف مناسب.',['الحكمة','حكمة']);
term('quantitative','Quantitative Data','بيانات تُعبّر عن عدد أو قياس.',['البيانات الكمية']);
term('qualitative','Qualitative Data','بيانات تصف صفة أو فئة أو اتجاهًا.',['البيانات النوعية']);
term('primary','Primary Data','يجمعها الباحث مباشرة للغرض الحالي.',['البيانات الأولية']);
term('secondary','Secondary Data','موجودة مسبقًا ويعيد الباحث استخدامها؛ قد تكون غير منشورة.',['البيانات الثانوية']);
term('processing','Data Processing','تحويل البيانات الخام إلى معلومات قابلة للاستخدام.',['معالجة البيانات']);
term('preparation','Data Preparation / Validation','فحص صحة البيانات وصلتها بالمطلوب وتصحيح أخطائها.');
term('sorting','Sorting','ترتيب البيانات النظيفة بحسب خصائص مشتركة.');
term('storage','Storage','حفظ البيانات ووصفها للرجوع إليها لاحقًا.',['التخزين']);
term('descriptive','Descriptive Statistics','وصف البيانات الموجودة دون تعميم تلقائي على المجتمع.',['الإحصاء الوصفي','الإحصاء وصفي']);
term('inferential','Inferential Statistics','الاستدلال عن المجتمع باستخدام عينة وشروط مناسبة.',['الإحصاء الاستدلالي']);
term('associative','Associative Statistics','دراسة العلاقات بين المتغيرات؛ العلاقة وحدها لا تثبت السبب.',['الإحصاء الترابطي']);
term('centre','Central Tendency','مركز القيم: Mean أو Median أو Mode.',['النزعة المركزية']);
term('variability','Variability / Dispersion','مدى انتشار القيم، مثل Variance وStandard Deviation.',['التشتت']);
term('distribution','Distribution','تكرار القيم وكيفية توزيعها.',['التوزيع']);
term('relational','Relational Database','جداول تمثل العلاقات؛ الصف Tuple والعمود Attribute.',['قاعدة بيانات علائقية','قاعدة البيانات العلائقية']);
term('document','Document-Oriented Database','تخزّن سجلات كمستندات شبيهة بـJSON.',['قاعدة بيانات مستندية']);
term('graphDB','Graph Database','تخزّن Nodes وEdges وProperties للعلاقات.',['قاعدة بيانات رسومية']);
term('hypertext','Hypertext Database','محتوى مترابط تنتقل بينه بروابط.',['قاعدة بيانات نص فائق']);
term('operational','Operational Database','تدعم المعاملات اليومية والتحديثات اللحظية.',['قاعدة بيانات تشغيلية']);
term('distributed','Distributed Database','بيانات موزعة على عدة أجهزة أو مواقع.',['قاعدة بيانات موزعة']);
term('flat','Flat-File Database','ملف أو جدول واحد، مثل CSV أو TSV.',['ملف مسطح']);
term('epistemology','Epistemology','دراسة طبيعة المعرفة ومصدرها وصحتها وحدودها.',['علم المعرفة']);
term('priori','A Priori Knowledge','تبريرها بالمنطق مستقل عن التجربة الحسية.',['المعرفة القبلية','معرفة قبلية']);
term('posteriori','A Posteriori Knowledge','تُكتسب أو تُبرر بالملاحظة والتجربة.',['المعرفة التجريبية','معرفة تجريبية']);
term('procedural','Procedural Knowledge','معرفة كيفية أداء شيء: knowing how.',['المعرفة الإجرائية','معرفة إجرائية']);
term('declarative','Declarative Knowledge','حقائق قابلة للتعبير: knowing that.',['المعرفة التصريحية','معرفة تصريحية']);
term('tacit','Tacit Knowledge','خبرة شخصية يصعب وصفها ونقلها بالكامل.',['المعرفة الضمنية','معرفة ضمنية']);
term('explicit','Explicit Knowledge','يمكن صياغتها وتوثيقها ومشاركتها بوضوح.',['المعرفة الصريحة','المعرفة المعلنة','معرفة صريحة']);
term('meta','Metaknowledge','معرفة ما تعرفه وحدود ما لا تعرفه.',['ما وراء المعرفة','ماوراء المعرفة']);
term('dikw','DIKW Pyramid','Data ثم Information ثم Knowledge ثم Wisdom.',['هرم المعرفة']);
term('oav','Object–Attribute–Value (OAV)','ثلاثية: الشيء ثم الخاصية ثم قيمة الخاصية.');
term('slots','Slots','أسماء الخصائص أو الخانات في Frame.',['الخانات']);
term('fillers','Fillers','القيم التي تملأ خانات Frame.');
term('default','Default Value','قيمة تستخدم عند عدم وجود قيمة خاصة، ويمكن تجاوزها.',['القيمة الافتراضية','القيم الافتراضية']);
term('venn','Venn Diagram','رسم يوضح احتواء المجموعات واتحادها وتقاطعها.',['مخطط فن']);
term('proposition','Proposition','جملة خبرية لها قيمة True أو False.',['القضية','القضايا']);
term('connectives','Logical Connectives','AND وOR وNOT وIMPLIES وIFF تربط الجمل المنطقية.',['الروابط المنطقية']);
term('implication','Implication (P → Q)','تكذب فقط عندما تكون P=True وQ=False.',['الشرطية']);
term('biconditional','Biconditional (P ↔ Q)','تصْدق عندما تتساوى قيمتا P وQ.',['التكافؤ']);
term('truthTable','Truth Table','جدول لكل احتمالات قيم الصدق ونتائجها.',['جدول الصدق','جداول الصدق']);
term('graph','Graph','مجموعة Vertices وروابط Edges بينها.');
term('vertices','Vertices / Nodes','الأشياء أو الحالات التي يمثلها الرسم.',['العقد']);
term('edges','Edges','الروابط بين العقد.',['الحواف']);
term('degree','Degree','عدد الحواف المتصلة بالعقدة في الرسم غير الموجه.',['درجة العقدة']);
term('path','Simple Path','مسار لا يكرر أي عقدة.',['المسار البسيط','مسار بسيط']);
term('circuit','Circuit','مسار مغلق يعود إلى نقطة البداية.');
term('euler','Eulerian Circuit','يمر بكل Edge مرة واحدة ويعود إلى البداية.',['دائرة Euler','دائرة أويلر']);
term('hamilton','Hamiltonian Circuit','يزور كل Vertex مرة واحدة ثم يعود إلى البداية.',['دائرة Hamilton','دائرة هاملتون']);
term('connected','Connected Graph','يوجد مسار بين أي عقدتين فيه.');
term('tree','Tree','رسم Connected وAcyclic.',['الشجرة']);
term('root','Root','العقدة التي يبدأ منها ترتيب الشجرة.',['الجذر']);
term('leaf','Leaf Node','عقدة ليس لها Children.',['العقدة الورقية','عقدة ورقية']);
term('binary','Binary Tree','كل عقدة لها طفلان كحد أقصى.',['الشجرة الثنائية','شجرة ثنائية']);
term('degenerate','Degenerate Tree','سلسلة واحدة؛ كل عقدة داخلية لها طفل واحد.',['شجرة منحلة','شجرة منحلّة']);
term('syntax','Syntax','قواعد بناء الصيغة؛ هل هي مكتوبة بصورة سليمة؟');
term('semantics','Semantics','معنى الصيغة وقيمة صدقها تحت تفسير.');
term('wff','Well-Formed Formula (WFF)','صيغة مكتملة نحويًا، وقد تكون كاذبة في نموذج معيّن.');
term('pl','Propositional Logic (PL)','يتعامل مع الجمل الكاملة كرموز لها قيم صدق.',['منطق القضايا']);
term('fol','First-Order Logic (FOL)','يمثل الأشياء وصفاتها وعلاقاتها والمكمّمات.',['منطق الرتبة الأولى','منطق المحمولات']);
term('constant','Constant','اسم يشير إلى شيء محدد في المجال.',['الثوابت']);
term('variable','Variable','رمز يمثل عنصرًا يمكن تعيينه من المجال.',['المتغيرات']);
term('function','Function','تأخذ أشياء وترجع شيئًا، مثل motherOf(John).',['الدوال']);
term('predicate','Predicate','يعبر عن خاصية أو علاقة، مثل Human(x).',['المحمولات','المحمول']);
term('term','Term','تعبير يشير لشيء: Constant أو Variable أو Function application.');
term('atomic','Atomic Formula','Predicate مطبق على Terms، بدون روابط أو مكمّمات.',['الصيغة الذرية','الجملة الذرية']);
term('quantifiers','Quantifiers (∀, ∃)','∀ تعني لكل عنصر، و∃ تعني يوجد عنصر واحد على الأقل.',['المكمّمات','المكممات']);
term('model','Model M = (D, I)','مجال غير فارغ وتفسير يحدد معنى الرموز.',['النموذج المنطقي']);
term('interpretation','Interpretation','يخصص أشياء للثوابت وعلاقات للمحمولات ودوال لرموز الدوال.',['التفسير المنطقي']);
term('unification','Unification','إيجاد تعويض يجعل عبارتين متطابقتين.',['التوحيد']);
term('substitution','Substitution (θ)','استبدال متغيرات بحدود مناسبة، بصورة متسقة.',['التعويض']);
term('arity','Arity','عدد Arguments؛ لازم يتساوى في عبارتي Unification.');
term('match','Match','مطابقة شروط IF مع حقائق Working Memory.',['المطابقة']);
term('conflictSet','Conflict Set','مجموعة القواعد التي تحققت شروطها وأصبحت جاهزة للتنفيذ.',['مجموعة التعارض']);
term('resolve','Conflict Resolution','اختيار القاعدة التي ستنفذ من المجموعة الجاهزة.',['حل التعارض']);
term('fire','Fire','تنفيذ THEN وتحديث الحقائق أو اتخاذ إجراء.');
term('forward','Forward Chaining','Data-driven: يبدأ من Facts ويشتق نتائج.',['التسلسل الأمامي','الاستدلال الأمامي']);
term('backward','Backward Chaining','Goal-driven: يبدأ من Goal ويبحث عن الأدلة الداعمة.',['التسلسل الخلفي','الاستدلال الخلفي']);
term('subgoal','Subgoal','شرط أصغر نحتاج إثباته لدعم Goal أكبر.',['الهدف الفرعي','الأهداف الفرعية']);
term('frontier','Frontier','العقد المكتشفة التي تنتظر الفحص.');
term('uninformed','Uninformed Search','بحث لا يستخدم تقديرًا إرشاديًا لمسافة الهدف.',['البحث غير الموجه']);
term('informed','Informed Search','بحث يستخدم Heuristic لتوجيه الاختيار.',['البحث الموجه']);
term('complete','Completeness','هل يجد حلًا إذا وُجد، تحت افتراضات الخوارزمية؟',['الاكتمال']);
term('optimal','Optimality','هل يضمن أفضل حل بالمقياس المحدد وتحت شروطه؟',['الأمثلية']);
term('dfs','Depth-First Search (DFS)','يستكشف العمق أولًا ثم يرجع لاستكشاف البدائل.',['البحث بالعمق']);
term('bfs','Breadth-First Search (BFS)','يستكشف مستوى كاملًا قبل الانتقال للمستوى التالي.',['البحث بالعرض']);
term('stack','Stack · LIFO / FILO','آخر عنصر يدخل هو أول عنصر يخرج.',['الستاك']);
term('queue','Queue · FIFO','أول عنصر يدخل هو أول عنصر يخرج.');
term('complexity','Time / Space Complexity','الوقت يقيس العمل، والمساحة تقيس الذاكرة المطلوبة.',['التعقيد الزمني','التعقيد المكاني']);
term('branching','Branching Factor (b)','أكبر عدد أبناء لعقدة في الشجرة.',['أقصى تفرع','عامل التفرع']);
term('depth','Depth (d / m)','d عمق أقرب هدف، وm أقصى عمق للشجرة.',['العمق']);
term('ucs','Uniform Cost Search (UCS)','يسحب أقل عقدة في مجموع تكلفة الطريق من البداية.',['البحث بالتكلفة الموحدة']);
term('priority','Priority Queue','طابور ترتبه الأولوية؛ في UCS ترتبه g(n).',['طابور أولوية']);
term('cost','Cumulative Path Cost · g(n)','مجموع تكلفة الحواف من Start إلى العقدة الحالية.',['التكلفة المتراكمة','تكلفة متراكمة']);
term('deduction','Deduction','نتيجة تلزم من مقدمات عبر قواعد سليمة؛ الصدق يحتاج مقدمات صادقة.',['الاستنباط']);
term('induction','Induction','تعميم من مشاهدات محددة، مع احتمال الخطأ.',['الاستقراء']);
term('abduction','Abduction','اقتراح تفسير محتمل للملاحظة، لا إثباته يقينيًا.');
term('fuzzy','Fuzzy Logic','منطق يسمح بدرجات بدل الاقتصار على صفر وواحد.',['المنطق الضبابي']);
term('aggregation','Aggregation','دمج مجموعات مخرجات القواعد الضبابية في مجموعة واحدة.');
term('defuzzification','Defuzzification','تحويل المجموعة الضبابية النهائية إلى قيمة محددة.',['إزالة التضبيب']);
term('cf','Certainty Factor (CF)','درجة ثقة من −1 إلى +1، وليست Probability.',['معامل اليقين','معاملات اليقين']);

const SECTION_TERMS={
1:[['ai','kbs','es'],['es','ml','rules'],['es','kb','heuristic'],['kb','engine','ui','wm','factual','heuristic'],['shell','explanation','acquisition','facts','rules']],
2:[['problemDomain','knowledgeDomain'],['acquisition','domainExpert','knowledgeEngineer','tacit'],['kr','productions','frames','semantic','ontology'],['verification','validation','explanation'],['ke','knowledgeEngineer','domainExpert']],
3:[['data','information','quantitative','qualitative','primary','secondary'],['processing','preparation','sorting','storage'],['descriptive','distribution','centre','variability'],['inferential','associative'],['relational','document'],['graphDB','hypertext'],['operational','distributed','flat'],['information','knowledge']],
4:[['kr','epistemology'],['priori','posteriori'],['procedural','declarative'],['tacit','explicit','meta'],['dikw','data','information','knowledge','wisdom'],['productions','rules','facts'],['semantic','vertices','edges']],
5:[['oav','frames','slots','fillers','default'],['venn','pl','fol'],['proposition','connectives','implication','biconditional','truthTable'],['knowledge','es','kb'],['graph','vertices','edges','degree','path','circuit'],['euler','degree','connected'],['hamilton','connected'],['tree','root','leaf','binary','degenerate']],
6:[['syntax','semantics','wff','pl'],['pl','fol','implication'],['constant','variable','function','predicate','term','atomic'],['quantifiers','fol'],['model','interpretation','fol'],['quantifiers','atomic','interpretation']],
7:[['unification','substitution','arity'],['match','conflictSet','wm'],['resolve','fire','wm'],['forward','facts','rules'],['backward','subgoal'],['forward','backward','explanation']],
8:[['frontier','uninformed','informed','complete','optimal'],['dfs','stack'],['dfs','complexity','branching','depth'],['bfs','queue'],['bfs','complete','optimal','complexity'],['dfs','bfs','ucs','branching','depth']],
9:[['ucs','cost','priority'],['ucs','priority','optimal'],['cost','ucs'],['priority','cost'],['complete','optimal','complexity','ucs']]
};
const EXAM_CHAPTER_TITLES=['Expert Systems Fundamentals','Knowledge Engineering','Data, Information & Knowledge','Knowledge Types & Representation','Frames, Logic & Graphs','Logic Representation: PL & FOL','Unification & Chaining','Uninformed Search: DFS & BFS','Uniform Cost Search'];
const arabicTerms=new Map(Object.values(EXAM_TERMS).flatMap(x=>x.aliases.map(alias=>[alias,x.en])));
const arabicTermPattern=new RegExp([...arabicTerms.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
function studyText(value){const text=t(value);if(lang!=='ar')return esc(text);return esc(text).replace(arabicTermPattern,word=>`<bdi lang="en" dir="ltr" class="technical-term">${esc(arabicTerms.get(word))}</bdi>`);}
function studyTitle(value){return lang==='ar'?`${esc(value.ar)}<span class="english-subtitle" lang="en" dir="ltr">${esc(value.en)}</span>`:esc(value.en);}
function sectionTermIds(c,i){return SECTION_TERMS[c.id][i];}
function termChips(c,i,interactive=true){const tag=interactive?'button':'span';return `<div class="exam-terms"><span class="term-label">${tr('Exam terms','مصطلحات الامتحان')}</span><div class="term-chips" dir="ltr">${sectionTermIds(c,i).map(id=>`<${tag} class="term-chip" lang="en" dir="ltr" ${interactive?`data-term="${id}" aria-label="${tr('Explain ','معنى ')}${esc(EXAM_TERMS[id].en)}"`:''}>${esc(EXAM_TERMS[id].en)}</${tag}>`).join('')}</div></div>`;}
function englishTermContext(id){for(const c of COURSE){const i=SECTION_TERMS[c.id].findIndex(ids=>ids.includes(id));if(i>=0)return c.sections[i].body.en.find(p=>p.toLowerCase().includes(EXAM_TERMS[id].en.replace(/\s*[·(].*$/,'').toLowerCase()))||c.sections[i].body.en[0];}return EXAM_TERMS[id].en;}
function termMeaning(item){return lang==='ar'?studyText(item.ar):esc(englishTermContext(item.id));}
function chapterTerms(c){const ids=[...new Set(SECTION_TERMS[c.id].flat())];return `<p class="muted">${tr('Keep the English term attached to its meaning. Open a term beside any lesson for a quick reminder.','اربط الاسم الإنجليزي بمعناه، علشان تعرفه فورًا في السؤال. تقدر تضغط على أي مصطلح جنب الشرح لمعناه بسرعة.')}</p><div class="term-dictionary">${ids.map(id=>`<article class="term-entry"><h2 lang="en" dir="ltr">${esc(EXAM_TERMS[id].en)}</h2><p>${termMeaning(EXAM_TERMS[id])}</p></article>`).join('')}</div>`;}
function openTerm(id){const item=EXAM_TERMS[id];if(!item)return;const dialog=$('#term-dialog');dialog.innerHTML=`<div class="dialog-head"><span class="eyebrow">${tr('EXAM TERMINOLOGY','مصطلح هتقابله في الامتحان')}</span><button data-act="closeTerm" class="icon-btn" aria-label="${tr('Close','إغلاق')}">×</button></div><h2 id="term-title" lang="en" dir="ltr">${esc(item.en)}</h2><p>${termMeaning(item)}</p>`;dialog.showModal();}
