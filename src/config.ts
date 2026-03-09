/**
 * 小爱同学配置
 */

export interface XIAOAI_CONFIG {
  // 小米IoT配置
  MI_ACCOUNT: string;
  MI_PASSWORD: string;
  DEVICE_ID: string;
  
  // 语音服务配置
  SPEECH_SERVICE: 'baidu' | 'xunfei' | 'azure' | 'xiaomi';
  BAIDU_APP_ID?: string;
  BAIDU_API_KEY?: string;
  BAIDU_SECRET_KEY?: string;
  
  // OpenClaw配置
  OPENCLAW_GATEWAY: string;
  OPENCLAW_TOKEN?: string;
  
  // 唤醒词配置
  WAKE_WORD: string;
  WAKE_SENSITIVITY: number;
}

export const defaultConfig: Partial<XIAOAI_CONFIG> = {
  SPEECH_SERVICE: 'baidu',
  OPENCLAW_GATEWAY: 'ws://127.0.0.1:18789',
  WAKE_WORD: '小爱同学',
  WAKE_SENSITIVITY: 0.5
};
