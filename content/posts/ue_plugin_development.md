---
title: UE 插件开发流程
date: '2022-07-29T12:45:00Z'
lastmod: '2023-03-08T11:48:06Z'
url: /ue_plugin_development/
params:
  wordpress_id: 1691
aliases:
- /ue-plugin-development/
categories:
- editor
- ue5
---

<h5>1. 新建<strong>一</strong>个空工程：</h5>

<figure class="wp-block-image size-large"><img alt="" class="wp-image-1693" src="/wp-content/uploads/2022/10/image-1-1024x662.png"/></figure>

进入时因为选择了 C++ 工程，所以会自动打开 Visual Studio，笔者这里使用 Rider，二者开发流程一致，读者可以不必在意。

##### \2. 目录结构

C++ 工程打开后，目录结构如下

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1694" src="/wp-content/uploads/2022/10/image-2.png"/></figure>

Engine 为引擎所在目录，Games为游戏项目目录。

IDE 中并未显示出所有的文件，右键选择在文件管理器中打开，可以看到全部的文件：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1695" src="/wp-content/uploads/2022/10/image-3.png"/></figure>

<div class="wp-block-group"></div>

<p><strong><img alt="" src="/wp-content/uploads/2022/10/image-9.png"/></strong><img alt="" src="/wp-content/uploads/2022/10/image-8.png"/></p>

有些子目录在引擎和工程的目录中都存在：

<ul><li>Binaries - 包含了编译过程中产生的所有可执行文件或其他文件。</li><li>Build -包含了编译引擎或游戏所需的文件，包括创建针对特定平台的版本所需的文件。</li><li>Config -包含了用于设置控制引擎行为的值的配置文件。 在游戏项目的Confige目录文件中设置的值将覆盖在Engine\Config目录设置的值。</li><li>Content - 存放引擎或游戏的内容，包括资源包及地图。</li><li>DerivedDataCache - 包含了为引用的内容而生成的衍生数据文件。 如果引用内容没有可用的缓存文件，则会极大增加载入时间。</li><li>Intermediate - 包含了在编译引擎或游戏时生成的临时文件。 在游戏目录中， Shaders 存储在 Intermediate 目录下。</li><li>Saved - 包含了自动保存内容，配置 (*.ini)文件以及日志文件。 另外， Engine &gt; Saved 目录包含了崩溃日志，硬件信息以及Unreal Swarm的选项及数据。</li><li>Source - 存放了引擎或游戏的所有源文件，包括引擎源码、工具、游戏性类等。<ul><li>Engine - Engine目录中源码文件分为以下几类：</li><li>Developer -编辑器和引擎都使用的文件。<ul><li>Editor -仅编辑器使用的文件。</li><li>Programs -引擎或编辑器使用的外部工具。</li><li>Runtime - 仅引擎使用的文件。</li></ul></li><li>Game -游戏项目中的源码文件按模块分类；一个模块一个目录。 每个模块包含以下信息:<ol><li>Classes -包含了所有游戏性类的头文件 (.h) 文件。</li><li>Private -包含所有 .cpp 文件，包括游戏性类的实现文件及模块的实现文件。</li><li>Public - 包含了模块的头文件。</li><li>某些子目录是引擎目录专有的。</li></ol></li></ul></li></ul>

某些子目录是引擎目录专有的：

<ul><li>Documentation -包含了引擎文档，既包含了源码件也包含了已发布的文件。<ul><li>HTML - 已发布的HTML文件。</li><li>Source -markdown源码文件。</li></ul></li><li>Extras -额外的辅助功能和工具文件。</li><li>Plugins - 包含了引擎中用到的插件。</li><li>Programs -包含了UE4根目录中存储的项目配置文件和日志文件以及其它诸如UnrealFrontend和UnrealHeaderTool的虚幻程序。</li><li>Shaders - 存放了引擎的着色器源码文件 (.usf)。<br/></li></ul>

##### \3. 新建插件

UE 打开后的界面如图，我们选择 Edit -\> Plugins

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1705" src="/wp-content/uploads/2022/10/image-10.png"/></figure>

在弹出的窗口中选择 add

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1707" src="/wp-content/uploads/2022/10/image-11.png"/></figure>

此时出现如下界面，这里有一些可供选择的条目，其为 UE 预设好的几种模板

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1709" src="/wp-content/uploads/2022/10/image-13.png"/></figure>

常用的主要有四种：

<ol id="block-9bc56b2b-83bf-4da9-bfb5-5fde9eddfdfa"><li>Blank<br/>空白模板，最简洁的结构，只有模块类和加载卸载函数，一张白纸最好作画了。</li><li>Blueprint Library<br/>蓝图功能库模板，都是静态函数，提供给蓝图直接调用的，如果只是单一的功能集的话，用此模板最快捷</li><li>Editor Toolbar Button<br/>编辑器工具栏按钮模板，此模板在模块加载时会在UE4编辑器工具栏中注册一个按钮，点击此按钮将触发插件模块中的PluginButtonClicked函数。</li><li>Editor Standalone Window<br/>编辑器独立窗口模板，顾名思义，它将创建出一个窗口，可以在此窗口中自定义界面，像引擎编辑器的各个界面一样的效果。</li></ol>

