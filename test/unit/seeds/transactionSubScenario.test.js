'use strict'

const Test = require('tapes')(require('tape'))
const Sinon = require('sinon')
const Logger = require('../../../src/shared/logger').logger
const Model = require('../../../seeds/transactionSubScenario')

Test('TransactionSubScenario', async (transactionSubScenarioTest) => {
  let sandbox

  transactionSubScenarioTest.beforeEach(t => {
    sandbox = Sinon.createSandbox()
    t.end()
  })

  transactionSubScenarioTest.afterEach(t => {
    sandbox.restore()
    t.end()
  })

  await transactionSubScenarioTest.test('seed should', async (test) => {
    const knexStub = sandbox.stub()
    knexStub.returns({
      insert: sandbox.stub().returns({
        onConflict: sandbox.stub().returns({
          ignore: sandbox.stub().returns(true)
        })
      })
    })

    try {
      const result = await Model.seed(knexStub)
      test.equal(result, true, 'call insert')
      test.ok(knexStub.withArgs('transactionSubScenario').calledOnce, 'knex called with transactionSubScenario once')
      test.end()
    } catch (err) {
      Logger.error(`transactionSubScenario seed failed with error - ${err}`)
      test.fail()
      test.end()
    }
  })

  await transactionSubScenarioTest.test('seed should', async (test) => {
    const knexStub = sandbox.stub()
    knexStub.returns({
      insert: sandbox.stub().throws(new Error())
    })
    try {
      const result = await Model.seed(knexStub)
      test.equal(result, -1000, 'Generic error intercepted and logged')
      test.end()
    } catch (err) {
      Logger.error(`transactionSubScenario seed failed with error - ${err}`)
      test.fail()
      test.end()
    }
  })

  await transactionSubScenarioTest.end()
})
