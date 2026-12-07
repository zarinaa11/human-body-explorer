
/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057
Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
File: quiz.js
*/

// Форманың validation күйін тазарту функциясы
import { resetValidation } from "./validation.js";

// 1. СҰРАҚТАР БАЗАСЫ
// 7 тақырып × 15 сұрақ × 3 қиындық деңгейі = 315 нұсқа
// Формат: дұрыс жауап | Easy | Medium | Hard | Түсіндірме
const bankText = {
    // Адам органдары
    organs: `Heart|Which organ pumps blood?|Which organ has four chambers?|Which organ maintains systemic and pulmonary circulation by rhythmic contraction?|The heart pumps blood throughout the body.
Brain|Which organ controls thinking?|Which organ processes memories and sensory signals?|Which organ contains the cerebrum, cerebellum and brainstem?|The brain is the central control organ of the nervous system.
Lungs|Which organs help us breathe?|Which organs exchange oxygen and carbon dioxide?|Which organs contain alveoli surrounded by pulmonary capillaries?|The lungs exchange gases between air and blood.
Liver|Which organ makes bile?|Which organ stores glycogen and processes many nutrients?|Which organ carries out the urea cycle?|The liver produces bile and performs many metabolic functions.
Kidneys|Which organs produce urine?|Which organs regulate fluid and electrolyte balance?|Which organs contain nephrons that carry out glomerular filtration?|The kidneys filter blood and regulate fluid balance.
Stomach|Which organ mixes food with acid?|Which organ churns food into chyme?|Which organ contains parietal cells that secrete intrinsic factor?|The stomach mixes food with gastric secretions.
Pancreas|Which organ makes insulin?|Which organ produces insulin and digestive enzymes?|Which gland contains endocrine islets and exocrine acinar cells?|The pancreas has digestive and hormonal functions.
Skin|Which organ covers the outside of your body?|Which organ provides a barrier and helps regulate temperature?|Which organ consists of an epidermis and dermis?|Skin is the external protective organ.
Spleen|Which organ filters blood and helps fight infection?|Which lymphatic organ removes many aging red blood cells?|Which organ contains red pulp and white pulp?|The spleen filters blood and supports immune responses.
Bladder|Which organ stores urine?|Which hollow organ empties urine through the urethra?|Which pelvic organ contains the detrusor muscle?|The urinary bladder stores urine.
Thyroid|Which gland in the neck influences metabolism?|Which gland makes T3 and T4?|Which endocrine gland produces iodinated hormones in follicles?|The thyroid produces hormones that regulate metabolism.
Gallbladder|Which organ stores bile?|Which organ concentrates bile produced by the liver?|Which organ releases stored bile in response to cholecystokinin?|The gallbladder stores and concentrates bile.
Small intestine|Where are most nutrients absorbed?|Which organ uses villi to absorb nutrients?|Which organ includes the duodenum, jejunum and ileum?|The small intestine is the primary site of nutrient absorption.
Large intestine|Which organ helps form stool?|Which organ absorbs remaining water from intestinal contents?|Which organ includes the cecum and colon?|The large intestine absorbs remaining water and forms stool.
Esophagus|Which tube carries food to the stomach?|Which organ moves swallowed food by peristalsis?|Which muscular conduit passes through the esophageal hiatus?|The esophagus carries food to the stomach.`,
    // Жүйке жүйесі
    nervous: `Neuron|What is a nerve cell called?|Which cell transmits nerve impulses?|Which excitable cell can propagate action potentials along an axon?|Neurons transmit electrical and chemical signals.
Cerebellum|Which brain part helps maintain balance?|Which brain structure coordinates precise movements?|Which structure corrects motor errors and supports motor learning?|The cerebellum coordinates movement and balance.
Spinal cord|What connects the brain with many body nerves?|Which structure coordinates many simple reflexes?|Which CNS structure contains ascending and descending pathways within the vertebral canal?|The spinal cord carries signals and coordinates reflexes.
Synapse|What is the junction between nerve cells called?|Where can neurotransmitters pass signals between neurons?|Which cellular junction may contain a neurotransmitter-filled cleft during signaling?|Synapses are junctions through which cells communicate.
Myelin|What is the insulating covering around many nerve fibers?|What helps impulses travel faster along axons?|Which insulating substance enables saltatory conduction?|Myelin speeds signal transmission along axons.
Axon|Which part of a neuron carries signals away from its cell body?|Which long neuronal projection conducts impulses toward terminals?|Which neuronal process typically initiates action potential propagation at its initial segment?|The axon conducts signals away from the cell body.
Dendrites|Which neuron branches usually receive signals?|Which neuronal structures receive many synaptic inputs?|Which branching processes often carry postsynaptic spines?|Dendrites receive signals from other cells.
Cerebrum|Which large part of the brain supports thinking?|Which brain division includes two cerebral hemispheres?|Which brain division contains the cerebral cortex and underlying white matter?|The cerebrum supports perception, thinking and voluntary movement.
Brainstem|Which brain region connects to the spinal cord?|Which region includes the midbrain, pons and medulla?|Which brain division contains vital autonomic centers?|The brainstem regulates many vital functions.
Hypothalamus|Which brain region helps control hunger and body temperature?|Which region links neural regulation with endocrine control?|Which diencephalic region regulates pituitary function and homeostasis?|The hypothalamus regulates temperature, hunger and hormones.
Hippocampus|Which brain structure helps form new memories?|Which structure helps form declarative memories?|Which medial temporal lobe structure is central to episodic memory encoding?|The hippocampus helps form new memories.
Thalamus|Which brain structure relays many sensory signals?|Which structure relays most sensory information to the cortex?|Which diencephalic structure contains major sensory relay nuclei?|The thalamus relays sensory information.
Optic nerve|Which nerve carries visual signals from the eye?|Which nerve carries signals from retinal ganglion cells?|Which cranial nerve is designated CN II?|The optic nerve carries visual information.
Motor neuron|Which nerve cell sends signals to muscles?|Which neuron directly activates skeletal muscle fibers?|Which efferent neuron forms neuromuscular junctions with skeletal muscle?|Motor neurons send signals to muscles.
Reflex|What is a rapid automatic response called?|What is an involuntary response to a stimulus called?|Which response can be mediated by a spinal reflex arc without conscious initiation?|A reflex is a rapid automatic response.`,
    // Қан айналым жүйесі
    circulatory: `Red blood cells|Which blood cells carry oxygen?|Which cells contain hemoglobin?|Which mature human blood cells normally lack a nucleus and carry oxygen?|Red blood cells transport oxygen using hemoglobin.
Arteries|Which vessels carry blood away from the heart?|Which vessels usually have thicker muscular walls than veins?|Which vessels receive blood from ventricular outflow pathways?|Arteries carry blood away from the heart.
Veins|Which vessels return blood to the heart?|Which vessels often have valves that prevent backflow?|Which systemic vessels are major capacitance vessels?|Veins return blood to the heart.
Capillaries|What are the smallest blood vessels?|Where does most exchange between blood and tissues occur?|Which vessels typically have walls consisting mainly of one endothelial cell layer?|Capillaries allow exchange between blood and tissues.
Platelets|Which blood components help form clots?|Which components aggregate at a damaged blood vessel?|Which megakaryocyte-derived cell fragments participate in primary hemostasis?|Platelets help stop bleeding.
Plasma|What is the liquid part of blood called?|Which blood component contains dissolved proteins and nutrients?|Which fluid component contains fibrinogen before coagulation?|Plasma is the liquid portion of blood.
White blood cells|Which blood cells help fight infections?|Which cells are also called leukocytes?|Which nucleated blood cell group includes granulocytes and lymphocytes?|White blood cells support immune defense.
Aorta|What is the largest artery in the body?|Which artery leaves the left ventricle?|Which major vessel begins at the aortic valve?|The aorta carries blood into systemic circulation.
Left ventricle|Which heart chamber pumps blood to the body?|Which chamber pumps blood into the aorta?|Which chamber normally generates the highest systolic pressure?|The left ventricle pumps blood into systemic circulation.
Right ventricle|Which heart chamber pumps blood to the lungs?|Which chamber pumps blood into the pulmonary trunk?|Which ventricular chamber drives low-pressure pulmonary circulation?|The right ventricle pumps blood toward the lungs.
Left atrium|Which chamber receives blood from the lungs?|Which chamber receives pulmonary venous blood?|Which chamber receives blood before it crosses the mitral valve?|The left atrium receives oxygenated blood.
Right atrium|Which chamber receives blood returning from most of the body?|Which chamber receives blood from the venae cavae?|Which chamber receives the coronary sinus and systemic venous return?|The right atrium receives systemic venous blood.
Hemoglobin|Which protein in red blood cells carries oxygen?|Which iron-containing protein binds oxygen?|Which tetrameric erythrocyte protein contains heme groups?|Hemoglobin binds and transports oxygen.
Mitral valve|Which valve is between the left atrium and left ventricle?|Which heart valve is also called the bicuspid valve?|Which left atrioventricular valve normally has two leaflets?|The mitral valve prevents backward blood flow.
Sinoatrial node|What is the heart's natural pacemaker?|Which structure normally initiates the heartbeat?|Which right atrial nodal tissue normally sets sinus rhythm?|The sinoatrial node normally initiates each heartbeat.`,
    // Тыныс алу жүйесі
    respiratory: `Alveoli|What are the tiny air sacs in the lungs called?|Where does gas exchange occur in the lungs?|Which structures are lined by type I and type II pneumocytes?|Alveoli exchange oxygen and carbon dioxide with blood.
Diaphragm|Which main muscle helps us inhale?|Which muscle moves downward during inhalation?|Which muscle increases thoracic volume by flattening during inspiration?|The diaphragm is the primary muscle of inhalation.
Trachea|What is the windpipe called?|Which tube connects the larynx to the main bronchi?|Which airway is supported by C-shaped cartilage rings?|The trachea carries air toward the bronchi.
Bronchi|Which two main airways enter the lungs?|Into which major airways does the trachea divide?|Which main conducting airways branch at the carina?|The bronchi carry air into the lungs.
Larynx|What is the voice box called?|Which structure contains the vocal folds?|Which airway structure between the pharynx and trachea supports phonation?|The larynx contains the vocal folds.
Bronchioles|What are the small branches of the bronchi called?|Which smaller airways lack cartilage?|Which conducting airways regulate resistance through smooth muscle without cartilage plates?|Bronchioles are small airways.
Pleura|What are the membranes surrounding the lungs called?|Which membranes line the chest cavity and cover the lungs?|Which serous membranes form visceral and parietal layers around each lung?|The pleura helps the lungs move smoothly.
Epiglottis|Which flap helps keep food out of the airway?|Which structure folds toward the laryngeal entrance during swallowing?|Which elastic cartilage helps protect the laryngeal inlet during swallowing?|The epiglottis helps protect the airway.
Nasal cavity|Where is inhaled air commonly warmed and filtered first?|Which internal nose space contains the nasal conchae?|Which upper airway chamber includes turbinates that increase mucosal surface area?|The nasal cavity warms and filters air.
Pharynx|What is the shared throat passage for air and food called?|Which structure includes nasal, oral and laryngeal regions?|Which muscular passage comprises the nasopharynx, oropharynx and laryngopharynx?|The pharynx serves as a passage for air and food.
Oxygen|Which gas does the body need for cellular respiration?|Which gas diffuses from alveoli into pulmonary capillary blood?|Which inhaled gas serves as the terminal electron acceptor in aerobic respiration?|Oxygen supports aerobic energy production.
Carbon dioxide|Which waste gas do we breathe out?|Which gas diffuses from blood into alveoli for removal?|Which metabolic waste gas is transported largely as bicarbonate in blood?|Carbon dioxide is removed by the lungs.
Surfactant|What helps keep tiny lung air sacs from collapsing?|Which substance reduces surface tension in alveoli?|Which phospholipid-rich material is secreted by type II pneumocytes?|Surfactant reduces alveolar surface tension.
Pulmonary capillaries|Which tiny blood vessels surround air sacs?|Which vessels receive oxygen from alveolar air?|Which vessels form the blood side of the alveolar-capillary barrier?|Pulmonary capillaries participate in gas exchange.
Intercostal muscles|Which muscles are found between the ribs?|Which muscles help move the rib cage during breathing?|Which thoracic muscles include external and internal layers that assist ventilation?|Intercostal muscles help move the ribs.`,
    // Ас қорыту жүйесі
    digestive: `Stomach|Which organ mixes food with digestive juices?|Which organ contains hydrochloric acid and pepsin?|Which organ contains parietal cells that secrete intrinsic factor?|The stomach mixes food with digestive juices.
Small intestine|Where are most nutrients absorbed?|Which organ contains villi?|Which digestive structure consists of the duodenum, jejunum and ileum?|The small intestine absorbs nutrients.
Pancreas|Which organ produces insulin?|Which organ produces digestive enzymes and bicarbonate?|Which gland contains exocrine acinar cells and endocrine islets?|The pancreas produces enzymes and hormones.
Gallbladder|Which organ stores bile?|Which organ concentrates bile produced by the liver?|Which organ contracts in response to cholecystokinin?|The gallbladder stores and concentrates bile.
Large intestine|Which organ helps form stool?|Which organ absorbs remaining water from intestinal contents?|Which structure includes the cecum and colon?|The large intestine absorbs remaining water.
Mouth|Where does chewing start?|Which cavity begins mechanical digestion with teeth and saliva?|Which cavity contains the initial stage of mastication and salivary digestion?|The mouth begins digestion.
Esophagus|Which tube carries swallowed food to the stomach?|Which muscular tube uses peristalsis to move food?|Which digestive conduit crosses the diaphragm at the esophageal hiatus?|The esophagus carries food to the stomach.
Liver|Which organ produces bile?|Which organ processes absorbed nutrients and makes bile?|Which organ receives nutrient-rich portal venous blood and produces bile?|The liver processes nutrients and produces bile.
Salivary glands|Which glands make saliva?|Which glands release amylase-containing saliva into the mouth?|Which glands include the parotid, submandibular and sublingual glands?|Salivary glands produce saliva.
Pepsin|Which stomach enzyme helps digest protein?|Which protease is active in acidic gastric contents?|Which gastric enzyme is activated from pepsinogen by acidic conditions?|Pepsin breaks proteins into smaller peptides.
Amylase|Which enzyme breaks down starch?|Which enzyme begins starch digestion in saliva?|Which enzyme hydrolyzes internal alpha-1,4 glycosidic bonds in starch?|Amylase breaks down starch.
Bile|Which digestive fluid helps break fat into small droplets?|Which fluid emulsifies fats in the small intestine?|Which hepatic secretion contains bile salts that aid lipid emulsification?|Bile helps emulsify fats.
Villi|What are the tiny projections in the small intestine called?|Which fingerlike projections increase intestinal absorption area?|Which mucosal projections contain capillaries and a central lacteal?|Villi increase the surface area for absorption.
Rectum|Which final intestinal region stores stool before elimination?|Which region follows the sigmoid colon?|Which distal large-intestinal segment serves as a reservoir before anal evacuation?|The rectum temporarily stores stool.
Peristalsis|What are the wave-like movements that push food called?|Which coordinated muscular movement propels contents along the gut?|Which sequential smooth-muscle contraction pattern produces propulsion through the alimentary canal?|Peristalsis moves food through the digestive tract.`,
    // Қаңқа жүйесі
    skeletal: `Femur|What is the thigh bone called?|Which bone is the longest in the human body?|Which bone has a proximal head articulating with the acetabulum?|The femur is the longest human bone.
Skull|Which bony structure protects the brain?|Which skeletal structure includes the cranium?|Which structure includes cranial bones joined mainly by sutures?|The skull protects the brain.
Rib cage|Which structure protects the heart and lungs?|Which skeletal framework includes the ribs and sternum?|Which bony thoracic framework changes dimensions during breathing?|The rib cage protects thoracic organs.
Bone marrow|Where are many blood cells produced?|Which tissue inside bones supports blood cell formation?|Which tissue contains hematopoietic stem cells in its red form?|Red bone marrow produces blood cells.
Cartilage|Which flexible tissue cushions many joints?|Which tissue reduces friction at many bone ends?|Which connective tissue contains chondrocytes in an extracellular matrix?|Cartilage cushions joints.
Humerus|What is the upper arm bone called?|Which bone extends from the shoulder to the elbow?|Which long bone has a head articulating with the glenoid cavity?|The humerus is the upper arm bone.
Tibia|What is the main shin bone called?|Which larger lower-leg bone bears most body weight?|Which medial lower-leg bone forms the medial malleolus?|The tibia is the main weight-bearing bone of the lower leg.
Fibula|What is the thinner outer lower-leg bone called?|Which lateral lower-leg bone bears relatively little body weight?|Which lower-leg bone forms the lateral malleolus?|The fibula is the slender lateral bone of the lower leg.
Patella|What is the kneecap called?|Which bone lies in front of the knee joint?|Which largest sesamoid bone lies in the quadriceps tendon mechanism?|The patella protects the front of the knee.
Scapula|What is the shoulder blade called?|Which flat bone connects with the humerus at the shoulder?|Which bone contains the glenoid cavity and acromion?|The scapula is the shoulder blade.
Clavicle|What is the collarbone called?|Which bone connects the sternum and shoulder blade?|Which S-shaped bone links the axial skeleton to the scapula?|The clavicle supports the shoulder girdle.
Radius|Which forearm bone is on the thumb side?|Which forearm bone rotates around the ulna during pronation?|Which forearm bone has a disc-shaped proximal head and broad distal end?|The radius lies on the thumb side.
Ulna|Which forearm bone is on the little-finger side?|Which forearm bone forms the prominent point of the elbow?|Which forearm bone contains the olecranon and trochlear notch?|The ulna forms much of the elbow hinge.
Vertebrae|What are the individual bones of the spine called?|Which bones form the protective canal for the spinal cord?|Which serial axial bones have bodies and arches that enclose the vertebral canal?|Vertebrae protect the spinal cord.
Ligaments|Which connective structures join bones to bones?|Which structures stabilize joints by limiting excess motion?|Which collagen-rich connective structures commonly link adjacent skeletal elements across joints?|Ligaments connect bones and stabilize joints.`,
    // Бұлшықет жүйесі
    muscular: `Skeletal muscle|Which muscle type moves bones?|Which muscle type is usually under voluntary control?|Which striated muscle type is innervated by somatic motor neurons?|Skeletal muscles produce voluntary movement.
Cardiac muscle|Which muscle type is found in the heart?|Which muscle type contracts rhythmically to pump blood?|Which muscle type contains intercalated discs?|Cardiac muscle pumps blood.
Smooth muscle|Which muscle type is found in intestinal walls?|Which non-striated muscle type works involuntarily?|Which muscle type uses calmodulin and myosin light-chain kinase?|Smooth muscle controls many involuntary internal movements.
Tendon|What connects muscle to bone?|Which connective structure transmits muscle force to bone?|Which dense collagen-rich structure transfers muscular tension to skeletal attachments?|Tendons attach muscles to bones.
Myosin|Which motor protein helps muscles contract?|Which protein forms thick filaments in skeletal muscle?|Which motor protein hydrolyzes ATP during the cross-bridge cycle?|Myosin interacts with actin to generate force.
Actin|Which protein forms thin muscle filaments?|Which filament protein binds myosin during contraction?|Which polymerized thin-filament protein contains sites exposed by calcium-dependent regulation?|Actin forms thin filaments.
Biceps brachii|Which front upper-arm muscle helps bend the elbow?|Which two-headed upper-arm muscle flexes the elbow and supinates the forearm?|Which muscle has long and short heads arising from the scapula and inserts on the radial tuberosity?|The biceps brachii helps flex the elbow.
Triceps brachii|Which back upper-arm muscle straightens the elbow?|Which three-headed muscle extends the elbow?|Which posterior arm muscle inserts on the olecranon?|The triceps brachii extends the elbow.
Deltoid|Which rounded shoulder muscle helps lift the arm sideways?|Which muscle is a major abductor of the arm at the shoulder?|Which muscle inserts on the deltoid tuberosity of the humerus?|The deltoid helps abduct the arm.
Quadriceps|Which front thigh muscle group straightens the knee?|Which four-part muscle group extends the knee?|Which group contains rectus femoris and the three vasti?|The quadriceps extends the knee.
Hamstrings|Which back thigh muscle group helps bend the knee?|Which posterior thigh group flexes the knee and generally extends the hip?|Which group includes semitendinosus, semimembranosus and biceps femoris?|The hamstrings help flex the knee.
Gastrocnemius|Which prominent calf muscle helps you stand on tiptoe?|Which superficial two-headed calf muscle plantarflexes the ankle?|Which calf muscle crosses both the knee and ankle and contributes to the Achilles tendon?|The gastrocnemius helps plantarflex the ankle.
Gluteus maximus|Which large buttock muscle helps straighten the hip?|Which major hip extensor helps when climbing stairs?|Which large superficial gluteal muscle extends and externally rotates the thigh?|The gluteus maximus is a powerful hip extensor.
Sarcomere|What is the repeating contractile unit of striated muscle called?|Which muscle unit shortens when thin and thick filaments slide past each other?|Which contractile unit lies between adjacent Z discs?|A sarcomere is the basic contractile unit of striated muscle.
ATP|What molecule directly supplies energy for muscle contraction?|Which energy molecule is required for myosin to detach from actin?|Which nucleotide is hydrolyzed by myosin ATPase during cross-bridge cycling?|ATP provides energy for muscle contraction and relaxation.`
};

