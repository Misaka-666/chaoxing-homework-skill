# 超星学习通页面结构参考

## 作业列表页面

URL模式: `mooc1.chaoxing.com/mooc-ans/work/getAllWork`

### 关键元素

- 作业容器: `.workList`
- 作业项: `.workItem`
- 作业状态: `.status`
- 做作业按钮: `a.inspectTask`

### 状态文本

- `待做` - 未完成
- `已完成` - 已提交
- `待批改` - 等待老师批改

## 作业页面

URL模式: `mooc1.chaoxing.com/mooc-ans/work/doHomeWorkNew`

### 关键元素

- 题目容器: `.question`
- 单选按钮: `input[type=radio]`
- 选项文本: `.option`
- 暂时保存按钮: `a#tempsave`
- 提交作业按钮: `a.Btn_blue_1.marleft10.workBtnIndex`

### 单选按钮命名规则

每道题的单选按钮有相同的name属性，格式为：
- `answer{题目ID}`

例如：
- 第1题: `answer404662693`
- 第2题: `answer404662694`

### 选项值

- A选项: `value="A"`
- B选项: `value="B"`
- C选项: `value="C"`
- D选项: `value="D"`
- E选项: `value="E"`

## 确认弹窗

### 弹窗结构

```html
<div id="confirmSubWin" class="AlertCon02">
  <p id="tipContent">确认提交？</p>
  <a href="javascript:void(0);" onclick="submitCheckTimes();">确定</a>
</div>
```

### 关键函数

- `submitCheckTimes()` - 确认提交
- `saveHomework()` - 保存作业
- `submitHomework()` - 提交作业

## 常用JavaScript代码

### 检查答案是否已选择

```javascript
document.querySelector('input[name="answer123456"][value="A"]').checked
```

### 获取所有题目

```javascript
Array.from(document.querySelectorAll('input[type=radio]')).map(i => ({
  name: i.name,
  value: i.value,
  checked: i.checked
}))
```

### 获取页面文本

```javascript
document.body.innerText
```

### 查找特定按钮

```javascript
Array.from(document.querySelectorAll('a')).find(a => a.textContent.includes('提交'))
```

### 批量检查所有答案状态

```javascript
// 获取所有已选中的答案
Array.from(document.querySelectorAll('input[type=radio]:checked')).map(i => ({
  name: i.name,
  value: i.value
}))
```

### 查找未答题目

```javascript
// 查找未答的题目ID
Array.from(document.querySelectorAll('.questionLi')).filter(q => 
  !q.querySelector('input[type=radio]:checked')
).map(q => q.id)
```

### 检查特定题目是否选中

```javascript
// 检查第1题是否选中了A选项
document.querySelector('input[name="answer404662693"][value="A"]').checked
```

## 多选题

### 关键元素

- 多选按钮: `input[type=checkbox]`
- 题目类型标识: `typename="多选题"`

### 多选按钮命名规则

每道题的多选按钮有相同的name属性，格式为：
- `answer{题目ID}`

例如：
- 第1题: `answer404662695`
- 第2题: `answer404662696`

### 选项值

- A选项: `value="A"`
- B选项: `value="B"`
- C选项: `value="C"`
- D选项: `value="D"`
- E选项: `value="E"`

### 点击多选按钮

```bash
# 点击A选项
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "input[name='answer404662695'][value='A']"

# 点击B选项
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "input[name='answer404662695'][value='B']"
```

### 检查多选题答案

```javascript
// 检查第1题选中了哪些选项
Array.from(document.querySelectorAll('input[name="answer404662695"]:checked')).map(i => i.value)
```

## 判断题

### 关键元素

- 判断按钮: `input[type=radio]`
- 题目类型标识: `typename="判断题"`

### 判断按钮命名规则

每道题的判断按钮有相同的name属性，格式为：
- `answer{题目ID}`

例如：
- 第1题: `answer404662697`
- 第2题: `answer404662698`

### 选项值

- 正确: `value="true"` 或 `value="A"`
- 错误: `value="false"` 或 `value="B"`

### 点击判断按钮

```bash
# 点击正确
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "input[name='answer404662697'][value='true']"

# 点击错误
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "input[name='answer404662697'][value='false']"
```

### 检查判断题答案

```javascript
// 检查第1题的判断答案
document.querySelector('input[name="answer404662697"]:checked')?.value
```

## 填空题

### 关键元素

- 填空输入框: `input[type="text"]` 或 `textarea`
- 题目类型标识: `typename="填空题"`

### 填空输入框命名规则

每道题的填空输入框有相同的name属性，格式为：
- `answer{题目ID}_{空号}`

例如：
- 第1题第1空: `answer404662699_1`
- 第1题第2空: `answer404662699_2`

### 填写答案

```bash
# 填写第1题第1空
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('input[name=\"answer404662699_1\"]').value = '答案内容'"
```

### 检查填空题答案

```javascript
// 检查第1题第1空的答案
document.querySelector('input[name="answer404662699_1"]').value
```

## 简答题

### 关键元素

- 简答输入框: `textarea`
- 题目类型标识: `typename="简答题"`

### 简答输入框命名规则

每道题的简答输入框有相同的name属性，格式为：
- `answer{题目ID}`

例如：
- 第1题: `answer404662700`

### 填写答案

```bash
# 填写第1题答案
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('textarea[name=\"answer404662700\"]').value = '答案内容'"
```

### 检查简答题答案

```javascript
// 检查第1题的答案
document.querySelector('textarea[name="answer404662700"]').value
```

## 题目类型识别

### 通过typename属性识别

```javascript
// 获取所有题目类型
Array.from(document.querySelectorAll('.questionLi')).map(q => ({
  id: q.id,
  type: q.getAttribute('typename')
}))
```

### 常见题目类型

- `单选题` - 使用radio按钮
- `多选题` - 使用checkbox按钮
- `判断题` - 使用radio按钮（选项为true/false）
- `填空题` - 使用text输入框
- `简答题` - 使用textarea输入框
- `论述题` - 使用textarea输入框
- `计算题` - 使用textarea输入框
- `名词解释` - 使用textarea输入框

## 通用操作

### 获取题目信息

```javascript
// 获取所有题目信息
Array.from(document.querySelectorAll('.questionLi')).map(q => ({
  id: q.id,
  type: q.getAttribute('typename'),
  number: q.querySelector('.mark_name')?.textContent?.trim()
}))
```

### 检查所有题目是否已答

```javascript
// 检查未答题目
Array.from(document.querySelectorAll('.questionLi')).filter(q => {
  const type = q.getAttribute('typename');
  if (type === '单选题' || type === '判断题') {
    return !q.querySelector('input[type=radio]:checked');
  } else if (type === '多选题') {
    return !q.querySelector('input[type=checkbox]:checked');
  } else if (type === '填空题' || type === '简答题' || type === '论述题') {
    return !q.querySelector('textarea')?.value;
  }
  return false;
}).map(q => q.id)
```
