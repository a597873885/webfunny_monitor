
const ScreenProjectRouter = require('./screenProject')
const ScreenGroupRouter = require('./screenGroup')
const ScreenCanvasRouter = require('./screenCanvas')
const ScreenShareRouter = require('./screenShare')
const ScreenTemplateRouter = require('./screenTemplate')
const ScreenDatasourceRouter = require('./screenDatasource')
const ScreenVersionRouter = require('./screenVersion')
const CommonRouter = require('./common')

const createRouter = (router) => {
  ScreenProjectRouter(router)
  ScreenGroupRouter(router)
  ScreenCanvasRouter(router)
  ScreenShareRouter(router)
  ScreenTemplateRouter(router)
  ScreenDatasourceRouter(router)
  ScreenVersionRouter(router)
  CommonRouter(router)
}

module.exports = {
  createRouter
}