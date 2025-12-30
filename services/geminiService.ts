
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const auditCompliance = async (data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Atue como um Engenheiro Ambiental sênior.
        Com base nos dados abaixo, escreva um RELATÓRIO TÉCNICO MENSAL formal.
        
        DADOS DO MÊS:
        ${JSON.stringify(data)}
        
        ESTRUTURA DO RELATÓRIO:
        1. INTRODUÇÃO: Objetivo do monitoramento.
        2. STATUS DE LICENCIAMENTO: Comentário sobre prazos e riscos das licenças citadas.
        3. GESTÃO DE RESÍDUOS: Análise do volume destinado e conformidade MTR/CADRI.
        4. NÃO CONFORMIDADES (DESVIOS): Lista de desvios, prazos e criticidade.
        5. EDUCAÇÃO E CAMPANHAS: Eficácia das ações de conscientização.
        6. CONCLUSÃO E RECOMENDAÇÕES: Plano de ação para o próximo período.
        
        Use um tom técnico, profissional e impessoal. Responda apenas o texto do relatório em Markdown.
      `,
    });
    return response.text;
  } catch (error) {
    console.error("Erro na auditoria IA:", error);
    return "Falha ao sintetizar relatório. Verifique os dados inseridos.";
  }
};
