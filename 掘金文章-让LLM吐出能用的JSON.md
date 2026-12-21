# 调 LLM 接口不难，难的是让它吐出能直接用的 JSON

> 12.14 的笔记是这几天最乱的一份：Python List、Transformer、阿里的 ModelScope、notebook、切片、LLM 接口、Prompt、一段调用 DeepSeek 的代码，全挤在一页里。

一开始以为是记杂了。重读一遍才看出，它其实是一条很直的线：**环境 → 语言 → 处理数据 → 认识模型 → 调通接口 → 约束输出 → 让结果能被程序接着用。**

前面几篇一直在讲「怎么把话说清楚」，这一篇终于走到了那一步：**话说清楚之后，机器吐回来的东西，能不能直接进下一行代码。**

---

## 一、先把散落的主题摆回各自的位置

| 笔记里的主题 | 在这条线上的位置 |
| --- | --- |
| ModelScope、notebook | 在哪儿学、模型和数据集从哪来 |
| Python List、Slice | 用什么语言、怎么取数据 |
| Transformer、LLM 厂商 | 被调用的是什么、各家接口什么关系 |
| Completion 接口 | 怎么发起一次调用 |
| Prompt 三原则 | 怎么把要求说清楚 |
| JSON 输出 | 让结果能被程序继续处理 |

这么一摆就清楚了：前五项是**准备**，最后一项才是**目的**。很多人学 AI 应用卡在中间，不是 API 没调通，是调通之后拿到一段漂亮的自然语言，然后不知道拿它怎么办。

## 二、起点：ModelScope 与 notebook

笔记里把 ModelScope 拆成了两个词：**model（模型）+ scope（空间）**。这个拆法挺好记 —— 它就是一个开源模型发布、被找到、被使用的社区：

- **models**：开源模型；
- **datasets**：配套数据集。

另一条是 notebook。笔记里写：「边写代码边记录，适合数据分析、学习、写报告」，文件后缀 `.ipynb`。它和 markdown 是搭着用的：`.md` 写说明，`.ipynb` 里一格 Markdown、一格代码，跑完结果就留在旁边。

> 对入门阶段来说，notebook 最值钱的不是「不用配环境」，是**过程可回放**：三个月后翻回来，能看到当时为什么这么写、跑出来是什么。

所以「在 notebook 中学习 Python」不是偷懒，是把学习本身变成了一份可执行的文档 —— 又绕回了系列里那句：README 是给人和 Agent 读的运行时配置。

## 三、为什么是 list，不是 array

笔记里有一句很直观的观察：「python 里面比较灵活的是 list，array 很少用」，还顺手记了「list 和 js Array 有点像」。

| 特性 | Python `list` | 说明 |
| --- | --- | --- |
| 容量 | 不用提前指定 | 随用随加 |
| 元素类型 | 不约束一样 | 可以混着放 |
| 类比 | 像 JS 的 `Array` | JS 借鉴了 Python 不少特性 |

接着笔记做了个语言选型的判断，我觉得比背语法有用得多：

| | JavaScript | Python |
| --- | --- | --- |
| 数字 | `Number` 一种，没有单独的浮点 / 高精度类型 | 数值与科学计算生态完整 |
| 更擅长 | 页面展示与交互 | 机器学习、爬虫、数据分析 |
| 不适合 | 做计算 | 前端交互 |

一句话：**JS 适合把结果给人看，Python 适合把结果算出来。** 后面要调 LLM、处理它返回的数据，站的自然是 Python 这一侧。

## 四、切片：把「取一部分」变成一行

笔记给了五个例子，其实只是 `start:stop:step` 三个位置的组合，而且 `stop` 不含、缺省值可省、步长可为负：

| 写法 | 含义 |
| --- | --- |
| `L[0:3]` | 取下标 0、1、2 |
| `L[:3]` | start 省略，从头取 3 个 |
| `L[-2:]` | 负数下标，取最后 2 个 |
| `L[:10:2]` | 前 10 个里每隔 2 个取一个 |
| `L[::5]` | 从头到尾，步长 5 |

字符串是同一套规则：`'ABCDEFG'[:3]` 得 `'ABC'`，`'ABCDEFG'[::2]` 得 `'ACEG'`。**切片对序列统一生效**，这就是笔记里那句「大大简化了取部分元素的操作」的意思 —— 不用循环、不用算边界。

再看笔记里的 `trim` 练习，对比特别明显：

```python
# 切片 / 内置能力：一行
def trim(s):
    return s.strip()
```

不用内置方法、手写双指针的话，得这样：

```python
def trim(s):
    left, right = 0, len(s)
    while left < right and s[left] == ' ':
        left += 1
    while right > left and s[right - 1] == ' ':
        right -= 1
    return s[left:right]
```

原笔记那份手写版里其实埋了几个典型坑：把空格写成空串 `''`、`right` 的初始值放进了循环里、`return` 缩进错层。这类 bug 单看不吓人，但恰好说明了一件事：**手写循环要自己维护边界，切片把边界交给了语言。**

