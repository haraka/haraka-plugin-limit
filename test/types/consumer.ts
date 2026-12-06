import * as limit from 'haraka-plugin-limit'

const over: Promise<boolean | undefined> = limit.rate_limit.call(
  {},
  {},
  'rate_rcpt:a@example.com',
  '5/1m',
)

const hooks: Array<(...args: any[]) => unknown> = [
  limit.register,
  limit.check_concurrency,
  limit.rate_conn_enforce,
  limit.outbound_increment,
]

export { over, hooks }
