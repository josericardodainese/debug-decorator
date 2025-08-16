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
  })
  calculateExpirationDate(
    companyReservationPurchaseDto: CompanyReservationPurchaseDto,
    databaseCompanyReservation: CompanyReservation,
  ): string {
    const today = new Date();
    
    const reservationDate = new Date(
      companyReservationPurchaseDto.companyReservation.date
    );
    
    const timeToExpireMinutes = this.parseTimeToMinutes(
      databaseCompanyReservation.timeToExpire
    );
        
    const paymentExpirationMinutes = this.parseTimeToMinutes(
      databaseCompanyReservation.paymentExpirationTime
    );
    
    const limitDate = new Date(today.getTime() + timeToExpireMinutes * 60000);
    
    const expirationMinutes = reservationDate.getTime() > limitDate.getTime()
      ? timeToExpireMinutes
      : paymentExpirationMinutes;
    
    const expirationDate = new Date(today.getTime() + expirationMinutes * 60000);
    
    return expirationDate.toISOString();
  }

  parseTimeToMinutes(time: string | null): number {
    if (!time) return 0;
    
    // Simula parsing de tempo
    const parts = time.split(':');
    const hours = parseInt(parts[0] || '0');
    const minutes = parseInt(parts[1] || '0');
    
    return hours * 60 + minutes;
  }
}

async function runReservationExample() {
  const service = new ReservationService();
  
  const companyReservationPurchaseDto: CompanyReservationPurchaseDto = {
    companyReservation: {
      date: '2025-08-17T08:00:00'
    }
  };
  
  const databaseCompanyReservation: CompanyReservation = {
    timeToExpire: '02:30',
    paymentExpirationTime: '01:00'
  };
  
  try {
    const result = await service.calculateExpirationDate(
      companyReservationPurchaseDto, 
      databaseCompanyReservation
    );
  } catch (error) {
    console.error('❌ Erro durante execução:', error);
  }
}

if (require.main === module) {
  runReservationExample();
}

export { ReservationService, runReservationExample };
