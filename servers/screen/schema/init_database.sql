-- ================================================================
-- 大屏系统数据库初始化脚本
-- 数据库：MySQL 5.7+
-- 字符集：utf8mb4
-- 创建时间：2026-01-08
-- ================================================================

-- 1. 创建数据库
CREATE DATABASE IF NOT EXISTS `screen_system` 
  DEFAULT CHARACTER SET utf8mb4 
  DEFAULT COLLATE utf8mb4_general_ci;

USE `screen_system`;

-- ================================================================
-- 2. 核心业务表
-- ================================================================

-- 2.1 项目表
DROP TABLE IF EXISTS `screen_project`;
CREATE TABLE `screen_project` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '项目ID',
  `company_id` BIGINT(20) NOT NULL COMMENT '公司ID',
  `project_name` VARCHAR(100) NOT NULL COMMENT '项目名称',
  `project_desc` VARCHAR(500) DEFAULT NULL COMMENT '项目描述',
  `cover_image` VARCHAR(500) DEFAULT NULL COMMENT '项目封面图URL',
  `state` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '状态: 0=草稿 1=已发布 2=已归档',
  `create_user_id` BIGINT(20) NOT NULL COMMENT '创建人ID',
  `update_user_id` BIGINT(20) DEFAULT NULL COMMENT '更新人ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `is_delete` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否删除: 0=否 1=是',
  PRIMARY KEY (`id`),
  KEY `idx_company_id` (`company_id`),
  KEY `idx_state_create_time` (`state`, `create_time`),
  KEY `idx_create_user` (`create_user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='项目表';

-- 2.2 分组表
DROP TABLE IF EXISTS `screen_group`;
CREATE TABLE `screen_group` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '分组ID',
  `company_id` BIGINT(20) NOT NULL COMMENT '公司ID',
  `project_id` BIGINT(20) NOT NULL COMMENT '项目ID',
  `group_name` VARCHAR(100) NOT NULL COMMENT '分组名称',
  `group_desc` VARCHAR(500) DEFAULT NULL COMMENT '分组描述',
  `sort_order` INT(11) NOT NULL DEFAULT 0 COMMENT '排序序号，越小越靠前',
  `create_user_id` BIGINT(20) NOT NULL COMMENT '创建人ID',
  `update_user_id` BIGINT(20) DEFAULT NULL COMMENT '更新人ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `is_delete` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否删除: 0=否 1=是',
  PRIMARY KEY (`id`),
  KEY `idx_company_project` (`company_id`, `project_id`),
  KEY `idx_project_sort` (`project_id`, `sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='分组表';

-- 2.3 大屏表
DROP TABLE IF EXISTS `screen_canvas`;
CREATE TABLE `screen_canvas` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '大屏ID',
  `company_id` BIGINT(20) NOT NULL COMMENT '公司ID',
  `project_id` BIGINT(20) NOT NULL COMMENT '项目ID',
  `group_id` BIGINT(20) DEFAULT NULL COMMENT '分组ID，可为空',
  `canvas_name` VARCHAR(100) NOT NULL COMMENT '大屏名称',
  `canvas_desc` VARCHAR(500) DEFAULT NULL COMMENT '大屏描述',
  `canvas_config` MEDIUMTEXT NOT NULL COMMENT '画布配置JSON',
  `state` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '状态: 0=草稿 1=已发布',
  `preview_image` VARCHAR(500) DEFAULT NULL COMMENT '预览图URL',
  `create_user_id` BIGINT(20) NOT NULL COMMENT '创建人ID',
  `update_user_id` BIGINT(20) DEFAULT NULL COMMENT '更新人ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `is_delete` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否删除: 0=否 1=是',
  PRIMARY KEY (`id`),
  KEY `idx_company_project` (`company_id`, `project_id`),
  KEY `idx_group_id` (`group_id`),
  KEY `idx_state_create_time` (`state`, `create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='大屏表';

-- 2.3.1 大屏打开记录表（最近使用）
DROP TABLE IF EXISTS `screen_canvas_visit`;
CREATE TABLE `screen_canvas_visit` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `canvasId` VARCHAR(36) NOT NULL COMMENT '大屏ID',
  `userId` VARCHAR(100) NOT NULL COMMENT '用户ID',
  `visitTime` DATETIME NOT NULL COMMENT '最近打开时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_canvas_user` (`canvasId`, `userId`),
  KEY `idx_user_time` (`userId`, `visitTime`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='大屏打开记录表（最近使用）';

-- 2.4 组件配置表
DROP TABLE IF EXISTS `screen_component`;
CREATE TABLE `screen_component` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '自增ID',
  `canvas_id` BIGINT(20) NOT NULL COMMENT '大屏ID',
  `company_id` BIGINT(20) NOT NULL COMMENT '公司ID',
  `component_id` VARCHAR(50) NOT NULL COMMENT '组件唯一标识UUID',
  `component_type` VARCHAR(50) NOT NULL COMMENT '组件类型',
  `component_name` VARCHAR(100) NOT NULL COMMENT '组件名称',
  `component_config` MEDIUMTEXT NOT NULL COMMENT '组件配置JSON',
  `layer_index` INT(11) NOT NULL DEFAULT 0 COMMENT '图层顺序',
  `parent_id` VARCHAR(50) DEFAULT NULL COMMENT '父组件ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_canvas_component` (`canvas_id`, `component_id`),
  KEY `idx_canvas_id` (`canvas_id`),
  KEY `idx_company_id` (`company_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='组件配置表';

-- ================================================================
-- 3. 扩展功能表
-- ================================================================

-- 3.1 版本历史表
DROP TABLE IF EXISTS `screen_version`;
CREATE TABLE `screen_version` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '版本ID',
  `canvas_id` BIGINT(20) NOT NULL COMMENT '大屏ID',
  `version_number` VARCHAR(20) NOT NULL COMMENT '版本号',
  `canvas_snapshot` MEDIUMTEXT NOT NULL COMMENT '完整快照JSON',
  `remark` VARCHAR(500) DEFAULT NULL COMMENT '版本说明',
  `create_user_id` BIGINT(20) NOT NULL COMMENT '创建人ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_canvas_version` (`canvas_id`, `version_number`),
  KEY `idx_canvas_create` (`canvas_id`, `create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='版本历史表';

-- 3.2 发布记录表
DROP TABLE IF EXISTS `screen_publish`;
CREATE TABLE `screen_publish` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '发布ID',
  `canvas_id` BIGINT(20) NOT NULL COMMENT '大屏ID',
  `version_id` BIGINT(20) DEFAULT NULL COMMENT '版本ID',
  `publish_url` VARCHAR(200) NOT NULL COMMENT '发布访问URL路径',
  `publish_token` VARCHAR(100) DEFAULT NULL COMMENT '访问token',
  `access_password` VARCHAR(50) DEFAULT NULL COMMENT '访问密码',
  `expire_time` DATETIME DEFAULT NULL COMMENT '过期时间',
  `view_count` INT(11) NOT NULL DEFAULT 0 COMMENT '访问次数',
  `state` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '状态: 0=已下线 1=已发布',
  `create_user_id` BIGINT(20) NOT NULL COMMENT '发布人ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发布时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_publish_url` (`publish_url`),
  KEY `idx_canvas_id` (`canvas_id`),
  KEY `idx_token` (`publish_token`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='发布记录表';

-- 3.3 数据源配置表
DROP TABLE IF EXISTS `screen_datasource`;
CREATE TABLE `screen_datasource` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '数据源ID',
  `company_id` BIGINT(20) NOT NULL COMMENT '公司ID',
  `datasource_name` VARCHAR(100) NOT NULL COMMENT '数据源名称',
  `datasource_type` VARCHAR(20) NOT NULL COMMENT '数据源类型',
  `datasource_config` TEXT NOT NULL COMMENT '连接配置JSON',
  `description` VARCHAR(500) DEFAULT NULL COMMENT '数据源描述',
  `state` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '状态: 0=禁用 1=启用',
  `create_user_id` BIGINT(20) NOT NULL COMMENT '创建人ID',
  `update_user_id` BIGINT(20) DEFAULT NULL COMMENT '更新人ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `is_delete` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否删除',
  PRIMARY KEY (`id`),
  KEY `idx_company_id` (`company_id`),
  KEY `idx_type` (`datasource_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='数据源配置表';

-- 3.4 模板表
DROP TABLE IF EXISTS `screen_template`;
CREATE TABLE `screen_template` (
  `id` BIGINT(20) NOT NULL AUTO_INCREMENT COMMENT '模板ID',
  `template_name` VARCHAR(100) NOT NULL COMMENT '模板名称',
  `template_type` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '模板类型: 1=官方 2=自定义',
  `template_config` MEDIUMTEXT NOT NULL COMMENT '完整配置JSON',
  `cover_image` VARCHAR(500) DEFAULT NULL COMMENT '模板封面图',
  `category` VARCHAR(50) DEFAULT NULL COMMENT '模板分类',
  `is_public` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否公开',
  `use_count` INT(11) NOT NULL DEFAULT 0 COMMENT '使用次数',
  `create_user_id` BIGINT(20) NOT NULL COMMENT '创建人ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `is_delete` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否删除',
  PRIMARY KEY (`id`),
  KEY `idx_type_public` (`template_type`, `is_public`),
  KEY `idx_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='模板表';

-- ================================================================
-- 4. 初始化测试数据（可选）
-- ================================================================

-- 插入测试项目
INSERT INTO `screen_project` 
  (`company_id`, `project_name`, `project_desc`, `state`, `create_user_id`) 
VALUES 
  (1, '测试项目1', '这是一个测试项目', 0, 1);

-- 插入官方模板
INSERT INTO `screen_template` 
  (`template_name`, `template_type`, `template_config`, `cover_image`, `category`, `is_public`, `create_user_id`) 
VALUES 
  ('商业数据看板', 1, '{}', '/templates/business.png', '商业', 1, 0),
  ('智慧城市大屏', 1, '{}', '/templates/city.png', '政府', 1, 0),
  ('工业监控大屏', 1, '{}', '/templates/industry.png', '工业', 1, 0);

-- ================================================================
-- 5. 完成提示
-- ================================================================
SELECT '数据库初始化完成！' AS message;
SELECT '已创建 8 张核心表' AS info;
SELECT '已插入测试数据' AS info;

