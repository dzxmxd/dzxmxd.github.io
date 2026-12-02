---
title: 哔哩哔哩排行榜数据分析与可视化
date: '2021-05-17T02:52:00Z'
lastmod: '2022-03-28T03:23:32Z'
url: /bilibili_master/
params:
  wordpress_id: 1243
categories:
- 专业学习
---

<p>项目部署在：<a href="santa.wang:8001">santa.wang:8001</a>，github地址：<a href="https://github.com/dzxmxd/bilibili_master">https://github.com/dzxmxd/bilibili_master</a></p>

<p><strong>一、可视化目标与任务</strong></p>

<p>    目前视频行业可以分为爱优腾为代表的长视频赛道，快手抖音为代表的短视频赛道，以及B站，B站的视频内容十分的丰富，因为独特的社区属性和基于UP主们的原创内容，打造了一个通过内容交流给用户带来愉悦感的社区型平台。</p>

<p>    长视频类型的平台就是指通过大量优质自制剧、综艺和电影版权来获取会员，对标的是Netflix。比如一部有可能要火的电视剧或者资源，各大视频平台会疯狂砸重金买版权。因为大家都明白，买下这块版权，就会吸引到想要关注这块内容的海量用户（中国在线视频用户以每年28%的增速在增长），也就会有很多的人去充值会员，甚至于超前点播等。但中国目前三大视频平台后面站的正是BAT IT三巨头，谁都不缺钱。那这就意味着谁都想吃下这块蛋糕，所以都将内容版权炒上了天价，以至于目前这个赛道上，各家都是集体亏损的状态，而到了真正垄断的那天，很难预测会是什么样的局面。</p>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1244" height="344" src="/wp-content/uploads/2022/03/image-18.png" width="443"/><figcaption>图 1 某长视频平台VIP界面</figcaption></figure></div>

<p>    短视频行业风头正茂，近年来，随着互联网事业的蓬勃发展，手机终端的智能化越来越高，在这样的背景下，视频产品也发生了翻天覆地的变化。从电影到微电影，从微电影到短视频，作品的体量越来越小，表达内容越来越集中，快餐文化的盛行，我不想谈什么，也谈不了什么，尼尔·波兹曼在《娱乐至死》中提到：现实社会的一切公众话语日渐以娱乐的方式出现，并成为一种文化精神。人们的政治、宗教、新闻、体育、教育和商业都心甘情愿的成为娱乐的附庸，其结果是人们成了一个娱乐至死的物种。以前或许是劝人读书，以后或许是劝人看看一部电影本身，看看一部电视剧，而不是沉浸在几分钟的电影解说，沉沦在快餐文化这一精神鸦片之中。</p>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1246" height="402" src="/wp-content/uploads/2022/03/image-19.png" width="220"/><figcaption>图 2 某短视频平台截图</figcaption></figure></div>

<p>     图2是我在写下此篇文字报告时在安卓模拟器中下载的某软件，刚刚打开，往下稍微翻了，就有了些许的疑惑？妈妈耶，应该不至于新的模拟器中也有我自己泄露的个人信息吧？当然短视频平台也有很多优秀的地方，也有很多优质的博主，不过我的自控力还是挺差的，所以还是敬而远之了。</p>

<p>    在B站，最受欢迎的从来不是大热的动画和影视剧等长视频内容，点击量表现好的，大多是UP主们原创的视频，分散在各个领域，如音乐区、游戏区、鬼畜区等，这些原创视频帮助B站默默收割着播放量。</p>

<p>      而B站在二次元领域的多年耕耘，自带的二次元圈层属性，也不同于以抖音、快手等为代表的短视频平台所引领的“新视频文化”。</p>

<p>     B站的特色是悬浮于视频上方的实时评论功能，爱好者称其为“弹幕”，这种独特的视频体验让基于互联网的弹幕能够超越时空限制，构建出一种奇妙的共时性的关系，形成一种虚拟的部落式观影氛围，让B站成为极具互动分享和二次创造的文化社区。B站目前也是众多网络热门词汇的发源地之一。</p>

