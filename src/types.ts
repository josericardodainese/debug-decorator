export interface DebugOptions {
  /** Nome personalizado para o log (padrão: nome do método) */
  name?: string;
  
  /** Desabilita todas as funcionalidades de logging (padrão: false) */
  disableAll?: boolean;
  
  /** Se deve logar os parâmetros de entrada */
  logParams?: boolean;
  
  /** Se deve logar o valor de retorno */
  logReturn?: boolean;
  
  /** Se deve logar o tempo de execução */
  logExecutionTime?: boolean;
  
  /** Se deve logar valores intermediários (console.log dentro do método) */
  logIntermediateValues?: boolean;
  
  /** Função de log personalizada */
  logger?: (message: string, data?: any) => void;
  
  /** Se deve incluir timestamp nos logs */
  includeTimestamp?: boolean;
  
  /** Se deve logar erros */
  logErrors?: boolean;
  
  /** Se deve truncar valores muito longos (padrão: true) */
  truncateLongValues?: boolean;
  
  /** Métricas e Analytics avançados */
  metrics?: MetricsOptions;
  
  /** Logs estruturados e formatados */
  structuredLogging?: StructuredLoggingOptions;
  
  /** Profiling de performance detalhado */
  profiling?: ProfilingOptions;
  
  /** Logs inteligentes com análise automática */
  smartLogging?: SmartLoggingOptions;
  
  /** Segurança e compliance */
  security?: SecurityOptions;
  
  /** Machine Learning e análise preditiva */
  ml?: MachineLearningOptions;
}

export interface MetricsOptions {
  /** Histórico de performance */
  performance?: boolean;
  /** Quantas vezes o método foi chamado */
  frequency?: boolean;
  /** Taxa de erro */
  errorRate?: boolean;
  /** Tempo médio de execução */
  avgExecutionTime?: boolean;
  /** Armazenamento persistente das métricas */
  storage?: 'memory' | 'localStorage' | 'sessionStorage';
}

export interface StructuredLoggingOptions {
  /** Formato de saída */
  format?: 'json' | 'csv' | 'xml' | 'yaml';
  /** Campos a incluir */
  include?: Array<'params' | 'return' | 'performance' | 'intermediate' | 'errors'>;
  /** Campos a excluir */
  exclude?: Array<'stackTrace' | 'timestamp' | 'methodName'>;
  /** Campos customizados */
  customFields?: Record<string, () => any>;
  /** Arquivo de saída (se aplicável) */
  outputFile?: string;
}

export interface ProfilingOptions {
  /** Uso de memória */
  memoryUsage?: boolean;
  /** Uso de CPU */
  cpuUsage?: boolean;
  /** Chamadas de rede */
  networkCalls?: boolean;
  /** Queries de banco */
  databaseQueries?: boolean;
  /** Detalhamento de operações */
  detailed?: boolean;
}

export interface SmartLoggingOptions {
  /** Trunca automaticamente baseado no contexto */
  autoTruncate?: boolean;
  /** Destaca mudanças entre execuções */
  highlightChanges?: boolean;
  /** Detecta padrões anômalos */
  anomalyDetection?: boolean;
  /** Sugere otimizações */
  suggestions?: boolean;
  /** Limite de contexto para comparação */
  contextLimit?: number;
}

export interface SecurityOptions {
  /** Campos sensíveis a mascarar */
  maskSensitiveData?: string[];
  /** Algoritmo de criptografia */
  encryption?: 'aes-256' | 'sha-256' | 'none';
  /** Trilha de auditoria */
  auditTrail?: boolean;
  /** Compliance GDPR */
  gdprCompliant?: boolean;
  /** Hash de identificação */
  hashIdentifiers?: boolean;
}

export interface MachineLearningOptions {
  /** Prediz performance baseado no histórico */
  predictPerformance?: boolean;
  /** Detecta padrões de uso */
  detectPatterns?: boolean;
  /** Sugere otimizações */
  optimizeSuggestions?: boolean;
  /** Alerta sobre anomalias */
  anomalyAlerting?: boolean;
  /** Modelo de ML personalizado */
  modelPath?: string;
}

export interface ExecutionStep {
  step: number;
  description: string;
  value: any;
  timestamp: Date;
  enabled: boolean;
}
