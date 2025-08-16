#!/usr/bin/env ts-node

/**
 * Script para executar o exemplo do decorator debugMethod
 * Execute com: npx ts-node src/examples/run-example.ts
 */

import { runReservationExample } from './reservation-example';
import { runSimpleExample } from './simple-example';
import { runDemo } from './demo';
import { runDisableAllExample } from './disable-all-example';
import { runTruncationExample } from './truncation-example';
import { runAdvancedFeaturesExample } from './advanced-features-example';

async function main() {
  console.log('🎭 Debug Decorator - Exemplos de Uso');
  console.log('=====================================\n');
  
  try {
    // Exemplo 1: Caso de uso real (reservas)
    console.log('🏨 EXEMPLO 1: Caso de uso real (sistema de reservas)');
    console.log('=' .repeat(60));
    await runReservationExample();
    console.log('\n' + '=' .repeat(60) + '\n');
    
    // Exemplo 2: Exemplo simples
    console.log('🧮 EXEMPLO 2: Exemplo simples (calculadora)');
    console.log('=' .repeat(60));
    await runSimpleExample();
    console.log('\n' + '=' .repeat(60) + '\n');
    
    // Exemplo 3: Demonstração completa
    console.log('🎭 EXEMPLO 3: Demonstração completa de funcionalidades');
    console.log('=' .repeat(60));
    await runDemo();
    console.log('\n' + '=' .repeat(60) + '\n');
    
    // Exemplo 4: Uso da propriedade disableAll
    console.log('🔇 EXEMPLO 4: Uso da propriedade disableAll');
    console.log('=' .repeat(60));
    await runDisableAllExample();
    console.log('\n' + '=' .repeat(60) + '\n');
    
    // Exemplo 5: Uso da propriedade truncateLongValues
    console.log('✂️ EXEMPLO 5: Uso da propriedade truncateLongValues');
    console.log('=' .repeat(60));
    await runTruncationExample();
    console.log('\n' + '=' .repeat(60) + '\n');
    
    // Exemplo 6: Funcionalidades Avançadas
    console.log('🚀 EXEMPLO 6: Funcionalidades Avançadas');
    console.log('=' .repeat(60));
    await runAdvancedFeaturesExample();
    
  } catch (error) {
    console.error('❌ Erro ao executar exemplos:', error);
    process.exit(1);
  }
  
  console.log('\n✨ Todos os exemplos executados com sucesso!');
  console.log('💡 Verifique os logs acima para ver o decorator em ação.');
  console.log('🚀 Use @debugMethod() para começar rapidamente!');
}

// Executa os exemplos
main();