<p>    所以我们本次想要完成哔哩哔哩排行榜的数据分析与可视化，第一是分析能够“火”起来的视频都有什么样的特征，以便up主们能够创作出更优质的内容，第二是想看一下在这个快餐文化盛行的时代里，哔哩哔哩作为独特与其上两种形态的内容，有什么其特色，为何能够拿下一片视频领域的江山。</p>

<p><strong>二、可视化方案规划</strong></p>

<div class="wp-block-image"><figure class="aligncenter size-full"><img alt="" class="wp-image-1247" src="/wp-content/uploads/2022/03/image-20.png"/></figure></div>

<div class="wp-block-image"><figure class="aligncenter size-full"><img alt="" class="wp-image-1248" src="/wp-content/uploads/2022/03/image-21.png"/></figure></div>

<p>    为了便于后续的数据的使用，我们从老师规定的三种可视化方案中选择了pycharts方案，因而后端也就选择了Flask，一个使用Python编写的轻量级 Web应用框架。</p>

<p>    对于数据的抓取，则选取了requests来进行抓取。</p>

<p>    对于前端，我们采用了flexible使用rem自适应布局，使用jQuery Ajax对图表进行实时的更新。</p>

<p>    对于数据处理，主要使用到了python的一些内置库，除此之外，对于综合评分分析中，使用到了灰色关联度分析与主成分分析，用到了sklearn库，详细的内容在可视化部分进行详解。</p>

<p><strong>三、数据处理方案</strong></p>

本次数据来源于哔哩哔哩排行榜，服务器后台中每5min对排行榜数据爬取，通过jQuery Ajax+flask实时更新到网页上。

<p>    以下是数据爬取过程：</p>

<p>    本次爬虫教程使用requests第三方库，一个强大的基于urllib3的第三方库。</p>

<p>    首先分析哔哩哔哩排行榜的源码：</p>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1250" height="318" src="/wp-content/uploads/2022/03/image-22.png" width="612"/></figure></div>

<p>    不难发现榜单都在 &lt; li &gt;标签中，所以可以先找出该全部标签，然后再详细分析里面的信息。</p>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1251" height="323" src="/wp-content/uploads/2022/03/image-23.png" width="622"/></figure></div>

<p>    可以看出，大厂的网站写的还是很棒的，很有体系，可以说bilibili甚至很适合新手来练手爬虫。</p>

<p>    因为比较条理且为静态网页，直接使用requests，遍历li并对其进行find操作，找到对应标签内的内容，存储即可完成热榜爬取。</p>

<p>    此时部分数据需进行一定的处理，但均较为简单，转换格式以及去除空格、‘\n’等。</p>

<p>    但哔哩哔哩排行榜的内容只包括排名,视频名称、播放量、弹幕数、综合得分、作者、链接，并没有更加重要的投币、点赞、转发和收藏等关键信息。所以还需要对每一个页面内部进行爬取。 后续代码中的info_Page(bv)对此进行了实现，bv代表的是哔哩哔哩每个视频对应的唯一的bv号，使用此bv添加网站后缀即可完成info页面的访问，在info页面中，依旧十分易于爬取。</p>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1252" height="338" src="/wp-content/uploads/2022/03/image-24.png" width="595"/></figure></div>

<p>    但此时爬取速度过快时会触发其反爬策略，且较难处理，故后续采用其提供接口获取内部详细数据。使用<a href="http://api.bilibili.com/x/web-interface/view?bvid=">http://api.bilibili.com/x/web-interface/view?bvid=</a> + bv号形式获取数据，后续只需进行格式处理即可完成。</p>

<div class="wp-block-image"><figure class="aligncenter size-large"><img alt="" class="wp-image-1254" src="/wp-content/uploads/2022/03/image-25-1024x186.png"/></figure></div>

<p>    最后数据保存入bilibili.txt文件中，爬虫代码见<a href="https://github.com/dzxmxd/bilibili_master/blob/master/bilibiliTop.py">bilibiliTop.py</a>，数据的运用及处理在各可视化案例中详细介绍。</p>

<p><strong>四、可视化呈现方案</strong></p>

<ul type="1"><li><strong>综合得分计算指标</strong></li></ul>

<p>    哔哩哔哩综合得分，是视频是否能排上排行榜的依据，若能知道其规则，对于视频内容的倾向，up主是否需要请求“一键三连”，观众们需不需要吝啬手中的币，是有很大的价值的，所以在此首先进行综合得分计算指标的分析及其可视化，此处采取灰色关联度分析（Grey Relation Analysis，GRA）来进行数据的处理，</p>

