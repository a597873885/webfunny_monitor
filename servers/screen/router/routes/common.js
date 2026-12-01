const { Common } = require('../../controllers/controllers.js')

module.exports = (router) => {
    // 获取系统信息
    router.get('/getSysInfo', Common.getSysInfo);
}
