document.addEventListener('DOMContentLoaded', () => {
    const aptitudeNameElement = document.getElementById('result-aptitude-name');
    const finalCourseElement = document.getElementById('result-final-course');
    const descriptionElement = document.getElementById('result-description');
    const userCourse = localStorage.getItem('selectedCourse');

    const courseDetails = {
        ads: {
            aptitude: "Aptidão para a Lógica",
            course: "Análise e Desenvolvimento de Sistemas",
            description: "Sua mente anseia por conhecimento e lógica. Você vê padrões onde outros veem o caos. Sua vocação é decifrar sistemas e usar a informação para construir um futuro mais eficiente.",
            color: "#007bff" // Azul Elétrico
        },
        mecatronica: {
            aptitude: "Aptidão para a Ação",
            course: "Mecatrônica",
            description: "Você não teme desafios práticos. Sua coragem se manifesta na ação, na construção e na vontade de interagir com o mundo físico. Sua aptidão está em criar e manter as engrenagens que movem a sociedade.",
            color: "#ff6600" // Laranja Vibrante
        },
        outros: {
            aptitude: "Aptidão para a Comunidade",
            course: "Outros Cursos",
            description: "Seu maior valor está nas pessoas. Você tem aptidão para a empatia, a comunicação e o serviço. Seja cultivando a paz ou ajudando os outros, seu propósito é fortalecer os laços da comunidade.",
            color: "#a9a9a9" // Cinza claro
        },
        indefinido: {
            aptitude: "Aptidão Múltipla",
            course: "Indefinido",
            description: "Sua simulação resultou em uma aptidão mista. Você tem uma mente versátil que se adapta a diferentes desafios, não se encaixando em apenas uma categoria. Considere explorar áreas interdisciplinares.",
            color: "#9932cc" // Roxo
        }
    };
    
    if (userCourse && courseDetails[userCourse]) {
        const details = courseDetails[userCourse];
        aptitudeNameElement.textContent = details.aptitude;
        finalCourseElement.textContent = details.course;
        descriptionElement.textContent = details.description;
        
        // --- MELHORIA: Aplica a cor dinâmica ao resultado ---
        aptitudeNameElement.style.color = details.color;
        finalCourseElement.style.color = details.color;

    } else {
        finalCourseElement.textContent = "Falha na Simulação";
        descriptionElement.textContent = "Ocorreu um erro ao obter seu resultado. Por favor, tente novamente.";
    }

    // Lógica para o Gráfico
    let courseCounts = JSON.parse(localStorage.getItem('courseCounts')) || {
        ads: 0,
        mecatronica: 0,
        outros: 0
    };

    if (userCourse && courseCounts.hasOwnProperty(userCourse)) {
        courseCounts[userCourse]++;
    }

    localStorage.setItem('courseCounts', JSON.stringify(courseCounts));

    const ctx = document.getElementById('resultsChart').getContext('2d');
    const total = courseCounts.ads + courseCounts.mecatronica + courseCounts.outros;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [
                `Lógica/ADS (${Math.round((courseCounts.ads/total)*100) || 0}%)`,
                `Ação/Mecatrônica (${Math.round((courseCounts.mecatronica/total)*100) || 0}%)`,
                `Comunidade/Outros (${Math.round((courseCounts.outros/total)*100) || 0}%)`
            ],
            datasets: [{
                label: 'Aptidões da População',
                data: [courseCounts.ads, courseCounts.mecatronica, courseCounts.outros],
                backgroundColor: [
                    courseDetails.ads.color,
                    courseDetails.mecatronica.color,
                    courseDetails.outros.color
                ],
                borderColor: '#1a1a2e',
                borderWidth: 4
            }]
        },
        options: {
            responsive: true,
            cutout: '70%',
            plugins: {
                legend: { position: 'top', labels: { color: '#e0e0e0', font: { family: "'Roboto', sans-serif" } } }
            }
        }
    });
});