<p>    GRA是一种多因素统计分析的方法。简单来讲，就是在一个灰色系统中，我们想要了解其中某个我们所关注的某个项目受其他的因素影响的相对强弱，本项目中，就是说：我们假设B站综合得分可能是与播放、评论、收藏、投币、分享、点赞几个因素相关的，那么我们想知道综合得分与这几个因素中的哪个相对来说更有关系，而哪个因素相对关系弱一点，把这些因素排个序，得到一个分析结果，我们就可以知道哔哩哔哩综合得分，与因素中的哪些更相关，因而也就可以看出观众的一键三连的作用以及up主们更应该求的是赞、币亦或是其他。</p>

<p>    首先是要确定子母序列，母是结果，子是影响因子，那么，毫无疑问，综合得分就是母，其他均为影响因子。将其分别存入mom_以及son_中，代码如下：</p>

```
with open('./bilibili.txt', 'r+',encoding='utf-8') as f:
    lst=[]
    for line in f.readlines():
        lst.append(line.split(','))

mom_ = [int(i[4]) for i in lst[0:50:]]

view = []
reply = []
favorite = []
coin = []
share = []
like = []
time = []
for i in lst[0:50]:
    view.append(float(i[2].strip("万"))*10000)
    reply.append(int(i[8]))
    favorite.append(int(i[9]))
    coin.append(int(i[10]))
    share.append(int(i[11]))
    like.append(int(i[12]))
    #time.append(random.randint(1,50))
    #print(random.randint(1,50))
son_ = [view,reply,favorite,coin,share,like]
```

<p>     然后然后要对数据进行预处理，因为我们的这些要素是不同质的东西的指标，因此可能会有的数字很大有的数字很小，但是这并不是由于它们内禀的性质决定的，而只是由于量纲不同导致的，因此我们需要对它们进行无量纲化。这个操作一般在数据处理领域叫做归一化（normalization），也就是减少数据的绝对数值的差异，将它们统一到近似的范围内，然后重点关注其变化和趋势。按公式归一化即可。</p>

<div class="wp-block-image"><figure class="aligncenter size-full"><img alt="" class="wp-image-1260" src="/wp-content/uploads/2022/03/image-26.png"/></figure></div>

```
mom_ = np.array(mom_)
son_ = np.array(son_)

son_ = son_.T / son_.mean(axis=1)
mom_ = mom_/mom_.mean()

for i in range(son_.shape[1]):
    son_[:,i] = abs(son_[:,i]-mom_.T)

Mmin = son_.min()
Mmax = son_.max()

cors = (Mmin + 0.5*Mmax)/(son_+0.5*Mmax)

Mmean = cors.mean(axis = 0)
```

<p>         最终结果：B站综合得分与播放、评论、收藏、投币、分享、点赞几个因素都具有很强的相关性。</p>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1261" height="388" src="/wp-content/uploads/2022/03/image-27.png" width="588"/></figure></div>

<p>    为了体现这一结果，我选择了关系图来进行可视化：</p>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1262" height="361" src="/wp-content/uploads/2022/03/image-28.png" width="471"/></figure></div>

<p>    由于灰色关联度分析的权重均较为接近，但哔哩哔哩综合得分的公式也并没有公布，所以无从证实其真实性，下图为网传数据进行的关系图可视化，均仅供参考：</p>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1263" height="369" src="/wp-content/uploads/2022/03/image-29.png" width="442"/></figure></div>

<ul type="1"><li><strong>综合得分漏斗图</strong></li></ul>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1265" height="312" src="/wp-content/uploads/2022/03/image-30.png" width="391"/></figure></div>

<p>    通过综合得分漏斗图可以看出，除了前三名视频以外，其他的视频差距都不是很大，其它的视频的宽度差距不大，4-20名的差距基本很小，这也说明了其名次十分焦灼，变化也比较快。</p>

<p>    推测前三名视频是由于挂在了榜上，所以导致其经常被推送已经看排行榜的人观看，即便此视频的标题等对其可能并没有很大的吸引力。</p>

