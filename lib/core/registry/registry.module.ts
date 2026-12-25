import { Module } from '@nestjs/common';
import { EndpointRepository } from './endpoint.repository';
import { RegistryService } from './registry.service';
import { SuscriberRepository } from './suscriber.repository';

@Module({
  providers: [SuscriberRepository, EndpointRepository, RegistryService],
  exports: [RegistryService],
})
export class RegistryModule {}
