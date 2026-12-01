// 官方模板初始化脚本
// 服务启动时自动检测 officialTemplates 目录，以 JSON 文件为唯一真源同步官方模板：
// 1. 数据库中缺失的官方模板自动写入（templateType=1）
// 2. 已存在的官方模板对比封面/配置/分类，有差异则自动更新（官方模板用户不可编辑，覆盖安全）
// 3. 目录中不存在的官方模板自动下线（软删除）；文件重新放回时自动复活
// 幂等可重复执行，也可手动执行：node initOfficialTemplates.js
const fs = require('fs')
const path = require('path')
const { ScreenTemplateModel } = require('../modules/models')

// 官方模板 JSON 文件所在目录（脚本与模板 JSON 同目录）
const TEMPLATES_DIR = __dirname

/**
 * 初始化并同步官方模板
 * @returns {Promise<{inserted: number, updated: number, deleted: number}>} 本次新增/更新/下线的模板数量
 */
async function initOfficialTemplates() {
  const result = { inserted: 0, updated: 0, deleted: 0 }
  try {
    const files = fs.existsSync(TEMPLATES_DIR)
      ? fs.readdirSync(TEMPLATES_DIR).filter((file) => file.endsWith('.json'))
      : []
    if (!files.length) {
      return result
    }

    // 查询现有官方模板（含已删除，避免软删除后重复插入）
    const existingList = await ScreenTemplateModel.getOfficialTemplates()
    const existingMap = {}
    const fileTemplateNames = new Set()
    existingList.forEach((item) => {
      existingMap[item.templateName] = item
    })

    for (const file of files) {
      try {
        const template = JSON.parse(fs.readFileSync(path.join(TEMPLATES_DIR, file), 'utf8'))
        const templateName = (template.templateName || '').trim()
        if (!templateName) {
          continue
        }
        fileTemplateNames.add(templateName)

        const templateConfig = JSON.stringify(template.templateConfig || {})
        const coverImage = template.coverImage || ''
        const category = template.category || ''

        // 从配置中解析画布分辨率（解析失败不阻断初始化）
        let resolution = ''
        try {
          const { width, height } = (template.templateConfig && template.templateConfig.editCanvas) || {}
          if (width && height) {
            resolution = `${width}x${height}`
          }
        } catch (error) {
          // 解析失败时不记录分辨率
        }

        const record = existingMap[templateName]
        if (!record) {
          // 新建官方模板
          await ScreenTemplateModel.createTemplate({
            templateName,
            templateType: 1, // 1=官方模板
            templateConfig,
            coverImage,
            category,
            isPublic: 1,
            companyId: null,
            resolution,
            useCount: 0,
            createUserId: 'official',
            createUserName: '官方模板',
            isDelete: 0
          })
          existingMap[templateName] = { templateName }
          result.inserted++
        } else {
          // 已存在：对比差异并同步（官方模板以 JSON 文件为准）
          const updateData = {}
          // 文件重新放回目录时，复活已下线的模板
          if (record.isDelete === 1) {
            updateData.isDelete = 0
          }
          if ((record.coverImage || '') !== coverImage) {
            updateData.coverImage = coverImage
          }
          if ((record.templateConfig || '') !== templateConfig) {
            updateData.templateConfig = templateConfig
            updateData.resolution = resolution
          }
          if ((record.category || '') !== category) {
            updateData.category = category
          }
          if (Object.keys(updateData).length > 0) {
            await ScreenTemplateModel.updateTemplate(record.id, updateData)
            result.updated++
          }
        }
      } catch (error) {
        console.error(`[官方模板初始化] 处理文件 ${file} 失败：`, error)
      }
    }

    // 目录中已不存在的官方模板自动下线（软删除），以 JSON 文件为唯一真源
    for (const record of existingList) {
      if (record.isDelete === 1 || fileTemplateNames.has(record.templateName)) {
        continue
      }
      await ScreenTemplateModel.deleteTemplate(record.id)
      result.deleted++
    }

    if (result.inserted > 0 || result.updated > 0 || result.deleted > 0) {
      console.log(`[官方模板初始化] 新增 ${result.inserted} 个，同步更新 ${result.updated} 个，下线 ${result.deleted} 个`)
    }
  } catch (error) {
    console.error('[官方模板初始化] 初始化失败：', error)
  }
  return result
}

module.exports = initOfficialTemplates

// 支持手动执行：node initOfficialTemplates.js
if (require.main === module) {
  initOfficialTemplates()
    .then((result) => {
      console.log(`[官方模板初始化] 完成，新增 ${result.inserted} 个，更新 ${result.updated} 个，下线 ${result.deleted} 个`)
      process.exit(0)
    })
    .catch((error) => {
      console.error('[官方模板初始化] 执行失败：', error)
      process.exit(1)
    })
}