<p>    而后续的视频，可能游客就只会对其感兴趣的视频来进行浏览，不同兴趣的用户分别点击不同的视频，</p>

<p>    也就导致了后续视频的差距很小，十分焦灼。在此部分，作者的标题与粉丝基数可能会对名次产生较大的影响。</p>

<p>    在分析的过程中，我发现很多的视频标题中都带有感叹号与问号等字符，或许可以对一段时间内的排行榜进行数据的采集，然后进行标题的分析，或许也能找到一些吸引游客关注的方案（一定程度内，拒绝标题党）。</p>

游

<ul type="1"><li><strong>游客画像</strong></li></ul>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1266" height="333" src="/wp-content/uploads/2022/03/image-31.png" width="610"/></figure></div>

<p>   哔哩哔哩游客画像分析，因为课程设计的时间关系，本次爬虫中主要对于排行榜视频进行爬取，以及部分排行榜作者的信息，所有并没有太多的游客的信息，本部分可视化的信息来自于我的哔哩哔哩后台数据，具有很大的个人倾向，而且数据规模也比较小。</p>

<p>   我的视频以游戏视频为主，受众也的确多为16-25岁之间的人群，但很难以置信的是在35-40岁之间还有很多的受众，这对于视频博主来说更改自己的视频策略是非常重要的。</p>

<p>   在游客的性别方面，也十分的出乎意料，我的游戏视频并没有明显的性别倾向，但女性观众的比例竟然都大于了3/4，这也是很难以置信的，以后也可以根据自己的受众来合理的制作视频。</p>

<p>    对于视频观看途径，毫无悬念的Andrioid占据上风，紧随其后的是PC端与iPhone端，而站外播放几乎没有。</p>

<p>   <strong>注：</strong>以上内容纯属瞎编，我的后台数据，粉丝太少了。</p>

<ul><li><strong>视频完成度分析</strong></li></ul>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1271" height="323" src="/wp-content/uploads/2022/03/image-32.png" width="612"/></figure></div>

<p>    对于排行榜上的视频，视频的完成度均是特别高的，大多都处于很高的程度，但一些多p的较长的录播类型的视频播放完成度会有些稍低，如第七名。另外较短的视频的完成度均特别高，如第九名。推测视频的完成度也会对视频的综合得分有部分影响，</p>

<p>   因为第九名这一视频的其他数据并非是特别突出，但仍在排行榜前列。后面的灰色关联度分析因为视频完成度比较难以无纲量化，并没有对其进行分析，是一缺憾。但哔哩哔哩对播放完成度统计并计算也正体现当前时代的趋势，快餐文化的盛行。</p>

<p>    但哔哩哔哩的很多博主还是很令人高兴的，并没有在快文化盛行的今天选择以快文化来吸引流量，还是选择了高质量，这一部分在视频时长与综合得分处进行详解。</p>

<ul><li><strong>综合得分与其他因素变化趋势</strong></li></ul>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1272" height="322" src="/wp-content/uploads/2022/03/image-33.png" width="591"/></figure></div>

<p>   本处数据对排行榜100条数据每10条取其综合得分平均值与点赞投币收藏平均值，来计算综合得分与其余三者的变化趋势，可以显而易见的看出，综合得分与其三者之间存在着明显的线性相关性，这也对我们后续的灰色关联度分析给出了提示，</p>

<p>   由于采用取平均值的形式，所以基本没有出现投币大于点赞也就是“币比赞多”的情况，但在点赞投币收藏比例图中对此进行了体现。</p>

<p>   可以看出，整体来说点赞大于投币大于收藏，并非是需要获得的投币是最少的，收藏反而是最少的，收藏的视频一般都是可以二次观看的为主，收藏的数量较少应当就是这种原因导致的。</p>

<ul><li><strong>收藏投币点赞白嫖比例</strong></li></ul>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1273" height="297" src="/wp-content/uploads/2022/03/image-34.png" width="589"/></figure></div>

<p>   分析前排行榜前20条视频的点赞、投币、收藏与白嫖的比例，可以明显的看出，即便是这么高质量的视频，大多数的人还是选择了白嫖 = =</p>

<p>   具体查看每个图表的标题或内容可知，投币大于点赞即“币比赞多”是很少见的情况，常出现于爱心救助，</p>

