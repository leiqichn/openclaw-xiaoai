# OpenClaw XiaoAI Extension 🎤

> 小爱同学 OpenClaw 语音交互模块

让小爱同学成为你的 OpenClaw 语音助手！

## ✨ 功能特性

- 🎙️ **语音唤醒** - 支持自定义唤醒词
- 🗣️ **语音识别** - 支持百度、讯飞等多种语音识别服务
- 🔊 **语音合成** - 自然流畅的语音输出
- 🤖 **OpenClaw集成** - 无缝对接 OpenClaw Gateway
- 📱 **小米IoT支持** - 支持小米智能设备控制

## 📦 安装

```bash
npm install openclaw-xiaoai
```

## 🚀 快速开始

```typescript
import { OpenClawXiaoAI } from 'openclaw-xiaoai';

// 创建实例
const xiaoai = new OpenClawXiaoAI({
  deviceId: 'your-device-id',
  openclawGateway: 'ws://127.0.0.1:18789',
  enableWakeWord: true,
  wakeWord: '小爱同学'
});

// 监听事件
xiaoai.on('ready', () => {
  console.log('准备就绪！');
});

xiaoai.on('message', (msg) => {
  console.log('收到消息:', msg.text);
});

// 初始化
await xiaoai.initialize();

// 语音输出
await xiaoai.speak('你好，我是OpenClaw助手！');
```

## 📋 配置说明

### 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `MI_ACCOUNT` | 小米账号 | - |
| `MI_PASSWORD` | 小米密码 | - |
| `DEVICE_ID` | 设备ID | - |
| `OPENCLAW_GATEWAY` | Gateway地址 | `ws://127.0.0.1:18789` |
| `WAKE_WORD` | 唤醒词 | `小爱同学` |

### 语音服务配置

支持以下语音服务：

- **百度语音** - 百度智能云语音服务
- **讯飞语音** - 科大讯飞语音服务
- **Azure Speech** - 微软Azure语音服务

## 🔧 高级用法

### 自定义语音服务

```typescript
import { OpenClawXiaoAI, SpeechService } from 'openclaw-xiaoai';

const speech = new SpeechService('baidu', {
  baiduApiKey: 'your-api-key',
  baiduSecretKey: 'your-secret-key'
});

// 语音识别
const text = await speech.recognize(audioBuffer);

// 语音合成
const audio = await speech.synthesize('你好世界');
```

### 与 OpenClaw 对话

```typescript
import { OpenClawGateway } from 'openclaw-xiaoai';

const gateway = new OpenClawGateway();
await gateway.connect();

// 发送消息
const response = await gateway.sendMessage({
  type: 'text',
  content: '今天天气怎么样？'
});

console.log('OpenClaw回复:', response);
```

## 📚 API 文档

### `OpenClawXiaoAI`

主类，管理小爱同学交互。

#### 方法

| 方法 | 说明 |
|------|------|
| `initialize()` | 初始化模块 |
| `speak(text)` | 播放语音 |
| `processVoice(audio)` | 处理语音输入 |
| `stop()` | 停止监听 |

#### 事件

| 事件 | 说明 |
|------|------|
| `ready` | 模块就绪 |
| `message` | 收到消息 |
| `tts` | 语音合成 |
| `stopped` | 停止监听 |

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [OpenClaw](https://github.com/openclaw/openclaw) - 强大的AI助手框架
- 小米IoT - 智能设备生态