本文将选择创建一个编辑器独立窗口插件，填写相关属性，点击 Create Plugin 即可。

插件创建完成：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1713" src="/wp-content/uploads/2022/10/image-15.png"/></figure>

UE5 中的插件默认不会创建菜单栏按钮，我们可以在 Window 中找到插件的入口，点击 MyFirstPlugin 即可打开我们的插件

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1714" src="/wp-content/uploads/2022/10/image-16.png"/></figure>

默认状态的插件如图：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1715" src="/wp-content/uploads/2022/10/image-17.png"/></figure>

此时让我们回到 Visual Studio 中来，可以发现，工程目录发生了改变，新增了 Plugin 文件夹。

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1711" src="/wp-content/uploads/2022/10/image-14.png"/></figure>

展开后如图：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1716" src="/wp-content/uploads/2022/10/image-18.png"/></figure>

<ul><li>Resources：一般为图片图标的存放位置（UE 中有大量的图标，笔者感觉小 icon 足够用）</li><li>Source：代码存放位置</li><li>.uplugin文件：插件项目配置文件，JSON格式</li><li>.Build.cs文件：每个 .build.cs 文件声明派生自 ModuleRules 基类的类，并设置属性控制器从构造函数进行编译的方式。由虚幻编译工具编译，并被构造来确定整体编译环境。使用C#语法</li></ul>

##### \4. 配置文件说明

<ol><li>uplugin 文件</li></ol>

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1717" src="/wp-content/uploads/2022/10/image-19.png"/></figure>

<ul><li>Category：类目名即在插件浏览器中所属的类目。</li><li>Installed：默认启用或禁用状态，在插件浏览器中可以控制加载卸载插件模块。</li><li>Modules：描述模块名、运行类型、加载时机、支持平台等信息。</li><li>Type：Runtime，RuntimeNoCommandlet，Developer，Editor，EditorNoCommandlet，Program。</li><li>LoadingPhase：Default，PreDefault，PostConfigInit，PostConfigInit。</li><li>WhitelistPlatforms：支持的平台</li><li>BlacklistPlatforms：不支持的平台</li></ul>

```
// Copyright Epic Games, Inc. All Rights Reserved.

using UnrealBuildTool;

public class MyFirstPlugin : ModuleRules
{
    public MyFirstPlugin(ReadOnlyTargetRules Target) : base(Target)
    {
        PCHUsage = ModuleRules.PCHUsageMode.UseExplicitOrSharedPCHs;

        PublicIncludePaths.AddRange(
            new string[] {
                // ... add public include paths required here ...
            }
            );

        PrivateIncludePaths.AddRange(
            new string[] {
                // ... add other private include paths required here ...
            }
            );

        PublicDependencyModuleNames.AddRange(
            new string[]
            {
                "Core",
                // ... add other public dependencies that you statically link with here ...
            }
            );

        PrivateDependencyModuleNames.AddRange(
            new string[]
            {
                "Projects",
                "InputCore",
                "EditorFramework",
                "UnrealEd",
                "ToolMenus",
                "CoreUObject",
                "Engine",
                "Slate",
                "SlateCore",
                // ... add private dependencies that you statically link with here ...  
            }
            );

        DynamicallyLoadedModuleNames.AddRange(
            new string[]
            {
                // ... add any modules that your module loads dynamically here ...
            }
            );
    }
}
```

<ol><li>public class PanoCam : ModuleRules 中的PanoCame为模块名，代码引用中认准这个名字</li><li>PCHUsage = ModuleRules.PCHUsageMode.UseExplicitOrSharedPCHs<br/>预编译标头使用显示或共享标头。</li><li>PublicIncludePathModuleNames (List)<br/>带有标头文件的模块名称列表（无需路径），需要由模块的公共标头访问，但不需要再“导入”或链接。</li><li>PublicDependencyModuleNames (List)<br/>公共依赖性模块名称列表（不需要路径）（自动包含私有/公共）。这些是公共源文件所需的模块。</li><li>PrivateIncludePathModuleNames (List)<br/>带有标头文件的模块名称列表（无需路径），需要由模块的私有代码文件访问，但不需要再“导入”或链接。</li><li>PrivateDependencyModuleNames (List)<br/>私有依赖性模块名称列表。这些是私有代码所依赖的模块，但公共include文件中没有任何依赖。</li><li>DynamicallyLoadedModuleNames (List)<br/>此模块在运行时可能需要的附加模块。</li><li>PublicSystemIncludePaths (List)<br/>系统/库include路径列表，通常用于外部（第三方）模块。在解析标头依赖项时未检查的公共稳定标头文件目录。</li><li>PublicIncludePaths (List)<br/>（当前不需要此设置，因为可以从“Public”文件夹中搜索所有文件）公开给其他模块的include文件的所有路径列表。</li><li>PrivateIncludePaths (List)<br/>此模块内部include文件的所有路径的列表，未公开给其他模块（至少有一个包含在“私有”路径中，如果要避免相对路径，可以添加更多）</li><li>PublicLibraryPaths (List)<br/>系统/库路径列表（.lib文件的目录），通常用于外部（第三方）模块。</li><li>PublicAdditionalLibraries (List)<br/>其他库的列表（包括扩展名的.lib文件的名称），通常用于外部（第三方）模块。</li></ol>

