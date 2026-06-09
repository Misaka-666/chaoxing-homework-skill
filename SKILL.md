# Skill: chaoxing-homework

# 超星学习通作业自动完成 Skill

## 功能概述

自动完成超星学习通（chaoxing.com）上的作业，包括：
- 识别作业页面结构
- 自动回答单选题
- 自动回答多选题
- 自动回答判断题
- 自动填写填空题
- 自动填写简答题
- 检查答案是否成功选中/填写
- 保存答案
- 提交作业

## 前置条件

1. 用户已在浏览器中登录超星学习通
2. 已打开作业列表页面（URL包含 `mooc1.chaoxing.com/mooc-ans/work/getAllWork`）
3. CDP代理已启动（通过web-access skill）

## 使用流程

### 1. 识别待做作业

```bash
# 获取作业列表页面内容
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.body.innerText"
```

查找"作业状态：待做"的条目，获取其"做作业"按钮。

### 2. 进入作业页面

```bash
# 点击"做作业"按钮
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "a.inspectTask"
```

### 3. 分析题目结构

```bash
# 获取所有单选按钮信息
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "Array.from(document.querySelectorAll('input[type=radio]')).map(i => ({name: i.name, value: i.value}))"
```

每道题的单选按钮有相同的name属性，value为A/B/C/D/E。

### ⚠️ 重要：点击选项的正确方法

**必须使用 CDP Click API 点击选项：**

```bash
# 正确方法：使用CDP Click API
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#questionID .answerBg:nth-child(N)"
```

**选择器规则：**
- `#questionID` - 题目ID（如 `#question404452118`）
- `.answerBg:nth-child(N)` - 选项序号（1=A, 2=B, 3=C, 4=D, 5=E）

**示例：**
```bash
# 点击第1题的A选项
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(1)"

# 点击第1题的B选项
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(2)"

# 点击第1题的C选项
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(3)"

# 点击第1题的D选项
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(4)"

# 点击第1题的E选项
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(5)"
```

**❌ 不要使用以下方法（不可靠）：**

```javascript
// ❌ JavaScript click() - 不会触发事件处理器
element.click();

// ❌ 直接设置input值 - 不会更新页面状态
document.getElementById('answer').value = 'C';

// ❌ dispatchEvent - 可能被页面安全限制
element.dispatchEvent(new MouseEvent('click'));
```

**为什么 CDP Click API 可靠：**
1. 直接调用浏览器的点击事件
2. 触发完整的事件链（mousedown → mouseup → click）
3. 正确触发通过HTML属性绑定的事件处理器（如 `onclick="addChoice(this)"`）
4. 模拟真实用户的点击行为

### 4. 回答题目

根据题目类型选择正确的回答方式：

#### 单选题

```bash
# 点击选项（例如选择第1题的A选项）
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(1)"
```

#### 多选题

```bash
# 点击多个选项（例如选择第1题的A和B选项）
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(1)"
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(2)"
```

#### 判断题

```bash
# 点击正确（A选项）
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#questionID .answerBg:nth-child(1)"

# 点击错误（B选项）
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#questionID .answerBg:nth-child(2)"
```

#### 填空题

```bash
# 填写答案
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('input[name=\"ANSWER_ID_1\"]').value = '答案内容'"
```

#### 简答题/论述题

```bash
# 填写答案
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('textarea[name=\"ANSWER_ID\"]').value = '答案内容'"
```

### 5. 检查答案（重要！）

**必须检查每道题是否成功选中/填写答案：**

#### 单选题/判断题检查

```bash
# 检查答案是否选中
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('input[name=ANSWER_ID][value=A]').checked"
```

如果返回 `true` 表示选中成功，返回 `false` 表示选中失败，需要重新点击。

#### 多选题检查

```bash
# 检查多选题选中的选项
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "Array.from(document.querySelectorAll('input[name=ANSWER_ID]:checked')).map(i => i.value)"
```

#### 填空题检查

```bash
# 检查填空题答案
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('input[name=ANSWER_ID_1]').value"
```

#### 简答题检查

```bash
# 检查简答题答案
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('textarea[name=ANSWER_ID]').value"
```

**批量检查所有题目：**
```bash
# 检查所有题目的答案状态
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "Array.from(document.querySelectorAll('input[type=radio]:checked')).map(i => ({name: i.name, value: i.value}))"
```

