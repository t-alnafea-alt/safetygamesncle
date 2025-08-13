// Characters Game JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const arBtn = document.getElementById('ar-btn');
    const enBtn = document.getElementById('en-btn');
    const sehhaCard = document.getElementById('sehha');
    const salamaCard = document.getElementById('salama');
    const characterDisplay = document.getElementById('character-display');
    const scenarioContent = document.getElementById('scenario-content');
    const interactButtons = document.querySelectorAll('.interact-btn');
    
    // Variables
    let currentCharacter = null;
    let currentScenarioIndex = 0;
    
    // Safety Scenarios
    const scenarios = {
        sehha: [
            {
                questionAr: "أنت تعمل في ورشة وتحتاج إلى استخدام آلة قطع. ماذا يجب أن تفعل أولاً؟",
                questionEn: "You are working in a workshop and need to use a cutting machine. What should you do first?",
                options: [
                    {
                        textAr: "ابدأ باستخدام الآلة فوراً لتوفير الوقت",
                        textEn: "Start using the machine immediately to save time",
                        correct: false
                    },
                    {
                        textAr: "ارتدِ معدات الوقاية الشخصية (نظارات واقية، قفازات، إلخ)",
                        textEn: "Wear personal protective equipment (safety glasses, gloves, etc.)",
                        correct: true
                    },
                    {
                        textAr: "اطلب من زميلك استخدام الآلة بدلاً منك",
                        textEn: "Ask your colleague to use the machine instead of you",
                        correct: false
                    }
                ],
                feedbackCorrectAr: "ممتاز! ارتداء معدات الوقاية الشخصية هو الخطوة الأولى والأهم قبل استخدام أي آلة خطرة.",
                feedbackCorrectEn: "Excellent! Wearing personal protective equipment is the first and most important step before using any dangerous machine.",
                feedbackIncorrectAr: "للأسف، هذا ليس صحيحاً. يجب دائماً ارتداء معدات الوقاية الشخصية قبل استخدام أي آلة خطرة.",
                feedbackIncorrectEn: "Unfortunately, that's not correct. You should always wear personal protective equipment before using any dangerous machine."
            },
            {
                questionAr: "لاحظت تسرب مياه بالقرب من معدات كهربائية. ما هو الإجراء الصحيح؟",
                questionEn: "You notice a water leak near electrical equipment. What is the correct action?",
                options: [
                    {
                        textAr: "حاول إصلاح التسرب بنفسك فوراً",
                        textEn: "Try to fix the leak yourself immediately",
                        correct: false
                    },
                    {
                        textAr: "تجاهل الأمر إذا كان التسرب صغيراً",
                        textEn: "Ignore it if the leak is small",
                        correct: false
                    },
                    {
                        textAr: "قم بفصل الكهرباء وأبلغ المسؤول فوراً",
                        textEn: "Disconnect the electricity and report to the supervisor immediately",
                        correct: true
                    }
                ],
                feedbackCorrectAr: "صحيح! فصل الكهرباء والإبلاغ عن المشكلة هو الإجراء الآمن الصحيح.",
                feedbackCorrectEn: "Correct! Disconnecting the electricity and reporting the problem is the right safe procedure.",
                feedbackIncorrectAr: "هذا خطأ. الماء والكهرباء مزيج خطير جداً. يجب فصل الكهرباء والإبلاغ عن المشكلة فوراً.",
                feedbackIncorrectEn: "That's wrong. Water and electricity are a very dangerous combination. You should disconnect the electricity and report the problem immediately."
            },
            {
                questionAr: "ما هي أفضل طريقة للحفاظ على صحتك أثناء العمل لساعات طويلة على الكمبيوتر؟",
                questionEn: "What is the best way to maintain your health while working long hours on a computer?",
                options: [
                    {
                        textAr: "العمل بشكل متواصل لإنهاء المهام بسرعة",
                        textEn: "Work continuously to finish tasks quickly",
                        correct: false
                    },
                    {
                        textAr: "أخذ فترات راحة قصيرة كل ساعة والقيام ببعض تمارين الإطالة",
                        textEn: "Take short breaks every hour and do some stretching exercises",
                        correct: true
                    },
                    {
                        textAr: "شرب الكثير من المشروبات التي تحتوي على الكافيين للبقاء متيقظاً",
                        textEn: "Drink lots of caffeinated beverages to stay alert",
                        correct: false
                    }
                ],
                feedbackCorrectAr: "ممتاز! أخذ فترات راحة منتظمة وممارسة تمارين الإطالة يساعد في منع إجهاد العضلات والعيون.",
                feedbackCorrectEn: "Excellent! Taking regular breaks and doing stretching exercises helps prevent muscle and eye strain.",
                feedbackIncorrectAr: "هذا ليس صحيحاً. العمل لفترات طويلة دون راحة يمكن أن يسبب إجهاد العضلات والعيون ومشاكل صحية أخرى.",
                feedbackIncorrectEn: "That's not correct. Working for long periods without breaks can cause muscle and eye strain and other health problems."
            }
        ],
        salama: [
            {
                questionAr: "في حالة نشوب حريق في المبنى، ما هو أول شيء يجب عليك فعله؟",
                questionEn: "In case of a fire in the building, what is the first thing you should do?",
                options: [
                    {
                        textAr: "محاولة إخماد الحريق بنفسك",
                        textEn: "Try to extinguish the fire yourself",
                        correct: false
                    },
                    {
                        textAr: "جمع متعلقاتك الشخصية المهمة أولاً",
                        textEn: "Collect your important personal belongings first",
                        correct: false
                    },
                    {
                        textAr: "تفعيل جهاز إنذار الحريق وإخلاء المبنى فوراً",
                        textEn: "Activate the fire alarm and evacuate the building immediately",
                        correct: true
                    }
                ],
                feedbackCorrectAr: "صحيح! سلامتك هي الأولوية القصوى. تفعيل الإنذار والإخلاء الفوري هو الإجراء الصحيح.",
                feedbackCorrectEn: "Correct! Your safety is the top priority. Activating the alarm and immediate evacuation is the right procedure.",
                feedbackIncorrectAr: "هذا خطأ. في حالة الحريق، يجب تفعيل إنذار الحريق والإخلاء فوراً. لا تخاطر بحياتك لإنقاذ الممتلكات أو محاولة إخماد حريق كبير.",
                feedbackIncorrectEn: "That's wrong. In case of fire, you should activate the fire alarm and evacuate immediately. Don't risk your life to save property or try to extinguish a large fire."
            },
            {
                questionAr: "زميلك تعرض لجرح قطعي في يده ويتزف بشكل متوسط. ما هو الإجراء الصحيح للإسعافات الأولية؟",
                questionEn: "Your colleague has a cut on his hand with moderate bleeding. What is the correct first aid procedure?",
                options: [
                    {
                        textAr: "غسل الجرح بالماء والصابون ثم الضغط عليه بضمادة نظيفة",
                        textEn: "Wash the wound with soap and water, then apply pressure with a clean bandage",
                        correct: true
                    },
                    {
                        textAr: "وضع مطهر قوي مباشرة على الجرح",
                        textEn: "Apply strong disinfectant directly to the wound",
                        correct: false
                    },
                    {
                        textAr: "ربط الذراع بإحكام فوق الجرح لوقف النزيف",
                        textEn: "Tightly tie the arm above the wound to stop bleeding",
                        correct: false
                    }
                ],
                feedbackCorrectAr: "ممتاز! تنظيف الجرح والضغط عليه بضمادة نظيفة هو الإجراء الصحيح للجروح ذات النزيف المتوسط.",
                feedbackCorrectEn: "Excellent! Cleaning the wound and applying pressure with a clean bandage is the correct procedure for wounds with moderate bleeding.",
                feedbackIncorrectAr: "هذا ليس صحيحاً. المطهرات القوية قد تضر الأنسجة، وربط الذراع بإحكام يستخدم فقط في حالات النزيف الشديد جداً وكملاذ أخير.",
                feedbackIncorrectEn: "That's not correct. Strong disinfectants may damage tissues, and tightly tying the arm is only used in cases of very severe bleeding and as a last resort."
            },
            {
                questionAr: "أثناء زلزال، ما هو المكان الأكثر أماناً للاحتماء داخل مبنى؟",
                questionEn: "During an earthquake, what is the safest place to take shelter inside a building?",
                options: [
                    {
                        textAr: "تحت طاولة متينة أو مكتب قوي",
                        textEn: "Under a sturdy table or strong desk",
                        correct: true
                    },
                    {
                        textAr: "بجانب النوافذ للخروج السريع إذا لزم الأمر",
                        textEn: "Next to windows for quick exit if necessary",
                        correct: false
                    },
                    {
                        textAr: "في المصعد للوصول إلى الطابق الأرضي بسرعة",
                        textEn: "In the elevator to quickly reach the ground floor",
                        correct: false
                    }
                ],
                feedbackCorrectAr: "صحيح! الاحتماء تحت طاولة متينة يحميك من الأشياء المتساقطة. تذكر: انحني، احتمي، امسك.",
                feedbackCorrectEn: "Correct! Taking shelter under a sturdy table protects you from falling objects. Remember: Drop, Cover, Hold on.",
                feedbackIncorrectAr: "هذا خطأ. النوافذ خطيرة أثناء الزلازل بسبب احتمال تحطم الزجاج، والمصاعد غير آمنة تماماً ويمكن أن تتعطل.",
                feedbackIncorrectEn: "That's wrong. Windows are dangerous during earthquakes due to possible glass breakage, and elevators are completely unsafe and can malfunction."
            }
        ]
    };
    
    // Initialize the game
