import { DebugOptions, ExecutionStep } from './types';
import { 
  metricsManager, 
  StructuredLogger, 
  PerformanceProfiler, 
  SmartLogger, 
  SecurityManager, 
  MachineLearningAnalyzer 
} from './utils/advanced-features';

/**
 * Função utilitária para truncar valores muito longos
 */
function truncateValue(value: any, truncateEnabled: boolean = true): any {
  if (!truncateEnabled) return value;
  
  if (typeof value === 'string') {
    return value.length > 500 ? value.substring(0, 500) + '...' : value;
  }
  
  if (Array.isArray(value)) {
    const jsonStr = JSON.stringify(value);
    return jsonStr.length > 1000 ? jsonStr.substring(0, 1000) + '...' : value;
  }
  
  if (typeof value === 'object' && value !== null) {
    try {
      const jsonStr = JSON.stringify(value);
      return jsonStr.length > 1000 ? jsonStr.substring(0, 1000) + '...' : value;
    } catch (error) {
      return value;
    }
  }
  
  return value;
}

/**
 * Decorator que loga toda a execução de um método
 * Captura parâmetros, valores intermediários, tempo de execução e resultado
 */
export function debugMethod(options: DebugOptions = {}) {
  return function (
    target: any,
    propertyName: string,
    descriptor: PropertyDescriptor
  ) {
    const method = descriptor.value;
    const methodName = options.name || propertyName;
    
    // Configurações padrão - todas true por padrão
    const config: Required<DebugOptions> = {
      name: methodName,
      disableAll: options.disableAll || false, // false por padrão
      logParams: options.disableAll ? false : (options.logParams !== false), // true por padrão, false se disableAll
      logReturn: options.disableAll ? false : (options.logReturn !== false), // true por padrão, false se disableAll
      logExecutionTime: options.disableAll ? false : (options.logExecutionTime !== false), // true por padrão, false se disableAll
      logIntermediateValues: options.disableAll ? false : (options.logIntermediateValues !== false), // true por padrão, false se disableAll
      logger: options.logger || console.log,
      includeTimestamp: options.disableAll ? false : (options.includeTimestamp !== false), // true por padrão, false se disableAll
      logErrors: options.disableAll ? false : (options.logErrors !== false), // true por padrão, false se disableAll
      truncateLongValues: options.disableAll ? false : (options.truncateLongValues !== false), // true por padrão, false se disableAll
      metrics: options.metrics || {},
      structuredLogging: options.structuredLogging || {},
      profiling: options.profiling || {},
      smartLogging: options.smartLogging || {},
      security: options.security || {},
      ml: options.ml || {}
    };

    descriptor.value = async function (...args: any[]) {
      const startTime = Date.now();
      const executionSteps: ExecutionStep[] = [];
      let stepCounter = 0;
      
      // Função para capturar logs intermediários
      const originalConsoleLog = console.log;
      const capturedLogs: string[] = [];
      
      // Inicia profiling se habilitado
      const profiler = new PerformanceProfiler();
      if (Object.keys(config.profiling).length > 0) {
        profiler.startProfiling();
      }
      
      if (config.logIntermediateValues) {
        console.log = (...logArgs: any[]) => {
          const logMessage = logArgs.map(arg => {
            if (typeof arg === 'object' && arg !== null) {
              try {
                const jsonStr = JSON.stringify(arg, null, 2);
                return truncateValue(jsonStr, config.truncateLongValues);
              } catch (error) {
                // Fallback para objetos que não podem ser serializados
                return String(arg);
              }
            }
            return truncateValue(String(arg), config.truncateLongValues);
          }).join(' ');
          capturedLogs.push(logMessage);
          originalConsoleLog.apply(console, logArgs);
        };
      }

      try {
        // Log inicial
        logHeader(config, methodName, args);
        
        // Log dos parâmetros
        if (args.length > 0) {
          stepCounter++;
          
          // Aplica mascaramento de dados sensíveis se configurado
          let maskedArgs = args;
          if (config.security.maskSensitiveData && config.security.maskSensitiveData.length > 0) {
            maskedArgs = SecurityManager.maskSensitiveData(args, config.security.maskSensitiveData);
          }
          
          executionSteps.push({
            step: stepCounter,
            description: 'Parâmetros de entrada',
            value: maskedArgs,
            timestamp: new Date(),
            enabled: config.logParams
          });
          
          if (config.logParams) {
            const paramsSummary = maskedArgs.map((arg, index) => {
              if (typeof arg === 'object' && arg !== null) {
                return `${index}: ${truncateValue(JSON.stringify(arg), config.truncateLongValues)}`;
              }
              return `${index}: ${arg}`;
            }).join(', ');
            
            config.logger(`📥 ${stepCounter}. Parâmetros: [${paramsSummary}]`);
          }
        }

        // Executa o método original
        const result = await method.apply(this, args);
        
        // Log do resultado
        stepCounter++;
        
        // Aplica mascaramento de dados sensíveis no retorno se configurado
        let maskedResult = result;
        if (config.security.maskSensitiveData && config.security.maskSensitiveData.length > 0) {
          maskedResult = SecurityManager.maskSensitiveData(result, config.security.maskSensitiveData);
        }
        
        executionSteps.push({
          step: stepCounter,
          description: 'Valor de retorno',
          value: maskedResult,
          timestamp: new Date(),
          enabled: config.logReturn
        });
        
                  if (config.logReturn) {
            let returnValue = maskedResult;
            if (typeof maskedResult === 'object' && maskedResult !== null) {
              returnValue = truncateValue(JSON.stringify(maskedResult), config.truncateLongValues);
            }
            config.logger(`📤 ${stepCounter}. Retorno: ${returnValue}`);
          }

        // Log dos valores intermediários capturados
        if (capturedLogs.length > 0) {
          stepCounter++;
          
          // Aplica mascaramento nos logs intermediários se configurado
          let maskedLogs = capturedLogs;
          if (config.security.maskSensitiveData && config.security.maskSensitiveData.length > 0) {
            maskedLogs = capturedLogs.map(log => {
              try {
                // Tenta fazer parse do log para aplicar mascaramento
                const parsedLog = JSON.parse(log);
                const maskedLog = SecurityManager.maskSensitiveData(parsedLog, config.security.maskSensitiveData!);
                return JSON.stringify(maskedLog, null, 2);
              } catch {
                // Se não conseguir fazer parse, aplica mascaramento direto na string
                let maskedLog = log;
                config.security.maskSensitiveData!.forEach(field => {
                  const regex = new RegExp(`"${field}":\\s*"[^"]*"`, 'g');
                  maskedLog = maskedLog.replace(regex, `"${field}": "***MASKED***"`);
                });
                return maskedLog;
              }
            });
          }
          
          executionSteps.push({
            step: stepCounter,
            description: 'Logs intermediários',
            value: maskedLogs,
            timestamp: new Date(),
            enabled: config.logIntermediateValues
          });
          
          if (config.logIntermediateValues) {
            config.logger(`📝 ${stepCounter}. Logs intermediários:`, {
              count: capturedLogs.length,
              logs: maskedLogs
            });
          }
        }

        // Log do tempo de execução
        const executionTime = Date.now() - startTime;
        stepCounter++;
        executionSteps.push({
          step: stepCounter,
          description: 'Tempo de execução',
          value: `${executionTime}ms`,
          timestamp: new Date(),
          enabled: config.logExecutionTime
        });
        
        if (config.logExecutionTime) {
          config.logger(`⏱️  ${stepCounter}. Tempo de execução: ${executionTime}ms`);
        }
        
        // Finaliza profiling e adiciona métricas
        if (Object.keys(config.profiling).length > 0) {
          const profilingData = profiler.endProfiling();
          stepCounter++;
          executionSteps.push({
            step: stepCounter,
            description: 'Profiling de Performance',
            value: profilingData,
            timestamp: new Date(),
            enabled: true
          });
          
          if (config.profiling.detailed) {
            config.logger(`🔍 ${stepCounter}. Profiling de Performance:`, profilingData);
          }
        }
        
        // Registra métricas se habilitado
        if (Object.keys(config.metrics).length > 0) {
          metricsManager.recordExecution(methodName, executionTime, false);
          
          if (config.metrics.performance) {
            const formattedMetrics = metricsManager.getFormattedMetrics(methodName);
            if (formattedMetrics) {
              stepCounter++;
              executionSteps.push({
                step: stepCounter,
                description: 'Métricas de Performance',
                value: formattedMetrics,
                timestamp: new Date(),
                enabled: true
              });
              
              config.logger(`📊 ${stepCounter}. Métricas de Performance:`, {
                totalCalls: formattedMetrics.callCount.humanReadable,
                tempoTotal: formattedMetrics.totalExecutionTime.humanReadable,
                tempoMédio: formattedMetrics.avgExecutionTime.humanReadable,
                taxaDeErro: formattedMetrics.errorRate.humanReadable,
                tempoPrevisto: formattedMetrics.predictedTime.humanReadable,
                últimaChamada: formattedMetrics.lastCall.humanReadable
              });
            }
          }
        }
        
        // Análise inteligente se habilitado
        if (Object.keys(config.smartLogging).length > 0) {
          const analysis = SmartLogger.analyzeExecution(methodName, {
            executionTime,
            params: args,
            result,
            profiling: Object.keys(config.profiling).length > 0 ? profiler.endProfiling() : undefined
          }, config.smartLogging);
          
          if (Object.keys(analysis).length > 0) {
            stepCounter++;
            executionSteps.push({
              step: stepCounter,
              description: 'Análise Inteligente',
              value: analysis,
              timestamp: new Date(),
              enabled: true
            });
            
            if (analysis.changes) {
              config.logger(`🔄 ${stepCounter}. Mudanças detectadas:`, analysis.changes);
            }
            if (analysis.anomalies && Object.keys(analysis.anomalies).length > 0) {
              config.logger(`⚠️  ${stepCounter}. Anomalias detectadas:`);
              Object.entries(analysis.anomalies).forEach(([key, anomaly]: [string, any]) => {
                config.logger(`   ${anomaly.message}`);
                if (anomaly.humanReadable) {
                  Object.entries(anomaly.humanReadable).forEach(([k, v]) => {
                    config.logger(`      ${k}: ${v}`);
                  });
                }
              });
            }
            if (analysis.suggestions && analysis.suggestions.length > 0) {
              config.logger(`💡 ${stepCounter}. Sugestões de otimização:`);
              analysis.suggestions.forEach((suggestion: any, index: number) => {
                config.logger(`   ${index + 1}. ${suggestion.message}`);
                if (suggestion.humanReadable) {
                  Object.entries(suggestion.humanReadable).forEach(([key, value]) => {
                    config.logger(`      ${key}: ${value}`);
                  });
                }
              });
            }
          }
        }
        
        // Análise de Machine Learning se habilitado
        if (Object.keys(config.ml).length > 0) {
          const mlAnalysis = MachineLearningAnalyzer.analyzePatterns(methodName, {
            executionTime,
            params: args,
            result,
            timestamp: new Date()
          });
          
          if (Object.keys(mlAnalysis).length > 0) {
            stepCounter++;
            executionSteps.push({
              step: stepCounter,
              description: 'Análise de Machine Learning',
              value: mlAnalysis,
              timestamp: new Date(),
              enabled: true
            });
            
            if (config.ml.anomalyAlerting) {
              const anomalies = MachineLearningAnalyzer.detectAnomalies(methodName, {
                executionTime,
                params: args,
                result
              });
              
              if (anomalies.anomalies.length > 0) {
                config.logger(`🚨 ${stepCounter}. Anomalias detectadas por ML:`, anomalies.anomalies);
              }
            }
            
            if (config.ml.optimizeSuggestions) {
              const suggestions = MachineLearningAnalyzer.generateOptimizationSuggestions(methodName, {
                executionTime,
                params: args,
                result,
                profiling: Object.keys(config.profiling).length > 0 ? profiler.endProfiling() : undefined
              });
              
              if (suggestions.length > 0) {
                config.logger(`🧠 ${stepCounter}. Sugestões de ML:`, suggestions);
              }
            }
          }
        }

        // Log estruturado se habilitado
        if (Object.keys(config.structuredLogging).length > 0) {
          // Aplica mascaramento nos dados estruturados se configurado
          let maskedParams = args;
          let maskedResult = result;
          let maskedExecutionSteps = executionSteps;
          
          if (config.security.maskSensitiveData && config.security.maskSensitiveData.length > 0) {
            maskedParams = SecurityManager.maskSensitiveData(args, config.security.maskSensitiveData);
            maskedResult = SecurityManager.maskSensitiveData(result, config.security.maskSensitiveData);
            
            // Mascara também os executionSteps
            maskedExecutionSteps = executionSteps.map(step => ({
              ...step,
              value: SecurityManager.maskSensitiveData(step.value, config.security.maskSensitiveData!)
            }));
          }
          
          const structuredData = {
            methodName,
            timestamp: new Date().toISOString(),
            executionTime: Date.now() - startTime,
            params: maskedParams,
            result: maskedResult,
            executionSteps: maskedExecutionSteps,
            profiling: Object.keys(config.profiling).length > 0 ? profiler.endProfiling() : undefined
          };
          
          const structuredLog = StructuredLogger.formatLog(structuredData, config.structuredLogging);
          
          if (config.structuredLogging.outputFile) {
            // Em produção, você salvaria em arquivo
            config.logger(`📄 Log estruturado (${config.structuredLogging.format}):`, structuredLog);
          } else {
            // Mostra o log estruturado de forma mais compacta
            if (config.structuredLogging.format === 'json') {
              config.logger(`📄 Log estruturado (${config.structuredLogging.format}):`, JSON.parse(structuredLog));
            } else {
              config.logger(`📄 Log estruturado (${config.structuredLogging.format}):`, structuredLog);
            }
          }
        }
        
        // Log final
        logFooter(config, methodName, executionSteps);
        
        return result;
        
      } catch (error) {
        // Log de erro
        stepCounter++;
        executionSteps.push({
          step: stepCounter,
          description: 'Erro capturado',
          value: error,
          timestamp: new Date(),
          enabled: config.logErrors
        });
        
        if (config.logErrors) {
          const errorObj = error as Error;
          
          // Aplica segurança se habilitado
          let errorData: any = {
            name: errorObj.name,
            message: errorObj.message,
            stack: errorObj.stack
          };
          
          if (config.security.maskSensitiveData && config.security.maskSensitiveData.length > 0) {
            errorData = SecurityManager.maskSensitiveData(errorData, config.security.maskSensitiveData);
          }
          
          if (config.security.auditTrail) {
            const auditTrail = SecurityManager.createAuditTrail('method_error', errorData);
            errorData.auditTrail = auditTrail;
          }
          
          config.logger(`❌ ${stepCounter}. Erro capturado:`, errorData);
        }
        
        // Registra métricas de erro se habilitado
        if (Object.keys(config.metrics).length > 0) {
          const executionTime = Date.now() - startTime;
          metricsManager.recordExecution(methodName, executionTime, true, error as Error);
        }
        
        // Log final com erro
        logFooter(config, methodName, executionSteps, true);
        
        throw error;
        
      } finally {
        // Restaura console.log original
        if (config.logIntermediateValues) {
          console.log = originalConsoleLog;
        }
      }
    };

    return descriptor;
  };
}