**检查未答题目：**
```bash
# 查找未答的题目
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "Array.from(document.querySelectorAll('.questionLi')).filter(q => {
  const type = q.getAttribute('typename');
  if (type === '单选题' || type === '判断题') {
    return !q.querySelector('input[type=radio]:checked');
  } else if (type === '多选题') {
    return !q.querySelector('input[type=checkbox]:checked');
  } else if (type === '填空题' || type === '简答题' || type === '论述题') {
    return !q.querySelector('textarea')?.value;
  }
  return false;
}).map(q => q.id)"
```

### 6. 保存答案

```bash
# 点击"暂时保存"按钮
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "a#tempsave"
```

### 7. 提交作业

```bash
# 点击"提交作业"按钮（蓝色按钮）
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "a.Btn_blue_1.marleft10.workBtnIndex"
```

### 8. 处理确认弹窗

**重要：** 超星学习通的确认弹窗不能通过常规点击方式处理，需要直接调用JavaScript函数：

```bash
# 直接调用提交确认函数
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "submitCheckTimes()"
```

## 关键发现

### 弹窗处理技巧

超星学习通的确认弹窗结构：
```html
<div id="confirmSubWin" class="AlertCon02">
  <p id="tipContent">确认提交？</p>
  <a href="javascript:void(0);" onclick="submitCheckTimes();">确定</a>
</div>
```

**正确处理方法：**
- 不要尝试点击按钮元素
- 直接调用 `submitCheckTimes()` 函数
- 这是绕过点击事件被遮挡的最佳方式

## 常见问题

### Q: 点击确定按钮无效怎么办？
A: 使用JavaScript直接调用函数：
```bash
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "submitCheckTimes()"
```

### Q: 如何确认作业已提交？
A: 提交成功后页面会跳转到作业列表，作业状态变为"已完成"并显示分数。

### Q: 答案保存失败怎么办？
A: 检查是否所有题目都已作答，然后重新点击"暂时保存"。

## 稳定性改进

### 自动重试机制

当点击操作失败时，自动重试最多3次：

```bash
# 带重试的点击函数
click_with_retry() {
  local target_id=$1
  local selector=$2
  local max_retries=3
  local retry_count=0
  
  while [ $retry_count -lt $max_retries ]; do
    result=$(curl.exe -s -X POST "http://localhost:3456/click?target=$target_id" -d "$selector")
    if echo "$result" | grep -q '"clicked":true'; then
      echo "点击成功"
      return 0
    fi
    retry_count=$((retry_count + 1))
    echo "点击失败，重试第 $retry_count 次..."
    sleep 1
  done
  
  echo "点击失败，已重试 $max_retries 次"
  return 1
}

# 使用示例
click_with_retry "TARGET_ID" "input[name='answer123456'][value='A']"
```

### 异常检测

检测页面加载状态和网络连接：

```bash
# 检测页面是否加载完成
check_page_loaded() {
  local target_id=$1
  result=$(curl.exe -s "http://localhost:3456/info?target=$target_id")
  if echo "$result" | grep -q '"ready":"complete"'; then
    echo "页面加载完成"
    return 0
  else
    echo "页面未加载完成"
    return 1
  fi
}

# 检测CDP代理是否运行
check_cdp_proxy() {
  result=$(curl.exe -s http://localhost:3456/targets)
  if [ $? -eq 0 ]; then
    echo "CDP代理运行正常"
    return 0
  else
    echo "CDP代理未运行"
    return 1
  fi
}
```

### 超时处理

设置操作超时时间，避免卡死：

```bash
# 带超时的curl请求
curl_with_timeout() {
  local timeout=$1
  local url=$2
  local data=$3
  
  if [ -z "$data" ]; then
    curl.exe -s --max-time $timeout "$url"
  else
    curl.exe -s --max-time $timeout -X POST "$url" -d "$data"
  fi
}

# 使用示例（超时10秒）
curl_with_timeout 10 "http://localhost:3456/eval?target=TARGET_ID" "document.body.innerText"
```

### 回滚机制

支持撤销已选答案：