## 五、Transformer 到各家 LLM 接口

笔记里那段格局描述，我按自己的理解理了一遍：

- Google 开源的 **Transformer** 架构是底座；
- OpenAI 在此之上引领了 2022 年底那波生成式 AI 浪潮，它的接口形态后来成了**业内标准**；
- **DeepSeek 兼容 OpenAI**，所以能用官方 `openai` SDK 直接调；
- **Gemini**（Google）、**Claude**（Anthropic）在接口上有些区别。

| 厂商 | 关系 | 对初学者的意义 |
| --- | --- | --- |
| OpenAI | 事实上的接口标准 | 学会一套 SDK，迁移成本很低 |
| DeepSeek | 兼容 OpenAI | 换 `base_url` 和 `api_key` 就能跑 |
| Gemini / Claude | 略有差异 | 需要各自适配 |

ModelScope 的 notebook 环境里可以引入第三方模块（比如 `openai`），所以学习路径很顺：**在社区环境里，用标准 SDK，调兼容 OpenAI 的模型。**

这里还有个容易忽略的词：笔记里写的「Completion 接口」。现在常用的是 `client.chat.completions.create(...)` —— 单词是 **completions**（原笔记调试时踩过拼成 `comletions` 的坑，这种拼写错误报的错往往最不好认）。

## 六、Prompt 三原则，落点在格式

笔记里把 Prompt 要求压成了三条，和系列第 2、4 篇完全对得上：

| 原则 | 具体做法 |
| --- | --- |
| 清晰且详细地表达目标 | 说清对象、场景、用途 |
| 分步骤 | 1、2、3 列出来，别塞成一长句 |
| 约束返回内容的格式 | 要 JSON、把字段名清晰指定 |

第三条是这篇的题眼。笔记在旁边写了半句理由：**「json 适合接下来继续运行」**。

> **给人看的答案，自然语言就够；给程序看的答案，必须是结构。**

一旦要求 JSON 并指定字段名，模型输出就从「一段需要人再读一遍的文本」变成「一个可以 `json.loads` 之后直接取 `["title"]` 的对象」。这恰好是上一篇讲节点时那套**输入 / 输出契约**，只不过契约写在 Prompt 里，而不是画布上。

## 七、完整跑一遍：生成亚马逊商品文案

笔记里的实战是给一个「工厂现货水上玩具青蛙企鹅」生成英文标题、卖点和定价区间。清理掉调试痕迹后的代码：

```python
import json
import os
from openai import OpenAI

# notebook 里先设置环境变量，不要把密钥写进代码
# os.environ["DEEPSEEK_API_KEY"] = "sk-你的key"
client = OpenAI(
    api_key=os.environ["DEEPSEEK_API_KEY"],
    base_url="https://api.deepseek.com/v1",
)
COMPLETION_MODEL = "deepseek-chat"

prompt = """
Consideration product: 工厂现货水上玩具青蛙企鹅
1. Compose human readable product title used on Amazon in english within 20 words.
2. Write 5 selling points for the products in Amazon
3. Evaluate a price range for this product in U.S.
Output the result in json format with three properties called
title, selling_point and price_range
"""

def get_response(prompt):
    response = client.chat.completions.create(
        model=COMPLETION_MODEL,
        messages=[{"role": "user", "content": prompt}],
        response_format={"type": "json_object"},
    )
    return json.loads(response.choices[0].message.content)

print(json.dumps(get_response(prompt), ensure_ascii=False, indent=2))
```

三处值得单独圈出来：

| 写法 | 作用 |
| --- | --- |
| `base_url` 指向 DeepSeek | 兼容 OpenAI 才敢这么换 |
| `response_format={"type": "json_object"}` | 让服务端强制 JSON 模式，提示词里也要出现 "json" |
| `json.loads(...)` | 返回 Python 对象，下一行代码就能接着处理 |

**顺便说一件必须做的事**：原始笔记里把 `api_key` 明文写在了代码里。本地练习尚可，一旦贴进博客、提交到仓库或截图发群，密钥就等于公开了。改成 `os.environ["DEEPSEEK_API_KEY"]` 只是顺手一下的事，但已经泄露过的 key 记得去控制台作废重建。

跑出来的结果长这样：

```json
{
  "title": "Factory Direct Water Toys Frog & Penguin – Floating Pool & Bath Toys for Kids",
  "selling_point": [
    "Fun frog and penguin designs bring excitement to pool, bath, and beach play",
    "Made from durable, child-safe materials for long-lasting water fun",
    "Lightweight and easy for little hands to grip, toss, and float",
    "Bright colors and cute shapes encourage imaginative play and sensory development",
    "Factory-direct pricing offers great value for families, retailers, and bulk buyers"
  ],
  "price_range": "$8.99 – $19.99 per set (depending on pack size and retailer)"
}
```

因为字段名在 Prompt 里被提前钉死了，这段输出可以直接进数据库、进模板、进下一个节点。从「调通接口」到「能进业务流程」，差的不是更强的模型，就是这一步格式约束。