/**
 * Loga o cabeçalho da execução
 */
function logHeader(config: Required<DebugOptions>, methodName: string, args: any[]) {
  const timestamp = config.includeTimestamp ? ` [${new Date().toISOString()}]` : '';
  const separator = '='.repeat(60);
  
  config.logger(`\n${separator}`);
  config.logger(`🚀 Executando método: ${methodName}${timestamp}`);
  config.logger(`📊 Total de parâmetros: ${args.length}`);
  
      // Mostra um resumo dos parâmetros se houver
            if (args.length > 0) {
          // Aplica mascaramento no resumo dos parâmetros se configurado
          let maskedArgs = args;
          if (config.security.maskSensitiveData && config.security.maskSensitiveData.length > 0) {
            maskedArgs = SecurityManager.maskSensitiveData(args, config.security.maskSensitiveData);
          }
          
          const paramSummary = maskedArgs.map((arg, index) => {
            if (typeof arg === 'object' && arg !== null) {
              try {
                const preview = truncateValue(JSON.stringify(arg), config.truncateLongValues);
                return `${index}: ${preview}`;
              } catch (error) {
                return `${index}: [Objeto não serializável]`;
              }
            }
            return `${index}: ${truncateValue(String(arg), config.truncateLongValues)}`;
          }).join(', ');
          
          config.logger(`📋 Parâmetros: ${paramSummary}`);
        }
  
  config.logger(`${separator}\n`);
}

/**
 * Loga o rodapé da execução
 */
function logFooter(
  config: Required<DebugOptions>, 
  methodName: string, 
  executionSteps: ExecutionStep[],
  hasError: boolean = false
) {
  const separator = '='.repeat(60);
  const status = hasError ? '❌' : '✅';
  const totalSteps = executionSteps.length;
  const enabledSteps = executionSteps.filter(step => step.enabled).length;
  const disabledSteps = totalSteps - enabledSteps;
  
  config.logger(`\n${separator}`);
  config.logger(`${status} Método ${methodName} finalizado`);
  config.logger(`📋 Total de passos: ${totalSteps} (${enabledSteps} habilitados, ${disabledSteps} desabilitados)`);
  
  // Mostra detalhes dos passos se houver algum desabilitado
  if (disabledSteps > 0) {
    const disabledStepDescriptions = executionSteps
      .filter(step => !step.enabled)
      .map(step => step.description)
      .join(', ');
    config.logger(`🚫 Passos desabilitados: ${disabledStepDescriptions}`);
  }
  
  config.logger(`${separator}\n`);
}
