import { debugMethod } from '../index';

// Exemplo simples e funcional
class CalculatorService {
  @debugMethod({
    name: 'Cálculo de Soma'
    // Todas as funcionalidades ativas por padrão!
  })
  add(a: number, b: number): number {
    console.log('1. Recebendo parâmetros:', { a, b });
    
    const result = a + b;
    console.log('2. Calculando soma:', `${a} + ${b} = ${result}`);
    
    console.log('3. Verificando se resultado é positivo:', result > 0);
    
    return result;
  }

  @debugMethod({
    name: 'Cálculo de Média'
    // Todas as funcionalidades ativas por padrão!
  })
  calculateAverage(numbers: number[]): number {
    if (numbers.length === 0) return 0;
    
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const average = sum / numbers.length;
    
    return Math.round(average * 100) / 100; // Arredonda para 2 casas decimais
  }

  @debugMethod({
    name: 'Validação de Número'
    // Todas as funcionalidades ativas por padrão!
  })
  validateNumber(value: any): boolean {
    if (typeof value !== 'number') {
      throw new Error(`Valor deve ser um número, recebido: ${typeof value}`);
    }
    
    if (isNaN(value)) {
      throw new Error('Valor não pode ser NaN');
    }
    
    return true;
  }
}

// Função para executar o exemplo
async function runSimpleExample() {
  console.log('🧮 Exemplo Simples do Debug Decorator\n');
  
  const calculator = new CalculatorService();
  
  try {
    // Teste 1: Soma simples
    console.log('📝 Teste 1: Soma de dois números');
    const sumResult = await calculator.add(15, 27);
    console.log(`✅ Resultado da soma: ${sumResult}\n`);
    
    // Teste 2: Cálculo de média
    console.log('📝 Teste 2: Cálculo de média');
    const numbers = [10, 20, 30, 40, 50];
    const averageResult = await calculator.calculateAverage(numbers);
    console.log(`✅ Média de ${numbers.join(', ')}: ${averageResult}\n`);
    
    // Teste 3: Validação com sucesso
    console.log('📝 Teste 3: Validação de número válido');
    const validationResult = await calculator.validateNumber(42);
    console.log(`✅ Validação: ${validationResult}\n`);
    
    // Teste 4: Validação com erro
    console.log('📝 Teste 4: Validação de número inválido');
    try {
      await calculator.validateNumber('não é número');
    } catch (error) {
      console.log(`❌ Erro capturado: ${(error as Error).message}\n`);
    }
    
  } catch (error) {
    console.error('❌ Erro durante execução:', error);
  }
  
  console.log('✨ Exemplo concluído! Verifique os logs acima para ver o decorator em ação.');
}

// Executa o exemplo se este arquivo for executado diretamente
if (require.main === module) {
  runSimpleExample();
}

export { CalculatorService, runSimpleExample };