##### \5. 插件框架

在我们选择创建了编辑器独立窗口插件后，工程中自动生成了相关的框架代码

插件可含有任意数量的模块源目录。多数插件仅有一个模块（但可创建多个模块，例如插件包含纯编辑器功能时），及游戏期间要运行的其他代码。

插件源文件的大部分布局与引擎中其他C++模块相同。

<p>在模块的 <code>Source</code> 目录（或其子目录）内，插件可在标头文件中声明新反映的类型（<code>UCLASS</code>、<code>USTRUCT</code> 等）。引擎的构建系统将检测此类文件，并按需要生成代码支持新类型。需遵守C++模块中使用 <code>Uobjects</code> 时的一般规则，例如在模块的源文件中包含生成的标头文件和模块 <code>generated.inl</code> 文件。</p>

UE4支持共生模块和插件。通过在自身.uproject文件中启用插件，项目模块可依赖插件。类似地，通过在自身.uplugin文件中启用其他插件，插件可表明依赖性。但其中有一项重要限制：插件和模块将拆分为若干层级，仅能依赖同一级或更高级的其他插件或模块。例如，项目模块可依赖引擎模块，但引擎模块无法依赖项目模块。这是因为引擎（及其所有插件和模块）的级别高于项目，须能在无项目的情况下编译。以下图表展示了项目和模块间的依赖性层级：

<figure class="wp-block-image"><img alt="PluginAndModuleDependency.png" src="/media/external/10a5be4056fc17eb9eb5.jpg"/><figcaption><em>箭头表明可能的依赖性。各插件或模块类型可依赖同级别或更高级别的其他插件或模块类型。</em></figcaption></figure>

MyFirstPlugin.h 内容如下

```
// Copyright Epic Games, Inc. All Rights Reserved.

#pragma once

#include "CoreMinimal.h"
#include "Modules/ModuleManager.h"

class FToolBarBuilder;
class FMenuBuilder;

class FMyFirstPluginModule : public IModuleInterface
{
public:

    /** IModuleInterface implementation */
    virtual void StartupModule() override;
    virtual void ShutdownModule() override;

    /** This function will be bound to Command (by default it will bring up plugin window) */
    void PluginButtonClicked();

private:

    void RegisterMenus();

    TSharedRef<class SDockTab> OnSpawnPluginTab(const class FSpawnTabArgs& SpawnTabArgs);

private:
    TSharedPtr<class FUICommandList> PluginCommands;
};
```

<p>每个独立模块都有一个这样的类且继承于 IModuleInterface，重写了插件加载卸载的方法。<br/>.uplugin 文件中 Modules 下的 LoadingPhase 字段说明了模块加载的时机，当满足这个时机时此模块StartupModule 函数将被调用。<br/>此插件的功能入口就是从这里开始。<br/>当程序关闭或主动调用 ShutdownModule 函数时，模块将被卸载。</p>

##### \6. Slate

<p><strong>Slate</strong> 是完全自定义、与平台无关的用户界面框架，旨在让工具和应用程序（比如虚幻编辑器）的用户界面或游戏中用户界面的构建过程变得有趣、高效。它将声明性语法与轻松设计、布局和风格组件的功能相结合，允许在UI上轻松实现创建和迭代。</p>

Slate UI解决方案使得为工具和应用程序组合图形用户界面和快速迭代这些界面变得极其简单。

<p><a href="https://docs.unrealengine.com/4.26/zh-CN/ProgrammingAndScripting/Slate/Overview/">Slate概述 | 虚幻引擎文档 (unrealengine.com)</a></p>

<p></p>

<p></p>

笔者此处不再添加 UI 控件相关用法，新开文章后链接于此。

<p><a href="/ue_slate_basics/">Slate 基础控件</a></p>

<p></p>

<p></p>

参考链接：

<p><a href="https://blog.csdn.net/l2543767402/article/details/89792336">(117条消息) UE4插件开发_顺杭的博客-CSDN博客_ue4 插件开发</a></p>

<p><a href="https://blog.csdn.net/a359877454/article/details/53382539">(117条消息) UE4项目工程的目录结构_游戏鸟的博客-CSDN博客</a></p>

<p><a href="https://blog.csdn.net/iaibeyond/article/details/122211692">(117条消息) UE4中的Slate&amp;UMG类图_桃溪小小生的博客-CSDN博客_ue4 umg和slate</a></p>

<p></p>

比较大佬的文章：

<p><a href="https://www.jianshu.com/p/ec0ae889f417">Unreal插件开发入门 - 简书 (jianshu.com)</a></p>

<p></p>