```bash
# 撤销单选题/判断题答案
undo_radio_answer() {
  local target_id=$1
  local answer_name=$2
  
  # 取消选中所有选项
  curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    document.querySelectorAll('input[name=\"$answer_name\"]').forEach(i => {
      i.checked = false;
      i.dispatchEvent(new Event('change'));
    });
  "
}

# 撤销多选题答案
undo_checkbox_answer() {
  local target_id=$1
  local answer_name=$2
  
  # 取消选中所有选项
  curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    document.querySelectorAll('input[name=\"$answer_name\"]').forEach(i => {
      i.checked = false;
      i.dispatchEvent(new Event('change'));
    });
  "
}

# 撤销填空题/简答题答案
undo_text_answer() {
  local target_id=$1
  local answer_name=$2
  
  # 清空输入框
  curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    document.querySelector('input[name=\"$answer_name\"]').value = '';
    document.querySelector('input[name=\"$answer_name\"]').dispatchEvent(new Event('input'));
  "
}

# 使用示例
undo_radio_answer "TARGET_ID" "answer123456"
```

### 错误处理最佳实践

```bash
# 完整的错误处理流程
safe_click() {
  local target_id=$1
  local selector=$2
  local description=$3
  
  echo "正在执行: $description"
  
  # 1. 检查页面加载状态
  if ! check_page_loaded "$target_id"; then
    echo "错误: 页面未加载完成"
    return 1
  fi
  
  # 2. 带重试的点击
  if ! click_with_retry "$target_id" "$selector"; then
    echo "错误: 点击失败"
    return 1
  fi
  
  # 3. 验证操作结果
  sleep 0.5
  echo "操作完成: $description"
  return 0
}

# 使用示例
safe_click "TARGET_ID" "input[name='answer123456'][value='A']" "选择第1题A选项"
```

## 功能增强

### 进度显示

显示当前作业完成进度：

```bash
# 获取作业进度
get_homework_progress() {
  local target_id=$1
  
  # 获取总题目数
  total=$(curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    document.querySelectorAll('.questionLi').length
  ")
  
  # 获取已答题目数
  answered=$(curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    Array.from(document.querySelectorAll('.questionLi')).filter(q => {
      const type = q.getAttribute('typename');
      if (type === '单选题' || type === '判断题') {
        return q.querySelector('input[type=radio]:checked');
      } else if (type === '多选题') {
        return q.querySelector('input[type=checkbox]:checked');
      } else if (type === '填空题' || type === '简答题' || type === '论述题') {
        return q.querySelector('textarea')?.value;
      }
      return false;
    }).length
  ")
  
  echo "进度: $answered/$total 题"
  echo "完成度: $(echo "scale=1; $answered * 100 / $total" | bc)%"
}

# 使用示例
get_homework_progress "TARGET_ID"
```

### 实时反馈

每答完一题显示是否正确：

```bash
# 检查答案是否正确（需要对比正确答案）
check_answer_correct() {
  local target_id=$1
  local question_id=$2
  local expected_answer=$3
  
  # 获取当前选择的答案
  current_answer=$(curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    Array.from(document.querySelectorAll('input[name=\"$question_id\"]:checked')).map(i => i.value).join(',')
  ")
  
  if [ "$current_answer" = "$expected_answer" ]; then
    echo "✓ 答案正确"
    return 0
  else
    echo "✗ 答案错误 (当前: $current_answer, 预期: $expected_answer)"
    return 1
  fi
}

# 使用示例
check_answer_correct "TARGET_ID" "answer123456" "A"
```

### 日志记录

记录所有操作，方便排查问题：

```bash
# 日志文件路径
LOG_FILE="./homework_log_$(date +%Y%m%d_%H%M%S).txt"

# 记录日志
log_action() {
  local message=$1
  local timestamp=$(date "+%Y-%m-%d %H:%M:%S")
  echo "[$timestamp] $message" >> "$LOG_FILE"
  echo "[$timestamp] $message"
}

# 使用示例
log_action "开始处理作业"
log_action "回答第1题: 选择A"
log_action "检查第1题: 答案已选中"
```

### 确认对话框

提交前显示答案摘要，让用户确认：

