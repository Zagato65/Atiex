document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        {
            question: "O sistema de distribuição de alimentos da cidade falha. Qual sua primeira ação?",
            answers: [
                { text: "Analisar os dados de logística para identificar o ponto exato da falha.", value: "ads" },
                { text: "Ir até os armazéns e criar rotas de entrega alternativas com o que estiver disponível.", value: "mecatronica" },
                { text: "Organizar a comunidade para racionar e compartilhar os recursos de forma justa.", value: "outros" }
            ]
        },
        {
            question: "Na sua paisagem do medo, você se depara com um problema sem solução aparente. Como você reage?",
            answers: [
                { text: "Acredito que toda situação tem uma lógica. Procuro por uma variável que não considerei.", value: "ads" },
                { text: "Ação é a melhor solução. Tento forçar uma saída ou construir uma ferramenta para escapar.", value: "mecatronica" },
                { text: "Encaro o medo. O problema não está na situação, mas na minha reação a ela.", value: "outros" }
            ]
        },
        {
            question: "Você deve escolher uma ferramenta para contribuir com a sociedade. Qual você escolhe?",
            answers: [
                { text: "Um terminal de dados com acesso a toda a informação do sistema.", value: "ads" },
                { text: "Uma oficina completa para construir e consertar qualquer tipo de equipamento.", value: "mecatronica" },
                { text: "Um espaço de diálogo para mediar conflitos e promover a cooperação.", value: "outros" }
            ]
        },
        {
            question: "O que é mais perigoso para uma sociedade?",
            answers: [
                { text: "A ignorância, pois decisões baseadas em desinformação levam ao caos.", value: "ads" },
                { text: "A inércia, pois a falta de ação diante de uma ameaça física leva à ruína.", value: "mecatronica" },
                { text: "O egoísmo, pois a falta de cooperação e empatia destrói a confiança mútua.", value: "outros" }
            ]
        }
    ];

    let currentQuestionIndex = 0;
    const scores = {
        ads: 0,
        mecatronica: 0,
        outros: 0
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
        let maxScore = -1;
        let resultCourse = '';

        for (const course in scores) {
            if (scores[course] > maxScore) {
                maxScore = scores[course];
                resultCourse = course;
            }
        }
        
        localStorage.setItem('selectedCourse', resultCourse);
        window.location.href = 'resultados.html';
    }

    showQuestion();
});