---
title: GDB学习记录
date: '2020-07-24T04:04:32Z'
lastmod: '2022-03-25T02:31:43Z'
url: /gdb学习记录/
params:
  wordpress_id: 1169
categories:
- 专业学习
---

<figure class="wp-block-image is-resized"><img alt="Gdb archer fish.svg" height="188" src="/media/external/92e02f575c5c3c9a3ea2.png" width="301"/></figure>

<p><a href="https://zh.wikipedia.org/wiki/GNU%E4%BE%A6%E9%94%99%E5%99%A8">GNU调试器</a>（英语：GNU Debugger，缩写：GDB），是GNU软件系统中的标准调试器，此外GDB也是个具有移携性的调试器，经过移携需求的调修与重新编译，如今许多的类UNIX操作系统上都可以使用GDB，而现有GDB所能支持调试的编程语言有C、C++、Pascal以及FORTRAN。</p>

##### 检查环境：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1170" src="/wp-content/uploads/2022/03/image-2.png"/></figure>

##### 先来一个hello world试试水

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1171" src="/wp-content/uploads/2022/03/image-3.png"/></figure>

对C/C++程序的调试，需要在编译前就加上-g选项:

```
g++ -g hello.cpp
```

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1172" src="/wp-content/uploads/2022/03/image-4.png"/></figure>

键入gdb a.out ，进入调试界面：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1173" src="/wp-content/uploads/2022/03/image-5.png"/></figure>

键入list 查看代码段以设置断点，

键入b 4 在第四行设置断点。

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1174" src="/wp-content/uploads/2022/03/image-6.png"/></figure>

键入 r 运行，

键入n 下一步，输出结果：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1175" src="/wp-content/uploads/2022/03/image-7.png"/></figure>

输入finish以结束：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1176" src="/wp-content/uploads/2022/03/image-8.png"/></figure>

##### 观察点调试练习

新建程序 count.cpp

```
#include<iostream>

using namespace std;

void call(){
	cout<<"函数调用了。"<<endl;
}


int main(){
	int i = 0, j = 10;
	for(i , j; i < j; i++, j--) ;
	call();
	return 0;
}
```

键入 b 12 在12行 for 循环处设置断点：

键入r 运行程序，

设置观察点， 键入 watch i, j

键入 c 调试：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1178" src="/wp-content/uploads/2022/03/image-9.png"/></figure>

继续，转而使用step进入call函数：

<figure class="wp-block-image size-full"><img alt="" class="wp-image-1179" src="/wp-content/uploads/2022/03/image-10.png"/></figure>

##### core文件调试 running程序调试

pass

<h5><a href="https://linuxtools-rst.readthedocs.io/zh_CN/latest/tool/gdb.html">gdb常用命令</a></h5>

###### 运行

<ul><li>run：简记为 r ，其作用是运行程序，当遇到断点后，程序会在断点处停止运行，等待用户输入下一步的命令。</li><li>continue （简写c ）：继续执行，到下一个断点处（或运行结束）</li><li>next：（简写 n），单步跟踪程序，当遇到函数调用时，也不进入此函数体；此命令同 step 的主要区别是，step 遇到用户自定义的函数，将步进到函数中去运行，而 next 则直接调用函数，不会进入到函数体内。</li><li>step （简写s）：单步调试如果有函数调用，则进入函数；与命令n不同，n是不进入调用的函数的</li><li>until：当你厌倦了在一个循环体内单步跟踪时，这个命令可以运行程序直到退出循环体。</li><li>until+行号： 运行至某行，不仅仅用来跳出循环</li><li>finish： 运行程序，直到当前函数完成返回，并打印函数返回时的堆栈地址和返回值及参数值等信息。</li><li>call 函数(参数)：调用程序中可见的函数，并传递“参数”，如：call gdb_test(55)</li><li>quit：简记为 q ，退出gdb</li></ul>

###### 设置断点

<ul><li>break n （简写b n）:在第n行处设置断点（可以带上代码路径和代码名称： b OAGUPDATE.cpp:578）</li><li>b fn1 if a＞b：条件断点设置</li><li>break func（break缩写为b）：在函数func()的入口处设置断点，如：break cb_button</li><li>delete 断点号n：删除第n个断点</li><li>disable 断点号n：暂停第n个断点</li><li>enable 断点号n：开启第n个断点</li><li>clear 行号n：清除第n行的断点</li><li>info b （info breakpoints） ：显示当前程序的断点设置情况</li><li>delete breakpoints：清除所有断点：</li></ul>

<h6>查看源代码<a href="https://linuxtools-rst.readthedocs.io/zh_CN/latest/tool/gdb.html#id6"></a></h6>

<ul><li>list ：简记为 l ，其作用就是列出程序的源代码，默认每次显示10行。</li><li>list 行号：将显示当前文件以“行号”为中心的前后10行代码，如：list 12</li><li>list 函数名：将显示“函数名”所在函数的源代码，如：list main</li><li>list ：不带参数，将接着上一次 list 命令的，输出下边的内容。</li></ul>

<h6>打印表达式<a href="https://linuxtools-rst.readthedocs.io/zh_CN/latest/tool/gdb.html#id7"></a></h6>

<ul><li>print 表达式：简记为 p ，其中“表达式”可以是任何当前正在被测试程序的有效表达式，比如当前正在调试C语言的程序，那么“表达式”可以是任何C语言的有效表达式，包括数字，变量甚至是函数调用。</li><li>print a：将显示整数 a 的值</li><li>print ++a：将把 a 中的值加1,并显示出来</li><li>print name：将显示字符串 name 的值</li><li>print gdb_test(22)：将以整数22作为参数调用 gdb_test() 函数</li><li>print gdb_test(a)：将以变量 a 作为参数调用 gdb_test() 函数</li><li>display 表达式：在单步运行时将非常有用，使用display命令设置一个表达式后，它将在每次单步进行指令后，紧接着输出被设置的表达式及值。如： display a</li><li>watch 表达式：设置一个监视点，一旦被监视的“表达式”的值改变，gdb将强行终止正在被调试的程序。如： watch a</li><li>whatis ：查询变量或函数</li><li>info function： 查询函数</li><li>扩展info locals： 显示当前堆栈页的所有变量</li></ul>

<h6>查询运行信息<a href="https://linuxtools-rst.readthedocs.io/zh_CN/latest/tool/gdb.html#id8"></a></h6>

<ul><li>where/bt ：当前运行的堆栈列表；</li><li>bt backtrace 显示当前调用堆栈</li><li>up/down 改变堆栈显示的深度</li><li>set args 参数:指定运行时的参数</li><li>show args：查看设置好的参数</li><li>info program： 来查看程序的是否在运行，进程号，被暂停的原因。</li></ul>

<h6>分割窗口<a href="https://linuxtools-rst.readthedocs.io/zh_CN/latest/tool/gdb.html#id9"></a></h6>

<ul><li>layout：用于分割窗口，可以一边查看代码，一边测试：</li><li>layout src：显示源代码窗口</li><li>layout asm：显示反汇编窗口</li><li>layout regs：显示源代码/反汇编和CPU寄存器窗口</li><li>layout split：显示源代码和反汇编窗口</li><li>Ctrl + L：刷新窗口</li></ul>
