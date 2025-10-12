document.addEventListener('DOMContentLoaded', () => {
    // Novas perguntas focadas nos temas de tecnologia
    const questions = [
        {
            question: "Um drone de vigilância essencial para a segurança do setor para de funcionar. Qual sua primeira iniciativa?",
            answers: [
                { text: "Acessar o terminal, analisar os logs de erro e tentar uma correção via software.", value: "ads" },
                { text: "Abrir o drone, verificar as conexões físicas, o motor e os sensores.", value: "mecatronica" },
                { text: "Reunir a equipe de patrulha para cobrir a área manualmente enquanto o problema é resolvido.", value: "outros" }
            ]
        },
        {
            question: "Você precisa desenvolver uma solução para otimizar a distribuição de recursos. Em que você foca?",
            answers: [
                { text: "Em um algoritmo preditivo que analise o consumo e antecipe a demanda.", value: "ads" },
                { text: "Em um sistema de esteiras e braços robóticos para automatizar a logística no armazém.", value: "mecatronica" },
                { text: "Em treinar as equipes de logística e criar um sistema de comunicação mais claro entre elas.", value: "outros" }
            ]
        },
        {
            question: "Qual projeto te daria mais satisfação ao ser concluído?",
            answers: [
                { text: "Um painel de controle (dashboard) que exibe dados em tempo real sobre toda a cidade.", value: "ads" },
                { text: "Uma prótese biônica de alta performance para ajudar um sentinela ferido.", value: "mecatronica" },
                { text: "Um novo sistema de votação justo e transparente para o conselho da comunidade.", value: "outros" }
            ]
        },
        {
            question: "Um sistema autônomo está se comportando de forma inesperada. Qual a causa mais provável, na sua opinião?",
            answers: [
                { text: "Uma falha lógica ou um bug no código que processa suas decisões.", value: "ads" },
                { text: "Um sensor defeituoso ou uma falha mecânica que está enviando dados incorretos.", value: "mecatronica" },
                { text: "O sistema recebeu um comando mal interpretado de um operador humano.", value: "outros" }
            ]
        }
    ];

    let currentQuestionIndex = 0;
    const scores = {
        ads: 0,
        mecatronica: 0,
        outros: 0,
    };

    const questionTitle = document.getElementById('question-title');
    const answersContainer = document.getElementById('answers-container');

    function showQuestion() {
        const currentQuestion = questions[currentQuestionIndex];
        questionTitle.textContent = currentQuestion.question;
        answersContainer.innerHTML = '';
        currentQuestion.answers.forEach(answer => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.textContent = answer.text;
            button.onclick = () => selectAnswer(answer.value);
            answersContainer.appendChild(button);
        });
    }

    function selectAnswer(value) {
        scores[value]++;
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            calculateResult();
        }
    }

    function calculateResult() {
        let maxScore = 0;
        for (const course in scores) {
            if (scores[course] > maxScore) {
                maxScore = scores[course];
            }
        }

        const topCourses = [];
        for (const course in scores) {
            if (scores[course] === maxScore) {
                topCourses.push(course);
            }
        }

        // Se houver mais de um curso com a pontuação máxima, o resultado é "indefinido"
        const resultCourse = topCourses.length > 1 ? 'indefinido' : topCourses[0];
        
        localStorage.setItem('selectedCourse', resultCourse);
        window.location.href = 'resultados.html';
    }

    showQuestion();
});