// 2. СҰРАҚТАРДЫ МАССИВКЕ АЙНАЛДЫРУ
const questionBank = Object.fromEntries(
    Object.entries(bankText).map(([topic, text]) => [
        topic,
        text.trim().split("\n").map(row => row.split("|"))
    ])
);
// HTML элементін ID арқылы алатын қысқа функция
const byId = id => document.getElementById(id);

// 3. QUIZ КҮЙІН САҚТАУ
let questions = [];       // Таңдалған сұрақтар
let currentQuestion = 0; // Ағымдағы сұрақ нөмірі
let score = 0;            // Дұрыс жауаптар саны
let answered = false;     // Сұраққа жауап берілді ме?
let player = null;        // Ойыншының деректері

// 4. МАССИВТІ КЕЗДЕЙСОҚ АРАЛАСТЫРУ
function shuffle(array) {
    // Бастапқы массивті өзгертпеу үшін көшірме жасау
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        // Кездейсоқ индекс таңдау
        const j = Math.floor(Math.random() * (i + 1));
        // Екі элементтің орнын ауыстыру
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

// 5. QUIZ СҰРАҚТАРЫН ГЕНЕРАЦИЯЛАУ
export function generateQuestions(topic, difficulty, count) {
    // Қиындық деңгейіне сәйкес сұрақ индексін анықтау
    const difficultyIndex = {
        easy: 1,
        medium: 2,
        hard: 3
    }[difficulty];
    // Quiz параметрлерін тексеру
    if (!difficultyIndex || ![5, 10, 15].includes(count)) {
        throw new Error("Invalid quiz settings");
    }
    // All таңдалса, барлық тақырыпты алу
    const selectedTopics = topic === "all"
        ? Object.keys(questionBank)
        : [topic];
    // Таңдалған тақырыптардың сұрақтарын жинау
    const available = selectedTopics.flatMap(topicName => {
        const rows = questionBank[topicName];
        if (!rows) {
            throw new Error("Invalid quiz topic");
        }
        return rows.map(row => {
            // Дұрыс жауапты алу
            const [correct] = row;
            // Қайталанбайтын қате жауаптарды жинау
            const otherOptions = [
                ...new Set(
                    rows.map(item => item[0])
                        .filter(answer => answer !== correct)
                )
            ];
            // Бір дұрыс және үш қате жауапты араластыру
            return {
                question: row[difficultyIndex],
                correct: correct,
                options: shuffle([
                    correct,
                    ...shuffle(otherOptions).slice(0, 3)
                ]),
                explanation: row[4]
            };
        });
    });
    // Қажетті мөлшерде кездейсоқ сұрақ қайтару
    return shuffle(available).slice(0, count);
}

// 6. QUIZ-ДІ БАСТАУ
export function startQuiz(playerData) {
    // Ойыншы деректерін сақтау
    player = playerData;
    // Quiz күйін бастапқы мәндерге қайтару
    currentQuestion = 0;
    score = 0;
    answered = false;
    // Таңдалған параметрлер бойынша сұрақтарды жасау
    questions = generateQuestions(player.topic, player.difficulty, player.count);
    // Баптау мен нәтиже бөлімдерін жасыру
    byId("quiz-setup").hidden = true;
    byId("quiz-result").hidden = true;
    // Quiz ойынын көрсету
    byId("quiz-game").hidden = false;
    byId("quiz-player").textContent = "Welcome, " + player.name + "!";
    // Бірінші сұрақты көрсету
    showQuestion();
}

// 7. АҒЫМДАҒЫ СҰРАҚТЫ КӨРСЕТУ
function showQuestion() {
    answered = false;
    const question = questions[currentQuestion];
    // Сұрақ мәтіні мен нөмірін көрсету
    byId("quiz-question").textContent = question.question;
    byId("quiz-counter").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
    // Progress Bar мәнін жаңарту
    byId("quiz-progress").value = currentQuestion / questions.length * 100;
    // Бұрынғы жауаптарды тазарту
    const answers = byId("quiz-answers");
    answers.replaceChildren();
    // Feedback хабарламасын тазарту
    const feedback = byId("quiz-feedback");
    feedback.textContent = "";
    feedback.className = "quiz-feedback";
    // Жауап берілгенше Next батырмасын өшіру
    const next = byId("next-question");
    next.disabled = true;
    next.textContent = "Next Question →";
    // Төрт жауап батырмасын жасау
    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-option";
        button.dataset.answer = option;
        // Жауаптарға A, B, C, D әріптерін қосу
        button.textContent = String.fromCharCode(65 + index) + ". " + option;
        // Батырманы басқанда жауапты тексеру
        button.addEventListener("click", () => {
            selectAnswer(option, button);
        });
        // Батырманы HTML-ге қосу
        answers.appendChild(button);
    });
}

