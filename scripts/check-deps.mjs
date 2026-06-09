#!/usr/bin/env node

/**
 * 检查超星学习通作业skill的依赖
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

const REQUIRED_NODE_VERSION = 22;
const CDP_PROXY_PORT = 3456;

function checkNodeVersion() {
  const version = process.version;
  const major = parseInt(version.slice(1).split('.')[0]);
  if (major < REQUIRED_NODE_VERSION) {
    console.error(`❌ Node.js版本过低: ${version}，需要 ${REQUIRED_NODE_VERSION}+`);
    process.exit(1);
  }
  console.log(`✅ Node.js版本: ${version}`);
}

function checkCDPProxy() {
  try {
    const result = execSync(`curl.exe -s http://localhost:${CDP_PROXY_PORT}/targets`, { encoding: 'utf-8' });
    const targets = JSON.parse(result);
    console.log(`✅ CDP代理运行中，已打开 ${targets.length} 个标签页`);
    return true;
  } catch (error) {
    console.error('❌ CDP代理未运行，请先启动web-access skill');
    return false;
  }
}

function checkChaoxingTab() {
  try {
    const result = execSync(`curl.exe -s http://localhost:${CDP_PROXY_PORT}/targets`, { encoding: 'utf-8' });
    const targets = JSON.parse(result);
    const chaoxingTab = targets.find(t => t.url.includes('chaoxing.com'));
    if (chaoxingTab) {
      console.log(`✅ 找到超星学习通标签页: ${chaoxingTab.title}`);
      return chaoxingTab.targetId;
    } else {
      console.log('⚠️ 未找到超星学习通标签页，请先在浏览器中打开');
      return null;
    }
  } catch (error) {
    return null;
  }
}

function main() {
  console.log('🔍 检查超星学习通作业skill依赖...\n');
  
  checkNodeVersion();
  
  const proxyRunning = checkCDPProxy();
  if (!proxyRunning) {
    console.log('\n请先运行: node web-access skill的check-deps.mjs');
    process.exit(1);
  }
  
  const tabId = checkChaoxingTab();
  if (!tabId) {
    console.log('\n请先在浏览器中打开超星学习通并登录');
    process.exit(1);
  }
  
  console.log('\n✅ 所有依赖检查通过！');
  console.log(`\n使用方法: 在prompt中指定使用chaoxing-homework skill`);
}

main();
