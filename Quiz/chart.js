document.addEventListener('DOMContentLoaded', () => {
    // 1. Obter referências aos elementos HTML, incluindo o novo
    const resultCourseElement = document.getElementById('result-course');
    const resultFinalCourseElement = document.getElementById('result-final-course'); // NOVO
    const resultDescriptionElement = document.getElementById('result-description');
    const userCourse = localStorage.getItem('selectedCourse');

    // 2. Atualizar o objeto para incluir o nome do curso
    const courseDetails = {
        ads: {
            name: "Aptidão para a Erudição",
            course: "Análise e Desenvolvimento de Sistemas", // NOVO
            description: "Sua mente anseia por conhecimento e lógica. Você vê padrões onde outros veem o caos. Sua vocação é decifrar sistemas e usar a informação para construir um futuro mais eficiente."
        },
        mecatronica: {
            name: "Aptidão para a Audácia",
            course: "Mecatrônica", // NOVO
            description: "Você não teme desafios práticos. Sua coragem se manifesta na ação, na construção e na vontade de interagir com o mundo físico. Sua aptidão está em criar e manter as engrenagens que movem a sociedade."
        },
        outros: {
            name: "Aptidão para a Amizade/Abnegação",
            course: "Outros Cursos", // NOVO
            description: "Sua maior valor está nas pessoas. Você tem aptidão para a empatia, a comunicação e o serviço. Seja cultivando a paz ou ajudando os outros, seu propósito é fortalecer os laços da comunidade."
        }
    };
    
    // 3. Preencher os elementos da página com as informações corretas
    if (userCourse && courseDetails[userCourse]) {
        resultCourseElement.textContent = courseDetails[userCourse].name;
        resultFinalCourseElement.textContent = courseDetails[userCourse].course; // NOVO
        resultDescriptionElement.textContent = courseDetails[userCourse].description;
    } else {
        resultFinalCourseElement.textContent = "Falha na Simulação";
        resultDescriptionElement.textContent = "Ocorreu um erro ao obter seu resultado. Por favor, tente novamente.";
    }

    // 4. Atualizar o gráfico (lógica simplificada sem 'divergente')
    let courseCounts = JSON.parse(localStorage.getItem('courseCounts')) || {
        ads: 0,
        mecatronica: 0,
        outros: 0
    };

    if (userCourse && courseCounts.hasOwnProperty(userCourse)) {
        courseCounts[userCourse]++;
    }

    localStorage.setItem('courseCounts', JSON.stringify(courseCounts));

    // 5. Renderizar o gráfico (código inalterado a partir daqui)
    const ctx = document.getElementById('resultsChart').getContext('2d');
    const total = courseCounts.ads + courseCounts.mecatronica + courseCounts.outros;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [
                `Erudição (${Math.round((courseCounts.ads/total)*100) || 0}%)`,
                `Audácia (${Math.round((courseCounts.mecatronica/total)*100) || 0}%)`,
                `Amizade/Abnegação (${Math.round((courseCounts.outros/total)*100) || 0}%)`
            ],
            datasets: [{
                label: 'Aptidões da População',
                data: [courseCounts.ads, courseCounts.mecatronica, courseCounts.outros],
                backgroundColor: [
                    'rgba(0, 191, 255, 0.7)',
                    'rgba(255, 87, 34, 0.7)',
                    'rgba(255, 193, 7, 0.7)'
                ],
                borderColor: '#1c1e24',
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'top',
                    labels: { color: '#c5c6c7' }
                },
                title: {
                    display: true,
                    text: 'Distribuição de Aptidões',
                    color: '#00bfff',
                    font: { family: "'Orbitron', sans-serif" }
                }
            }
        }
    });
});