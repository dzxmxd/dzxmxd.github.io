---
title: 一些虚幻引擎常用的工具、脚本
date: '2023-01-18T12:51:02Z'
lastmod: '2025-04-30T08:55:18Z'
url: /unrealengineusefultools/
params:
  wordpress_id: 2293
categories:
- tools
- ue5
tags:
- tools
- ue
---

## 一些虚幻引擎常用的工具、脚本

[GitHub](https://github.com/dzxmxd/UnrealEngineUsefulTools)

### 一、SetUESourceCodeReadOnly

[引擎源码只读工具 GitHub Download](https://github.com/dzxmxd/UnrealEngineUsefulTools/blob/main/SetUESourceCodeReadOnly/dist/SetUESourceCodeReadOnly.exe)

[![](/wp-content/uploads/2025/04/1746002565949.png)](/wp-content/uploads/2025/04/1746002565949.png)

日常开发中，如果使用源码引擎开发，有时可能会误修改源码文件，导致特别多编译，浪费大量时间，可以考虑使用如上工具将引擎代码文件设为只读。

配置基本不用修正，有特殊需求可以配置 “排除目录列表” 与 “文件类型列表” 。

默认会过滤掉 “排除目录列表” 中的文件；默认只会处理 “文件类型列表” 里指定后缀的文件。

### 二、一键构建 VS 环境
