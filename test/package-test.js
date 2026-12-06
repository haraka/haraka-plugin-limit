import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { describe, it } from 'node:test'

const require = createRequire(import.meta.url)

describe('package entry', () => {
  it('import() exposes the plugin', async () => {
    const plugin = await import('haraka-plugin-limit')
    assert.equal(typeof plugin.register, 'function')
    assert.equal(typeof plugin.check_concurrency, 'function')
    assert.equal(typeof plugin.rate_limit, 'function')
  })

  it('require() returns the same module, as plugin loaders do', async () => {
    const plugin = require('haraka-plugin-limit')
    const esm = await import('haraka-plugin-limit')
    assert.equal(plugin.rate_limit, esm.rate_limit)
  })

  it('rejects deep imports', async () => {
    await assert.rejects(import('haraka-plugin-limit/config/limit.ini'), {
      code: 'ERR_PACKAGE_PATH_NOT_EXPORTED',
    })
  })
})
