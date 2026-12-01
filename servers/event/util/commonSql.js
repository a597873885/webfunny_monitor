const utils = require("./utils")
module.exports = {
  /**
   * 生成分群 Bitmap 过滤 SQL 片段
   * @param {string} projectId - 项目ID
   * @param {string} segmentId - 分群ID
   * @param {string} weUserIdRef - weUserId 的 SQL 引用（如 'u.weUserId' 或 't0.weUserId'）
   * @param {string} operator - 'include'（属于分群）或 'exclude'（不属于分群）
   * @param {string} env - 环境变量（dev/sit/stag/pro）；不传则不过滤 weEnv 列（兼容未迁移表/跨环境汇总统计）
   * @returns {string} SQL 片段
   */
  getSegmentFilterSql: function(projectId, segmentId, weUserIdRef, operator = 'include', env = '') {
    const tableName = `${projectId}_segment_results`;
    // 标量子查询只求值一次（不展开 bitmap 数组），每行 bitmapContains O(1) 查找
    // FINAL 保证 ReplacingMergeTree 取最新 version 行，groupBitmapMergeState 合并可能的多行
    const envCondition = env ? ` AND weEnv = '${env}'` : '';
    const subquery = `(SELECT groupBitmapMergeState(userBitmap) FROM ${tableName} FINAL WHERE segmentId = '${segmentId}'${envCondition})`;
    if (operator === 'include') {
      return `bitmapContains(${subquery}, cityHash64(${weUserIdRef}))`;
    } else {
      return `NOT bitmapContains(${subquery}, cityHash64(${weUserIdRef}))`;
    }
  },
  createTimeScopeSql: function (day) {
    const startTime = utils.addDays(0 - day) + " 00:00:00"
    const endTime = utils.addDays(0 - day + 1) + " 00:00:00"
    const startSql = " and createdAt >= '" + startTime + "' "
    const endSql = " and createdAt < '" + endTime + "' "
    return startSql + endSql
  },
  happenTimeScopeSql: function (day) {
    const startTime = new Date(utils.addDays(0 - day) + " 00:00:00")
    const endTime = new Date(utils.addDays(0 - day + 1) + " 00:00:00")
    const startSql = " and happenTime >= '" + startTime + "' "
    const endSql = " and happenTime < '" + endTime + "' "
    return startSql + endSql
  },
  setTableName: function (startName, day, webMonitorId = "") {
    const endName = utils.addDays(0 - day).replace(/-/g, "")
    return webMonitorId + startName + endName
  },
  handleQueryCriteriaSql: function(tableName, calcField, queryCriteria, options = {}) {
    let querySql = ""
    if (queryCriteria.length > 0) {
      // 获取 “且”-and 还是 “或”-or
      let andOr = calcField.andOr;
      //兼容老版本
      if (!calcField.andOr || calcField.andOr === undefined) {
          andOr = 'and'
      } else {
          andOr = utils.convertAndOr(andOr);
      }
      
      // 获取选项
      const { needJoinUserTable = false, userTableName = '', projectId = null, env = '' } = options;
      
      var criteriaSql = ''
      for (let j = 0; j < queryCriteria.length; j++) {
          let fieldName = queryCriteria[j].fieldName;
          let rule = utils.convertOper(queryCriteria[j].rule)
          let value = queryCriteria[j].value
          let weType = queryCriteria[j].weType; // 获取 weType 字段
          
          // 跳过空的 fieldName（避免生成无效的 SQL）
          if (!fieldName || fieldName.trim() === '') {
              continue;
          }
          
          // 根据 weType 决定使用哪个表名作为前缀
          let tablePrefix = tableName; // 默认使用日志表
          if (needJoinUserTable && (weType === 3 || weType === 4 || weType === 5 || weType === '3' || weType === '4' || weType === '5')) {
            // 用户属性（预置或自定义）和分群字段使用用户表别名 u
            tablePrefix = 'u';
          }
          
          // 处理 calcField 的 weType（针对 isRepeat=9/10 的分群操作，使用 Bitmap 分群结果表）
          let calcFieldWeType = calcField.weType;
          if (calcField.isRepeat === '9' || calcField.isRepeat === '10') {
            // 属于分群/不属于分群，使用 Bitmap
            if (projectId) {
              const filterOp = calcField.isRepeat === '9' ? 'include' : 'exclude';
              const segmentId = calcField.fieldName;
              const tableRef = needJoinUserTable ? 'u' : tableName;
              criteriaSql = " " + criteriaSql + this.getSegmentFilterSql(projectId, segmentId, `${tableRef}.weUserId`, filterOp, env) + " " + andOr + " ";
            }
          }
          
          if (rule === 'is null') {
              criteriaSql = " " + criteriaSql + "("+ `${tablePrefix}.${fieldName}` + " " + rule + " or " + `${tablePrefix}.${fieldName}` + "='') " + andOr + " ";
          }  else if (rule === 'is not null') {
              criteriaSql = " " + criteriaSql + "("+ `${tablePrefix}.${fieldName}` + " " + rule + " and " + `${tablePrefix}.${fieldName}` + "!='') " + andOr + " ";
          }  else if (rule === 'in') {
              let valueArray = value.split(",");
              let valueListStr = '';
              for (let k = 0; k < valueArray.length; k++) {
                  valueListStr +=  `${tablePrefix}.${fieldName}` + " like '%" + valueArray[k]  + "%' "  + " or ";
              }
              valueListStr = valueListStr.substring(0, valueListStr.lastIndexOf('or'));
              criteriaSql = criteriaSql + " (" + valueListStr + ")" + " " + andOr + " ";
          } else if (rule === 'not in') {
              let valueArray = value.split(",");
              let valueListStr = '';
              for (let k = 0; k < valueArray.length; k++) {
                  valueListStr +=  `${tablePrefix}.${fieldName}` + " not like '%" + valueArray[k]  + "%' "  + " and ";
              }
              valueListStr = valueListStr.substring(0, valueListStr.lastIndexOf('and'));
              criteriaSql = criteriaSql + " (" + valueListStr + ")" + " " + andOr + " ";
          } else if (rule === '区间') {//[{"fieldName":"weNewStatus","rule":"区间","value":"1,2"}]
            let valueArray = value.split(",");
            let valueListStr = `${tablePrefix}.${fieldName}` + " >=" + valueArray[0] + " and " + `${tablePrefix}.${fieldName}` + " <=" + valueArray[1];
            criteriaSql = criteriaSql + " (" + valueListStr + ")" + " " + andOr + " ";
          } else if (rule === '属于分群' || rule === '属于') {
            // 使用 Bitmap 分群结果表，不再依赖用户表 segmentIds 字段
            const segmentId = value || fieldName;
            if (projectId && tablePrefix) {
              const segmentFilterSql = this.getSegmentFilterSql(projectId, segmentId, `${tablePrefix}.weUserId`, 'include', env);
              criteriaSql = " " + criteriaSql + segmentFilterSql + " " + andOr + " ";
            }
          } else if (rule === '不属于分群' || rule === '不属于') {
            // 使用 Bitmap 分群结果表，不再依赖用户表 segmentIds 字段
            const segmentId = value || fieldName;
            if (projectId && tablePrefix) {
              const segmentFilterSql = this.getSegmentFilterSql(projectId, segmentId, `${tablePrefix}.weUserId`, 'exclude', env);
              criteriaSql = " " + criteriaSql + segmentFilterSql + " " + andOr + " ";
            }
          } else {
              criteriaSql = " " + criteriaSql + `${tablePrefix}.${fieldName}` + " " + rule + " '" + value + "'" + " " + andOr + " ";
          }
      }
      // 只有当 criteriaSql 不为空时，才截取 andOr 并包裹括号
      if (criteriaSql && criteriaSql.trim()) {
          criteriaSql = criteriaSql.substring(0, criteriaSql.lastIndexOf(andOr));
          querySql = " " + querySql + " and (" + criteriaSql + ")";
      } else {
          // 所有条件都被跳过（例如 fieldName 都为空），不生成任何 SQL
          querySql = " " + querySql + " ";
      }
    } else {
      querySql = " " + querySql + " "
    }
    return querySql
  },
  /**
   * 处理嵌套的全局筛选条件（支持 combineType 和 queryCriteria 嵌套）
   * @param {string} tableName - 表名
   * @param {Object} globalFilter - 全局筛选条件 { combineType: 'a'|'o', queryCriteria: [...] }
   * @param {Object} options - 选项 { needJoinUserTable: boolean, userTableName: string }
   * @returns {string} SQL 条件片段
   */
  handleGlobalFilterSql: function(tableName, globalFilter, options = {}) {
    if (!globalFilter || !globalFilter.queryCriteria || globalFilter.queryCriteria.length === 0) {
      return " "
    }
  
    const { combineType = 'a', queryCriteria = [] } = globalFilter;
    const andOr = combineType === 'o' ? 'or' : 'and';
    const { needJoinUserTable = false, userTableName = '', projectId = null, env = '' } = options;
      
    let criteriaSql = '';
      
    for (let i = 0; i < queryCriteria.length; i++) {
      const item = queryCriteria[i];
        
      // 如果包含嵌套的 queryCriteria，递归处理
      if (item.combineType && item.queryCriteria) {
        const nestedSql = this.handleGlobalFilterSql(tableName, item, options);
        if (nestedSql.trim()) {
          // 去掉嵌套SQL开头的 " and "
          const trimmedSql = nestedSql.trim().replace(/^and\s+/, '');
          criteriaSql += " (" + trimmedSql + ") " + andOr + " ";
        }
      } 
      // 单层条件
      else if (item.fieldName && item.rule) {
        let fieldName = item.fieldName;
        let rule = utils.convertOper(item.rule);
        let value = item.value || '';
        let weType = item.weType;
        
        // 根据 weType 决定使用哪个表名作为前缀
        let tablePrefix = tableName;
        if (needJoinUserTable && (weType === 3 || weType === 4 || weType === 5 || weType === '3' || weType === '4' || weType === '5')) {
          // 用户属性（预置或自定义）和分群字段使用用户表别名 u
          tablePrefix = 'u';
        }
          
        // 处理"属于分群"和"不属于分群"（使用 Bitmap 分群结果表）
        if (rule === '属于分群' || rule === '属于') {
          // 分群ID优先取 value，如果 value 为空则取 fieldName
          const segmentId = value || fieldName;
          if (projectId) {
            // 分群过滤基于用户表的 weUserId（通过 cityHash64 匹配 Bitmap）
            const tableRef = needJoinUserTable && userTableName ? 'u' : tableName;
            criteriaSql += " " + this.getSegmentFilterSql(projectId, segmentId, `${tableRef}.weUserId`, 'include', env) + " " + andOr + " ";
          }
        } else if (rule === '不属于分群' || rule === '不属于') {
          const segmentId = value || fieldName;
          if (projectId) {
            const tableRef = needJoinUserTable && userTableName ? 'u' : tableName;
            criteriaSql += " " + this.getSegmentFilterSql(projectId, segmentId, `${tableRef}.weUserId`, 'exclude', env) + " " + andOr + " ";
          }
        } else if (rule === 'is null') {
          criteriaSql += " (" + `${tablePrefix}.${fieldName}` + " is null or " + `${tablePrefix}.${fieldName}` + "='') " + andOr + " ";
        } else if (rule === 'is not null') {
          criteriaSql += " (" + `${tablePrefix}.${fieldName}` + " is not null and " + `${tablePrefix}.${fieldName}` + "!='') " + andOr + " ";
        } else if (rule === 'in') {
          let valueArray = value.split(",");
          let valueListStr = '';
          for (let k = 0; k < valueArray.length; k++) {
            valueListStr += `${tablePrefix}.${fieldName}` + " like '%" + valueArray[k] + "%' " + " or ";
          }
          valueListStr = valueListStr.substring(0, valueListStr.lastIndexOf('or'));
          criteriaSql += " (" + valueListStr + ")" + " " + andOr + " ";
        } else if (rule === 'not in') {
          let valueArray = value.split(",");
          let valueListStr = '';
          for (let k = 0; k < valueArray.length; k++) {
            valueListStr += `${tablePrefix}.${fieldName}` + " not like '%" + valueArray[k] + "%' " + " and ";
          }
          valueListStr = valueListStr.substring(0, valueListStr.lastIndexOf('and'));
          criteriaSql += " (" + valueListStr + ")" + " " + andOr + " ";
        } else if (rule === '区间') {
          let valueArray = value.split(",");
          let valueListStr = `${tablePrefix}.${fieldName}` + " >=" + valueArray[0] + " and " + `${tablePrefix}.${fieldName}` + " <=" + valueArray[1];
          criteriaSql += " (" + valueListStr + ")" + " " + andOr + " ";
        } else {
          criteriaSql += " " + `${tablePrefix}.${fieldName}` + " " + rule + " '" + value + "'" + " " + andOr + " ";
        }
      }
    }
      
    // 移除最后一个 andOr
    if (criteriaSql.endsWith(andOr + " ")) {
      criteriaSql = criteriaSql.substring(0, criteriaSql.length - andOr.length - 1);
    }
      
    return criteriaSql ? " and (" + criteriaSql + ")" : " ";
  },
  /**
   * 生成 eventData 版点位级筛选条件（扁平结构，字段从流水表 eventData JSON 提取）
   * 字段引用统一为 visitParamExtractString(eventData, 'fieldName')，数值规则走 toFloat64OrNull 转换
   * @param {Object} calcField 计数属性 { andOr: 'a'|'o' }，组内条件关系
   * @param {Array} queryCriteria 筛选条件数组 [{ fieldName, rule, value, weType }]
   * @param {Object} options 选项 { projectId }
   * @returns {string} 括号包裹的条件片段，无有效条件时返回空字符串
   */
  handleEventDataCriteriaSql: function(calcField, queryCriteria, options = {}) {
    const { projectId = null, env = '' } = options
    if (!queryCriteria || queryCriteria.length === 0) return ""

    // 获取“且”-and 还是“或”-or
    let andOr = calcField && calcField.andOr ? utils.convertAndOr(calcField.andOr) : "and"

    let criteriaSql = ""
    for (let j = 0; j < queryCriteria.length; j++) {
      const { fieldName, rule: ruleCn, value = "" } = queryCriteria[j] || {}
      // 跳过空的 rule；分群规则仅依赖 value（分群ID），允许 fieldName 为空
      if (!ruleCn) continue
      if (!fieldName && ruleCn !== "属于分群" && ruleCn !== "不属于分群") continue
      const rule = utils.convertOper(ruleCn)
      const fieldRef = "visitParamExtractString(eventData, '" + utils.escapeClickHouseString(fieldName) + "')"
      const numRef = "toFloat64OrNull(" + fieldRef + ")"

      // 属于分群/不属于分群：复用 Bitmap 分群结果表（weUserId 为流水表原生列）
      if (rule === '属于分群' || rule === '不属于分群') {
        const segmentId = utils.escapeClickHouseString(String(value || fieldName))
        if (projectId && segmentId) {
          const op = rule === '属于分群' ? 'include' : 'exclude'
          criteriaSql = " " + criteriaSql + this.getSegmentFilterSql(projectId, segmentId, "weUserId", op, env) + " " + andOr + " "
        }
      } else if (rule === 'is null') {
        // visitParamExtractString 对不存在的 key / null 值均返回空串，为空语义天然一致
        criteriaSql = " " + criteriaSql + "(" + fieldRef + " = '') " + andOr + " "
      } else if (rule === 'is not null') {
        criteriaSql = " " + criteriaSql + "(" + fieldRef + " != '') " + andOr + " "
      } else if (rule === 'in') {
        let valueArray = String(value).split(",")
        let valueListStr = ''
        for (let k = 0; k < valueArray.length; k++) {
          valueListStr += fieldRef + " like '%" + utils.escapeClickHouseString(valueArray[k]) + "%' " + " or "
        }
        valueListStr = valueListStr.substring(0, valueListStr.lastIndexOf('or'))
        criteriaSql = criteriaSql + " (" + valueListStr + ")" + " " + andOr + " "
      } else if (rule === 'not in') {
        let valueArray = String(value).split(",")
        let valueListStr = ''
        for (let k = 0; k < valueArray.length; k++) {
          valueListStr += fieldRef + " not like '%" + utils.escapeClickHouseString(valueArray[k]) + "%' " + " and "
        }
        valueListStr = valueListStr.substring(0, valueListStr.lastIndexOf('and'))
        criteriaSql = criteriaSql + " (" + valueListStr + ")" + " " + andOr + " "
      } else if (rule === '区间') {
        let valueArray = String(value).split(",")
        if (valueArray.length >= 2) {
          const minVal = parseFloat(valueArray[0])
          const maxVal = parseFloat(valueArray[1])
          if (!isNaN(minVal) && !isNaN(maxVal)) {
            criteriaSql = criteriaSql + " (" + numRef + " >= " + minVal + " and " + numRef + " <= " + maxVal + ") " + andOr + " "
          }
        }
      } else if (rule === '>' || rule === '>=' || rule === '<' || rule === '<=') {
        const numVal = parseFloat(value)
        if (!isNaN(numVal)) {
          criteriaSql = " " + criteriaSql + numRef + " " + rule + " " + numVal + " " + andOr + " "
        }
      } else if (rule === '=' || rule === '!=') {
        criteriaSql = " " + criteriaSql + fieldRef + " " + rule + " '" + utils.escapeClickHouseString(String(value)) + "' " + andOr + " "
      }
      // 其余未识别规则（如“归类”）不生成条件，避免无效 SQL
    }
    if (criteriaSql && criteriaSql.trim()) {
      criteriaSql = criteriaSql.substring(0, criteriaSql.lastIndexOf(andOr))
      return " (" + criteriaSql.trim() + ") "
    }
    return ""
  },
  /**
   * 生成 eventData 版全局筛选条件（两级嵌套结构，支持 combineType 递归）
   * @param {Object} globalFilter 全局筛选 { combineType: 'a'|'o', queryCriteria: [...] }
   * @param {Object} options 选项 { projectId }
   * @returns {string} 括号包裹的条件片段，无有效条件时返回空字符串
   */
  handleEventDataGlobalFilterSql: function(globalFilter, options = {}) {
    if (!globalFilter || !globalFilter.queryCriteria || globalFilter.queryCriteria.length === 0) {
      return ""
    }

    const { combineType = 'a', queryCriteria = [] } = globalFilter
    const andOr = combineType === 'o' ? 'or' : 'and'

    let criteriaSql = ''

    for (let i = 0; i < queryCriteria.length; i++) {
      const item = queryCriteria[i]

      // 嵌套条件组：递归处理
      if (item && item.combineType && item.queryCriteria) {
        const nestedSql = this.handleEventDataGlobalFilterSql(item, options)
        if (nestedSql.trim()) {
          const trimmedSql = nestedSql.trim().replace(/^\(/, '').replace(/\)\s*$/, '')
          criteriaSql += " (" + trimmedSql + ") " + andOr + " "
        }
      }
      // 单层条件：复用点位级生成器（分群规则允许 fieldName 为空）
      else if (item && item.rule && (item.fieldName || item.rule === "属于分群" || item.rule === "不属于分群" || item.rule === "属于" || item.rule === "不属于")) {
        const singleSql = this.handleEventDataCriteriaSql({ andOr: 'a' }, [item], options)
        if (singleSql.trim()) {
          const trimmedSql = singleSql.trim().replace(/^\(/, '').replace(/\)\s*$/, '')
          criteriaSql += " (" + trimmedSql + ") " + andOr + " "
        }
      }
    }

    // 移除最后一个 andOr
    if (criteriaSql.endsWith(andOr + " ")) {
      criteriaSql = criteriaSql.substring(0, criteriaSql.length - andOr.length - 1)
    }

    return criteriaSql.trim() ? " (" + criteriaSql.trim() + ") " : ""
  },
  /**
   * 将接口传入的通用字段筛选合并进卡片 globalFilter（作为全局筛选条件）
   * 支持任意 weType=1 的点位日志表字段（如 weUserType、weCity、weDevice 等），由前端指定 filterFieldName
   * 生成条件 fieldName = 'xxx'，随 globalFilter 在各卡片类型的 SQL 构建处生效
   * 原 globalFilter 作为嵌套条件组保留其内部 and/or 语义，传入字段独立成条，外层强制 AND（全局筛选语义）
   * 支持多值：字符串逗号分隔（"1,3,2"）或数组（["1","3","2"]），多值生成 OR 嵌套组（命中任一即保留）
   * @param {Object} globalFilter 已解析的 globalFilter 对象（可为 null/字符串，字符串会先解析）
   * @param {string} filterFieldName 通用字段名（如 'weUserType'、'weCity'；空值不合并）
   * @param {string|Array} filterFieldValue 字段值（单值字符串、逗号分隔多值字符串或数组；空值不合并）
   * @returns {Object} 合并后的 globalFilter 对象（传入空值时原样返回）
   */
  mergeFilterFieldToGlobalFilter: function(globalFilter, filterFieldName, filterFieldValue) {
    if (!filterFieldName) return globalFilter;
    // 兼容数组与逗号分隔字符串两种形态，统一为去空值数组
    let typeValues = []
    if (Array.isArray(filterFieldValue)) {
      typeValues = filterFieldValue
    } else if (filterFieldValue !== undefined && filterFieldValue !== null) {
      typeValues = String(filterFieldValue).split(',')
    }
    typeValues = typeValues.map(v => String(v).trim()).filter(v => v !== '')
    if (typeValues.length === 0) {
      return globalFilter;
    }
    // globalFilter 可能还是 JSON 字符串（部分入口未预先解析），先解析
    if (typeof globalFilter === 'string' && globalFilter !== 'null' && globalFilter !== 'undefined') {
      try {
        globalFilter = JSON.parse(globalFilter);
      } catch (e) {
        globalFilter = null;
      }
    }
    // 单值：独立「等于」条件；多值：OR 嵌套组，SQL 语义 (fieldName='a' or fieldName='b')
    let typeCondition;
    if (typeValues.length === 1) {
      typeCondition = { fieldName: filterFieldName, rule: '等于', value: utils.escapeClickHouseString(typeValues[0]), weType: 1 };
    } else {
      typeCondition = {
        combineType: 'o',
        queryCriteria: typeValues.map(v => ({ fieldName: filterFieldName, rule: '等于', value: utils.escapeClickHouseString(v), weType: 1 }))
      };
    }
    const hasValidCriteria = globalFilter && Array.isArray(globalFilter.queryCriteria) && globalFilter.queryCriteria.length > 0;
    if (!hasValidCriteria) {
      // 卡片未配置全局筛选：传入字段独立成组
      return { combineType: 'a', queryCriteria: [typeCondition] };
    }
    // 原 globalFilter 作为嵌套组（保留其内部 and/or），传入字段独立条件外层 AND
    const nested = Object.assign({}, globalFilter, { combineType: globalFilter.combineType || 'a' });
    return { combineType: 'a', queryCriteria: [nested, typeCondition] };
  },
  /**
   * @deprecated 使用 mergeFilterFieldToGlobalFilter 替代
   * 向后兼容包装：将 weUserType 转为 filterFieldName/filterFieldValue 调用新方法
   */
  mergeUserTypeToGlobalFilter: function(globalFilter, weUserType) {
    return this.mergeFilterFieldToGlobalFilter(globalFilter, 'weUserType', weUserType);
  },
  /**
   * 检查全局筛选条件是否包含分群相关条件
   * @param {Object} globalFilter - 全局筛选条件
   * @returns {boolean} 是否包含分群条件
   */
  hasSegmentFilter: function(globalFilter) {
    if (!globalFilter || !globalFilter.queryCriteria) {
      return false;
    }
      
    const { queryCriteria = [] } = globalFilter;
      
    for (let i = 0; i < queryCriteria.length; i++) {
      const item = queryCriteria[i];
        
      // 递归检查嵌套条件
      if (item.combineType && item.queryCriteria) {
        if (this.hasSegmentFilter(item)) {
          return true;
        }
      }
      // 检查单层条件
      else if (item.rule) {
        const rule = utils.convertOper(item.rule);
        if (rule === '属于分群' || rule === '不属于分群' || rule === '属于' || rule === '不属于') {
          return true;
        }
      }
    }
      
    return false;
  }
}