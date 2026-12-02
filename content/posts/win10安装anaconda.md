---
title: Win10安装Anaconda开发环境
date: '2020-09-25T02:33:59Z'
lastmod: '2022-03-25T03:07:45Z'
url: /win10安装anaconda/
params:
  wordpress_id: 1143
categories:
- 专业学习
tags:
- anaconda
- python
---

<p><strong>Anaconda</strong>是一个开源的Python和R语言的发行版本，用于计算科学（数据科学、机器学习、大数据处理和预测分析），Anaconda致力于简化软件包管理系统和部署。Anaconda的包使用软件包管理系统Conda进行管理。超过1200万人使用Anaconda发行版本，并且Anaconda拥有超过1400个适用于Windows、Linux和MacOS的数据科学软件包。（来自wikipedia）</p>

本学期开设了Python程序设计课程，下学期也会有数据挖掘，数据分析的相关课程，Anaconda 附带了一大批常用数据科学包，提供包括 conda、Python 和 150 多个科学包及其依赖项。故而决定直接安装Anaconda。

<hr class="wp-block-separator"/>

<div class="wp-block-columns">
<div class="wp-block-column" style="flex-basis:100%">
<div class="wp-block-group">
<p>Anaconda官网下载地址：<a href="https://www.anaconda.com/distribution/#download-section" rel="noreferrer noopener" target="_blank">Anaconda下载</a>。</p>

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1145" src="/wp-content/uploads/2022/03/001_anaconda.jpg"/></figure>
</div>
</div>
</div>

<p>但官网的下载速度过于缓慢，故而另寻解决方案，选择<a href="https://mirrors.tuna.tsinghua.edu.cn/anaconda/archive/">Anaconda清华镜像</a>进行下载。</p>

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1146" src="/wp-content/uploads/2022/03/002_anaconda.png"/></figure>

速度明显变快。

下载完成。

为避免各种其他因素影响，进行如下操作：

<ul><li>准备目录全部设置为英文，避免空格等字符；</li><li>关闭Windows Defender防火墙；</li><li>右键以管理员身份安装。</li></ul>

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1147" src="/wp-content/uploads/2022/03/003_anaconda.png"/></figure>

修改路径。

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1148" src="/wp-content/uploads/2022/03/004_anaconda.png"/></figure>

因为没有其他Python环境，同时因为后续学习开发除了Jupyter Notebook可能还是会使用VScode而非Pycharm，所以我选择勾选“Add Anaconda to my PATH environment variable.”，("添加Anaconda到我的Path环境变量")。

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1149" src="/wp-content/uploads/2022/03/005_anaconda.png"/></figure>

一路next直到finish。

查看开始菜单栏，已安装。

<figure class="wp-block-image size-full is-resized"><img alt="" class="wp-image-1150" height="284" src="/wp-content/uploads/2022/03/006_anaconda.png" width="293"/></figure>

打开Anaconda  Prompt，或cmd，键入 conda list 回车。

<figure class="wp-block-image size-large"><img alt="" class="wp-image-1151" src="/wp-content/uploads/2022/03/007_anaconda-1024x524.png"/></figure>

查看已安装的包。

打开Jupyter Notebook，新建ipython文件测试：

<figure class="wp-block-image size-large"><img alt="" class="wp-image-1153" src="/wp-content/uploads/2022/03/009_anaconda-1024x287.png"/></figure>

安装成功！
