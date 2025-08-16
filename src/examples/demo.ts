#!/usr/bin/env ts-node

/**
 * Demonstração completa do debug-decorator
 * Mostra todas as funcionalidades disponíveis
 */

import { debugMethod } from '../index';

// Classe de demonstração com diferentes configurações
class DemoService {
  // Decorator com configurações padrão
  @debugMethod()
  defaultMethod(text: string): string {
    return `Padrão: ${text}`;
  }

  // Decorator com nome personalizado
  @debugMethod({
    name: 'Método Personalizado'
  })
  customNamedMethod(value: number): number {
    return value * 2;
  }

  // Decorator com todas as opções habilitadas (padrão)
  @debugMethod({
    name: 'Método Completo'
    // Todas as funcionalidades ativas por padrão!
  })
  fullFeaturedMethod(input: any): any {
    console.log('1. Processando entrada:', input);
    
    if (typeof input === 'string') {
      console.log('2. É uma string, convertendo para maiúsculas');
      return input.toUpperCase();
    }
    
    if (typeof input === 'number') {
      console.log('2. É um número, calculando quadrado');
      return input * input;
    }
    
    if (Array.isArray(input)) {
      console.log('2. É um array, contando elementos');
      return input.length;
    }
    
    console.log('2. Tipo não reconhecido, retornando null');
    return null;
  }

  // Decorator com algumas opções desabilitadas
  @debugMethod({
    name: 'Método Minimalista',
    logParams: false,        // Desabilita log de parâmetros
    logReturn: false         // Desabilita log de retorno
    // logExecutionTime, logIntermediateValues, includeTimestamp e logErrors permanecem true
  })
  minimalMethod(data: any): any {
    return { processed: data, timestamp: new Date() };
  }

  // Método que pode gerar erro
  @debugMethod({
    name: 'Método com Tratamento de Erro'
    // logErrors é true por padrão
  })
  errorProneMethod(shouldFail: boolean): string {
    if (shouldFail) {
      throw new Error('Erro simulado para demonstração');
    }
    return 'Sucesso!';
  }

  // Método assíncrono
  @debugMethod({
    name: 'Método Assíncrono',
    logExecutionTime: true
  })
  async asyncMethod(delay: number): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, delay));
    return `Concluído após ${delay}ms`;
  }
}

// Função principal de demonstração
async function runDemo() {
  console.log('🎭 DEMONSTRAÇÃO COMPLETA DO DEBUG-DECORATOR');
  console.log('=' .repeat(60));
  console.log();
  
  const service = new DemoService();
  
  try {
    // Demonstração 1: Método padrão
    console.log('🔹 Demonstração 1: Método com configurações padrão');
    const result1 = await service.defaultMethod('Olá Mundo');
    console.log(`   Resultado: ${result1}\n`);
    
    // Demonstração 2: Método com nome personalizado
    console.log('🔹 Demonstração 2: Método com nome personalizado');
    const result2 = await service.customNamedMethod(21);
    console.log(`   Resultado: ${result2}\n`);
    
    // Demonstração 3: Método com todas as funcionalidades
    console.log('🔹 Demonstração 3: Método com todas as funcionalidades');
    console.log('   - String:');
    const result3a = await service.fullFeaturedMethod('hello world');
    console.log(`     Resultado: ${result3a}\n`);
    
    console.log('   - Número:');
    const result3b = await service.fullFeaturedMethod(7);
    console.log(`     Resultado: ${result3b}\n`);
    
    console.log('   - Array:');
    const result3c = await service.fullFeaturedMethod([1, 2, 3, 4, 5]);
    console.log(`     Resultado: ${result3c}\n`);
    
    // Demonstração 4: Método minimalista
    console.log('🔹 Demonstração 4: Método minimalista');
    const result4 = await service.minimalMethod('dados de teste');
    console.log(`   Resultado: ${JSON.stringify(result4)}\n`);
    
    // Demonstração 5: Tratamento de erro
    console.log('🔹 Demonstração 5: Tratamento de erro');
    try {
      await service.errorProneMethod(true);
    } catch (error) {
      console.log(`   Erro capturado: ${(error as Error).message}\n`);
    }
    
    // Demonstração 6: Método assíncrono
    console.log('🔹 Demonstração 6: Método assíncrono');
    const result6 = await service.asyncMethod(100);
    console.log(`   Resultado: ${result6}\n`);
    
  } catch (error) {
    console.error('❌ Erro durante demonstração:', error);
  }
  
  console.log('🎉 Demonstração concluída!');
  console.log('📋 Verifique os logs acima para ver todas as funcionalidades do decorator.');
  console.log();
  console.log('💡 Dicas de uso:');
  console.log('   - Use @debugMethod() para logging básico');
  console.log('   - Configure opções específicas conforme necessário');
  console.log('   - Ideal para debug de métodos complexos');
  console.log('   - Funciona com métodos síncronos e assíncronos');
}

// Executa a demonstração se este arquivo for executado diretamente
if (require.main === module) {
  runDemo();
}

export { DemoService, runDemo };