// 8. ЖАУАПТЫ ТЕКСЕРУ
function selectAnswer(selected, selectedButton) {
    // Бір сұраққа қайта жауап беруге жол бермеу
    if (answered) {
        return;
    }
    answered = true;
    const question = questions[currentQuestion];
    const feedback = byId("quiz-feedback");
    // Барлық жауап батырмаларын өшіру
    document.querySelectorAll("#quiz-answers .answer-option").forEach(button => {
        button.disabled = true;
        // Дұрыс жауапты жасыл түспен көрсету
        if (button.dataset.answer === question.correct) {
            button.classList.add("correct");
        }
    });
    // Дұрыс жауап болса, ұпай қосу
    if (selected === question.correct) {
        score++;
        feedback.className = "quiz-feedback correct";
        feedback.textContent = "Correct! " + question.explanation;
    } else {
        // Қате жауапты қызыл түспен көрсету
        selectedButton.classList.add("incorrect");
        feedback.className = "quiz-feedback incorrect";
        feedback.textContent =
            `Not quite! Correct answer: ${question.correct}. ${question.explanation}`;
    }
    // Орындалған сұрақтар пайызын жаңарту
    byId("quiz-progress").value = (currentQuestion + 1) / questions.length * 100;
    // Келесі сұрақ батырмасын қосу
    const next = byId("next-question");
    next.disabled = false;
    // Соңғы сұрақ болса, нәтиже батырмасын көрсету
    if (currentQuestion === questions.length - 1) {
        next.textContent = "See Results →";
    }
}