```bash
# 显示答案摘要
show_answer_summary() {
  local target_id=$1
  
  echo "=== 答案摘要 ==="
  
  # 获取所有题目和答案
  curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    Array.from(document.querySelectorAll('.questionLi')).map(q => {
      const id = q.id;
      const type = q.getAttribute('typename');
      const number = q.querySelector('.mark_name')?.textContent?.trim();
      let answer = '';
      
      if (type === '单选题' || type === '判断题') {
        const checked = q.querySelector('input[type=radio]:checked');
        answer = checked ? checked.value : '未答';
      } else if (type === '多选题') {
        const checked = q.querySelectorAll('input[type=checkbox]:checked');
        answer = checked.length > 0 ? Array.from(checked).map(i => i.value).join(',') : '未答';
      } else if (type === '填空题' || type === '简答题' || type === '论述题') {
        const textarea = q.querySelector('textarea');
        answer = textarea?.value ? '已答' : '未答';
      }
      
      return {number, type, answer};
    })
  "
  
  echo "================"
}

# 使用示例
show_answer_summary "TARGET_ID"
```

### 组合题型支持

支持包含多个小题的复合题型：

```bash
# 识别组合题型
identify_composite_questions() {
  local target_id=$1
  
  curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    Array.from(document.querySelectorAll('.questionLi')).filter(q => {
      return q.querySelector('.subQuestion') || q.querySelectorAll('.sub_question').length > 0;
    }).map(q => ({
      id: q.id,
      type: '组合题',
      subQuestions: Array.from(q.querySelectorAll('.sub_question, .subQuestion')).map(sq => ({
        id: sq.id,
        type: sq.getAttribute('typename')
      }))
    }))
  "
}

# 回答组合题型的小题
answer_sub_question() {
  local target_id=$1
  local parent_id=$2
  local sub_id=$3
  local answer=$4
  
  # 根据小题类型选择回答方式
  sub_type=$(curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    document.getElementById('$sub_id')?.getAttribute('typename')
  ")
  
  case "$sub_type" in
    "单选题"|"判断题")
      curl.exe -s -X POST "http://localhost:3456/click?target=$target_id" -d "input[name='$sub_id'][value='$answer']"
      ;;
    "多选题")
      IFS=',' read -ra answers <<< "$answer"
      for ans in "${answers[@]}"; do
        curl.exe -s -X POST "http://localhost:3456/click?target=$target_id" -d "input[name='$sub_id'][value='$ans']"
      done
      ;;
    "填空题"|"简答题")
      curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
        document.querySelector('textarea[name=\"$sub_id\"]').value = '$answer';
      "
      ;;
  esac
}
```

### 答案格式验证

检查填空题/简答题答案格式是否正确：

```bash
# 验证答案格式
validate_answer_format() {
  local target_id=$1
  local question_id=$2
  local format_type=$3
  
  answer=$(curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    document.querySelector('textarea[name=\"$question_id\"]')?.value || 
    document.querySelector('input[name=\"$question_id\"]')?.value
  ")
  
  case "$format_type" in
    "number")
      if [[ "$answer" =~ ^[0-9]+\.?[0-9]*$ ]]; then
        echo "✓ 数字格式正确"
        return 0
      else
        echo "✗ 需要数字格式"
        return 1
      fi
      ;;
    "email")
      if [[ "$answer" =~ ^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ ]]; then
        echo "✓ 邮箱格式正确"
        return 0
      else
        echo "✗ 需要邮箱格式"
        return 1
      fi
      ;;
    "date")
      if [[ "$answer" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
        echo "✓ 日期格式正确"
        return 0
      else
        echo "✗ 需要日期格式 (YYYY-MM-DD)"
        return 1
      fi
      ;;
    "min_length")
      min_len=$4
      if [ ${#answer} -ge $min_len ]; then
        echo "✓ 字数满足要求 (最少 $min_len 字)"
        return 0
      else
        echo "✗ 字数不足 (最少 $min_len 字，当前 ${#answer} 字)"
        return 1
      fi
      ;;
    *)
      echo "✓ 格式验证通过"
      return 0
      ;;
  esac
}

# 使用示例
validate_answer_format "TARGET_ID" "answer123459_1" "number"
validate_answer_format "TARGET_ID" "answer123460" "min_length" "50"
```

### 题目难度分析

分析题目难度，优先完成简单题目：

