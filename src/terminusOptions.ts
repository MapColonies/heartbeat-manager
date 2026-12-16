import { HealthCheck, TerminusOptions } from '@godaddy/terminus';
import { DependencyContainer } from 'tsyringe';
import { SERVICES } from './common/constants';

const LIVENESS_PATH = '/liveness';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => {
  return {
    healthChecks: { [LIVENESS_PATH]: container.resolve<HealthCheck>(SERVICES.HEALTH_CHECK) },
    onSignal: container.resolve('onSignal'),
  };
};
