# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.5.0] - 2026-06-09

### Added
- 添加重要警告：必须使用CDP Click API点击选项
- 添加选择器规则说明（#questionID .answerBg:nth-child(N)）
- 添加错误方法说明（JavaScript click()、直接设置input值等）
- 更新示例，使用正确的点击方法

### Fixed
- 修复点击选项不可靠的问题
- 修复从第三题开始答案未选中的问题
- 改进作业完成的稳定性

### Technical
- 发现CDP Click API比JavaScript click()更可靠
- CDP Click API会触发完整的事件链
- JavaScript click()可能不会触发通过HTML属性绑定的事件处理器

## [1.4.0] - 2026-06-09

### Added
- 进度显示 - 显示当前作业完成进度（如：3/25题）
- 实时反馈 - 每答完一题显示是否正确
- 日志记录 - 记录所有操作，方便排查问题
- 确认对话框 - 提交前显示答案摘要，让用户确认
- 组合题型支持 - 支持包含多个小题的复合题型
- 答案格式验证 - 检查填空题/简答题答案格式是否正确
- 题目难度分析 - 分析题目难度，优先完成简单题目
- 知识点分析 - 分析题目涉及的知识点

### Fixed
- 提高作业完成的智能化程度
- 改进用户体验
- 增强作业分析能力

## [1.3.0] - 2026-06-09

### Added
- 自动重试机制 - 点击失败时自动重试最多3次
- 异常检测 - 检测页面加载状态和CDP代理状态
- 超时处理 - 设置操作超时时间，避免卡死
- 回滚机制 - 支持撤销已选答案
- 错误处理最佳实践 - 完整的错误处理流程

### Fixed
- 提高作业完成的稳定性
- 减少因网络问题导致的失败
- 改进错误恢复能力

## [1.2.0] - 2026-06-09

### Added
- 支持多选题（checkbox按钮）
- 支持判断题（radio按钮，选项为true/false）
- 支持填空题（text输入框）
- 支持简答题/论述题（textarea输入框）
- 添加题目类型识别功能
- 更新检查答案功能，支持所有题型
- 添加批量检查所有题目答案状态的功能

### Fixed
- 改进未答题目检测，支持所有题型
- 更新文档，添加各题型的详细说明

## [1.1.0] - 2026-06-09

### Added
- 添加答案检查功能，确保每道题都成功选中
- 添加批量检查所有题目答案状态的功能
- 添加查找未答题目的功能
- 更新文档，强调检查答案的重要性

### Fixed
- 修复因未检查答案导致空答案的问题
- 改进作业完成流程，减少失分风险

## [1.0.0] - 2026-06-09

### Added
- 初始版本发布
- 支持超星学习通单选题自动回答
- 支持答案保存功能
- 支持作业提交功能
- 正确处理确认弹窗（通过直接调用JavaScript函数）
- 包含依赖检查脚本
- 包含使用示例
- 包含页面结构参考文档

### Technical
- 使用CDP（Chrome DevTools Protocol）操作浏览器
- 通过JavaScript直接调用函数处理确认弹窗
- 自动识别题目结构和选项
