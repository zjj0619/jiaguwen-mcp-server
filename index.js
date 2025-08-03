#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} from '@modelcontextprotocol/sdk/types.js';
import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';

class JiaguwenMCPServer {
  constructor() {
    this.server = new Server(
      {
        name: 'jiaguwen-mcp-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupToolHandlers();
    this.setupErrorHandling();
  }

  setupErrorHandling() {
    this.server.onerror = (error) => {
      console.error('[MCP Error]', error);
    };

    process.on('SIGINT', async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  setupToolHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'analyze_oracle_bone',
            description: '分析甲骨文图片，识别其中的文字和含义',
            inputSchema: {
              type: 'object',
              properties: {
                image_path: {
                  type: 'string',
                  description: '甲骨文图片的路径或URL'
                },
                analysis_type: {
                  type: 'string',
                  enum: ['character_recognition', 'historical_context', 'full_analysis'],
                  description: '分析类型：文字识别、历史背景或完整分析'
                }
              },
              required: ['image_path']
            }
          },
          {
            name: 'search_oracle_database',
            description: '在甲骨文数据库中搜索特定的文字或内容',
            inputSchema: {
              type: 'object',
              properties: {
                query: {
                  type: 'string',
                  description: '搜索关键词'
                },
                search_type: {
                  type: 'string',
                  enum: ['character', 'meaning', 'dynasty', 'location'],
                  description: '搜索类型'
                },
                limit: {
                  type: 'number',
                  description: '返回结果数量限制',
                  default: 10
                }
              },
              required: ['query']
            }
          },
          {
            name: 'translate_oracle_text',
            description: '翻译甲骨文文本为现代中文',
            inputSchema: {
              type: 'object',
              properties: {
                oracle_text: {
                  type: 'string',
                  description: '甲骨文文本'
                },
                include_pronunciation: {
                  type: 'boolean',
                  description: '是否包含读音',
                  default: false
                }
              },
              required: ['oracle_text']
            }
          },
          {
            name: 'get_historical_context',
            description: '获取甲骨文的历史背景和文化信息',
            inputSchema: {
              type: 'object',
              properties: {
                period: {
                  type: 'string',
                  enum: ['商朝', '西周', '春秋', '战国'],
                  description: '历史时期'
                },
                topic: {
                  type: 'string',
                  description: '主题关键词'
                }
              },
              required: ['period']
            }
          },
          {
            name: 'generate_oracle_art',
            description: '生成甲骨文风格的艺术作品描述',
            inputSchema: {
              type: 'object',
              properties: {
                theme: {
                  type: 'string',
                  description: '艺术主题'
                },
                style: {
                  type: 'string',
                  enum: ['traditional', 'modern', 'abstract'],
                  description: '艺术风格'
                }
              },
              required: ['theme']
            }
          }
        ]
      };
    });

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'analyze_oracle_bone':
            return await this.analyzeOracleBone(args);
          case 'search_oracle_database':
            return await this.searchOracleDatabase(args);
          case 'translate_oracle_text':
            return await this.translateOracleText(args);
          case 'get_historical_context':
            return await this.getHistoricalContext(args);
          case 'generate_oracle_art':
            return await this.generateOracleArt(args);
          default:
            throw new McpError(
              ErrorCode.MethodNotFound,
              `未知的工具: ${name}`
            );
        }
      } catch (error) {
        throw new McpError(
          ErrorCode.InternalError,
          `工具执行失败: ${error.message}`
        );
      }
    });
  }

  async analyzeOracleBone(args) {
    const { image_path, analysis_type = 'full_analysis' } = args;
    
    // 模拟甲骨文分析功能
    const analysisResults = {
      character_recognition: {
        characters: ['王', '卜', '吉', '凶'],
        confidence: 0.85,
        description: '识别出4个甲骨文字符'
      },
      historical_context: {
        period: '商朝晚期',
        usage: '占卜用途',
        cultural_significance: '反映了商代的占卜文化和王权制度'
      },
      full_analysis: {
        characters: ['王', '卜', '吉', '凶'],
        translation: '王进行占卜，结果为吉凶参半',
        historical_period: '商朝晚期（约公元前1250-1046年）',
        cultural_context: '这是一片典型的商代占卜甲骨，反映了当时的政治和宗教活动',
        archaeological_value: '具有重要的考古学价值，有助于了解商代社会结构'
      }
    };

    return {
      content: [
        {
          type: 'text',
          text: `甲骨文分析结果：\n\n${JSON.stringify(analysisResults[analysis_type], null, 2)}`
        }
      ]
    };
  }

  async searchOracleDatabase(args) {
    const { query, search_type = 'character', limit = 10 } = args;
    
    // 模拟数据库搜索
    const mockResults = [
      {
        id: 1,
        character: '王',
        meaning: '君主、国王',
        period: '商朝',
        location: '安阳殷墟',
        description: '表示最高统治者的甲骨文字符'
      },
      {
        id: 2,
        character: '卜',
        meaning: '占卜、预测',
        period: '商朝',
        location: '安阳殷墟',
        description: '用于占卜活动的重要字符'
      }
    ];

    const filteredResults = mockResults.filter(item => 
      item.character.includes(query) || 
      item.meaning.includes(query) ||
      item.period.includes(query)
    ).slice(0, limit);

    return {
      content: [
        {
          type: 'text',
          text: `搜索结果（${filteredResults.length}条）：\n\n${JSON.stringify(filteredResults, null, 2)}`
        }
      ]
    };
  }

  async translateOracleText(args) {
    const { oracle_text, include_pronunciation = false } = args;
    
    // 模拟翻译功能
    const translation = {
      original: oracle_text,
      modern_chinese: '王进行占卜，询问天意',
      explanation: '这段甲骨文记录了商王进行占卜活动的过程',
      pronunciation: include_pronunciation ? 'wáng jìn xíng zhàn bǔ' : null
    };

    return {
      content: [
        {
          type: 'text',
          text: `翻译结果：\n\n${JSON.stringify(translation, null, 2)}`
        }
      ]
    };
  }

  async getHistoricalContext(args) {
    const { period, topic } = args;
    
    const contextData = {
      period: period,
      timeline: '约公元前1600-1046年',
      characteristics: [
        '青铜器文明高度发达',
        '甲骨文是最早的成熟汉字系统',
        '占卜文化盛行',
        '王权制度完善'
      ],
      important_sites: ['安阳殷墟', '郑州商城', '偃师商城'],
      cultural_significance: '商朝是中国历史上第一个有文字记录的朝代，甲骨文的发现证实了商朝的存在'
    };

    return {
      content: [
        {
          type: 'text',
          text: `${period}历史背景：\n\n${JSON.stringify(contextData, null, 2)}`
        }
      ]
    };
  }

  async generateOracleArt(args) {
    const { theme, style = 'traditional' } = args;
    
    const artDescription = {
      theme: theme,
      style: style,
      description: `以"${theme}"为主题的${style}风格甲骨文艺术作品`,
      elements: [
        '古朴的甲骨文字符',
        '青铜器纹饰元素',
        '商代文化符号',
        '现代艺术表现手法'
      ],
      color_palette: ['古铜色', '墨黑色', '朱砂红', '象牙白'],
      composition: '采用传统的对称构图，融入现代设计理念'
    };

    return {
      content: [
        {
          type: 'text',
          text: `艺术作品设计方案：\n\n${JSON.stringify(artDescription, null, 2)}`
        }
      ]
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('甲骨文MCP服务器已启动');
  }
}

const server = new JiaguwenMCPServer();
server.run().catch(console.error);