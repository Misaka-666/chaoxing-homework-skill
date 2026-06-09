#!/usr/bin/env node

/**
 * 超星学习通作业自动完成示例脚本
 * 
 * 使用方法：
 * 1. 在浏览器中登录超星学习通
 * 2. 打开作业列表页面
 * 3. 运行此脚本
 */

import { execSync } from 'child_process';

const CDP_PROXY_PORT = 3456;

// 获取超星学习通标签页ID
function getChaoxingTabId() {
  const result = execSync(`curl.exe -s http://localhost:${CDP_PROXY_PORT}/targets`, { encoding: 'utf-8' });
  const targets = JSON.parse(result);
  const tab = targets.find(t => t.url.includes('chaoxing.com'));
  return tab ? tab.targetId : null;
}

// 获取页面内容
function getPageContent(targetId) {
  const result = execSync(`curl.exe -s -X POST "http://localhost:${CDP_PROXY_PORT}/eval?target=${targetId}" -d "document.body.innerText"`, { encoding: 'utf-8' });
  return JSON.parse(result).value;
}

// 点击元素
function clickElement(targetId, selector) {
  const result = execSync(`curl.exe -s -X POST "http://localhost:${CDP_PROXY_PORT}/click?target=${targetId}" -d "${selector}"`, { encoding: 'utf-8' });
  return JSON.parse(result);
}

// 执行JavaScript
function executeJS(targetId, code) {
  const result = execSync(`curl.exe -s -X POST "http://localhost:${CDP_PROXY_PORT}/eval?target=${targetId}" -d "${code}"`, { encoding: 'utf-8' });
  return JSON.parse(result);
}

// 主函数
function main() {
  console.log('📚 超星学习通作业自动完成示例\n');
  
  const tabId = getChaoxingTabId();
  if (!tabId) {
    console.error('❌ 未找到超星学习通标签页');
    process.exit(1);
  }
  
  console.log(`✅ 找到标签页: ${tabId}`);
  
  // 示例：获取页面内容
  const content = getPageContent(tabId);
  console.log('\n📄 页面内容预览:');
  console.log(content.substring(0, 500) + '...');
  
  console.log('\n✅ 示例完成！');
  console.log('\n提示：在实际使用中，skill会自动分析题目并选择答案');
}

main();