// 9. КЕЛЕСІ СҰРАҚҚА ӨТУ
function nextQuestion() {
    // Жауап берілмесе, келесі сұраққа өткізбеу
    if (!answered) {
        return;
    }
    currentQuestion++;
    // Сұрақтар қалса, келесісін көрсету
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        // Барлық сұрақ аяқталса, нәтижені көрсету
        answered = false;
        showResults();
    }
}

// 10. ФИНАЛДЫҚ НӘТИЖЕНІ КӨРСЕТУ
function showResults() {
    // Quiz ойынын жасырып, нәтижені ашу
    byId("quiz-game").hidden = true;
    byId("quiz-result").hidden = false;
    // Дұрыс жауаптардың пайызын есептеу
    const percentage = Math.round(score / questions.length * 100);
    // Ойыншының атын көрсету
    byId("result-message").textContent = `Great effort, ${player.name}!`;
    // Жалпы ұпайды көрсету
    byId("quiz-score").textContent = `${score}/${questions.length}`;
    byId("score-percentage").textContent = percentage + "%";
    const feedback = byId("result-feedback");
    // Нәтижеге сәйкес хабарлама шығару
    if (percentage === 100) {
        feedback.textContent = "Amazing! You are an anatomy superstar!";
    } else if (percentage >= 80) {
        feedback.textContent = "Excellent work! You know your body very well.";
    } else if (percentage >= 60) {
        feedback.textContent = "Good job! Keep exploring and learning.";
    } else {
        feedback.textContent = "Keep practicing! Every mistake helps you learn.";
    }
}

// 11. QUIZ-ДІ ҚАЙТА БАСТАУ
function restartQuiz() {
    // Барлық Quiz деректерін тазарту
    questions = [];
    currentQuestion = 0;
    score = 0;
    answered = false;
    player = null;
    // Бастапқы баптау бөліміне қайту
    byId("quiz-game").hidden = true;
    byId("quiz-result").hidden = true;
    byId("quiz-setup").hidden = false;
    // Форманы және validation хабарламаларын тазарту
    byId("quiz-form").reset();
    resetValidation();
    // Курсорды аты-жөні өрісіне қою
    byId("full-name").focus();
}

// 12. QUIZ МОДУЛІН ІСКЕ ҚОСУ
export function initQuiz() {
    // Келесі сұрақ батырмасын байланыстыру
    byId("next-question").addEventListener("click", nextQuestion);
    // Қайта бастау батырмасын байланыстыру
    byId("restart-quiz").addEventListener("click", restartQuiz);
    console.log("Quiz initialized successfully");
}
