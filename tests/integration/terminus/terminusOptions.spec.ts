import jsLogger from '@map-colonies/js-logger';
import { DependencyContainer } from 'tsyringe';
import { SERVICES } from '../../../src/common/constants';
import { tracing } from '../../../src/common/tracing';
import { registerExternalValues } from '../../../src/containerConfig';
import { getTerminusOptions } from '../../../src/terminusOptions';

jest.mock('../../../src/DAL/utils/createConnection', () => ({ initConnection: jest.fn().mockResolvedValue({ query: jest.fn() }) }));

describe('terminus options', function () {
  let container: DependencyContainer;

  beforeAll(async function () {
    container = await registerExternalValues({
      override: [{ token: SERVICES.LOGGER, provider: { useValue: jsLogger({ enabled: false }) } }],
      useChild: true,
    });
  });

  it('should register only the health check paths', function () {
    const options = getTerminusOptions(container);

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness']);
  });

  it('should stop tracing when terminus calls onSignal', async function () {
    const stopTracing = jest.spyOn(tracing, 'stop').mockResolvedValue(undefined);
    const options = getTerminusOptions(container);

    await options.onSignal?.();

    expect(stopTracing).toHaveBeenCalledTimes(1);
  });
});
