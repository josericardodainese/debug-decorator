import { debugMethod } from '../index';

// Simulação das interfaces (você pode adaptar para suas interfaces reais)
interface CompanyReservationPurchaseDto {
  companyReservation: {
    date: string;
  };
}

interface CompanyReservation {
  timeToExpire: string | null;
  paymentExpirationTime: string | null;
}

// Classe de exemplo baseada no seu código
class ReservationService {
  @debugMethod({
    name: 'Cálculo de Data de Expiração',
    logParams: false,
    logReturn: false,
    logExecutionTime: false,
    logIntermediateValues: true,
    includeTimestamp: true
  })
  calculateExpirationDate(
    companyReservationPurchaseDto: CompanyReservationPurchaseDto,
    databaseCompanyReservation: CompanyReservation,
  ): string {
    // 1. Captura a data/hora atual
    const today = new Date();
    
    
    // 2. Converte a data da reserva para Date
    const reservationDate = new Date(
      companyReservationPurchaseDto.companyReservation.date
    );
    
    
    // 3. Converte os tempos para minutos (provavelmente retorna 0 se NULL)
    const timeToExpireMinutes = this.parseTimeToMinutes(
      databaseCompanyReservation.timeToExpire
    );
    
    
    const paymentExpirationMinutes = this.parseTimeToMinutes(
      databaseCompanyReservation.paymentExpirationTime
    );
    
    
    // 4. Calcula a data limite (today + timeToExpireMinutes)
    const limitDate = new Date(today.getTime() + timeToExpireMinutes * 60000);
    
    
    // 5. Decide qual tempo de expiração usar
    const expirationMinutes = reservationDate.getTime() > limitDate.getTime()
      ? timeToExpireMinutes      // Se reserva > limite → usa timeToExpire
      : paymentExpirationMinutes; // Se reserva <= limite → usa paymentExpiration
    
    // 6. Calcula a data de expiração final
    const expirationDate = new Date(today.getTime() + expirationMinutes * 60000);
    
    
    // 7. Retorna em formato ISO
    return expirationDate.toISOString();
  }

  // @debugMethod({
  //   logParams: true,
  //   logReturn: true,
  //   logExecutionTime: true
  // })
  parseTimeToMinutes(time: string | null): number {
    if (!time) return 0;
    
    // Simula parsing de tempo
    const parts = time.split(':');
    const hours = parseInt(parts[0] || '0');
    const minutes = parseInt(parts[1] || '0');
    
    return hours * 60 + minutes;
  }
}

// Função para executar o exemplo
async function runReservationExample() {
  
  
  const service = new ReservationService();
  
  // Dados de exemplo baseados no seu código
  const companyReservationPurchaseDto: CompanyReservationPurchaseDto = {
    companyReservation: {
      date: '2025-08-17T08:00:00'
    }
  };
  
  const databaseCompanyReservation: CompanyReservation = {
    timeToExpire: '02:30',        // 2 horas e 30 minutos
    paymentExpirationTime: '01:00' // 1 hora
  };
  
  try {
    
    
    
    
    
    
    // Executa o método principal
    const result = await service.calculateExpirationDate(
      companyReservationPurchaseDto, 
      databaseCompanyReservation
    );
    
    
    
    
  } catch (error) {
    console.error('❌ Erro durante execução:', error);
  }
}

// Executa o exemplo se este arquivo for executado diretamente
if (require.main === module) {
  runReservationExample();
}

export { ReservationService, runReservationExample };
