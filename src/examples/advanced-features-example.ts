import { debugMethod } from '../index';

// Exemplo demonstrando todas as funcionalidades avançadas
class AdvancedFeaturesDemoService {
  // 1. Métricas e Analytics
  @debugMethod({
    name: 'Método com Métricas',
    metrics: {
      performance: true,
      frequency: true,
      errorRate: true,
      avgExecutionTime: true
    }
  })
  async methodWithMetrics(data: any): Promise<any> {
    console.log('1. Processando dados com métricas:', data);
    
    // Simula processamento
    await new Promise(resolve => setTimeout(resolve, Math.random() * 1000));
    
    console.log('2. Processamento concluído');
    
    // Simula erro ocasional
    if (Math.random() < 0.2) {
      throw new Error('Erro simulado para testar métricas');
    }
    
    return { processed: true, data, timestamp: new Date() };
  }

  // 3. Logs Estruturados
  @debugMethod({
    name: 'Método com Logs Estruturados',
    structuredLogging: {
      format: 'json',
      include: ['params', 'return', 'performance', 'intermediate'],
      exclude: ['stackTrace'],
      customFields: {
        userId: () => 'user-123',
        sessionId: () => 'session-456',
        environment: () => 'development'
      }
    }
  })
  async methodWithStructuredLogs(data: any): Promise<any> {
    console.log('1. Iniciando processamento estruturado');
    console.log('2. Validando dados de entrada');
    console.log('3. Aplicando transformações');
    
    const result = {
      originalData: data,
      processedData: { ...data, processed: true },
      metadata: {
        processor: 'advanced-features',
        version: '1.0.0'
      }
    };
    
    return result;
  }

  // 5. Profiling de Performance
  @debugMethod({
    name: 'Método com Profiling',
    profiling: {
      memoryUsage: true,
      cpuUsage: true,
      networkCalls: true,
      databaseQueries: true,
      detailed: true
    }
  })
  async methodWithProfiling(data: any): Promise<any> {
    console.log('1. Iniciando profiling de performance');
    
    // Simula operações que consomem recursos
    const largeArray = Array.from({ length: 10000 }, (_, i) => `item-${i}`);
    const processedArray = largeArray.map(item => item.toUpperCase());
    
    console.log('2. Array processado com', processedArray.length, 'itens');
    
    // Simula chamadas de rede
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Simula queries de banco
    await new Promise(resolve => setTimeout(resolve, 150));
    
    return {
      processedItems: processedArray.length,
      memoryEfficient: true,
      timestamp: new Date()
    };
  }

  // 6. Logs Inteligentes
  @debugMethod({
    name: 'Método com Logs Inteligentes',
    smartLogging: {
      autoTruncate: true,
      highlightChanges: true,
      anomalyDetection: true,
      suggestions: true,
      contextLimit: 5
    }
  })
  async methodWithSmartLogs(data: any): Promise<any> {
    console.log('1. Análise inteligente iniciada');
    
    // Simula processamento com variação de tempo
    const processingTime = 100 + Math.random() * 500;
    await new Promise(resolve => setTimeout(resolve, processingTime));
    
    console.log('2. Processamento concluído em', processingTime.toFixed(2), 'ms');
    
    return {
      inputSize: JSON.stringify(data).length,
      processingTime,
      efficiency: processingTime < 300 ? 'high' : 'medium'
    };
  }

  // 8. Segurança e Compliance
  @debugMethod({
    name: 'Método com Segurança',
    security: {
      maskSensitiveData: ['password', 'token', 'creditCard', 'ssn'],
      encryption: 'sha-256',
      auditTrail: true,
      gdprCompliant: true,
      hashIdentifiers: true
    }
  })
  async methodWithSecurity(sensitiveData: any): Promise<any> {
    console.log('1. Processando dados sensíveis com segurança');
    
    // Simula processamento de dados sensíveis
    const processedData = {
      ...sensitiveData,
      processed: true,
      securityLevel: 'high',
      compliance: 'gdpr'
    };
    
    console.log('2. Dados processados com compliance de segurança');
    
    return processedData;
  }

  // 10. Machine Learning
  @debugMethod({
    name: 'Método com Machine Learning',
    ml: {
      predictPerformance: true,
      detectPatterns: true,
      optimizeSuggestions: true,
      anomalyAlerting: true
    }
  })
  async methodWithML(data: any): Promise<any> {
    console.log('1. Análise de ML iniciada');
    
    // Simula processamento com ML
    const complexity = data.complexity || 'medium';
    const processingTime = complexity === 'high' ? 800 : complexity === 'medium' ? 400 : 100;
    
    await new Promise(resolve => setTimeout(resolve, processingTime));
    
    console.log('2. Análise de ML concluída');
    
    return {
      complexity,
      processingTime,
      mlInsights: {
        pattern: 'detected',
        recommendation: complexity === 'high' ? 'consider_optimization' : 'performance_ok'
      }
    };
  }

