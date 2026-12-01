module.exports = [
    "/hasSuperAdminAccount", "/getValidateCode", "/refreshValidateCode", "/login", "/register",
    "/registerForAdmin", "/sendRegisterEmail", "/resetPwd", "/upBp", "/uploadMapFile",
    "/checkSsoToken", "/getUserTokenFromNetworkByToken", "/getSysConfigInfo",
    "/loginForApi", "/registerForApi", "/createNewTeamForApi", "/createNewProjectForApi", 
    "/getTeams", "/getTeamListWithoutToken", "/getTeamDetail", "/updateTeam", "/createFlowData",
    "/getUserInfo", "/getSignatureForFeiShu", "/getAccessTokenByCodeForFeiShu", "/getCompanyList",
    "/checkUserByOpenid",
    "/getCanvasDetail", // 大屏发布页面需要免登录访问
    "/getCanvasByPublishId", // 通过 publishId 获取大屏，用于公开发布页面
    "/getShareByToken", // 通过 token 访问分享，公开接口
    "/verifySharePassword" // 验证分享密码，公开接口
]