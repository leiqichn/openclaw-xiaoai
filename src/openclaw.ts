/**
 * OpenClaw Gateway 集成模块
 */

import WebSocket from 'ws';

export interface OpenClawMessage {
  type: 'text' | 'voice' | 'command';
  content: string;
  metadata?: any;
}

export class OpenClawGateway {
  private ws: WebSocket | null = null;
  private url: string;
  private token?: string;
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 5;

  constructor(url: string = 'ws://127.0.0.1:18789', token?: string) {
    this.url = url;
    this.token = token;
  }

  /**
   * 连接到OpenClaw Gateway
   */
  async connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      console.log(`🔌 连接OpenClaw Gateway: ${this.url}`);
      
      this.ws = new WebSocket(this.url, {
        headers: this.token ? { 'Authorization': `Bearer ${this.token}` } : {}
      });

      this.ws.on('open', () => {
        console.log('✅ 已连接到OpenClaw Gateway');
        this.reconnectAttempts = 0;
        resolve();
      });

      this.ws.on('message', (data: Buffer) => {
        this.handleMessage(data);
      });

      this.ws.on('error', (error) => {
        console.error('❌ Gateway连接错误:', error.message);
        reject(error);
      });

      this.ws.on('close', () => {
        console.log('🔌 Gateway连接已关闭');
        this.attemptReconnect();
      });
    });
  }

  /**
   * 处理来自Gateway的消息
   */
  private handleMessage(data: Buffer): void {
    try {
      const message = JSON.parse(data.toString());
      console.log('📩 收到消息:', message);
    } catch (e) {
      console.error('消息解析失败:', e);
    }
  }

  /**
   * 发送消息到OpenClaw
   */
  async sendMessage(message: OpenClawMessage): Promise<string> {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      await this.connect();
    }

    return new Promise((resolve, reject) => {
      const requestId = Date.now().toString(36);
      
      const handler = (data: Buffer) => {
        try {
          const response = JSON.parse(data.toString());
          if (response.requestId === requestId) {
            this.ws?.off('message', handler);
            resolve(response.content || response.text || '');
          }
        } catch (e) {
          // 继续等待正确的响应
        }
      };

      this.ws?.on('message', handler);
      
      this.ws?.send(JSON.stringify({
        ...message,
        requestId
      }));

      // 超时处理
      setTimeout(() => {
        this.ws?.off('message', handler);
        reject(new Error('请求超时'));
      }, 30000);
    });
  }

  /**
   * 尝试重连
   */
  private attemptReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('❌ 达到最大重连次数，停止重连');
      return;
    }

    this.reconnectAttempts++;
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);
    
    console.log(`🔄 ${delay/1000}秒后尝试重连 (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
    
    setTimeout(() => {
      this.connect().catch(console.error);
    }, delay);
  }

  /**
   * 断开连接
   */
  disconnect(): void {
    this.ws?.close();
    this.ws = null;
  }
}