  // Método que combina todas as funcionalidades
  @debugMethod({
    name: 'Método Completo com Todas as Funcionalidades',
    metrics: {
      performance: true,
      frequency: true,
      errorRate: true,
      avgExecutionTime: true
    },
    structuredLogging: {
      format: 'yaml',
      include: ['params', 'return', 'performance', 'intermediate'],
      customFields: {
        userId: () => 'admin-user',
        sessionId: () => 'admin-session',
        priority: () => 'high'
      }
    },
    profiling: {
      memoryUsage: true,
      cpuUsage: true,
      detailed: true
    },
    smartLogging: {
      highlightChanges: true,
      anomalyDetection: true,
      suggestions: true
    },
    security: {
      maskSensitiveData: ['password'],
      auditTrail: true
    },
    ml: {
      predictPerformance: true,
      detectPatterns: true,
      optimizeSuggestions: true
    }
  })
  async comprehensiveMethod(data: any): Promise<any> {
    console.log('1. 🚀 Iniciando método completo com todas as funcionalidades');
    
    // Simula processamento complexo
    const startTime = Date.now();
    
    // Simula operações de CPU
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += Math.sqrt(i);
    }
    
    // Simula operações de memória
    const largeObject = {
      data: Array.from({ length: 1000 }, (_, i) => ({
        id: i,
        value: `value-${i}`,
        metadata: { timestamp: new Date(), processed: true }
      }))
    };
    
    console.log('2. 📊 Processamento de dados concluído');
    console.log('3. 🔍 Análise de resultados em andamento');
    
    const processingTime = Date.now() - startTime;
    
    return {
      result: result.toFixed(2),
      processingTime,
      dataSize: JSON.stringify(largeObject).length,
      complexity: 'very_high',
      features: 'all_enabled',
      timestamp: new Date()
    };
  }
}

// Função para executar o exemplo
async function runAdvancedFeaturesExample() {
  console.log('🚀 EXEMPLO DE FUNCIONALIDADES AVANÇADAS DO DEBUG-DECORATOR');
  console.log('=' .repeat(80));
  
  const service = new AdvancedFeaturesDemoService();
  
  try {
    // Teste 1: Métricas
    console.log('\n📊 TESTE 1: Métricas e Analytics');
    console.log('-'.repeat(50));
    
    for (let i = 0; i < 5; i++) {
      try {
        await service.methodWithMetrics({ id: i, data: `test-${i}` });
      } catch (error) {
        console.log(`❌ Erro na execução ${i + 1}:`, (error as Error).message);
      }
    }
    
    // Teste 2: Logs Estruturados
    console.log('\n📄 TESTE 2: Logs Estruturados');
    console.log('-'.repeat(50));
    await service.methodWithStructuredLogs({ name: 'test', value: 42 });
    
    // Teste 3: Profiling
    console.log('\n🔍 TESTE 3: Profiling de Performance');
    console.log('-'.repeat(50));
    await service.methodWithProfiling({ items: 1000, complexity: 'medium' });
    
    // Teste 4: Logs Inteligentes
    console.log('\n🧠 TESTE 4: Logs Inteligentes');
    console.log('-'.repeat(50));
    for (let i = 0; i < 3; i++) {
      await service.methodWithSmartLogs({ complexity: i === 0 ? 'low' : i === 1 ? 'medium' : 'high' });
    }
    
    // Teste 5: Segurança
    console.log('\n🔐 TESTE 5: Segurança e Compliance');
    console.log('-'.repeat(50));
    await service.methodWithSecurity({
      username: 'john_doe',
      password: 'secret123',
      creditCard: '1234-5678-9012-3456',
      ssn: '123-45-6789'
    });
    
    // Teste 6: Machine Learning
    console.log('\n🤖 TESTE 6: Machine Learning');
    console.log('-'.repeat(50));
    for (let i = 0; i < 3; i++) {
      await service.methodWithML({ complexity: i === 0 ? 'low' : i === 1 ? 'medium' : 'high' });
    }
    
    // Teste 7: Método Completo
    console.log('\n🌟 TESTE 7: Método Completo com Todas as Funcionalidades');
    console.log('-'.repeat(50));
    await service.comprehensiveMethod({
      operation: 'comprehensive_test',
      data: { items: 5000, complexity: 'high' },
      password: 'admin123'
    });
    
  } catch (error) {
    console.error('❌ Erro durante execução:', error);
  }
  
  console.log('\n✨ Exemplo concluído!');
  console.log('💡 Verifique os logs acima para ver todas as funcionalidades avançadas em ação.');
  console.log('🔧 Cada funcionalidade pode ser configurada independentemente.');
}

// Executa o exemplo se este arquivo for executado diretamente
if (require.main === module) {
  runAdvancedFeaturesExample();
}

export { AdvancedFeaturesDemoService, runAdvancedFeaturesExample };