## 八、从「能跑」到「能上线」：给输出加一层校验与重试

第七节那段代码能跑通一次，但离能用还差一层。这里有个容易踩的坑：

> `response_format={"type": "json_object"}` **只保证返回的是合法 JSON，不保证字段、类型、个数符合你的约定**。模型完全可能少给一个卖点，或者把 `selling_point` 写成一段字符串。

`json.loads` 也不会替你检查这些。所以真正要补的是**输出契约**（依赖 `pydantic>=2`、`tenacity`）：

```python
from concurrent.futures import ThreadPoolExecutor, as_completed
from pydantic import BaseModel, Field
from tenacity import retry, stop_after_attempt, wait_exponential

class ProductCopy(BaseModel):
    title: str = Field(max_length=120)
    selling_point: list[str] = Field(min_length=5, max_length=5)
    price_range: str

def build_prompt(product: str) -> str:
    return f"""
Consideration product: {product}
1. Compose human readable product title used on Amazon in english within 20 words.
2. Write 5 selling points for the products in Amazon
3. Evaluate a price range for this product in U.S.
Output the result in json format with three properties called
title, selling_point and price_range
"""

@retry(stop=stop_after_attempt(3), wait=wait_exponential(min=1, max=8))
def generate(product: str) -> ProductCopy:
    response = client.chat.completions.create(
        model=COMPLETION_MODEL,
        messages=[{"role": "user", "content": build_prompt(product)}],
        response_format={"type": "json_object"},
        timeout=30,
    )
    # 校验不通过会抛 ValidationError，被 @retry 接住重试
    return ProductCopy.model_validate_json(response.choices[0].message.content)

def chunks(seq, n):
    """第四节讲的切片，在这里派上用场"""
    return [seq[i:i+n] for i in range(0, len(seq), n)]

products = ["工厂现货水上玩具青蛙企鹅", "硅胶折叠水杯", "儿童沙滩铲套装", "..."]
rows, failed = [], []

for batch in chunks(products, 4):          # 按批控制并发，别一次性打满
    with ThreadPoolExecutor(max_workers=4) as pool:
        futures = {pool.submit(generate, p): p for p in batch}
        for f in as_completed(futures):
            try:
                rows.append({"product": futures[f], **f.result().model_dump()})
            except Exception as e:
                failed.append((futures[f], str(e)))   # 失败留痕，不静默吞掉

print(f"成功 {len(rows)} / 失败 {len(failed)}")
```

`rows` 里已经是干净的 Python 字典，写 CSV、进数据库、丢给下一个节点都只是一行代码的事 —— 这才算真正接住了「json 适合接下来继续运行」那半句笔记。

对照一下两次的差别：

| | 第七节：调通一次 | 这一节：能进业务流程 |
| --- | --- | --- |
| 合法 JSON | `response_format` | `response_format` |
| 字段 / 类型 / 个数 | 靠 Prompt 里写了一句 | `ProductCopy` 强校验 |
| 输出不稳 | 手动重跑 | `@retry` 指数退避，校验失败自动重试 |
| 卡住的请求 | 一直等 | `timeout=30` |
| 多个商品 | 一个一个来 | `ThreadPoolExecutor` + `chunks` 分批 |
| 失败可观测 | 控制台一个 traceback | `failed` 列表留痕 |

`chunks` 那两行是特意留的：第四节那些 `L[:3]`、`L[::5]` 看着像语法练习，到了批量调接口这里，它就是控制并发批大小的最小工具。**基础语法不是过渡章节，是后面每一层都要用的手感。**

再往回看，这张表其实就是系列里反复出现的 **Harness 工程**：Prompt 是上下文，schema 是约束，校验与重试是验证回路，失败留痕是复盘。模型没变，SDK 没换，只是外面多套了一层，输出就从「这次对了」变成「每次都可控」。

## 九、最后

回到那份挤了七八个主题的笔记。它看起来乱，是因为学习本来就是同时铺开好几条线：一边熟悉环境和语言，一边摸模型，一边试接口。但收束点其实只有一个 —— **让输出变得可被程序接住**。

> **调通 API 只证明你能问出问题；能约束格式，才说明你真的知道自己要什么。**

模型会换代，SDK 会升级，社区平台会改版，但「目标说清 → 分步骤 → 输出定死」这套写法不会白学。它就是前面几篇反复出现的那件事，换了个地方上演：所谓把决定做完，最后一行代码也要算数。

第一次调 LLM 时，你踩的是 API 的坑还是 Prompt 的坑？我猜多数人是后者 👀

---

系列：①《全栈 ≠ 前端 + 后端：AI 时代一个人要顶六个角色》②《一句话需求，AI 替你猜了 5 个决定》③《企业买的不是模型跑分，是能跑进业务流程的 AI》④《一份 Prompt 写到什么程度，AI 才不会自由发挥》⑤《零代码不是没有工程，是把工程换成了节点连线》⑥《git add 到 git commit 之间，留的是「提前后悔」的余地》
