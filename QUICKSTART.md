# 快速开始

## 安装

此skill已安装在 `~/.config/opencode/skills/chaoxing-homework/`

## 使用方法

### 方法1：自动触发

当你的请求包含以下关键词时，skill会自动加载：
- "超星作业"
- "学习通作业"
- "chaoxing homework"
- "完成作业"

### 方法2：手动指定

在prompt中明确指定使用此skill：
```
使用chaoxing-homework skill完成我的药理学作业
```

## 操作流程

1. **准备阶段**
   - 在浏览器中登录超星学习通
   - 打开作业列表页面

2. **执行阶段**
   - Agent会自动识别待做作业
   - 分析题目结构
   - 选择正确答案
   - **检查每道题是否成功选中**
   - 保存答案
   - 提交作业

3. **完成阶段**
   - 确认作业状态变为"已完成"
   - 查看得分

## 示例对话

```
用户: 帮我完成超星学习通上的药理学作业
Agent: 我来帮你完成药理学作业。首先让我检查一下你的浏览器...
[自动执行作业完成流程]
Agent: 作业已完成！得分：100分
```

## 注意事项

1. 作业必须是单选题
2. 需要在截止时间前完成
3. 提交后无法修改答案
4. 建议先保存再提交
5. **必须检查每道题是否成功选中，避免空答案**

## 故障排除

### 问题：点击确定按钮无效
**解决方案：** Agent会自动使用JavaScript函数 `submitCheckTimes()` 来处理确认弹窗。

### 问题：找不到作业页面
**解决方案：** 确保已在浏览器中打开超星学习通并登录。

### 问题：答案保存失败
**解决方案：** 检查是否所有题目都已作答。

### 问题：提交后发现有未答题目
**解决方案：** 
1. 在答题过程中，每答完一题都要检查是否选中成功
2. 使用检查命令验证：`document.querySelector('input[name=ANSWER_ID][value=X]').checked`
3. 提交前检查所有题目：`Array.from(document.querySelectorAll('.questionLi')).filter(q => !q.querySelector('input[type=radio]:checked')).map(q => q.id)`

## 技术支持

如有问题，请查看：
- `SKILL.md` - 完整使用文档
- `references/page-structure.md` - 页面结构参考
- `scripts/check-deps.mjs` - 依赖检查
