import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { ReportesService } from './reportes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('reportes')
@UseGuards(JwtAuthGuard)
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get('gerencial')
  async getFullReport(@Request() req) {
    const idAgencia = req.user.agenciaId;

    const [finanzas, comisiones, vendedores] = await Promise.all([
      this.reportesService.getResumenGeneral(idAgencia),
      this.reportesService.getBalanceComisiones(idAgencia),
      this.reportesService.getVentasPorAsesor(idAgencia)
    ]);

    return {
      agenciaId: idAgencia,
      periodo: "Actual",
      finanzas,
      comisiones,
      desempeno_vendedores: vendedores,
      generado_en: new Date().toISOString()
    };
  }
}