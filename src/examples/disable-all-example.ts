import { debugMethod } from '../index';

// Exemplo demonstrando o uso da propriedade disableAll
class ServiceWithSelectiveLogging {
  // Método com logging completo (padrão)
  @debugMethod({
    name: 'Método com Logging Completo'
  })
  processWithFullLogging(data: any): any {
    console.log('1. Iniciando processamento:', data);
    const result = { ...data, processed: true, timestamp: new Date() };
    console.log('2. Processamento concluído:', result);
    return result;
  }

  // Método com algumas funcionalidades desabilitadas
  @debugMethod({
    name: 'Método com Logging Parcial',
    logParams: false,        // Não loga parâmetros
    logIntermediateValues: false  // Não captura console.log internos
  })
  processWithPartialLogging(data: any): any {
    console.log('Este log não será capturado pelo decorator');
    const result = { ...data, processed: true, timestamp: new Date() };
    return result;
  }

  // Método com logging completamente desabilitado
  @debugMethod({
    name: 'Método Silencioso',
    disableAll: true         // Desabilita todas as funcionalidades
  })
  processSilently(data: any): any {
    console.log('Este log não será capturado pelo decorator');
    const result = { ...data, processed: true, timestamp: new Date() };
    return result;
  }

  // Método sem decorator (para comparação)
  processWithoutDecorator(data: any): any {
    console.log('Log normal (não capturado por decorator)');
    const result = { ...data, processed: true, timestamp: new Date() };
    return result;
  }
}

// Função para executar o exemplo
async function runDisableAllExample() {
  console.log('🔇 Exemplo de uso da propriedade disableAll\n');
  
  const service = new ServiceWithSelectiveLogging();
  
  const testData = { id: 1, name: 'Teste', value: 42 };
  
  try {
    // Teste 1: Logging completo
    console.log('📝 Teste 1: Método com logging completo');
    const result1 = await service.processWithFullLogging(testData);
    console.log(`✅ Resultado: ${JSON.stringify(result1)}\n`);
    
    // Teste 2: Logging parcial
    console.log('📝 Teste 2: Método com logging parcial');
    const result2 = await service.processWithPartialLogging(testData);
    console.log(`✅ Resultado: ${JSON.stringify(result2)}\n`);
    
    // Teste 3: Logging completamente desabilitado
    console.log('📝 Teste 3: Método com logging completamente desabilitado');
    const result3 = await service.processSilently(testData);
    console.log(`✅ Resultado: ${JSON.stringify(result3)}\n`);
    
    // Teste 4: Método sem decorator
    console.log('📝 Teste 4: Método sem decorator (para comparação)');
    const result4 = service.processWithoutDecorator(testData);
    console.log(`✅ Resultado: ${JSON.stringify(result4)}\n`);
    
  } catch (error) {
    console.error('❌ Erro durante execução:', error);
  }
  
  console.log('✨ Exemplo concluído!');
  console.log('💡 Observe como o método com disableAll: true não gera logs do decorator.');
  console.log('🔍 Compare com os outros métodos para ver a diferença.');
}

// Executa o exemplo se este arquivo for executado diretamente
if (require.main === module) {
  runDisableAllExample();
}

export { ServiceWithSelectiveLogging, runDisableAllExample };
