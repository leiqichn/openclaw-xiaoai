/**
 * 基本使用示例
 */

import { OpenClawXiaoAI } from '../src';

async function main() {
  // 创建小爱同学实例
  const xiaoai = new OpenClawXiaoAI({
    deviceId: process.env.XIAOMI_DEVICE_ID,
    openclawGateway: process.env.OPENCLAW_GATEWAY || 'ws://127.0.0.1:18789',
    enableWakeWord: true,
    wakeWord: '小爱同学'
  });

  // 监听事件
  xiaoai.on('ready', () => {
    console.log('🤖 小爱同学已准备就绪');
  });

  xiaoai.on('message', (msg) => {
    console.log('💬 收到消息:', msg.text);
  });

  xiaoai.on('tts', (data) => {
    console.log('🔊 TTS:', data.text);
  });

  // 初始化
  await xiaoai.initialize();

  // 测试语音
  await xiaoai.speak('你好，我是OpenClaw助手，很高兴为你服务！');
}

main().catch(console.error);
