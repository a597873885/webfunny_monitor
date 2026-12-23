/**
 * 点位创建进程内异步互斥锁
 * 用于串行化「查重 → 取最大pointId → 插入」临界区，防止并发创建撞ID/重复落库。
 * ClickHouse MergeTree 无唯一约束，单节点部署下进程内锁即可保证互斥；
 * 锁粒度为全局点位创建（getMaxPointId 本身全表取 max，跨项目并发同样会撞ID）。
 * 若未来多节点部署，可升级为 Redis SET NX PX 分布式锁（需处理降级互斥失效）。
 */
let lockChain = Promise.resolve();

function withPointCreateLock(fn) {
    const run = lockChain.then(fn, fn);
    lockChain = run.catch(() => {}); // 失败不阻断后续排队
    return run;
}

module.exports = { withPointCreateLock };