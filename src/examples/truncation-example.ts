import { debugMethod } from '../index';

// Exemplo demonstrando o uso da propriedade truncateLongValues
class TruncationDemoService {
  // Método com truncamento ativo (padrão)
  @debugMethod({
    name: 'Método com Truncamento Ativo'
  })
  processWithTruncation(data: any): any {
    console.log('1. Processando dados:', data);
    const result = { ...data, processed: true, timestamp: new Date() };
    console.log('2. Resultado:', result);
    return result;
  }

  // Método com truncamento desabilitado
  @debugMethod({
    name: 'Método sem Truncamento',
    truncateLongValues: false
  })
  processWithoutTruncation(data: any): any {
    console.log('1. Processando dados completos:', data);
    const result = { ...data, processed: true, timestamp: new Date() };
    console.log('2. Resultado completo:', result);
    return result;
  }

  // Método que gera dados muito longos
  @debugMethod({
    name: 'Método com Dados Longos'
  })
  generateLongData(): any {
    // Gera uma string muito longa
    const longString = 'A'.repeat(1000);
    console.log('String longa gerada:', longString);
    
    // Gera um array muito longo
    const longArray = Array.from({ length: 200 }, (_, i) => `Item ${i + 1}`);
    console.log('Array longo gerado:', longArray);
    
    // Gera um objeto muito complexo
    const longObject = {
      metadata: {
        description: 'Este é um objeto com muitas propriedades aninhadas e dados extensos',
        tags: Array.from({ length: 100 }, (_, i) => `tag-${i + 1}`),
        config: {
          settings: Array.from({ length: 50 }, (_, i) => ({
            key: `setting-${i + 1}`,
            value: `value-${i + 1}`,
            description: `Descrição detalhada da configuração ${i + 1}`
          }))
        }
      },
      data: Array.from({ length: 150 }, (_, i) => ({
        id: i + 1,
        name: `Entidade ${i + 1}`,
        attributes: Array.from({ length: 10 }, (_, j) => `attr-${j + 1}`)
      }))
    };
    
    console.log('Objeto complexo gerado:', longObject);
    
    return {
      longString,
      longArray,
      longObject
    };
  }
}

// Função para executar o exemplo
async function runTruncationExample() {
  console.log('✂️ Exemplo de uso da propriedade truncateLongValues\n');
  
  const service = new TruncationDemoService();
  
  // Dados de teste com tamanhos variados
  const shortData = { name: 'Teste', value: 42 };
  const mediumData = { 
    name: 'Teste Médio', 
    value: 42,
    description: 'A'.repeat(300), // String de 300 caracteres
    items: Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`) // Array de 20 itens
  };
  
  try {
    // Teste 1: Dados curtos com truncamento ativo
    console.log('📝 Teste 1: Dados curtos com truncamento ativo');
    const result1 = await service.processWithTruncation(shortData);
    console.log(`✅ Resultado: ${JSON.stringify(result1)}\n`);
    
    // Teste 2: Dados médios com truncamento ativo
    console.log('📝 Teste 2: Dados médios com truncamento ativo');
    const result2 = await service.processWithTruncation(mediumData);
    console.log(`✅ Resultado: ${JSON.stringify(result2)}\n`);
    
    // Teste 3: Dados médios sem truncamento
    console.log('📝 Teste 3: Dados médios sem truncamento');
    const result3 = await service.processWithoutTruncation(mediumData);
    console.log(`✅ Resultado: ${JSON.stringify(result3)}\n`);
    
    // Teste 4: Geração de dados muito longos
    console.log('📝 Teste 4: Geração de dados muito longos');
    const result4 = await service.generateLongData();
    console.log(`✅ Dados longos gerados com sucesso\n`);
    
  } catch (error) {
    console.error('❌ Erro durante execução:', error);
  }
  
  console.log('✨ Exemplo concluído!');
  console.log('💡 Observe como os valores longos são truncados nos logs.');
  console.log('🔍 Compare os métodos com e sem truncamento para ver a diferença.');
  console.log('📏 Limites: Strings > 500 chars, Arrays/Objetos > 1000 chars');
}

// Executa o exemplo se este arquivo for executado diretamente
if (require.main === module) {
  runTruncationExample();
}

export { TruncationDemoService, runTruncationExample };
