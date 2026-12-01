const WebfunnyConfig = require("../../../webfunny.config")
const { domainConfig, licenseConfig, mysqlConfig, otherConfig } = WebfunnyConfig

const accountInfo = {
    isCloud: otherConfig.isCloud,              // 云服务模式
    uploadServerDomain: domainConfig.uploadDomain.monitor, // 上报域名
    
    localServerDomain: domainConfig.host.be,   // 监控系统后端服务域名 
    localServerPort: domainConfig.port.be,     // 监控系统后端服务端口号
    localAssetsDomain: domainConfig.host.fe,   // 数据可视化系统域名
    localAssetsPort: domainConfig.port.fe,     // 数据可视化系统端口号
    mainDomain: "",  // 主域名

    centerServerDomain: domainConfig.host.be,   // 控制台后端服务域名 
    centerServerPort: domainConfig.port.be,     // 控制台后端端口号
    centerAssetsDomain: domainConfig.host.fe,   // 数据可视化服务域名
    centerAssetsPort: domainConfig.port.be,     // 可视化系统端口号

    monitorServerDomain: domainConfig.host.be,   // 监控日志服务域名 
    monitorAssetsDomain: domainConfig.host.fe,   // 监控数据可视化服务域名
    eventServerDomain: domainConfig.host.be,   // 埋点日志服务域名 
    eventAssetsDomain: domainConfig.host.fe,   // 埋点数据可视化服务域名
    apmServerDomain: domainConfig.host.be,   // APM日志服务域名 
    apmAssetsDomain: domainConfig.host.fe,   // APM数据可视化服务域名

    purchaseCode: licenseConfig.screen.purchaseCode,                   // 激活码
    secretCode: licenseConfig.screen.secretCode,                     // 解码
    mysqlConfig: mysqlConfig.screen,

}

module.exports = {
    accountInfo
}