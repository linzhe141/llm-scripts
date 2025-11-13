# llm-scripts

个人 LLM 工具脚本集合，用于通过大语言模型完成各类自动化任务。

## 项目简介

这是一个基于 TypeScript 的 LLM 工具集，通过调用兼容 OpenAI 格式的 API 来完成各种自动化需求。目前主要用于生成英语学习材料。

## 功能列表

### 1. F1 模拟访谈生成器 (generate-mock-f1-news)

自动生成 F1 赛车主题的英语对话内容，用于英语口语学习。

**特点:**
- 基于真实 F1 车手性格特征生成对话
- 涵盖多种赛后场景(胜利、失利、碰撞、雨战等)
- 批量处理词汇表，每批 10 个单词
- 自动生成中英文对照注释
- 输出保存为 Markdown 格式

**使用方法:**
```bash
npm run generate-mock-f1-news
```

**输出示例:**
```markdown
<note>
🎙️: You looked pretty calm out there today.
🏎️ Lando Norris: Yeah, I tried to stay focused. Sometimes you just have to trust yourself, even when things get messy.

calm — 冷静；trust yourself — 相信自己
</note>
```

## 环境配置

### 1. 安装依赖

```bash
npm install
# 或
pnpm install
```

### 2. 配置环境变量

创建 `.env` 文件并填写以下内容：

```env
APIKEY=your-api-key
BASEURL=https://your-llm-api-endpoint
MODELID=your-model-id
```

支持任何兼容 OpenAI 格式的 API 服务。
