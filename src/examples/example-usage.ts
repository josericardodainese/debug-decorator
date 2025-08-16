import { debugMethod } from '../index';

// Exemplo de classe com o decorator
class ReservationService {
  @debugMethod({
    name: 'Cálculo de Data de Expiração',
    logParams: true,
    logReturn: true,
    logExecutionTime: true,
    logIntermediateValues: true,
    includeTimestamp: true
  })
  calculateExpirationDate(
    companyReservationPurchaseDto: any,
    databaseCompanyReservation: any,
  ): string {
    // 1. Captura a data/hora atual
    const today = new Date();
    console.log('1. Captura a data/hora atual:', today);
    
    // 2. Converte a data da reserva
    const reservationDate = new Date(
      companyReservationPurchaseDto.companyReservation.date
    );
    console.log('2. Converte a data da reserva para Date:', reservationDate);
    
    // 3. Converte os tempos para minutos
    const timeToExpireMinutes = this.parseTimeToMinutes(
      databaseCompanyReservation.timeToExpire
    );
    console.log('3. Converte os tempos para minutos:', timeToExpireMinutes);
    
    const paymentExpirationMinutes = this.parseTimeToMinutes(
      databaseCompanyReservation.paymentExpirationTime
    );
    console.log('4. Converte paymentExpiration para minutos:', paymentExpirationMinutes);
    
    // 4. Calcula a data limite
    const limitDate = new Date(today.getTime() + timeToExpireMinutes * 60000);
    console.log('5. Calcula a data limite:', limitDate);
    
    // 5. Decide qual tempo de expiração usar
    const expirationMinutes = reservationDate.getTime() > limitDate.getTime()
      ? timeToExpireMinutes
      : paymentExpirationMinutes;
    console.log('6. Decide qual tempo usar:', expirationMinutes);
    
    // 6. Calcula a data de expiração final
    const expirationDate = new Date(today.getTime() + expirationMinutes * 60000);
    console.log('7. Calcula a data de expiração final:', expirationDate);
    
    // 7. Retorna em formato ISO
    return expirationDate.toISOString();
  }

  @debugMethod({
    logParams: true,
    logReturn: true,
    logExecutionTime: true
  })
  parseTimeToMinutes(time: string | null): number {
    if (!time) return 0;
    
    // Simula parsing de tempo
    const hours = parseInt(time.split(':')[0] || '0');
    const minutes = parseInt(time.split(':')[1] || '0');
    
    return hours * 60 + minutes;
  }

  @debugMethod({
    name: 'Método Simples',
    logParams: false,
    logReturn: true
  })
  simpleMethod(text: string): string {
    return `Processado: ${text}`;
  }
}

// Exemplo de uso
async function runExample() {
  console.log('🚀 Iniciando exemplo de uso do debug-decorator\n');
  
  const service = new ReservationService();
  
  // Dados de exemplo
  const dto = {
    companyReservation: {
      date: '2025-08-17T08:00:00'
    }
  };
  
  const dbReservation = {
    timeToExpire: '02:30',
    paymentExpirationTime: '01:00'
  };
  
  try {
    // Executa o método principal
    const result = await service.calculateExpirationDate(dto, dbReservation);
    console.log('\n🎯 Resultado final:', result);
    
    // Executa método simples
    const simpleResult = await service.simpleMethod('Teste');
    console.log('\n🎯 Resultado simples:', simpleResult);
    
  } catch (error) {
    console.error('❌ Erro durante execução:', error);
  }
}

// Executa o exemplo se este arquivo for executado diretamente
if (require.main === module) {
  runExample();
}

export { ReservationService, runExample };