<p>   比如救助流浪狗，流浪猫，等能引起用户共鸣与感动的视频，除此之外另一种“币比赞多”的情况多出现于视频质量极高，制作难度极高，视频质量极高，让人直接把币拱手相让类型的，比如本次榜单上的mad混剪，e3d，时间重映射，发光抖动，放射光线(评论区说的)工程难度极高。</p>

<ul><li><strong>视频时长分析</strong></li></ul>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1275" height="338" src="/wp-content/uploads/2022/03/image-36.png" width="642"/></figure></div>

<p>  本处的视频分析逻辑并不是很严谨，因为所有的数据均为排行榜视频数据，视频的综合得分均比较高，时长的分析应当有更加大规模的数据来进行测试与处理。但实时的对排行榜数据进行分析也能看出一些趋向。</p>

<p>  最终可以得知，视频时长与视频的受欢迎程度是有关系的，在8min到13min附近的视频最为受欢迎，这是很令人意外的，bilibili优质视频的时长都没有太短，值得up主们考量。</p>

<ul><li><strong>0.0</strong></li></ul>

<div class="wp-block-image"><figure class="aligncenter size-full is-resized"><img alt="" class="wp-image-1276" height="318" src="/wp-content/uploads/2022/03/image-37.png" width="598"/></figure></div>

<p><strong>五、总结</strong></p>

<ul type="1"><li><strong>总结</strong></li></ul>

<p>    经过这学期数据可视化课程的学习，我深深的意识到了数据可视化的魅力，在进行理解和学习的任务的时候,图文一起能够帮助读者更好的了解所要学习的内容, 图像更容易理解,更有趣,也更容易让人们记住。数据可视化将技术与艺术完美结合，借助图形化的手段，清晰有效地传达与沟通信息。一方面，数据赋予可视化以价值;另一方面，可视化增加数据的灵性，两者相辅相成，更直观、更具象的将数据呈现到了我们面前。</p>

<p>    而在这数天的课程设计之中，我的设计水平也在不断地提高，先后接触学习了flask、flexable、灰色关联度分析、Ajax等诸多从未接触过的知识，在设计的过程中，水平也在不断提升，最终合作完成了数据可视化的项目。</p>

<p>    总体来说，通过这次的课程设计，我想自己也已经迈入了可视化的大门，在以后的日子里，在自己不断地进步之中，行稳致远，进而有为。</p>

<ul><li><strong>思考</strong></li></ul>

<p>    互联网的快速发展，人们越发的崇尚简单、形象、快捷、趣味性的文化产品，例如，电视、微博、抖音、快手等这些信息传播媒介，它们均都是“快餐文化”产物的代表。现代科技发展的越来越好、也越来越快。人们的生活，尤其是年轻人的生活节奏越来越快，工作压力越来越大，好像全社会都进入了快餐、速食的时代。快餐文化如同流水一般不动声色地进入了大众的视野。</p>

<p>    视频的兴起，其本质也是一种的快餐文化，比起阅读和影视剧的慢热，大多数人更喜欢这种随看随关的直播、短视频等带来“及时行乐”的快感。</p>

<p>    尽管这些东西在我看来没有什么营养价值且让人变得浮躁，但它的便捷性就是现如今互联网高速发展所带来的产物，也是时代的一个选择。电影、微电影到电影解说，快餐游戏、网络小说等等，它们用各种方式填满你的生活，我们很难再用一种循序渐进的心态去面对事物，取而代之的是一步到位，点到为止。</p>

<p>    做这次分析，主要也是想看一看在这个快餐文化的时代，在诸多视频软件如雨后春笋纷纷崛起的时代，哔哩哔哩的优质视频内容处在一个什么样的状态，up主们，又应当做出怎样的改变，去产出更加有内涵、有营养，深刻的视频。  快餐文化也带来了信息的快速更新，资源的共享，甚至于能在方寸之间，获得他人千百年来总结的经验，但如何在这个快餐时代保持自己的品味和耐心，是一个十分值得寻味的问题。我们身处其中，无论好坏，它都是一个时代的选择，你可以坚持自己的品位和耐心，也可以融入其中，取其精华去其糟粕。剩下的，就留给时间来评判吧。</p>
