require("colors")
const Utils = require('../util/utils');
const log = require("../config/log");
const { CommonUtil } = require('../controllers/controllers.js');
const initOfficialTemplates = require('../officialTemplates/initOfficialTemplates')
const weekDays = [0,1,2,3,4,5,6];
/**
 * 定时任务
 */
module.exports = async () => {
    global.screenInfo.loginValidateCodeTimer = setInterval(() => {
        // UserController.setValidateCode()
    }, 5 * 60 * 1000)

    setTimeout(() => {

        // 获取机器码
        // ApplicationConfigController.getMachineFingerprint()

        initOfficialTemplates()
        
    }, 10 * 1000)


    setTimeout(() => {
        console.warn(" 5. 可视化大屏-启动成功...                                                  ".yellow + " ".cyan)

        // // 初始化登录验证码
        // UserController.setValidateCode()
        // // 初始化监控系统的域名配置信息
        // ApplicationConfigController.setInitSysConfigInfo("localhost:8011", "localhost:8010", "monitor")
        // // 初始化大屏系统的域名配置信息
        // ApplicationConfigController.setInitSysConfigInfo("localhost:8015", "localhost:8014", "event")
          
        // CommonTableController.createTable(0)
        const startTime = new Date().getTime();
        let count = 0;
        let oneMinuteCount = 0;
        const MaxCycleMinute = 20;
        const fixed = async () => {
            count++;
            const tempDate = new Date()
            const tempTime = new Date().getTime()
            const wrongTime = startTime + count * 1000
            var offset = tempTime - wrongTime;
            var nextTime = 1000 - offset;
            if (nextTime < 0) nextTime = 0;
            const hourMinuteStr = tempDate.Format("hh:mm")
            const hourTimeStr = tempDate.Format("hh:mm:ss")
            const minuteTimeStr = tempDate.Format("mm:ss")
            const day = tempDate.getDay()
            const weekDay = weekDays[day]
            try {

                // 每10分钟执行一次
                if (minuteTimeStr.substring(1) == "0:00") {
                    // 更新每天的流量消耗
                    // ProductController.batchCreateOrUpdateProduct()
                }

                // 每分钟检查一次激活码是否到期
                if (minuteTimeStr.substring(1) == "0:00" || minuteTimeStr.substring(1) == "0:02" || minuteTimeStr.substring(1) == "0:03") {
                    CommonUtil.checkScreenPurchaseStatus().catch((e) => {
                        log.printError("激活码到期检查失败：", e)
                    })
                }
            } catch (e) {
                log.printError("定时器执行报错：", e)
            }
            setTimeout(fixed, nextTime);
        }
        setTimeout(fixed, 1000);

    }, 6000)
}