function init() {
    // ملاحظة: يجب استبدال ملفات الصور الوهمية في مجلد images بالصور الحقيقية للشخصيات
    // Note: The placeholder image files in the images folder should be replaced with actual character images
    setupEventListeners();
}
    
    // Load character scenarios
    function loadCharacterScenarios(character) {
        currentCharacter = character;
        currentScenarioIndex = 0;
        
        // Display character in the character display area
        characterDisplay.innerHTML = `<img src="images/${character}.png" alt="${character} Character">`;
        
        // Load first scenario
        loadScenario(currentScenarioIndex);
    }
    
    // Load a specific scenario
    function loadScenario(index) {
        const isArabic = !document.body.classList.contains('english');
        const scenarioList = scenarios[currentCharacter];
        
        if (index >= scenarioList.length) {
            // All scenarios completed
            scenarioContent.innerHTML = `
                <div class="scenario-complete">
                    <h3 class="ar">أحسنت! لقد أكملت جميع سيناريوهات ${currentCharacter === 'sehha' ? 'صحة' : 'سلامة'}</h3>
                    <h3 class="en">Well done! You have completed all ${currentCharacter === 'sehha' ? 'Sehha' : 'Salama'}'s scenarios</h3>
                    <p class="ar">اختر شخصية أخرى للتعلم منها</p>
                    <p class="en">Choose another character to learn from</p>
                </div>
            `;
            return;
        }
        
        const scenario = scenarioList[index];
        let optionsHTML = '';
        
        scenario.options.forEach((option, optionIndex) => {
            optionsHTML += `
                <div class="scenario-option" data-index="${optionIndex}">
                    <span class="ar">${option.textAr}</span>
                    <span class="en">${option.textEn}</span>
                </div>
            `;
        });
        
        scenarioContent.innerHTML = `
            <div class="scenario active">
                <div class="scenario-question">
                    <span class="ar">${scenario.questionAr}</span>
                    <span class="en">${scenario.questionEn}</span>
                </div>
                <div class="scenario-options">
                    ${optionsHTML}
                </div>
                <div class="scenario-feedback correct">
                    <span class="ar">${scenario.feedbackCorrectAr}</span>
                    <span class="en">${scenario.feedbackCorrectEn}</span>
                </div>
                <div class="scenario-feedback incorrect">
                    <span class="ar">${scenario.feedbackIncorrectAr}</span>
                    <span class="en">${scenario.feedbackIncorrectEn}</span>
                </div>
                <button class="next-scenario-btn" style="display: none;">
                    <span class="ar">السيناريو التالي</span>
                    <span class="en">Next Scenario</span>
                </button>
            </div>
        `;
        
        // Add event listeners to options
        const optionElements = scenarioContent.querySelectorAll('.scenario-option');
        optionElements.forEach(option => {
            option.addEventListener('click', function() {
                const optionIndex = parseInt(this.getAttribute('data-index'));
                checkAnswer(optionIndex);
            });
        });
        
        // Add event listener to next button
        const nextButton = scenarioContent.querySelector('.next-scenario-btn');
        nextButton.addEventListener('click', function() {
            loadScenario(++currentScenarioIndex);
        });
    }
    
    // Check if the selected answer is correct
    function checkAnswer(optionIndex) {
        const scenarioList = scenarios[currentCharacter];
        const scenario = scenarioList[currentScenarioIndex];
        const isCorrect = scenario.options[optionIndex].correct;
        
        // Disable all options
        const optionElements = scenarioContent.querySelectorAll('.scenario-option');
        optionElements.forEach(option => {
            option.style.pointerEvents = 'none';
        });
        
        // Highlight selected option
        optionElements[optionIndex].classList.add(isCorrect ? 'correct' : 'incorrect');
        
        // Show feedback
        const feedbackElement = scenarioContent.querySelector(`.scenario-feedback.${isCorrect ? 'correct' : 'incorrect'}`);
        feedbackElement.style.display = 'block';
        
        // Show next button
        const nextButton = scenarioContent.querySelector('.next-scenario-btn');
        nextButton.style.display = 'block';
    }
    
    // Set up event listeners
    function setupEventListeners() {
        // Language switcher
        arBtn.addEventListener('click', function() {
            document.body.classList.remove('english');
            arBtn.classList.add('active');
            enBtn.classList.remove('active');
        });
        
        enBtn.addEventListener('click', function() {
            document.body.classList.add('english');
            enBtn.classList.add('active');
            arBtn.classList.remove('active');
        });
        
        // Interact buttons
        interactButtons.forEach(button => {
            button.addEventListener('click', function() {
                const characterCard = this.closest('.character-card');
                const characterId = characterCard.id;
                loadCharacterScenarios(characterId);
            });
        });
    }
    
    // Initialize the game
    init();
});