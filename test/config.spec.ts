import * as SUT from '../src/config';


describe('config', () => {

  const OLD_ENV = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = {...OLD_ENV };
  });

  afterEach(() => {
    process.env = OLD_ENV;
  });

  it('will get config details', () => {
    process.env.REF_BOOMI_USER = 'ref-boomi-user';
    process.env.BOOMI_URL = 'boomi-url';
    process.env.EXTERNAL_APP_URL = 'external-app-url';
    process.env.INTERNAL_ADMIN_URL = 'internal-admin-url';
    process.env.REF_BOOMI_API_OAUTH_AL_SCOPE = 'al-scope';
    process.env.REF_BOOMI_API_OAUTH_MMO_SCOPE = 'mmo-scope';
    process.env.REF_BOOMI_CATCH_API_OAUTH_SCOPE = 'catch-scope';
    process.env.MANAGED_IDENTITY_CLIENT_ID = 'managed-identity-client-id';
    process.env.BOOMI_APIM_TENANT_ID = 'tenant-b-id';
    process.env.BOOMI_APIM_CLIENT_ID = 'target-app-client-id';
    process.env.BOOMI_APIM_AUTH_SCOPE = 'api://target-resource/.default';

    const config = SUT.getConfig();
    expect(config).toBeDefined();
    expect(config.boomiAuthUser).toBe('ref-boomi-user');
    expect(config.boomiUrl).toBe('boomi-url');
    expect(config.boomiAddressLookupApiOauthScope).toBe('al-scope');
    expect(config.boomiLandingApiOauthScope).toBe('mmo-scope');
    expect(config.boomiCatchApiOauthScope).toBe('catch-scope');
    expect(config.managedIdentityClientId).toBe('managed-identity-client-id');
    expect(config.boomiApimTenantId).toBe('tenant-b-id');
    expect(config.boomiApimClientId).toBe('target-app-client-id');
    expect(config.boomiApimAuthScope).toBe('api://target-resource/.default');
  });

  it('will default boomiCatchApiTimeoutMs when REF_BOOMI_CATCH_API_TIMEOUT_MS is not set', () => {
    delete process.env.REF_BOOMI_CATCH_API_TIMEOUT_MS;

    const config = SUT.getConfig();
    expect(config.boomiCatchApiTimeoutMs).toBe(120000);
  });

  it('will use REF_BOOMI_CATCH_API_TIMEOUT_MS when set', () => {
    process.env.REF_BOOMI_CATCH_API_TIMEOUT_MS = '12000';

    const config = SUT.getConfig();
    expect(config.boomiCatchApiTimeoutMs).toBe(12000);
  });
});
