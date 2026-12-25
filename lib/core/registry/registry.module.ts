import { Module } from '@nestjs/common';
import { EndpointRepository } from './endpoint.repository';
import { RegistryService } from './registry.service';
import { SuscriberRepository } from './suscriber.repository';
import { DbModule } from '../../database/db.module';

@Module({
  imports:[DbModule],
  providers: [SuscriberRepository, EndpointRepository, RegistryService],
  exports: [RegistryService],
})
export class RegistryModule {}
