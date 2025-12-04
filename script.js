document.addEventListener('DOMContentLoaded', function() {
    const gerarEvolucaoBtn = document.getElementById('gerarEvolucaoBtn');
    const resultadoTextarea = document.getElementById('resultado');

    gerarEvolucaoBtn.addEventListener('click', function() {
        const evolucao = gerarEvolucao();
        resultadoTextarea.value = evolucao;
    });

    // Função para capitalizar apenas a primeira letra de uma string
    function capitalizeFirstLetter(string) {
        if (!string) return '';
        return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
    }

    // Função para formatar valores (opções) com apenas a primeira letra maiúscula
    function formatValue(value) {
        if (!value) return '';
        
        // Se contiver ":" (como em "Úlceras por pressão estágio: 2"), trata de forma especial
        if (value.includes(':')) {
            const parts = value.split(':');
            const mainPart = parts[0].trim();
            const details = parts.slice(1).join(':').trim();
            
            // Capitaliza a primeira letra da parte principal
            const formattedMain = capitalizeFirstLetter(mainPart);
            
            // Para a parte após os dois pontos, mantém como está (pode ser número)
            return details ? `${formattedMain}: ${details}` : formattedMain;
        }
        
        // Para valores simples, capitaliza apenas a primeira letra
        return capitalizeFirstLetter(value);
    }

    function getCheckedValues(container) {
        const checkboxes = container.querySelectorAll('input[type="checkbox"]:checked');
        const values = [];
        
        checkboxes.forEach(cb => {
            // Verificar se há um input de texto associado (para úlcera, O², etc)
            const label = cb.closest('label');
            if (label) {
                const textInput = label.querySelector('input[type="text"]');
                if (textInput && textInput.value.trim() !== '') {
                    // Se for O², adiciona "litros" no final
                    if (cb.value.includes('O²')) {
                        values.push(`${cb.value} ${textInput.value} litros`);
                    } else {
                        values.push(`${cb.value} ${textInput.value}`);
                    }
                } else {
                    values.push(cb.value);
                }
            } else {
                values.push(cb.value);
            }
        });
        
        return values;
    }

    function getSubsectionValues(subsectionSelector) {
        const subsection = document.querySelector(subsectionSelector);
        if (!subsection) return [];
        const rawValues = getCheckedValues(subsection);
        
        // Formata cada valor para ter apenas a primeira letra maiúscula
        return rawValues.map(value => formatValue(value));
    }

    function gerarEvolucao() {
        const partes = [];
        
        // 1. Entrada do paciente
        const chegadaValores = getSubsectionValues('[data-subsection="chegada"]');
        if (chegadaValores.length > 0) {
            partes.push(`Entrada do paciente: Paciente chegou à unidade ${chegadaValores.join(', ')}`);
        }
        
        // 2. Nível de consciência
        const conscienciaValores = getSubsectionValues('[data-subsection="consciencia"]');
        if (conscienciaValores.length > 0) {
            partes.push(`Nível de consciência: ${conscienciaValores.join(', ')}`);
        }
        
        // 3. Face
        const faceValores = getSubsectionValues('[data-subsection="face"]');
        if (faceValores.length > 0) {
            partes.push(`Face: ${faceValores.join(', ')}`);
        }
        
        // 4. Pupilas
        const pupilasValores = getSubsectionValues('[data-subsection="pupilas"]');
        if (pupilasValores.length > 0) {
            partes.push(`Pupilas: ${pupilasValores.join(', ')}`);
        }
        
        // 5. Olhos
        const olhosValores = getSubsectionValues('[data-subsection="olhos"]');
        if (olhosValores.length > 0) {
            partes.push(`Olhos: ${olhosValores.join(', ')}`);
        }
        
        // 6. Ouvidos
        const ouvidosValores = getSubsectionValues('[data-subsection="ouvidos"]');
        if (ouvidosValores.length > 0) {
            partes.push(`Ouvidos: ${ouvidosValores.join(', ')}`);
        }
        
        // 7. Nariz
        const narizValores = getSubsectionValues('[data-subsection="nariz"]');
        if (narizValores.length > 0) {
            partes.push(`Nariz: ${narizValores.join(', ')}`);
        }
        
        // 8. Boca
        const bocaValores = getSubsectionValues('[data-subsection="boca"]');
        if (bocaValores.length > 0) {
            partes.push(`Boca: ${bocaValores.join(', ')}`);
        }
        
        // 9. Pescoço
        const pescocoValores = getSubsectionValues('[data-subsection="pescoco"]');
        if (pescocoValores.length > 0) {
            partes.push(`Pescoço: ${pescocoValores.join(', ')}`);
        }
        
        // 10. Padrão respiratório
        const respValores = getSubsectionValues('[data-subsection="respiratorio"]');
        if (respValores.length > 0) {
            partes.push(`Padrão respiratório: ${respValores.join(', ')}`);
        }
        
        // 11. Frequência cardíaca
        const fcValores = getSubsectionValues('[data-subsection="cardiaco"]');
        if (fcValores.length > 0) {
            partes.push(`Frequência cardíaca: ${fcValores.join(', ')}`);
        }
        
        // 12. Perfusão
        const perfusaoValores = getSubsectionValues('[data-subsection="perfusao"]');
        if (perfusaoValores.length > 0) {
            partes.push(`Perfusão: ${perfusaoValores.join(', ')}`);
        }
        
        // 13. Abdômen - Formato
        const formatoValores = getSubsectionValues('[data-subsection="formato"]');
        if (formatoValores.length > 0) {
            partes.push(`Abdômen: formato ${formatoValores.join(', ')}`);
        }
        
        // 14. Abdômen - Dor
        const dorValores = getSubsectionValues('[data-subsection="dor"]');
        if (dorValores.length > 0) {
            // Se já tem formato, adiciona dor na mesma frase
            if (partes.length > 0 && partes[partes.length - 1].startsWith('Abdômen: formato')) {
                partes[partes.length - 1] += `, ${dorValores.join(', ')}.`;
            } else {
                partes.push(`Abdômen: dor ${dorValores.join(', ')}.`);
            }
        } else if (partes.length > 0 && partes[partes.length - 1].startsWith('Abdômen: formato')) {
            partes[partes.length - 1] += '.';
        }
        
        // 15. Geniturinário
        const genitValores = getSubsectionValues('[data-subsection="urinario"]');
        if (genitValores.length > 0) {
            partes.push(`Geniturinário: eliminação urinária ${genitValores.join(', ')}.`);
        }
        
        // 16. Extremidades e membros
        const forcaValores = getSubsectionValues('[data-subsection="forca"]');
        const sensibilidadeValores = getSubsectionValues('[data-subsection="sensibilidade"]');
        const edemaValores = getSubsectionValues('[data-subsection="edema"]');
        const peleValores = getSubsectionValues('[data-subsection="pele"]');
        
        const extremidadesParts = [];
        if (forcaValores.length > 0) extremidadesParts.push(`força ${forcaValores.join(', ')}`);
        if (sensibilidadeValores.length > 0) extremidadesParts.push(`sensibilidade ${sensibilidadeValores.join(', ')}`);
        if (edemaValores.length > 0) extremidadesParts.push(`edema ${edemaValores.join(', ')}`);
        if (peleValores.length > 0) extremidadesParts.push(`pele ${peleValores.join(', ')}`);
        
        if (extremidadesParts.length > 0) {
            partes.push(`Extremidades e membros: ${extremidadesParts.join(', ')}.`);
        }
        
        // 17. Mobilidade
        const mobilidadeValores = getSubsectionValues('[data-subsection="mobilidade"]');
        if (mobilidadeValores.length > 0) {
            partes.push(`Mobilidade: ${mobilidadeValores.join(', ')}`);
        }
        
        // 18. Marcha
        const marchaValores = getSubsectionValues('[data-subsection="marcha"]');
        if (marchaValores.length > 0) {
            // Se já tem mobilidade, adiciona marcha na mesma frase
            if (partes.length > 0 && partes[partes.length - 1].startsWith('Mobilidade:')) {
                partes[partes.length - 1] += `, marcha ${marchaValores.join(', ')}.`;
            } else {
                partes.push(`Marcha: ${marchaValores.join(', ')}.`);
            }
        } else if (partes.length > 0 && partes[partes.length - 1].startsWith('Mobilidade:')) {
            partes[partes.length - 1] += '.';
        }
        
        // 19. Dispositivos e acessos
        const acessoValores = getSubsectionValues('[data-subsection="acesso-venoso"]');
        const dispositivosValores = getSubsectionValues('[data-subsection="dispositivos"]');
        
        const dispositivosParts = [];
        if (acessoValores.length > 0) dispositivosParts.push(`acesso venoso ${acessoValores.join(', ')}`);
        if (dispositivosValores.length > 0) dispositivosParts.push(`dispositivos ${dispositivosValores.join(', ')}`);
        
        if (dispositivosParts.length > 0) {
            partes.push(`Dispositivos e acessos: ${dispositivosParts.join(', ')}.`);
        }
        
        // 20. Comportamento e comunicação
        const comportamentoValores = getSubsectionValues('[data-subsection="comportamento"]');
        const comunicacaoValores = getSubsectionValues('[data-subsection="comunicacao"]');
        
        const comportamentoParts = [];
        if (comportamentoValores.length > 0) comportamentoParts.push(`comportamento ${comportamentoValores.join(', ')}`);
        if (comunicacaoValores.length > 0) comportamentoParts.push(`comunicação ${comunicacaoValores.join(', ')}`);
        
        if (comportamentoParts.length > 0) {
            partes.push(`Comportamento e comunicação: ${comportamentoParts.join(', ')}.`);
        }
        
        // 21. Observação final
        const observacaoSection = document.querySelector('[data-section="observacao"]');
        const observacaoCheckboxes = observacaoSection ? 
            observacaoSection.querySelectorAll('input[type="checkbox"]:checked') : [];
        const estadoValores = Array.from(observacaoCheckboxes).map(cb => cb.value);
        
        if (estadoValores.length > 0) {
            const estadoFormatado = estadoValores.map(valor => 
                valor === "estável" ? "estável" : 
                valor === "instável" ? "instável" : 
                capitalizeFirstLetter(valor)
            );
            partes.push(`Paciente permanece em observação, orientado quanto aos cuidados. Permanece ${estadoFormatado.join(' e ')}.`);
        } else {
            partes.push(`Paciente permanece em observação, orientado quanto aos cuidados.`);
        }
        
        // Juntar todas as partes em uma única linha
        return partes.join(', ');
    }
});