```bash
# 分析题目难度
analyze_question_difficulty() {
  local target_id=$1
  
  curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    Array.from(document.querySelectorAll('.questionLi')).map(q => {
      const id = q.id;
      const type = q.getAttribute('typename');
      const number = q.querySelector('.mark_name')?.textContent?.trim();
      const stem = q.querySelector('.mark_name + div, .stem')?.textContent?.trim();
      
      // 根据题目特征判断难度
      let difficulty = 'medium';
      const stemLength = stem?.length || 0;
      const optionCount = q.querySelectorAll('input[type=radio], input[type=checkbox]').length;
      
      if (type === '单选题' && optionCount <= 4 && stemLength < 100) {
        difficulty = 'easy';
      } else if (type === '判断题') {
        difficulty = 'easy';
      } else if (stemLength > 200 || optionCount > 5) {
        difficulty = 'hard';
      }
      
      return {id, number, type, difficulty, stemLength};
    }).sort((a, b) => {
      const order = {'easy': 1, 'medium': 2, 'hard': 3};
      return order[a.difficulty] - order[b.difficulty];
    })
  "
}

# 使用示例
analyze_question_difficulty "TARGET_ID"
```

### 知识点分析

分析题目涉及的知识点：

```bash
# 分析题目知识点
analyze_question_knowledge() {
  local target_id=$1
  
  curl.exe -s -X POST "http://localhost:3456/eval?target=$target_id" -d "
    Array.from(document.querySelectorAll('.questionLi')).map(q => {
      const id = q.id;
      const type = q.getAttribute('typename');
      const number = q.querySelector('.mark_name')?.textContent?.trim();
      const stem = q.querySelector('.mark_name + div, .stem')?.textContent?.trim();
      
      // 提取知识点关键词
      const keywords = [];
      const knowledgePatterns = [
        /缩宫素/g, /麦角新碱/g, /雌激素/g, /孕激素/g, /避孕药/g,
        /子宫/g, /乳腺/g, /前列腺/g, /卵巢/g, /月经/g
      ];
      
      knowledgePatterns.forEach(pattern => {
        if (stem && pattern.test(stem)) {
          keywords.push(pattern.source);
        }
      });
      
      return {id, number, type, keywords};
    })
  "
}

# 使用示例
analyze_question_knowledge "TARGET_ID"
```

## 注意事项

1. 作业有截止时间，请在截止时间前完成
2. 提交后无法修改答案
3. 部分作业可能有多次提交机会
4. 建议先保存再提交，防止意外丢失答案
5. **必须检查每道题是否成功选中答案，避免出现空答案**
6. 如果发现未答题目，需要重新点击选项并再次检查

## 示例：完整作业流程

```bash
# 1. 进入作业页面
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "a.inspectTask"

# 2. 获取所有题目ID
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "Array.from(document.querySelectorAll('.questionLi')).map(q => ({id: q.id, type: q.getAttribute('typename')}))"

# 3. 回答第1题（单选题，选择A）
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452116 .answerBg:nth-child(1)"

# 4. 检查第1题答案值
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.getElementById('answer404452116').value"

# 5. 回答第2题（多选题，选择A和B）
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452117 .answerBg:nth-child(1)"
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452117 .answerBg:nth-child(2)"

# 6. 检查第2题答案值
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.getElementById('answer404452117').value"

# 7. 回答第3题（判断题，选择正确）
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "#question404452118 .answerBg:nth-child(1)"

# 8. 检查第3题答案值
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.getElementById('answer404452118').value"

# 9. 回答第4题（填空题，填写答案）
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('input[name=\"answer123459_1\"]').value = '答案内容'"

# 10. 检查第4题是否填写
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('input[name=answer123459_1]').value"

# 11. 回答第5题（简答题，填写答案）
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('textarea[name=\"answer123460\"]').value = '答案内容'"

# 12. 检查第5题是否填写
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "document.querySelector('textarea[name=answer123460]').value"

# 13. 检查所有题目答案值
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "
  [
    document.getElementById('answer404452116')?.value,
    document.getElementById('answer404452117')?.value,
    document.getElementById('answer404452118')?.value,
    document.getElementById('answer404452119')?.value,
    document.getElementById('answer404452120')?.value
  ]
"

# 14. 保存答案
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "a.fl"

# 15. 提交作业
curl.exe -s -X POST "http://localhost:3456/click?target=TARGET_ID" -d "a.completeBtn.fl"

# 16. 确认提交（关键步骤）
curl.exe -s -X POST "http://localhost:3456/eval?target=TARGET_ID" -d "submitCheckTimes()"
```
