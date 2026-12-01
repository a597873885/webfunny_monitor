const jwt = require('jsonwebtoken')
const secret = require('../config/secret')
const Utils = require('../util/utils')
const verify = jwt.verify
const statusCode = require('../util/status-code')
const ignorePaths = require('./ignorePathRes')
const log = require("../config/log")
const AccountConfig = require('../config/AccountConfig')
const { accountInfo } = AccountConfig

/**
 * 判断token是否可用
 */
module.exports = function () {
    return async function (ctx, next) {
        const login_error = "登录已失效，请重新登录"
        const token = ctx.header['access-token'] || "" // 获取jwt
        let { url } = ctx
        url = url.split("?")[0]

        let isIgnore = false
        // 检查需要过滤的接口
        for (let i = 0; i < ignorePaths.length; i ++) {
            if (url.indexOf(ignorePaths[i]) !== -1) {
                isIgnore = true
                break
            }
        }

        // 如果是根跟路径，直接返回
        // console.log(url)
        if (!token && url === "/") {
            ctx.response.status = 200;
            ctx.body = {status: "OK"}
            return
        }

        if (isIgnore || ctx.header.host.indexOf("127.0.0.1") !== -1) {
            // 如果是接口上报，则忽略登录状态判断
            await next();
        } else {

            let loginName = ""
            let tokenValid = false

            // 第一步，判断token是否合法
            await verify(token, secret.sign, async (err, decode) => {
                if (err) {
                    ctx.response.status = 401;
                    ctx.body = statusCode.ERROR_401(login_error);
                    return
                }
                tokenValid = true
                const { emailName, userId, userType, nickname, companyId } = decode
                loginName = emailName
                // 解密payload，获取用户名和ID
                ctx.user = {
                    emailName, userId, userType, nickname, token, companyId
                }
            })


            if (tokenValid === false) {
                ctx.response.status = 401;
                ctx.body = statusCode.ERROR_401("用户未登录");
            } else {
                await next();
            }
        }
    }
}
