module.exports = {
  // 測試站
  testing_admin: {
    mode: 'admin',
    baseApi: 'https://api-stagingsys.gsiwl.com',
    apiPath: '/v1/system',
    version: '1.0.0',
  },
  testing_agent: {
    mode: 'agent',
    baseApi: 'https://api-stagingagent.gsiwl.com',
    apiPath: '/v1/agent',
    version: '1.0.0',
  },
  testing_general_agent: {
    mode: 'generalAgent',
    baseApi: 'https://api-stagingagent.gsiwl.com',
    apiPath: '/v1/master',
    version: '1.0.0',
  },
  // 正測站
  staging_admin: {
    mode: 'admin',
    baseApi: 'https://api-stagingsys.gsiwl.com',
    apiPath: '/v1/system',
    version: '1.0.0',
  },
  staging_agent: {
    mode: 'agent',
    baseApi: 'https://api-stagingagent.gsiwl.com',
    apiPath: '/v1/agent',
    version: '1.0.0',
  },
  staging_general_agent: {
    mode: 'generalAgent',
    baseApi: 'https://api-stagingagent.gsiwl.com',
    apiPath: '/v1/master',
    version: '1.0.0',
  },
  // 正式站
  prod_admin: {
    mode: 'admin',
    baseApi: 'https://api-sys.gpsriowdl.com/',
    apiPath: '/v1/system',
    version: '1.0.0',
  },
  prod_agent: {
    mode: 'agent',
    baseApi: 'https://api-agent.gpsriowdl.com/',
    apiPath: '/v1/agent',
    version: '1.0.0',
  },
  prod_general_agent: {
    mode: 'generalAgent',
    baseApi: 'https://api-agent.gpsriowdl.com/',
    apiPath: '/v1/master',
    version: '1.0.0',
  },
}
