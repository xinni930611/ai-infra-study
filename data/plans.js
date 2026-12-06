// Study plan content. Each plan has phases and cycles; a cycle with `ready: true`
// carries full materials, practice and self-test; otherwise it shows its outline.
// Cycles with `appendix: true` come last, are optional, have no algorithm problems
// and do not count toward plan progress. A cycle with `glossary` shows grouped terms
// instead of materials; each term's optional `where` is the cycle that teaches it.
// Terms read "中文名（english name，缩写）" and also make the vocabulary cards in
// assets/cards.js; optional `zh`, `en` or `abbr` override the names parsed from `term`.
window.STUDY_PLANS = [
  {
    id: "ai-infra-inference",
    title: "后端 → AI Infra：推理平台方向",
    summary:
      "面向 OpenAI、Anthropic、Google DeepMind 等第一梯队 AI 公司的推理 / 模型服务平台岗位。从 ML 扫盲、LLM 原理到推理引擎、平台层、作品项目，再到面试准备。",
    cadence: "23 个周期（含 3 个 ML 扫盲周期）+ 附录选学 · 每周期 3 天 · 每天约 2.5 小时（含 1 道算法题）",
    effort: "3 天 · 每天约 2.5 小时",
    phases: [
      { id: "primer", title: "阶段零 · ML 扫盲" },
      { id: "foundations", title: "阶段一 · LLM 基础" },
      { id: "engine", title: "阶段二 · 推理引擎核心" },
      { id: "platform", title: "阶段三 · 平台层与作品项目" },
      { id: "interview", title: "阶段四 · 面试准备" },
      { id: "appendix", title: "附录 · 选学" },
    ],
    // Algorithm practice: 3 LeetCode problems per cycle (one per day), all from NeetCode 150.
    // No Easy problems: ~3/4 Medium, ~1/4 Hard, ordered by pattern. Verified against LeetCode.
    algorithms: {
      p1: [
        { slug: "rotate-image", title: "Rotate Image", difficulty: "Medium", pattern: "矩阵", hint: "先沿主对角线转置，再把每一行左右翻转，就是顺时针旋转 90°；原地完成，O(1) 额外空间。", tie: "矩阵下标操作的热身，正好配合本周期的线性代数。" },
        { slug: "spiral-matrix", title: "Spiral Matrix", difficulty: "Medium", pattern: "矩阵", hint: "维护上、下、左、右四个边界，按 右 → 下 → 左 → 上 的顺序遍历并逐步收缩边界；只剩一行或一列时注意不要重复。" },
        { slug: "set-matrix-zeroes", title: "Set Matrix Zeroes", difficulty: "Medium", pattern: "矩阵", hint: "用第一行、第一列当标记位，记录哪些行列要置零；再用两个变量单独记录第一行 / 第一列本身是否含 0，做到 O(1) 额外空间。" },
      ],
      p2: [
        { slug: "two-sum-ii-input-array-is-sorted", title: "Two Sum II - Input Array Is Sorted", difficulty: "Medium", pattern: "双指针", hint: "数组有序：左右双指针，和偏大就左移右指针，偏小就右移左指针。O(n) 时间、O(1) 空间。" },
        { slug: "search-a-2d-matrix", title: "Search a 2D Matrix", difficulty: "Medium", pattern: "二分查找", hint: "把 m × n 矩阵看成长度 m·n 的有序数组，下标 i 映射到 (i // n, i % n)，做一次二分。" },
        { slug: "koko-eating-bananas", title: "Koko Eating Bananas", difficulty: "Medium", pattern: "二分答案", hint: "对“速度 k”二分：给定 k 能否在 h 小时内吃完是单调的，每堆耗时 ceil(pile / k)；找满足条件的最小 k。", tie: "“二分答案”在容量规划里很常用：给定延迟 SLO，二分找最少的机器数或最大的 batch。" },
      ],
      p3: [
        { slug: "merge-intervals", title: "Merge Intervals", difficulty: "Medium", pattern: "区间", hint: "按起点排序；当前区间与结果中最后一个区间重叠就合并，否则追加。" },
        { slug: "insert-interval", title: "Insert Interval", difficulty: "Medium", pattern: "区间", hint: "分三段处理：完全在新区间左边的、与新区间重叠的（合并进去）、完全在右边的。" },
        { slug: "gas-station", title: "Gas Station", difficulty: "Medium", pattern: "贪心", hint: "总油量小于总消耗则无解；否则从头扫描，累计剩余油量一旦为负，就把起点设为下一站并清零。" },
      ],
      c1: [
        { slug: "group-anagrams", title: "Group Anagrams", difficulty: "Medium", pattern: "数组与哈希", hint: "以“排序后的字符串”或“26 位计数元组”为 key 分组。" },
        { slug: "top-k-frequent-elements", title: "Top K Frequent Elements", difficulty: "Medium", pattern: "数组与哈希", hint: "先计数，再按频次分桶（桶下标 = 频次）从高到低取，O(n)；也可用大小为 k 的堆，O(n log k)。" },
        { slug: "longest-consecutive-sequence", title: "Longest Consecutive Sequence", difficulty: "Medium", pattern: "数组与哈希", hint: "全部放入 set，只从“x − 1 不在集合中”的起点向后数，保证总体 O(n)。" },
      ],
      c2: [
        { slug: "product-of-array-except-self", title: "Product of Array Except Self", difficulty: "Medium", pattern: "数组与哈希", hint: "答案 = 左侧前缀积 × 右侧后缀积。两遍扫描，不用除法，额外空间可以只用输出数组。" },
        { slug: "valid-sudoku", title: "Valid Sudoku", difficulty: "Medium", pattern: "数组与哈希", hint: "一次遍历，用 9 个行集合、9 个列集合、9 个宫集合检查重复；宫编号 = (r // 3) × 3 + c // 3。" },
        { slug: "3sum", title: "3Sum", difficulty: "Medium", pattern: "双指针", hint: "排序后固定第一个数，剩下的用双指针找和；三个位置都要跳过重复值。O(n²)。" },
      ],
      c3: [
        { slug: "container-with-most-water", title: "Container With Most Water", difficulty: "Medium", pattern: "双指针", hint: "两端双指针，每次移动较短的那一边——移动较高的一边不可能让面积变大。" },
        { slug: "trapping-rain-water", title: "Trapping Rain Water", difficulty: "Hard", pattern: "双指针", hint: "每个位置的水量 = min(左侧最高, 右侧最高) − 当前高度。双指针：哪一侧的最高值更小就先结算哪一侧，O(n) 时间、O(1) 空间。" },
        { slug: "longest-substring-without-repeating-characters", title: "Longest Substring Without Repeating Characters", difficulty: "Medium", pattern: "滑动窗口", hint: "滑动窗口 + 哈希表记录每个字符最近出现的位置；遇到重复时把左边界跳到该位置之后。" },
      ],
      c4: [
        { slug: "longest-repeating-character-replacement", title: "Longest Repeating Character Replacement", difficulty: "Medium", pattern: "滑动窗口", hint: "窗口合法条件：窗口长度 − 窗口内最高频字符数 ≤ k；不合法就收缩左边界。" },
        { slug: "permutation-in-string", title: "Permutation in String", difficulty: "Medium", pattern: "滑动窗口", hint: "长度固定为 len(s1) 的滑动窗口，比较窗口与 s1 的 26 位字符计数；维护“计数相同的字符种类数”可做到 O(n)。" },
        { slug: "minimum-window-substring", title: "Minimum Window Substring", difficulty: "Hard", pattern: "滑动窗口", hint: "需求计数 + 滑动窗口：右边界扩张直到覆盖所有需要的字符，再收缩左边界求最短，O(n)。" },
      ],
      c5: [
        { slug: "daily-temperatures", title: "Daily Temperatures", difficulty: "Medium", pattern: "单调栈", hint: "单调递减栈存下标；遇到更高温度时不断弹栈，弹出元素的答案 = 当前下标 − 它的下标。" },
        { slug: "car-fleet", title: "Car Fleet", difficulty: "Medium", pattern: "单调栈", hint: "按位置从靠近终点到远离终点排序，算出每辆车单独到达终点的时间；若某车的时间 ≤ 前方车队的时间，就会追上并合并，否则形成新车队。" },
        { slug: "sliding-window-maximum", title: "Sliding Window Maximum", difficulty: "Hard", pattern: "单调队列", hint: "单调递减双端队列存下标：入队前弹掉队尾所有比新元素小的；队首下标滑出窗口就弹出；队首即当前窗口最大值。O(n)。" },
      ],
      c6: [
        { slug: "generate-parentheses", title: "Generate Parentheses", difficulty: "Medium", pattern: "回溯", hint: "回溯：左括号数 < n 时可以加 '('；右括号数 < 左括号数时可以加 ')'。" },
        { slug: "evaluate-reverse-polish-notation", title: "Evaluate Reverse Polish Notation", difficulty: "Medium", pattern: "栈", hint: "数字入栈；遇到运算符弹出两个数计算后再入栈。注意除法向零截断（Python 用 int(a / b)，不能用 //）。" },
        { slug: "largest-rectangle-in-histogram", title: "Largest Rectangle in Histogram", difficulty: "Hard", pattern: "单调栈", hint: "单调递增栈存下标；遇到更矮的柱子时弹栈，以被弹出的柱子为高，左右边界由栈确定宽度。末尾补一个高度 0 把栈清空。O(n)。" },
      ],
      c7: [
        { slug: "search-in-rotated-sorted-array", title: "Search in Rotated Sorted Array", difficulty: "Medium", pattern: "二分查找", hint: "每次二分先判断哪一半是有序的，再看 target 是否落在有序那一半里，决定往哪边走。" },
        { slug: "time-based-key-value-store", title: "Time Based Key-Value Store", difficulty: "Medium", pattern: "二分查找", hint: "每个 key 存按时间戳递增的 (timestamp, value) 列表（题目保证 set 的时间戳递增，直接 append）；get 时二分找 ≤ timestamp 的最后一个。", tie: "和 C4 的编码练习（带时间戳的内存数据库）是同一类问题：多版本存储 + 按时间查历史值。" },
        { slug: "median-of-two-sorted-arrays", title: "Median of Two Sorted Arrays", difficulty: "Hard", pattern: "二分查找", hint: "在较短的数组上二分“切分点”，使两个数组左半部分元素总数为一半，且左半最大值 ≤ 右半最小值。O(log(min(m, n)))。" },
      ],
      c8: [
        { slug: "copy-list-with-random-pointer", title: "Copy List with Random Pointer", difficulty: "Medium", pattern: "链表", hint: "哈希表（旧节点 → 新节点）两遍：先建所有节点，再连 next 和 random；进阶：把新节点交织插在旧节点后面，做到 O(1) 额外空间。" },
        { slug: "reorder-list", title: "Reorder List", difficulty: "Medium", pattern: "链表", hint: "三步：快慢指针找中点 → 反转后半段 → 两段交替合并。" },
        { slug: "find-the-duplicate-number", title: "Find the Duplicate Number", difficulty: "Medium", pattern: "链表", hint: "把数组看成链表（i → nums[i]），重复的数就是环的入口；用 Floyd 快慢指针找环入口。O(1) 空间且不修改数组。" },
      ],
      c9: [
        { slug: "lru-cache", title: "LRU Cache", difficulty: "Medium", pattern: "链表", hint: "哈希表 + 双向链表，get / put 都是 O(1)。Python 有 OrderedDict，但面试最好手写一遍链表版本。", tie: "缓存淘汰的经典实现，和 KV cache、前缀缓存的淘汰策略是同一类问题。" },
        { slug: "kth-largest-element-in-an-array", title: "Kth Largest Element in an Array", difficulty: "Medium", pattern: "堆", hint: "大小为 k 的最小堆，O(n log k)；或快速选择，平均 O(n)。面试时最好能讲清两者的取舍。" },
        { slug: "merge-k-sorted-lists", title: "Merge k Sorted Lists", difficulty: "Hard", pattern: "堆", hint: "最小堆存每个链表的当前头节点，每次弹出最小的并压入它的下一个，O(N log k)；也可以分治两两合并。" },
      ],
      c10: [
        { slug: "binary-tree-right-side-view", title: "Binary Tree Right Side View", difficulty: "Medium", pattern: "树", hint: "BFS 每层取最后一个节点；或 DFS 先右后左，记录每个深度第一次访问到的节点。" },
        { slug: "count-good-nodes-in-binary-tree", title: "Count Good Nodes in Binary Tree", difficulty: "Medium", pattern: "树", hint: "DFS 时向下传递“根到当前节点路径上的最大值”，当前值 ≥ 它就计数。" },
        { slug: "validate-binary-search-tree", title: "Validate Binary Search Tree", difficulty: "Medium", pattern: "树", hint: "递归时传入允许的 (low, high) 区间；或中序遍历检查是否严格递增。只比较父子节点是常见错误。" },
      ],
      c11: [
        { slug: "construct-binary-tree-from-preorder-and-inorder-traversal", title: "Construct Binary Tree from Preorder and Inorder Traversal", difficulty: "Medium", pattern: "树", hint: "前序的第一个元素是根；用哈希表查根在中序里的位置，切分出左右子树的范围后递归。" },
        { slug: "kth-smallest-element-in-a-bst", title: "Kth Smallest Element in a BST", difficulty: "Medium", pattern: "树", hint: "中序遍历（用栈迭代）到第 k 个节点即停。追问：树频繁修改时怎么办？（每个节点维护子树大小）" },
        { slug: "binary-tree-maximum-path-sum", title: "Binary Tree Maximum Path Sum", difficulty: "Hard", pattern: "树", hint: "后序 DFS 返回“从当前节点向下的单边最大贡献”（负数按 0 算）；在每个节点用 左贡献 + 右贡献 + 节点值 更新全局最大值。" },
      ],
      c12: [
        { slug: "implement-trie-prefix-tree", title: "Implement Trie (Prefix Tree)", difficulty: "Medium", pattern: "字典树", hint: "每个节点存“字符 → 子节点”的字典和一个 is_end 标记。", tie: "和 C6 的 RadixAttention 是同一类结构：基数树（radix tree）就是压缩过的字典树。" },
        { slug: "design-add-and-search-words-data-structure", title: "Design Add and Search Words Data Structure", difficulty: "Medium", pattern: "字典树", hint: "字典树；搜索遇到 '.' 时对当前节点的所有子节点做 DFS。" },
        { slug: "word-search-ii", title: "Word Search II", difficulty: "Hard", pattern: "字典树", hint: "把所有单词建成字典树，在网格上 DFS 时沿字典树走，不在树上就剪枝；找到单词后从树上移除（或清空标记），避免重复并剪掉空分支。" },
      ],
      c13: [
        { slug: "task-scheduler", title: "Task Scheduler", difficulty: "Medium", pattern: "堆", hint: "设最高频次为 f、达到该频次的任务数为 m，答案 = max(任务总数, (f − 1) × (n + 1) + m)；也可以用最大堆 + 冷却队列模拟。", tie: "带冷却约束的调度问题，可以和 C4 的批处理调度对照着想。" },
        { slug: "design-twitter", title: "Design Twitter", difficulty: "Medium", pattern: "堆", hint: "每个用户存自己的推文列表（带全局递增时间戳）和关注集合；getNewsFeed 用最大堆对自己和关注者的推文列表做多路归并，取最新 10 条。", tie: "就是简化版的 feed 系统设计题，可以顺便想想规模变大后是推模式还是拉模式。" },
        { slug: "find-median-from-data-stream", title: "Find Median from Data Stream", difficulty: "Hard", pattern: "堆", hint: "两个堆：最大堆存较小的一半，最小堆存较大的一半，保持两者大小差不超过 1。", tie: "思考：生产监控里的 P50 / P99 为什么通常用直方图或分位数草图，而不是精确计算？（联系 C11）" },
      ],
      c14: [
        { slug: "combination-sum-ii", title: "Combination Sum II", difficulty: "Medium", pattern: "回溯", hint: "先排序；每个元素只能用一次（递归时下标 + 1），同一层遇到相同的值要跳过，避免重复组合。" },
        { slug: "word-search", title: "Word Search", difficulty: "Medium", pattern: "回溯", hint: "网格 DFS 回溯：访问时临时标记当前格子，返回时恢复。" },
        { slug: "n-queens", title: "N-Queens", difficulty: "Hard", pattern: "回溯", hint: "逐行放置，用三个集合记录被占用的列、主对角线（r − c）、副对角线（r + c），回溯。" },
      ],
      c15: [
        { slug: "pacific-atlantic-water-flow", title: "Pacific Atlantic Water Flow", difficulty: "Medium", pattern: "图", hint: "反过来想：分别从两个大洋的边界出发做 DFS / BFS（只往更高或相等处走），两个可达集合的交集就是答案。" },
        { slug: "course-schedule-ii", title: "Course Schedule II", difficulty: "Medium", pattern: "图", hint: "Kahn 拓扑排序（入度为 0 的先入队），输出出队顺序；结果长度小于课程数说明有环，返回空数组。", tie: "任务依赖 DAG 的基础，构建系统、工作流调度都用它。" },
        { slug: "word-ladder", title: "Word Ladder", difficulty: "Hard", pattern: "图", hint: "BFS 求最短转换步数；用通配模式（如 h*t）预建邻接表，或对每一位尝试替换 26 个字母查字典集合。进阶：双向 BFS。" },
      ],
      c16: [
        { slug: "redundant-connection", title: "Redundant Connection", difficulty: "Medium", pattern: "并查集", hint: "并查集：依次合并每条边的两个端点，若两端已在同一集合，这条边就是答案。路径压缩 + 按秩合并。" },
        { slug: "network-delay-time", title: "Network Delay Time", difficulty: "Medium", pattern: "最短路", hint: "Dijkstra（最小堆）求源点到所有节点的最短路，答案是其中的最大值；有不可达节点则返回 −1。" },
        { slug: "swim-in-rising-water", title: "Swim in Rising Water", difficulty: "Hard", pattern: "最短路", hint: "Dijkstra 变体：路径代价 = 路径上的最大高度，用最小堆求左上到右下的最小代价；也可以二分答案 + BFS，或按高度排序后用并查集。" },
      ],
      c17: [
        { slug: "house-robber-ii", title: "House Robber II", difficulty: "Medium", pattern: "一维 DP", hint: "房子围成环：分别对“去掉第一家”和“去掉最后一家”两段跑一遍 House Robber，取较大值；只有一家时直接返回。" },
        { slug: "decode-ways", title: "Decode Ways", difficulty: "Medium", pattern: "一维 DP", hint: "dp[i] = （第 i 位单独解码合法时）dp[i − 1] + （最后两位组成 10–26 时）dp[i − 2]；重点处理 '0'。" },
        { slug: "partition-equal-subset-sum", title: "Partition Equal Subset Sum", difficulty: "Medium", pattern: "一维 DP", hint: "总和为奇数直接返回 False；否则做 0/1 背包，判断能否凑出 sum / 2（一维布尔数组倒序更新，或用 set / 位运算）。" },
      ],
      c18: [
        { slug: "word-break", title: "Word Break", difficulty: "Medium", pattern: "一维 DP", hint: "dp[i] 表示前 i 个字符能否被拆分；枚举最后一个单词的起点，字典放进 set。" },
        { slug: "longest-increasing-subsequence", title: "Longest Increasing Subsequence", difficulty: "Medium", pattern: "一维 DP", hint: "先写 O(n²) DP：dp[i] 为以 i 结尾的最长长度；进阶：维护“各长度的最小结尾值”数组 + 二分，O(n log n)。" },
        { slug: "longest-increasing-path-in-a-matrix", title: "Longest Increasing Path in a Matrix", difficulty: "Hard", pattern: "记忆化搜索", hint: "对每个格子做 DFS + 记忆化（memo[r][c] = 从该格出发的最长递增路径）；严格递增保证不会成环。O(mn)。" },
      ],
      c19: [
        { slug: "edit-distance", title: "Edit Distance", difficulty: "Medium", pattern: "二维 DP", hint: "dp[i][j] = word1 前 i 个字符变成 word2 前 j 个字符的最少操作数；字符相等取 dp[i − 1][j − 1]，否则 1 + min(插入、删除、替换)。" },
        { slug: "interleaving-string", title: "Interleaving String", difficulty: "Medium", pattern: "二维 DP", hint: "先检查长度之和；dp[i][j] 表示 s1 前 i 个与 s2 前 j 个能否交错组成 s3 的前 i + j 个。" },
        { slug: "regular-expression-matching", title: "Regular Expression Matching", difficulty: "Hard", pattern: "二维 DP", hint: "dp[i][j] 表示 s 前 i 个与 p 前 j 个是否匹配。遇到 '*' 两种选择：让 “x*” 匹配 0 次（dp[i][j − 2]），或当 s[i − 1] 与 x 匹配时再吃掉 s 的一个字符（dp[i − 1][j]）。" },
      ],
      c20: [
        { slug: "jump-game-ii", title: "Jump Game II", difficulty: "Medium", pattern: "贪心", hint: "按层 BFS 的贪心：维护当前这一跳能覆盖的区间，在区间内求下一跳最远能到哪，每跨过一个区间步数 + 1。" },
        { slug: "non-overlapping-intervals", title: "Non-overlapping Intervals", difficulty: "Medium", pattern: "区间", hint: "按结束时间排序，贪心保留结束最早的区间；与上一个保留区间重叠的就删除并计数。" },
        { slug: "minimum-interval-to-include-each-query", title: "Minimum Interval to Include Each Query", difficulty: "Hard", pattern: "区间 + 堆", hint: "离线处理：区间按左端点排序、查询按值排序；扫描时把左端点 ≤ q 的区间按 (长度, 右端点) 压入最小堆，弹掉右端点 < q 的，堆顶长度即答案。" },
      ],
    },
    cycles: [
      // ---------------------------------------------------------------- P1
      {
        id: "p1",
        phase: "primer",
        title: "神经网络与训练",
        ready: true,
        goal:
          "搞清楚“神经网络是什么、怎么学习”：它是一个由大量参数决定的函数，训练就是用梯度下降不断调参数让 loss 变小，反向传播负责高效地算梯度。后面所有内容都建立在这个基础上。",
        materials: [
          {
            type: "视频",
            title: "Linear transformations and matrices（线性代数的本质 第 3 章）",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=kYB8IZa5AuE",
            minutes: 20,
            scope: "全看。建立“矩阵 = 一种线性变换、矩阵乘向量 = 对列做线性组合”的直觉。",
            why: "神经网络的每一层、Transformer 里的 Q / K / V 投影，本质都是矩阵乘法；先有几何直觉，后面读公式不费劲。",
            selfTest: [
              {
                q: "视频里矩阵的每一列代表什么？矩阵乘以向量在几何上是什么意思？",
                a: "每一列是对应的基向量（i-hat、j-hat）经过变换后落到的位置。矩阵乘向量 = 用向量的坐标作为系数，对这些列做线性组合，也就是把这个向量按同样的变换搬到新位置。",
              },
              {
                q: "延伸：一个 D × F 的权重矩阵乘一个长度为 D 的向量，大约需要多少次乘加？",
                a: "每个输出是 D 个乘积之和，共 F 个输出，所以是 D × F 次乘加，约 2DF 次浮点运算（FLOPs）。这就是 C3 估算推理计算量时用的基本算法。",
              },
            ],
          },
          {
            type: "视频",
            title: "But what is a neural network?（深度学习 第 1 章）",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=aircAruvnKk",
            minutes: 30,
            scope: "全看。重点：网络结构、权重与偏置、激活函数，以及“整个网络就是一个函数”。",
            why: "业内公认最好的神经网络入门可视化，零基础也能看懂。",
            selfTest: [
              {
                q: "视频里识别手写数字的网络是什么结构？输入层为什么是 784 个神经元？",
                a: "输入层 784 个（28 × 28 个像素，每个是 0–1 的亮度），两个各 16 个神经元的隐藏层，输出层 10 个（对应数字 0–9）。整个网络共有 13,002 个权重和偏置。",
              },
              {
                q: "一个神经元的值是怎么算出来的？权重（weight）和偏置（bias）各起什么作用？",
                a: "上一层所有激活值的加权和，加上偏置，再经过一个非线性函数（视频里用 sigmoid 压到 0–1 之间）。权重决定“关注哪些输入、各占多少”，偏置决定“加权和要多大才会被激活”。",
              },
              {
                q: "视频最后提到，现在为什么更常用 ReLU 而不是 sigmoid？",
                a: "sigmoid 在输入很大或很小时几乎是平的，调整权重几乎没有效果，训练很慢；ReLU（负数输出 0，正数原样输出）非常简单，训练更容易。",
              },
              {
                q: "为什么说整个网络就是“一个函数”？“学习”指的是什么？",
                a: "输入 784 个数，输出 10 个数，中间的计算完全由 13,002 个参数决定。学习就是找到一组合适的参数，让这个函数在数据上表现好。所有神经网络（包括 LLM）都是这样，只是参数规模大得多。",
              },
            ],
          },
          {
            type: "视频",
            title: "Gradient descent, how neural networks learn（深度学习 第 2 章）",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=IHZwWFHWa-w",
            minutes: 30,
            scope: "全看。重点：cost 函数、梯度、梯度下降。",
            why: "训练的核心思想就是梯度下降，后面 Karpathy 的视频会用代码把它实现出来。",
            selfTest: [
              {
                q: "什么是 cost（loss）函数？视频里它是怎么定义的？",
                a: "衡量网络输出有多差的一个数：对一个训练样本，把网络输出与期望输出逐项相减、平方再求和；再对所有训练样本取平均。网络越差，cost 越大。",
              },
              {
                q: "梯度下降在做什么？负梯度表示什么？",
                a: "把 13,002 个参数看成一个很长的向量，cost 的负梯度也是同样长度的向量，指出“每个参数往哪个方向改、改多少，能让 cost 下降最快”。反复沿负梯度走一小步，就是梯度下降——学习就是不断找到更低的 cost。",
              },
              {
                q: "负梯度里每个分量的大小说明了什么？",
                a: "分量的绝对值越大，说明 cost 对这个参数越敏感，调整它的“性价比”越高。",
              },
            ],
          },
          {
            type: "视频",
            title: "Backpropagation, intuitively（深度学习 第 3 章）",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
            minutes: 25,
            scope: "全看。重点：反向传播的直觉、随机梯度下降（mini-batch）。",
            why: "理解梯度是怎么一层层算出来的；不需要推公式，有直觉即可。",
            selfTest: [
              {
                q: "反向传播要解决什么问题？大致怎么做？",
                a: "高效地算出 cost 对每一个参数的梯度：从输出层开始，看每个输出“希望”变大还是变小，把这些需求按权重比例传回前一层，一层层往回推，最后汇总成每个权重和偏置该怎么调。",
              },
              {
                q: "视频为什么提到 “neurons that fire together wire together”（Hebbian 理论）？",
                a: "反向传播中权重增加最多的，是连接“最活跃的神经元”和“我们希望更活跃的神经元”的那些连接，与神经科学里的这句话相似。",
              },
              {
                q: "什么是随机梯度下降（SGD）？为什么要用 mini-batch？",
                a: "每一步都用全部训练数据算梯度太慢。实际做法是把数据随机打乱、分成小批（mini-batch），每批算一个近似梯度就更新一次——方向不完全准，但快得多，整体仍然走向更低的 cost。",
              },
            ],
          },
          {
            type: "视频",
            title: "Backpropagation calculus（深度学习 第 4 章）",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=tIeHLnjs5U8",
            minutes: 20,
            optional: true,
            scope: "想看反向传播背后的链式法则时再看。",
            why: "把上一集的直觉落到数学上；做推理平台不要求会推导。",
            selfTest: [
              {
                q: "反向传播背后的数学工具是什么？",
                a: "链式法则：cost 对某个权重的导数，等于一串局部导数的乘积（cost 对激活值、激活值对加权和、加权和对权重）。一个激活值会通过多条路径影响 cost，要把各条路径的贡献加起来。",
              },
            ],
          },
          {
            type: "视频",
            title: "The spelled-out intro to neural networks and backpropagation: building micrograd",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=VMj-3S1tku0",
            minutes: 210,
            scope: "全看并跟着敲代码（视频约 2.5 小时）。卡住时对照 GitHub 上的 karpathy/micrograd 仓库。",
            why: "用不到 200 行 Python 从零实现自动求导和一个小神经网络，把前面几集的概念全部变成代码。C2 的 GPT 视频是同一位作者、同一种风格。",
            selfTest: [
              {
                q: "micrograd 的 Value 对象记录了哪些东西？为什么要记录“它是由谁算出来的”？",
                a: "记录数值 data、梯度 grad、产生它的子节点（_children）和运算类型，以及一个 _backward 函数。记录来源，反向传播时才能沿着计算图往回走，把梯度传给每个输入。",
              },
              {
                q: "backward() 为什么要先做拓扑排序？",
                a: "一个节点的梯度要等所有用到它的下游节点都处理完才完整。按拓扑序的逆序依次调用每个节点的 _backward，就能保证这一点。",
              },
              {
                q: "视频里提到的一个常见 bug：训练循环中忘了把梯度清零，会怎样？",
                a: "梯度是累加（+=）的，不清零就会把上一轮的梯度叠加到这一轮，更新方向就乱了。每一步都要：前向 → 梯度清零 → 反向 → 更新参数。",
              },
              {
                q: "怎样用数值方法验证一个导数算得对不对？",
                a: "让输入增加一个很小的 h，看输出的变化：(f(x + h) − f(x)) / h，与反向传播算出的梯度对比。",
              },
              {
                q: "micrograd 和 PyTorch 是什么关系？",
                a: "原理相同：都是记录计算图、再自动求导。PyTorch 操作的是张量（成批的数）而不是单个标量，并能在 GPU 上高效执行。",
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------- P2
      {
        id: "p2",
        phase: "primer",
        title: "从 token 到语言模型",
        ready: true,
        goal:
          "用最简单的语言模型理解“预测下一个 token”的全过程：计数模型 → 神经网络 → embedding + MLP。顺便熟悉 PyTorch，为 C2 跟写 GPT 做准备。",
        materials: [
          {
            type: "视频",
            title: "Tensors for Neural Networks, Clearly Explained!!!",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=L35fFDpwIM4",
            minutes: 10,
            scope: "全看，约 10 分钟。只讲 tensor 是什么、为什么要用它，不讲具体操作。索引、广播、`view`、`cat` 这些操作在下面 makemore 两集里边写边学。",
            why: "先弄清 PyTorch 里的 tensor 和普通数组差在哪：它为 GPU 加速而设计，还自带自动求导。后者就是 P1 里 micrograd 手写的那套东西。",
            selfTest: [
              {
                q: "机器学习里说的 tensor 用来存什么？0 维、1 维、2 维、N 维 tensor 分别对应平时说的什么？",
                a: "存输入数据，也存网络的权重和偏置。0 维是标量，1 维是数组，2 维是矩阵，N 维就是多维数组（NumPy 里的 ndarray）。",
              },
              {
                q: "如果只是换了个名字，tensor 比普通的多维数组多了什么？",
                a: "两点。一是为硬件加速设计，运算可以放到 GPU 或 TPU 上跑得很快。二是自带自动求导，反向传播要的导数不用自己推。",
              },
              {
                q: "一张 256 × 256 的彩色图片作为输入，一共有多少个数？",
                a: "彩色图片分红、绿、蓝 3 个通道，所以是 3 × 65,536 = 196,608 个数。这还只是一张图，训练要用很多张，所以计算一定要快。",
              },
            ],
          },
          {
            type: "文档",
            title: "Tensors（PyTorch Learn the Basics）",
            source: "PyTorch 官方教程",
            url: "https://docs.pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html",
            minutes: 30,
            optional: true,
            scope: "把 tensor 的创建、索引、拼接、算术和 `.to(...)` 放到 GPU 上都过了一遍。makemore 里遇到不熟的写法时回来查。",
            why: "想看文字或者查 API 时用，官方教程最准确。",
            selfTest: [
              {
                q: "tensor 和 NumPy 数组有什么相同和不同？",
                a: "都是多维数组，接口相似、可以互相转换；tensor 还能放到 GPU 等加速器上计算，并为自动求导做了优化。",
              },
              {
                q: "一个 tensor 有哪三个基本属性？怎样把它放到 GPU 上？",
                a: "shape（形状）、dtype（数据类型）、device（存放在哪个设备上）。tensor 默认在 CPU 上创建，需要用 .to(...) 显式移到加速器上。",
              },
              {
                q: "在 PyTorch 里，矩阵乘法怎么写？@ 和 * 有什么区别？",
                a: "@（或 matmul）是矩阵乘法；* 是逐元素相乘。",
              },
            ],
          },
          {
            type: "视频",
            title: "The StatQuest Introduction to PyTorch",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=FHdlXe1bSe4",
            minutes: 25,
            scope: "全看，约 23 分钟，对照 P1 的 micrograd 看。视频用的是“药物剂量 → 疗效”的小网络，开头会把它画出来，不用先看 StatQuest 前面几集。",
            why: "用一个只有几个参数的网络，把 micrograd 里手写的那套换成 PyTorch 写法：`nn.Module`、`nn.Parameter`、`requires_grad`、`forward`、`loss.backward()`、`optimizer.step()`、`optimizer.zero_grad()`。",
            selfTest: [
              {
                q: "用 PyTorch 定义一个网络，类里要写哪两个方法？各做什么？",
                a: "类继承 `nn.Module`。`__init__` 先调用父类的初始化，再用 `nn.Parameter(torch.tensor(...))` 创建每个权重和偏置。`forward` 做一次前向传播：输入乘权重加偏置、过 ReLU，最后返回输出。调用 `model(x)` 时默认就是调用 `forward`。",
              },
              {
                q: "`requires_grad=False` 和 `True` 有什么区别？视频里为什么只把最后一个偏置设成 `True`？",
                a: "`True` 表示要为这个参数算梯度，优化器会更新它；`False` 表示固定不动。视频假装只有最后一个偏置不知道最优值（把它设成 0），其余参数已经是最优的，所以只训练它。",
              },
              {
                q: "画图前为什么要对输出调用 `.detach()`？",
                a: "最后一个偏置需要梯度，所以输出也挂在计算图上，带着梯度信息，seaborn 不知道怎么处理。`.detach()` 得到一个只有数值、不在计算图里的新 tensor。",
              },
              {
                q: "内层循环对每个数据点都调用一次 `loss.backward()`，梯度是被覆盖还是累加？什么时候清零？",
                a: "累加。三个点的导数加在一起，等于总 loss 的导数。一个 epoch 结束、`optimizer.step()` 走完一步之后，用 `optimizer.zero_grad()` 清零，否则下一轮的梯度会和旧梯度加在一起。这和 micrograd 里要手动把 grad 清零是同一回事。",
              },
              {
                q: "什么叫一个 epoch？视频里训练的结果是什么？",
                a: "所有训练数据都过一遍模型叫一个 epoch。最后一个偏置从 0 开始，学习率 0.1，34 步之后总 loss 已经很小，偏置约为 −16.0019，很接近正确值 −16。优化器虽然叫 SGD，但这里每个 epoch 只走一步、用的是全部 3 个点的梯度和。",
              },
            ],
          },
          {
            type: "文档",
            title: "Automatic Differentiation with torch.autograd",
            source: "PyTorch 官方教程",
            url: "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html",
            minutes: 30,
            optional: true,
            scope: "上面视频里的 `requires_grad`、`backward()` 和梯度累加的文字版，另外讲了只做推理时怎样用 `torch.no_grad()` 关掉梯度记录。",
            why: "想看文字或者查 API 时用。",
            selfTest: [
              {
                q: "requires_grad=True 有什么作用？loss.backward() 之后梯度存在哪里？",
                a: "告诉 PyTorch 要为这个张量计算梯度、记录相关的计算图；backward() 之后，梯度存在对应参数的 .grad 里。",
              },
              {
                q: "只做前向计算时，为什么要用 torch.no_grad()？",
                a: "不需要梯度时关闭计算图的记录，可以省内存、加快计算。推理服务就是一直在这种模式下运行。",
              },
            ],
          },
          {
            type: "视频",
            title: "The spelled-out intro to language modeling: building makemore",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=PaCmpygFfXo",
            minutes: 180,
            scope: "全看并跟着敲代码（视频约 2 小时）：从计数版 bigram 模型，到用神经网络实现同一个模型。",
            why: "用最简单的语言模型讲透“预测下一个字符”、负对数似然、softmax 和采样生成，这些正是 LLM 的基本组件。",
            selfTest: [
              {
                q: "计数版 bigram 模型是怎么“训练”出来的？",
                a: "统计训练集中每个字符后面跟每个字符出现的次数，得到一张 27 × 27 的计数表；每行归一化成概率，就得到“给定当前字符，下一个字符的概率分布”。",
              },
              {
                q: "怎样用一个数衡量模型好不好？为什么用负对数似然（NLL）？",
                a: "看模型给训练数据中真实出现的下一个字符分配了多大概率：把这些概率取对数、求平均、再取负，就是平均负对数似然。概率越高 NLL 越低，最好是 0。它就是后来常说的交叉熵 loss。",
              },
              {
                q: "视频后半段用神经网络实现同样的 bigram：网络的输出是怎样变成概率的？",
                a: "输入字符做 one-hot 编码，乘以权重矩阵 W 得到 logits（可以理解为对数计数），取 exp 后按行归一化——这一步就是 softmax。用梯度下降最小化 NLL，学到的结果和计数法几乎一样。",
              },
              {
                q: "采样生成一个名字时，每一步做了什么？",
                a: "取出当前字符对应的概率分布，用 torch.multinomial 按概率抽一个字符，作为下一步的输入，直到抽到结束符为止。这就是自回归生成，和 LLM 生成文本是同一个循环。",
              },
            ],
          },
          {
            type: "视频",
            title: "Building makemore Part 2: MLP",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=TCH_1BHY58I",
            minutes: 120,
            scope: "全看并跟着敲代码（视频约 1 小时 15 分钟）。",
            why: "引入 embedding、隐藏层、mini-batch、学习率选择、训练 / 验证集划分——C2 的 GPT 就是在这个基础上把 MLP 换成 Transformer。",
            selfTest: [
              {
                q: "这一集的 MLP 模型参考的是哪篇论文？它比 bigram 强在哪？",
                a: "Bengio 等人 2003 年的论文。bigram 只看前 1 个字符；MLP 把前几个字符（视频里是 3 个）的 embedding 拼起来送进隐藏层，能利用更长的上下文。",
              },
              {
                q: "embedding 查找表 C 是什么？为什么说它是“学”出来的？",
                a: "一个“词表大小 × 维度”的矩阵，每个字符对应一行向量；查某个字符的 embedding 就是取对应那一行（等价于 one-hot 乘矩阵）。这些向量本身就是参数，随训练一起更新，作用相似的字符会学到相近的向量。",
              },
              {
                q: "为什么要把数据分成 train / dev / test？视频里怎么判断欠拟合还是过拟合？",
                a: "只看训练集 loss 会被过拟合（背住训练数据）骗到。train 用来训练参数，dev 用来调超参数，test 最后只用少数几次。train 和 dev 的 loss 很接近且都不够低，说明欠拟合，可以加大模型；train 明显低于 dev，说明过拟合。",
              },
              {
                q: "为什么要用 mini-batch？视频里学习率是怎么选的？",
                a: "每一步只用随机抽取的一小批样本算梯度，速度快得多，方向虽有噪声但足够好用。学习率：在 10⁻³ 到 1 之间按指数逐步尝试，看 loss 随学习率的变化，挑 loss 下降最好的区间。",
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------- P3
      {
        id: "p3",
        phase: "primer",
        title: "序列模型：RNN、LSTM 与 attention 的由来",
        ready: true,
        goal:
          "认真理解 Transformer 之前的序列模型：RNN 怎样逐个读入、靠隐藏状态记忆，LSTM 怎样改进，seq2seq 为什么卡在信息瓶颈上，attention 又是怎样被提出来解决它的。最后用同一个翻译例子，看 attention 怎样把 LSTM 整个替换掉、变成 Transformer。学完再看 C1，就知道 Transformer 为什么要那样设计。",
        materials: [
          {
            type: "视频",
            title: "CS231n Lecture 10: Recurrent Neural Networks, Image Captioning, LSTM",
            source: "Andrej Karpathy · Stanford CS231n（2016）",
            url: "https://www.youtube.com/watch?v=yCC09vCHzF8",
            minutes: 60,
            scope: "看 0:00 到 31:20 和 43:30 到结尾，约 58 分钟。前一段讲 RNN、字符级语言模型、min-char-rnn 的逐行讲解，以及生成的莎士比亚、Linux 源码和可解释的神经元。后一段讲多层 RNN、LSTM、梯度消失与爆炸和 GRU。中间 31:20 到 43:30 讲图像描述生成，可以跳过。",
            why: "主讲人就是写 RNN 那篇经典博客和 min-char-rnn 的 Karpathy。课上逐行讲解了下面那份 min-char-rnn 代码，还讲了梯度消失和爆炸的原因。LSTM 的部分讲得比较快，接着看下面 StatQuest 的视频补上。",
            selfTest: [
              {
                q: "vanilla RNN 的隐藏状态怎么更新？为什么它能处理任意长度的序列？",
                a: "h_t = tanh(W_hh · h_{t−1} + W_xh · x_t)，输出 y_t = W_hy · h_t。每个时间步都用同一个函数和同一组参数，所以不需要事先固定序列的长度。",
              },
              {
                q: "用课上 “hello” 的例子说明，一条训练序列是怎么变成多个训练样本的？",
                a: "词表是 h、e、l、o 四个字符，用 one-hot 编码输入。依次输入 h、e、l、l，每一步要预测的分别是 e、l、l、o。每一步都是一个 softmax 分类，loss 是这几个位置的负对数概率之和。这和 GPT 做的是同一件事，只是记忆的方式不同。",
              },
              {
                q: "min-char-rnn 每次只取 25 个字符训练，`hprev` 起什么作用？反向传播时 W_hh 的梯度为什么用 `+=` 累加？",
                a: "每次只对这 25 步做反向传播，也就是截断的反向传播，这样不用把整段历史都存下来。`hprev` 把上一段结束时的隐藏状态传给下一段，记忆可以跨段延续，但梯度不跨段。每个时间步用的都是同一个 W_hh，所以各步的梯度要加在一起。",
              },
              {
                q: "LSTM 每一步保存哪两个向量？它为什么比 vanilla RNN 更不容易梯度消失？",
                a: "隐藏状态 h 和 cell state c。c 的更新是加法，c_t = f ⊙ c_{t−1} + i ⊙ g，梯度沿 c 往回传时不必每一步都乘同一个矩阵再经过 tanh。课上把这条通路比作梯度的高速公路，和 ResNet 的残差连接是同一个思路。",
              },
              {
                q: "梯度爆炸和梯度消失分别怎么处理？",
                a: "梯度爆炸用梯度裁剪，梯度的范数超过阈值就按比例缩小。梯度消失靠换成 LSTM、GRU 这类用加法更新状态的结构。课上也提到，用 LSTM 时通常仍然会做梯度裁剪。",
              },
            ],
          },
          {
            type: "代码",
            title: "karpathy/min-char-rnn.py",
            source: "GitHub Gist",
            url: "https://gist.github.com/karpathy/d4dee566867f8291f086",
            minutes: 30,
            scope: "约 110 行 numpy 写的字符级 RNN 语言模型，只依赖 numpy，CPU 就能跑。对照上面 CS231n 第 10 讲逐行讲解的那一段读，重点找隐藏状态更新的那一行 `hs[t] = np.tanh(...)`。想跑起来的话，准备一个几十 KB 的英文文本作为 input.txt。",
            why: "上面那一讲就是对着这份代码讲的，是 Karpathy 本人写的最小 RNN 实现。",
            selfTest: [
              {
                q: "为什么这个前向循环没法在时间维度上并行？",
                a: "hs[t] 依赖 hs[t−1]，必须等上一步算完才能算这一步，所以时间维度上只能串行。C1 会看到 Transformer 如何一次处理所有位置。",
              },
              {
                q: "`hidden_size = 100` 时，不管读了多少字符，模型的“记忆”一共是多少个数？和 Transformer 的 KV cache 比有什么不同？",
                a: "始终是 100 个数（隐藏状态向量），与读了多少字符无关。Transformer 为每个 token 都保留 K / V 向量，KV cache 随序列长度线性增长，这正是推理时显存压力的来源。",
              },
            ],
          },
          {
            type: "视频",
            title: "Long Short-Term Memory (LSTM), Clearly Explained",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=YCzL96nL7j0",
            minutes: 21,
            scope: "全看，约 21 分钟，建议在 CS231n 讲完 LSTM 之后看。重点是 5:59 到 14:25：用一组具体的权重，把一个 LSTM 单元的 3 个阶段逐个算出来。最后用两家公司 5 天股价的例子，演示 LSTM 怎样记住第 1 天发生的事。注意它说的 long-term memory 就是 cell state c，short-term memory 就是隐藏状态 h。",
            why: "CS231n 讲 LSTM 的部分比较快。这个视频全程只用一个 LSTM 单元，权重都是具体数字，每一步都算出来，最适合用来弄清三个门分别在做什么。",
            selfTest: [
              {
                q: "一个 LSTM 单元每一步要更新哪两个值？视频里的 3 个阶段分别在做什么？",
                a: "更新长期记忆（cell state c）和短期记忆（隐藏状态 h）。第 1 阶段是遗忘门，决定旧的长期记忆保留多少比例。第 2 阶段是输入门和候选值，生成新的候选记忆，并决定加进去多少，得到新的长期记忆。第 3 阶段是输出门，把新的长期记忆过一次 tanh，再乘上输出门的比例，得到新的短期记忆，它也是这一步的输出。",
              },
              {
                q: "用视频里的数字走一遍：旧的长期记忆是 2，短期记忆是 1，输入是 1，新的长期记忆和短期记忆各是多少？",
                a: "遗忘门 σ(2.70×1 + 1.63×1 + 1.62) = σ(5.95) ≈ 0.997，旧记忆变成 2 × 0.997 ≈ 1.99。候选值 tanh(1.41×1 + 0.94×1 − 0.32) = tanh(2.03) ≈ 0.97，输入门 σ(2.00×1 + 1.65×1 + 0.62) = σ(4.27) ≈ 1.0，新的长期记忆 ≈ 1.99 + 0.97 = 2.96。输出门 σ(4.38×1 − 0.19×1 + 0.59) = σ(4.78) ≈ 0.99，新的短期记忆 ≈ 0.99 × tanh(2.96) ≈ 0.98。",
              },
              {
                q: "哪些块用 sigmoid，哪些用 tanh？4 个块的输入是什么？",
                a: "三个门都用 sigmoid，输出在 0 到 1 之间，表示保留或加入多少比例。候选值和读出长期记忆时用 tanh，输出在 −1 到 1 之间，内容可正可负。4 个块的输入都一样，都是上一步的短期记忆和当前输入，各有一组自己的权重和偏置，所以 LSTM 的参数量是 vanilla RNN 的 4 倍。旧的长期记忆本身不过任何激活函数，只是乘上遗忘门的比例。",
              },
              {
                q: "为什么新的短期记忆要从新的长期记忆算出来？读出时为什么只需要一个 tanh？",
                a: "关于过去的信息都存在长期记忆 c 里，短期记忆 h 是这一步从 c 里读出来、拿给外面用的部分：既用来做这一步的预测，也作为下一步 4 个块的输入。要在写完之后读，才能包含这一步刚读到的输入。读哪些内容由学出来的输出门 o 决定；tanh 没有参数，只负责把一直在累加、没有上限的 c 压回 −1 到 1，防止下一步的门因为输入过大而饱和。",
              },
              {
                q: "为什么沿长期记忆这条路，梯度不会被放大、也不容易消失？用了 LSTM 还需要梯度裁剪吗？",
                a: "c_t = f ⊙ c_{t−1} + i ⊙ g，沿 c 往回传一步，梯度只逐元素乘上遗忘门 f 的值。f 在 0 到 1 之间，所以这条路上梯度不会被放大；f 学到接近 1 时，梯度几乎不衰减。但梯度还会经过 h 和 4 个门的支路，这些支路每一步都要乘权重矩阵，仍然可能爆炸，所以一般还是会做梯度裁剪。视频说 LSTM 能避免梯度爆炸，这一点说得太绝对了。",
              },
              {
                q: "股价的例子想说明什么？",
                a: "两家公司只有第 1 天和第 5 天不同，第 2 到 4 天完全一样。同一个 LSTM、同一组权重读完前 4 天，要靠记住第 1 天的值，才能对两家公司第 5 天给出不同的预测。这说明长期记忆能把几步之前的信息保留下来。",
              },
              {
                q: "用你自己的话说，LSTM 解决了 RNN 的哪个问题，没解决哪个问题？",
                a: "缓解了长距离记忆衰减。但它仍然要一步一步串行计算，无法在时间维度上并行，整段历史也仍然要压进固定大小的状态里。这两点正是 Transformer 要解决的。",
              },
            ],
          },
          {
            type: "视频",
            title: "Sequence-to-Sequence (seq2seq) Encoder-Decoder Neural Networks, Clearly Explained",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=L8HKweZIOmg",
            minutes: 17,
            scope: "全看，约 17 分钟。还是很小的例子：把英文 “Let's go” 翻译成西班牙语 “Vamos”，词表只有 4 个 token，编码器和解码器都是 2 层 LSTM、每层 2 个单元。视频里给选中的词输入 1、其余输入 0，再经过 embedding 层，这和你在 makemore 里用的 embedding 表是一回事。",
            why: "延续 LSTM 那集的讲法，用一个能整个画出来的小模型，讲清编码器怎样把整句压成 context vector、解码器怎样一个词一个词地生成。下一集的注意力就是在这个模型上加东西。",
            selfTest: [
              {
                q: "编码器交给解码器的 context vector 具体是什么？解码器怎样用它？",
                a: "编码器读完最后一个词时，各层 LSTM 的长期记忆 c 和短期记忆 h 合在一起就是 context vector。它用来初始化解码器各层 LSTM 的 c 和 h。解码器有自己的一套 LSTM 权重和自己的 embedding 层（西班牙语词表），不和编码器共享。",
              },
              {
                q: "解码器第一步输入什么？每一步怎样选出一个词？什么时候停？",
                a: "第一步输入 EOS，原论文是这么做的，也有人用 SOS。顶层 LSTM 的输出经过一个全连接层，输出个数等于目标词表的大小，再做 softmax 选出这一步的词。之后把上一步预测出的词作为下一步的输入，直到预测出 EOS 或者达到最大长度。",
              },
              {
                q: "训练时的 teacher forcing 是什么？",
                a: "训练时解码器每一步输入的是标签里正确的上一个词，而不是模型自己预测的词。生成到标签句子的长度就停，不等模型自己预测出 EOS。",
              },
              {
                q: "不管输入多长，都只交给解码器一个 context vector，会有什么问题？",
                a: "固定大小的向量装不下长句子的全部信息，开头的词容易被忘掉。这就是信息瓶颈，下面的注意力就是为了解决它。",
              },
            ],
          },
          {
            type: "视频",
            title: "Attention for Neural Networks, Clearly Explained",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=PSs6nxngL6k",
            minutes: 16,
            scope: "全看，约 16 分钟。重点是 6:40 到 14:21：用解码器第一步的输出和两个输入词的编码器输出做点积、softmax、加权求和，一步步算出注意力值。注意它用解码器当前这一步的输出来打分；Bahdanau 的原论文用的是解码器上一步的隐状态，两种做法都常见。",
            why: "接着 seq2seq 那集，还是同一个 “Let's go” 的小模型，加上注意力之后每个数是怎么来的都算给你看。",
            selfTest: [
              {
                q: "已经有了 LSTM，为什么还需要注意力？",
                a: "LSTM 虽然有单独的长期记忆通路，但句子一长，两条通路都要装很多信息，开头的词仍然可能丢。比如 “Don't eat the delicious looking and smelling pizza” 丢了开头的 Don't，意思就完全反了。注意力给解码器的每一步都加上直达每个输入词的路，不再全靠一个 context vector。",
              },
              {
                q: "用视频里的数字走一遍：解码器第一步的注意力值是怎么算出来的？",
                a: "解码器输入 EOS 后，两个 LSTM 单元输出 (0.91, 0.38)。编码器在 Let's 这一步的输出是 (−0.76, 0.75)，点积 = 0.91×(−0.76) + 0.38×0.75 ≈ −0.41；和 go 那一步的点积 ≈ 0.01。softmax(−0.41, 0.01) ≈ (0.4, 0.6)。用这两个比例对两个输入词的编码器输出加权求和，结果就是 EOS 这一步的注意力值。",
              },
              {
                q: "注意力值算出来之后怎么用？",
                a: "把注意力值和解码器这一步自己的 LSTM 输出一起送进全连接层，再做 softmax 选出这一步的词，这里是 Vamos。下一步换成 Vamos 那一步的输出重新打分，所以每一步关注的输入位置都可以不同。",
              },
              {
                q: "为什么打分时常用点积，而不用余弦相似度？",
                a: "余弦相似度的分母只是把结果缩放到 −1 到 1，向量维度固定时没有必要。点积更好算，而且大致上正得越多越相似、负得越多越相反，效果也够好。",
              },
              {
                q: "后面 Transformer 里常说的 query、key、value，在这个例子里分别对应什么？",
                a: "query 是解码器这一步的输出 (0.91, 0.38)，拿它去和每个输入词比。key 是编码器每个词的输出，和 query 做点积打分。value 是按权重加权求和的那组向量，这里也是编码器每个词的输出，所以 key 和 value 是同一组向量。Transformer 里 key 和 value 由不同的权重矩阵从同一个输入投影出来，两者就不一样了。",
              },
              {
                q: "视频最后问：有了注意力，还需要 LSTM 吗？",
                a: "不需要。既然每一步都能直接看到所有输入位置，就可以去掉循环结构、只保留注意力，这就是 Transformer。下面 Karpathy 讲的历史和 StatQuest 的 Transformer 那集会接上这一点。",
              },
            ],
          },
          {
            type: "文章",
            title: "Visualizing A Neural Machine Translation Model (Mechanics of Seq2seq Models With Attention)",
            source: "Jay Alammar",
            url: "https://jalammar.github.io/visualizing-neural-machine-translation-mechanics-of-seq2seq-models-with-attention/",
            minutes: 40,
            optional: true,
            scope: "上面 seq2seq 和注意力几集的图解版，全文配合文中的动画看。",
            why: "用动画演示 attention 在每一步关注输入的哪个位置，想看直观演示时读。",
            selfTest: [
              {
                q: "seq2seq 模型由哪两部分组成？context vector 是什么？",
                a: "encoder 和 decoder（当时通常都是 RNN）。encoder 逐个读完输入句子，把最后的隐藏状态作为 context vector 交给 decoder，decoder 据此逐个生成输出。",
              },
              {
                q: "文中说 context vector 成了瓶颈，为什么？",
                a: "不管输入句子多长，都要压缩进这一个固定大小的向量，长句子的信息装不下，翻译质量随句子变长而下降。",
              },
              {
                q: "attention 是怎样解决这个瓶颈的？",
                a: "encoder 不再只交出最后一个隐藏状态，而是把每一步的隐藏状态都交给 decoder。decoder 每生成一个词，都给这些隐藏状态打分、softmax 成权重、加权求和，得到这一步专属的 context vector——相当于每一步都能“回头看”输入里最相关的位置（Bahdanau 2014、Luong 2015）。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS25 V2: Introduction to Transformers（Transformer 的由来）",
            source: "Andrej Karpathy · Stanford CS25（2023）",
            url: "https://www.youtube.com/watch?v=XfpMkf4rD6E&t=908s",
            minutes: 11,
            scope: "看三段，共约 11 分钟。15:08 到 22:30（链接从这里开始播放）：从 2003 年的 MLP 语言模型讲到 2014 年的 seq2seq 和 Bahdanau 注意力，再到 2017 年的 Transformer。58:20 到 59:45：Transformer 为什么这么好用。62:26 到 64:12：回答听众提问，对比 RNN 和 Transformer（提问的录音听不清，直接从 62:26 听回答）。22:30 到 58:20 讲 Transformer 内部的注意力，留到 C1、C2 再看。",
            why: "Karpathy 用 7 分钟把这一周期的脉络串起来，还读了注意力的提出者 Bahdanau 回给他的邮件，讲这个想法是怎么来的。后两段各一两分钟，讲清为什么 Transformer 取代了 RNN。",
            selfTest: [
              {
                q: "Karpathy 讲的这条历史线上有哪几篇论文？各自解决了什么问题？",
                a: "2003 年 Bengio 用 MLP 读前 3 个词、预测第 4 个词，就是 P2 写过的 makemore MLP。2014 年的 seq2seq 用编码器 LSTM 读完英文、解码器 LSTM 生成法文，解决输入输出长度不固定的问题。同年 Bahdanau 的论文为了解决编码器瓶颈提出了注意力。2017 年的 Attention Is All You Need 去掉 RNN，只保留注意力。",
              },
              {
                q: "什么是编码器瓶颈？Bahdanau 的论文怎样解决它？",
                a: "整句英文都要压进编码器交出的一个固定长度的向量，信息太多装不下。Bahdanau 让解码器每生成一个词，都在原句里做一次 soft search：根据解码器当前的状态和编码器每个位置的隐状态有多匹配来打分，softmax 成权重，再对这些隐状态加权求和，得到这一步的上下文向量。",
              },
              {
                q: "Bahdanau 的邮件里说，注意力的灵感来自哪里？attention 这个名字是谁起的？",
                a: "来自他中学学英语时做翻译练习的经历：翻译时视线会在原文和译文之间来回移动。他想让解码器 RNN 自己学会把“光标”放在原句的哪里。这个机制原本叫 RNNSearch，attention 这个名字是 Yoshua Bengio 在最后几轮修改论文时起的。",
              },
              {
                q: "Transformer 相对 Bahdanau 的模型删掉了什么、加了什么？",
                a: "删掉了所有 RNN，只保留注意力。注意力本身不知道顺序，所以要给输入加上位置编码。另外还用了残差连接、LayerNorm、多头注意力，以及隐藏层放大 4 倍的 MLP。Karpathy 说后来主要的改动只是把 LayerNorm 挪到前面（pre-norm），位置编码也常换成旋转位置编码等，现在的 GPT 基本还是 2017 年的结构。",
              },
              {
                q: "第二段里，Karpathy 说 Transformer 同时做好了哪三件事？",
                a: "一是表达能力强，前向传播能实现很复杂的函数。二是好优化，残差连接和 LayerNorm 让梯度容易传回去。三是高效，计算图又浅又宽，正好用上 GPU 的并行。所以他说这篇论文更该叫 “general purpose efficient optimizable computer”，而不是 Attention Is All You Need。",
              },
              {
                q: "第三段里，RNN 和 Transformer 比差在哪？为什么 Karpathy 特别强调“高效”？",
                a: "RNN 理论上也能表达任意程序，但它是串行的：先算第一个词、再算第二个词，计算图又长又细。反向传播时从 loss 到输入要走很多步，不好优化，也没法并行。Transformer 一层里所有词同时处理，从 loss 到输入只隔很少几步，还有残差通路让梯度直接流过去。高效之所以重要，是因为深度学习里规模很关键：在现有硬件上跑得快，就能把网络做得更大。",
              },
            ],
          },
          {
            type: "视频",
            title: "Transformer Neural Networks, ChatGPT's foundation, Clearly Explained!!!",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=zxQyTK8quyY",
            minutes: 36,
            scope: "全看，约 36 分钟。还是把 “Let's go” 翻译成 “Vamos”，但编码器和解码器里都没有 LSTM 了。开头 1:26 到 7:30 讲 word embedding，和 makemore 里的 embedding 表是一回事，可以快进。34:13 以后讲原论文另外加的归一化、除以 √d 等，知道有这些东西就行，C1 会细讲。",
            why: "StatQuest 注意力那集说注意力是通向 Transformer 的一步，这一集就是下一步：同一个翻译例子，把 LSTM 去掉，换成位置编码、自注意力和残差连接，每个数怎么来的还是算给你看。看的时候对照前两集：哪些部件被换掉了，哪些留了下来。",
            selfTest: [
              {
                q: "和上一集带注意力的 seq2seq 比，Transformer 去掉了什么、加了什么、留下了什么？",
                a: "去掉了编码器和解码器里的 LSTM。加了位置编码（记住词的顺序）、自注意力（编码器内部、解码器内部的词互相看）和残差连接。留下的是编码器-解码器注意力，也就是上一集的注意力，以及最后的全连接层和 softmax。",
              },
              {
                q: "没有了 LSTM，模型怎么知道词的顺序？",
                a: "靠位置编码：用一组宽窄不同的正弦、余弦曲线，按词所在的位置取值，加到这个词的 embedding 上。视频里 let's 在第 1 位，加上 (0, 1)；go 在第 2 位，加上 (−0.9, 0.4)。把 Squatch eats pizza 倒成 pizza eats Squatch，词的 embedding 换了位置，位置值不动，加起来的结果就不一样了。",
              },
              {
                q: "编码器里 let's 的自注意力值是怎么算出来的？",
                a: "用一组权重从 let's 算出 query，再用另外两组权重给每个词算出 key 和 value。let's 的 query 和 let's 自己的 key 点积是 11.7，和 go 的 key 点积是 −2.6，softmax 后约为 (1.0, 0.0)。用这两个比例对两个词的 value 加权求和，就是 let's 的自注意力值。go 的算法一样，只是换成 go 的 query。",
              },
              {
                q: "这里的 key 和 value，和上一集注意力里的有什么不同？",
                a: "上一集直接拿编码器 LSTM 的输出既当 key 又当 value，两者是同一组向量。这一集每个词的 query、key、value 分别用三组不同的权重算出来，key 和 value 就不一样了。这三组权重所有词共用，所以句子多长都能处理。",
              },
              {
                q: "为什么 Transformer 能并行，而 LSTM 不行？生成译文时也能并行吗？",
                a: "LSTM 要等上一个词算完才能算下一个。Transformer 对每个词用的是同一套计算，每个词的 embedding、位置编码、query、key、value、自注意力值都可以同时算，正好用上 GPU 的大量核心。但生成译文时还是一个词一个词地来：预测出 vamos 之后，要把它送回解码器，才能预测下一个词（这里是 EOS）。",
              },
              {
                q: "残差连接做了什么？为什么要加？",
                a: "把进入自注意力之前的值（embedding 加位置编码）直接加到自注意力的输出上。这样自注意力只需要专心找词与词之间的关系，不用同时负责保留词本身和位置的信息，网络也更容易训练。",
              },
            ],
          },
          {
            type: "论文",
            title: "Attention Is All You Need（第 1、4 节）",
            source: "Vaswani et al., 2017",
            url: "https://arxiv.org/abs/1706.03762",
            minutes: 30,
            optional: true,
            scope: "只读第 1 节 Introduction 和第 4 节 Why Self-Attention（含 Table 1），模型细节留到 C1。上面 Karpathy 第三段口头讲的就是这个论证，Table 1 把它写成了复杂度。",
            why: "Transformer 原论文，想看作者原话和具体的复杂度对比时读。",
            selfTest: [
              {
                q: "论文第 1 节指出 RNN 的根本限制是什么？",
                a: "隐藏状态 h_t 依赖 h_{t−1}，这种内在的顺序性使一个训练样本内部无法并行；序列越长问题越严重，而显存限制又让跨样本的 batch 不能无限加大。",
              },
              {
                q: "根据 Table 1，self-attention 和 RNN 的“每层复杂度”“顺序操作数”“最长路径长度”分别是多少？",
                a: "self-attention：O(n²·d)、O(1)、O(1)；RNN：O(n·d²)、O(n)、O(n)（n 是序列长度，d 是向量维度）。self-attention 可以完全并行、任意两个位置一步相连，代价是复杂度随序列长度平方增长。",
              },
              {
                q: "为什么“最长路径长度”越短，越容易学到长距离依赖？",
                a: "两个位置之间的信号（前向的信息和反向的梯度）要经过的步数越少，在传递中越不容易衰减。论文据此认为 self-attention 更容易学到长距离依赖。",
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------- C1
      {
        id: "c1",
        phase: "foundations",
        title: "Transformer 与生成",
        ready: true,
        goal:
          "建立 LLM 推理的整体心智模型：一个请求从文本进来，到一个个 token 流式返回，中间到底发生了什么。这是后面所有推理优化的地基。",
        materials: [
          {
            type: "视频",
            title: "Large Language Models explained briefly",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=LPZh9BOjkQs",
            minutes: 10,
            scope: "全看，先建立整体直觉。",
            why: "8 分钟的全景图：先知道 LLM 在做“预测下一个 token”这件事，再看细节不迷路。",
            selfTest: [
              {
                q: "视频把 LLM 描述成一个什么样的函数？聊天机器人如何用它生成一整段回复？",
                a: "给定一段文本，输出“下一个词（token）”的概率分布。聊天时把对话内容作为输入，反复预测下一个 token、按概率采样、追加到文本末尾，直到生成结束。",
              },
              {
                q: "预训练之后，为什么还需要基于人类反馈的强化学习（RLHF）？",
                a: "预训练只让模型学会续写互联网文本，并不等于一个好助手；RLHF 用人类对回答的反馈继续调整参数，让输出更符合人们想要的样子。",
              },
              {
                q: "视频说 Transformer 与之前的语言模型相比，处理文本的方式有什么关键不同？为什么这对 GPU 重要？",
                a: "不再逐词顺序读取，而是一次并行处理整段文本，用 attention 让各位置的向量互相交换上下文信息。并行计算正好发挥 GPU 的优势，这是能训练超大模型的前提。",
              },
            ],
          },
          {
            type: "视频",
            title: "Decoder-Only Transformers, ChatGPTs specific Transformer, Clearly Explained!!!",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=bQ5BoolX9Ag",
            minutes: 37,
            scope: "全看，约 37 分钟。看过 P3 最后那集 Transformer 的话，1:34 到 10:10 的 word embedding 和位置编码可以快进。重点是 10:10 到 22:35 的 masked self-attention，以及 32:14 以后普通 Transformer 和 decoder-only 的对比。",
            why: "P3 最后那集讲的是做翻译的编码器-解码器 Transformer，下面 3Blue1Brown 和后面 Karpathy 讲的 GPT 都是 decoder-only。这一集还是用小例子和具体数字，讲清两者差在哪：只留一套部件，所有注意力都换成只看自己和前面的 masked self-attention。",
            selfTest: [
              {
                q: "masked self-attention 和 P3 那集的 self-attention 有什么不同？为什么叫自回归？",
                a: "self-attention 让每个词和句子里所有的词比，包括后面的词。masked self-attention 只让每个词和自己以及前面的词比，不看后面的。视频里 what 只看自己，is 看 what 和自己，StatQuest 看前面三个词。每个词只依赖它前面的词，所以叫自回归（autoregressive）。",
              },
              {
                q: "用视频里的数：is 的 query 和自己的 key 点积是 5.9，和 what 的 key 点积是 −25.7，is 的 masked self-attention 值是什么？what 的呢？",
                a: "softmax(5.9, −25.7) ≈ (1.0, 0.0)，所以 is 的值几乎全部来自它自己的 value。what 是第一个词，只能和自己比，softmax 只有一项，一定是 1.0，所以它的 masked self-attention 值就是它自己的 value (−2.9, −1.3)。",
              },
              {
                q: "读 prompt 时，模型为什么也要给每个词预测下一个词？视频里预测对了吗？",
                a: "decoder-only 只有一套部件，读 prompt 和生成回答都用它，所以读 prompt 时每个词也会走到全连接层和 softmax。训练时可以拿这些预测和已知的下一个词比，用来更新权重；用模型生成回答时，这些预测就用不上了。视频里 what 预测出 is（对），is 预测出 what（错，应该是 StatQuest），StatQuest 预测出 EOS（对）。",
              },
              {
                q: "没有编码器-解码器注意力，生成回答时怎么记住 prompt 里的重要词（比如 don't）？",
                a: "生成时做 masked self-attention 也把 prompt 算进去：EOS 的 query 不只和自己的 key 比，也和 what、is、StatQuest 的 key 比，再对它们的 value 加权求和。prompt 在前面，本来就在“能看到”的范围里。生成出 awesome 后，把它送回同一个 embedding 层、加上第 5 个位置的位置编码，再走一遍，直到生成 EOS。",
              },
              {
                q: "普通 Transformer 和 decoder-only 有哪三点不同？",
                a: "一，普通 Transformer 用编码器读输入、用另一个解码器生成输出；decoder-only 只有一套部件。二，普通 Transformer 推理时用两种注意力：编码器里能看到全部输入的 self-attention，和编码器-解码器注意力；decoder-only 只有 masked self-attention。三，普通 Transformer 只在训练时、只对输出用 masked self-attention；decoder-only 一直用，输入和输出都用。",
              },
              {
                q: "为什么普通 Transformer 训练时，解码器也要用 masked self-attention？",
                a: "训练时已经知道正确输出是 awesome、EOS，不用等前一个词生成出来，所有输出位置可以同时算，训练更快。但这样每个位置都能看到后面的正确答案，所以要加 mask，防止它偷看。",
              },
              {
                q: "视频说原始 GPT 的输出层用了什么做法？",
                a: "没有另建一个全连接层，而是把开头的 word embedding 网络反过来用，复用同一组权重。不是所有 decoder-only 模型都这样，另一种常见做法就是单独一个全连接层。C2 里 Karpathy 复现 GPT-2 时会讲到这种权重共享。",
              },
            ],
          },
          {
            type: "视频",
            title: "Transformers, the tech behind LLMs（Deep Learning 第 5 章）",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=wjZofJX0v4M",
            minutes: 40,
            scope: "全看。重点：embedding、最后从 hidden state 到 logits（unembedding）、softmax 与 temperature。",
            why: "业内口碑最好的可视化讲解，不需要 ML 背景也能看懂。",
            selfTest: [
              {
                q: "embedding 矩阵和 unembedding 矩阵分别做什么？",
                a: "embedding：把每个 token 映射成一个高维向量（GPT-3 约 12k 维）。unembedding：把最后一个位置的向量映射成词表大小的一组分数（logits），用来预测下一个 token。",
              },
              {
                q: "softmax 的作用是什么？temperature T 变大、变小分别会怎样？",
                a: "把任意一组分数变成和为 1 的概率分布。T 越大，低分 token 获得的权重越多，分布越平坦、输出越随机；T 越小，越集中在最高分的 token 上，T → 0 时等同于总取最大值（greedy）。",
              },
              {
                q: "什么是 context size？视频中 GPT-3 的 context size 是多少？它限制了什么？",
                a: "模型一次能处理的向量（token）个数。GPT-3 是 2048。它限制了预测下一个 token 时能参考的文本长度，超出的部分模型“看不见”。",
              },
            ],
          },
          {
            type: "视频",
            title: "Attention in transformers, step-by-step（Deep Learning 第 6 章）",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=eMlx5fFNoYc",
            minutes: 40,
            scope: "全看。重点：Q / K / V 的含义、masking、multi-head。",
            why: "attention 是 KV cache、PagedAttention 等所有推理优化的直接对象，必须吃透。",
            selfTest: [
              {
                q: "用视频里的说法解释 query、key、value 各自的作用。",
                a: "query 表示当前 token 在“寻找”什么信息；key 表示每个 token 能“回答”什么。query 与 key 的点积衡量相关程度，softmax 后成为权重；再用这些权重对 value 向量加权求和，得到加回原 embedding 上的更新量。",
              },
              {
                q: "masking 是怎么实现的？为什么需要它？",
                a: "在 softmax 之前，把“后面的 token 影响前面的 token”的那些位置设成负无穷，softmax 后变成 0，且每列仍然归一化。这样训练时每个位置都在预测下一个 token，却看不到答案。",
              },
              {
                q: "什么是 multi-head attention？GPT-3 每个 block 有多少个头？",
                a: "多组各自独立的 key / query / value 映射并行运行，每组产生自己的 attention pattern，捕捉不同类型的关系，结果合并后更新 embedding。GPT-3 每个 block 有 96 个头。",
              },
              {
                q: "为什么 attention 的计算量随上下文长度平方增长？生成新 token 时也是这样吗？",
                a: "attention pattern 是 n × n 的：每一对 token 都要算一次 query·key，所以一次处理整段文本是 O(n²)。但生成一个新 token 时，只需算新 token 与之前 n 个 token 的分数，是 O(n)——前提是缓存了之前的 key / value，这就是 KV cache。",
              },
            ],
          },
          {
            type: "视频",
            title: "Mastering LLM Inference Optimization: From Theory to Cost Effective Deployment",
            source: "Mark Moyou（NVIDIA）· AI Engineer World's Fair",
            url: "https://www.youtube.com/watch?v=9tvJ_GYJA-o&t=166s",
            minutes: 15,
            scope: "只看 2:46 到 14:44，约 12 分钟。讲一个 prompt 进入 GPU 后怎样 tokenize、prefill、一次生成一个 token、再 detokenize，以及 KV cache 为什么是 LLM 的“记忆”。链接会从 2:46 开始播放。14:44 以后的显存估算和指标留到 C3。",
            why: "NVIDIA 推理架构师从部署的角度把前面学的结构串起来，引出 prefill、decode 和 KV cache 这几个后面每个周期都会用到的概念。",
            selfTest: [
              {
                q: "一个请求从文本到返回第一个 token，依次经过哪些步骤？",
                a: "先 tokenize 成 token ID，再查出每个 token 的 embedding，整个 prompt 变成一个矩阵放到 GPU 上。然后是 prefill，对整个 prompt 一次性算完 attention，得到第一个输出 token。之后一次生成一个 token，最后 detokenize 回文字。第一个 token 出来之前，要先把整个 prompt 处理一遍。",
              },
              {
                q: "prefill 和之后逐个生成 token 的阶段，在矩阵运算上有什么不同？",
                a: "prefill 一次处理整个 prompt，做的是矩阵乘矩阵。之后每一步只处理一个新 token，做的是向量乘矩阵。后者很难把 GPU 的算力用满，C3 会算清楚为什么。",
              },
              {
                q: "KV cache 存的是什么？没有它会怎样？",
                a: "每个 token 在每一层算出的 key 和 value，相当于模型对前文的“记忆”。没有它，每生成一个新 token，都要把整个 prompt 和已经生成的部分重新算一遍。有了它，只需要为新 token 计算，再让它和缓存里的所有 key、value 做 attention。",
              },
              {
                q: "为什么说 token 不等于单词？",
                a: "tokenizer 是在预训练数据上找出的一组能高效表示文本的字符片段。一个 token 有时是整个词，更常见的是词的一部分或者符号，平均约 4 个字符。每个模型有自己的词表，演讲里提到 Llama 的词表约 12.8 万个 token。",
              },
            ],
          },
          {
            type: "文档",
            title: "How does an LLM work?",
            source: "LLM Inference Handbook",
            url: "https://handbook.modular.com/llm-inference-basics/how-does-llm-inference-work/",
            minutes: 30,
            optional: true,
            scope: "上面演讲的文字版。重点看 prefill 与 decode 两个阶段、context window，以及 FAQ 里的 sampling。",
            why: "比演讲多讲了停止生成的条件和 context window。",
            selfTest: [
              {
                q: "一个请求从文本到返回第一个 token，依次经过哪些步骤？",
                a: "tokenize → token IDs → embedding（加上位置信息，如 RoPE）→ N 层 Transformer（self-attention + MLP）→ 最后一个位置的 hidden state 经输出层得到词表大小的 logits → 按采样策略选出 token → detokenize。第一个 token 出来之前要把整个 prompt 处理一遍，这就是 prefill。",
              },
              {
                q: "文中把推理分成哪两个阶段？各做什么？",
                a: "prefill：并行处理整个输入 prompt，计算并缓存各 token 的 K / V，产出第一个输出 token。decode：基于已有序列每次生成一个新 token 并追加，循环直到满足停止条件。",
              },
              {
                q: "文中列出的停止生成的条件有哪些？",
                a: "达到最大 token 数上限；生成了停止词（stop word）；出现特殊的结束 token（end-of-sequence）。生成的 token 最后再解码回可读文本。服务端还要处理客户端断开或取消。",
              },
              {
                q: "什么是 context window？多轮对话里它为什么会越用越满？",
                a: "模型一次推理能处理的 token 数。多轮对话每一轮都要把完整历史重新发给模型来保持连贯，所以历史越长，占用越多，也越慢、越贵。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS224N 2023 · Lecture 11: Natural Language Generation",
            source: "Stanford CS224N · Xiang Lisa Li",
            url: "https://www.youtube.com/watch?v=N9L32bFieEY&t=793s",
            minutes: 30,
            scope: "只看 13:13 到 40:30 讲解码的部分，约 27 分钟，包括 greedy 和 beam search、重复问题、随机采样、top-k、top-p、temperature 和重排序。链接会从 13:13 开始播放。后面讲训练和评估的部分可以跳过。",
            why: "斯坦福 NLP 课里专门讲解码算法的一段，把 temperature、top-k、top-p 这些 API 参数背后的取舍讲得很清楚。",
            selfTest: [
              {
                q: "greedy 和 beam search 适合什么任务？用在开放式生成上有什么问题？",
                a: "两者都在找概率最高的序列，beam search 每一步保留 k 个候选，搜得更广。它们适合翻译、摘要这类答案比较确定的任务。用在开放式生成上，最可能的文本往往很重复，而且重复得越多模型越有把握，会自我强化。换 Transformer 或者把模型做大都解决不了。",
              },
              {
                q: "n-gram blocking 怎样减少重复？有什么副作用？",
                a: "不允许同一个 n-gram 出现两次。比如 n = 3 时已经出现过 “I am happy”，再遇到 “I am” 就把 happy 的概率设为 0。副作用是人名这类本该多次出现的内容也会被禁掉。",
              },
              {
                q: "直接按概率采样有什么问题？top-k 怎样解决，又有什么不足？",
                a: "词表很大，尾部大量低概率的词加起来仍有不小的概率，容易抽到离谱的词，这叫重尾分布。top-k 只在概率最高的 k 个词里采样。但 k 是固定的，分布平坦时会砍掉很多合理的词，分布尖锐时又会留下不合理的词。",
              },
              {
                q: "top-p 为什么说是“自适应的 k”？它能省计算吗？",
                a: "它在累计概率达到 p 的最小词集合里采样。分布平坦时候选多，分布尖锐时候选少，k 随分布自动调整。它不能省计算，仍然要对整个词表算 softmax，才知道累计概率。",
              },
              {
                q: "temperature τ 是怎样起作用的？τ → 0 意味着什么？",
                a: "先把每个分数除以 τ 再做 softmax。它不改变词的排序，只改变差距。τ > 1 分布更平坦，输出更多样。τ < 1 分布更尖锐。τ → 0 时几乎全部概率集中在分数最高的词上，等同于 greedy。它可以和 top-k、top-p 一起用。",
              },
            ],
          },
          {
            type: "文章",
            title: "How to generate text: using different decoding methods",
            source: "Hugging Face",
            url: "https://huggingface.co/blog/how-to-generate",
            minutes: 30,
            optional: true,
            scope: "上面那一讲的代码版。精读 Greedy Search、Beam search、Sampling、Top-K、Top-p 几节。CS224N 那一讲只说 beam search 在第 7 讲讲过、没有展开，这里的 Beam search 一节有图，正好补上。",
            why: "用 transformers 库的 generate() 参数逐个演示，想对照 API 时读。",
            selfTest: [
              {
                q: "greedy search 的主要问题是什么？",
                a: "每一步只取概率最高的词，容易错过“藏在一个低概率词后面”的高概率整句；而且输出很快就开始重复。",
              },
              {
                q: "beam search 如何改进 greedy？它在开放式生成里又有什么问题？",
                a: "每一步保留概率最高的 num_beams 个候选序列，最终选整体概率最高的，不容易错过高概率序列。但仍然容易重复（可用 n-gram 惩罚缓解），在故事、对话这类开放式生成里输出偏平淡——人写的文本并不总是选最高概率的词。",
              },
              {
                q: "top-k 和 top-p（nucleus）采样有什么区别？为什么说 top-p 更“自适应”？",
                a: "top-k 固定只在概率最高的 k 个词里采样；top-p 在累计概率超过 p 的最小词集合里采样。分布尖锐时 top-p 的候选很少，分布平坦时候选很多，能随分布形状自动调整，top-k 做不到。",
              },
              {
                q: "temperature 在采样里起什么作用？temperature → 0 意味着什么？",
                a: "在 softmax 之前缩放 logits：调低让分布更尖锐（高概率词更容易被选中），调高让分布更平坦、更随机。temperature → 0 等同于 greedy。注意：即使 greedy，批处理方式和浮点运算顺序也可能让输出不完全确定。",
              },
            ],
          },
          {
            type: "工具",
            title: "Tiktokenizer",
            source: "在线 tokenizer 可视化",
            url: "https://tiktokenizer.vercel.app/",
            minutes: 15,
            scope: "动手玩：分别输入一段英文、意思相同的中文、一段代码、一串长数字，对比 token 数；再切换不同模型对比。",
            why: "直观理解为什么计费和限流都按 token 算，而不是按字符。",
            selfTest: [
              {
                q: "你测到的英文、同义中文、代码、长数字分别是多少 token？哪种最“费 token”？",
                a: "开放题，以你的实测为准。延伸思考：计费、限流、上下文长度为什么都按 token 而不是按字符算？因为模型的计算量和显存占用与 token 数直接相关：prefill 随输入 token 数增长，decode 每一步产出一个 token。",
              },
              {
                q: "同一段文本换成不同模型的 tokenizer，token 数一样吗？这对估算成本意味着什么？",
                a: "一般不一样，取决于各自的词表。估算成本、限流和上下文占用时，必须用目标模型对应的 tokenizer，不能拿别的模型的数字套用。",
              },
            ],
          },
          {
            type: "视频",
            title: "Let's build the GPT Tokenizer",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=zduSFxRajkE",
            minutes: 40,
            optional: true,
            scope: "只看前 40 分钟左右（讲完 BPE 算法即可），理解动机。",
            why: "tokenizer 的权威讲解；深挖细节对推理平台岗位不是必需。",
            selfTest: [
              {
                q: "为什么不直接把每个字符或每个字节当作一个 token？",
                a: "序列会变得很长：attention 的计算量随长度增长，上下文窗口也被浪费。BPE 在“词表大小”和“序列长度”之间做折中。",
              },
              {
                q: "BPE 的基本做法是什么？",
                a: "从 UTF-8 字节开始，反复找出出现最频繁的相邻 token 对，合并成一个新 token，直到达到目标词表大小。",
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------- C2
      {
        id: "c2",
        phase: "foundations",
        title: "手写玩具 GPT + KV cache",
        ready: true,
        goal:
          "亲手实现一个最小 GPT，并给它加上 KV cache。理解 KV cache 存了什么、省了什么、代价是什么——它是推理系统里最核心的数据结构。",
        materials: [
          {
            type: "视频",
            title: "The matrix math behind transformer neural networks, one step at a time!!!",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=KphmOJnLAdI",
            minutes: 24,
            scope: "全看，约 24 分钟，建议在跟 Karpathy 写代码之前看。还是 P3 那个 “Let's go → Vamos” 的编码器-解码器 Transformer，只是把一个词一个词分开算的步骤改写成矩阵乘法。重点是 4:28 到 12:09 的 self-attention 和 15:33 到 20:18 的 masked self-attention。",
            why: "StatQuest 前几集都是一个词一个词地算，Karpathy 的代码则是整句一起做矩阵乘法。这一集正好接在中间：Q、K、V 怎样一次算出来，为什么是 Q 乘 K 的转置，为什么除以 √d_k，mask 为什么填负无穷，每一步都对应 Karpathy 代码里的一行。",
            selfTest: [
              {
                q: "怎样一次算出所有词的 query？",
                a: "把每个词的 embedding 加位置编码排成一个矩阵，一行一个词，乘以 query 的权重矩阵，结果每一行就是一个词的 query。key 和 value 也一样，各用自己的权重矩阵。视频里 SOS 那一行算出的 query 是 (2.61, 0.36)。",
              },
              {
                q: "为什么是 Q 乘以 K 的转置？乘出来的矩阵是什么？",
                a: "Q 的第 i 行是第 i 个词的 query，Kᵀ 的第 j 列是第 j 个词的 key，矩阵乘法的第 (i, j) 个元素就是两者的点积。所以 QKᵀ 一次算出了所有 query 和所有 key 两两之间的相似度。视频里 SOS 的 query 和 SOS、let's、go 的 key 分别得到 −4.49、2.05、−27.4。",
              },
              {
                q: "除以 √d_k、按行 softmax、再乘 V，分别做了什么？",
                a: "d_k 是每个词 key 的维度，这里是 2，所以除以 √2。视频说这样缩放并不能把数值压到固定范围，但原作者发现能提升效果。按行 softmax 让每一行加起来是 1，第 i 行就是第 i 个词分给各个词的比例。再乘 V，每一行就是按这些比例对 value 加权求和，得到这个词的注意力值。",
              },
              {
                q: "训练时解码器为什么能一次算完所有输出位置？mask 怎样防止偷看？",
                a: "训练时已知正确输出是 vamos、EOS，用 teacher forcing 把 SOS 和 vamos 同时送进解码器，所有矩阵一次算完。但推理时 SOS 那一步还不知道后面是 vamos，所以训练时也不能让 SOS 看到 vamos。做法是在缩放后的相似度矩阵上加一个 mask：要保留的位置加 0，要忽略的位置加负无穷，softmax 之后这些位置的比例就是 0。这就是 Karpathy 代码里 `masked_fill(tril == 0, float('-inf'))` 那一行。",
              },
              {
                q: "编码器-解码器注意力写成矩阵后，和 self-attention 有什么区别？",
                a: "计算步骤完全一样，只是 Q 由解码器的值乘它自己的权重矩阵得到，K 和 V 由编码器的输出乘另外两组权重矩阵得到。",
              },
            ],
          },
          {
            type: "视频",
            title: "Let's build GPT: from scratch, in code, spelled out.",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=kCc8FmEb1nY",
            minutes: 180,
            scope:
              "视频本身 1 小时 56 分；这里的时长按跟着敲代码、跑训练估算，约 3 小时。全看并跟着敲代码，从 bigram 模型一路做到完整的 Transformer block。没有 GPU 时把模型调小（例如 n_layer=4、n_embd=64），但 block_size 建议保留 256，方便后面测较长序列；CPU 或 Colab 免费版都能跑。",
            why: "业内公认最好的“从零实现”教程，跟着写一遍比读十篇文章都管用。",
            selfTest: [
              {
                q: "视频里 self-attention 的“数学技巧”是什么？如何用一次矩阵乘法实现“每个位置只对过去做加权平均”？",
                a: "构造下三角矩阵（tril），把上三角（未来位置）填成负无穷，按行 softmax 得到权重，再与 value 相乘。一次矩阵乘法就完成了所有位置的加权聚合，而且看不到未来。",
              },
              {
                q: "为什么 attention 分数要除以 √head_size？",
                a: "否则点积的方差会随维度增大，softmax 输入过大就会变得非常尖锐（接近 one-hot），每个位置几乎只关注一个 token，训练初期尤其不稳定。缩放后方差保持在 1 左右。",
              },
              {
                q: "一个 Transformer block 由哪两部分组成？残差连接和 LayerNorm 起什么作用？",
                a: "self-attention（token 之间交流信息）+ feed-forward（每个 token 各自计算）。残差连接让梯度能直通，深层网络更容易训练；LayerNorm 稳定每层输入的分布（视频里用的是 pre-norm）。",
              },
              {
                q: "generate 函数里为什么要把输入裁剪到最后 block_size 个 token？",
                a: "位置嵌入表只有 block_size 个位置，序列再长就无法索引；模型训练时也只见过这么长的上下文。",
              },
            ],
          },
          {
            type: "代码",
            title: "karpathy/ng-video-lecture",
            source: "GitHub",
            url: "https://github.com/karpathy/ng-video-lecture",
            minutes: 15,
            scope: "视频对应的完整代码（gpt.py），卡住时对照；重点读 generate()。",
            why: "官方配套代码，避免被自己的小 bug 卡太久。",
            selfTest: [
              {
                q: "读 gpt.py 的 generate()：每生成一个 token，模型要对多少个 token 做前向计算？最后用到了哪部分输出？",
                a: "每一步都对整个（裁剪后的）序列做完整前向，却只取最后一个位置的 logits（logits[:, -1, :]）来采样。前面位置的计算每一步都在重复——这正是 KV cache 要消除的浪费。",
              },
              {
                q: "照这种写法，生成第 t 个 token 的计算量大约与什么成正比？加了 KV cache 之后呢？",
                a: "无缓存时每一步都对全部 t 个 token 做前向：线性层 O(t)，attention O(t²)；生成 n 个 token 累计约为线性层 O(n²)、attention O(n³)。有缓存后每一步只处理 1 个新 token：线性层 O(1)，attention O(t)；累计约为线性层 O(n)、attention O(n²)。",
              },
            ],
          },
          {
            type: "视频",
            title: "Let's reproduce GPT-2 (124M) · parameter sharing wte and lm_head",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=l8pRSuU81PU&t=3974s",
            minutes: 10,
            optional: true,
            scope:
              "只看 1:06:14 到 1:13:47 这一段，讲输入 embedding（wte）和输出层（lm_head）共用同一份权重。看完对照两份代码：本周期跟写的 ng-video-lecture/gpt.py 里 lm_head 是单独的一层；nanoGPT 的 model.py 里有一行 `self.transformer.wte.weight = self.lm_head.weight`。《Attention Is All You Need》第 3.4 节也写了同样的做法。",
            why: "解释输出层为什么可以复用 embedding 表，以及它能省下多少参数。这也是读 GPT-2 类模型代码时经常遇到的一行。",
            selfTest: [
              {
                q: "输出层算出的第 j 个 logit 是什么？共享权重之后它又是什么意思？",
                a: "输出层的第 j 个 logit 是最后一层的向量 h 与输出权重中 token j 对应的那个向量的点积，衡量 h 与 token j 有多像。共享权重后，这个向量就是 token j 的输入 embedding，logit_j = h · C[j]，意思是“模型预测出的向量与 token j 的 embedding 有多像”。",
              },
              {
                q: "GPT-2（124M）共享这一张表能省下多少参数？",
                a: "词表 50257、向量维度 768，一张表约 50257 × 768 ≈ 3860 万个参数，约占整个模型 1.24 亿参数的三成。",
              },
              {
                q: "共享权重有什么前提？为什么说它在意思上也说得通？",
                a: "最后一层输出的向量维度必须和 embedding 的维度相同，GPT 里两者都是 n_embd。意思相近的 token，作为输入时向量应该相近，作为输出时分数也应该相近，用同一个向量正好同时满足这两点。",
              },
            ],
          },
          {
            type: "代码",
            title: "karpathy/llama2.c · run.c",
            source: "GitHub",
            url: "https://github.com/karpathy/llama2.c/blob/master/run.c",
            minutes: 30,
            scope:
              "Karpathy 用纯 C 写的 Llama 2 推理，全文约 970 行，只读三处：`RunState` 里的 `key_cache` / `value_cache`（第 62–64 行，在 `malloc_run_state` 里一次 calloc 好）；`forward()` 的注意力部分（第 231–327 行，第 322 行的 `wo` 就是 W_O，第 325 行是残差）；`generate()` 的主循环（第 729–773 行）。RMSNorm、RoPE、GQA 的细节先跳过，也不用编译运行。",
            why: "Karpathy 没有专门讲 KV cache 的视频，这份代码是他写的最小实现：缓存按最大长度预先分配，每一步把新 token 的 k、v 写进第 pos 格，注意力再从缓存里读 0..pos。自己给玩具 GPT 加 KV cache 时，可以逐行对照。",
            selfTest: [
              {
                q: "`forward(token, pos)` 一次处理几个 token？新 token 的 k、v 存到哪里？",
                a: "一次只处理一个 token。第 256–257 行让 `s->k`、`s->v` 直接指向缓存里第 l 层、第 pos 个位置的那一格，第 261–262 行的矩阵乘法把结果写进去，算完就已经缓存好了，不需要拼接。",
              },
              {
                q: "为什么 `forward()` 里找不到 causal mask？",
                a: "第 290 行和第 309 行的循环只跑 t = 0..pos，pos 之后的位置还没写，根本不会被读到。每次只算当前 token 这一行，“只看过去”由循环范围保证，起的就是 mask 的作用。",
              },
              {
                q: "为什么缓存 K、V，却不缓存 Q？",
                a: "新 token 的 q 只在这一步用一次：和缓存里 0..pos 的 k 做点积（第 296 行），再对 v 加权求和（第 316 行）。旧 token 的 q 以后再也用不到；k、v 则每一步都要被后面的 token 读，所以要存。",
              },
              {
                q: "`generate()` 怎样处理 prompt？和一次性 prefill 有什么区别？",
                a: "逐个 token 喂：pos 还在 prompt 范围内时（第 753–755 行）不采样，直接把下一个 prompt token 当作输入，一步步把 prompt 的 k、v 填进缓存。结果和一次 prefill 相同，但 prompt 的矩阵乘法没法并行做完，prompt 越长越慢。真实的推理引擎（比如下面的 nanochat）会一次性 prefill。",
              },
              {
                q: "stories15M（dim 288、6 层、上下文 256、float32）启动时为 KV cache 预留了多少内存？这说明了什么代价？",
                a: "2 × 6 层 × 256 × 288 × 4 字节 ≈ 3.4 MiB。不管 prompt 多短都按最大长度预留，层数越多、上下文越长占得越多，KV cache 随两者线性增长。按最大长度预留造成的浪费，正是 C5 的 PagedAttention 要解决的问题。",
              },
            ],
          },
          {
            type: "代码",
            title: "karpathy/nanochat · engine.py",
            source: "GitHub",
            url: "https://github.com/karpathy/nanochat/blob/master/nanochat/engine.py",
            minutes: 30,
            optional: true,
            scope: "看 KVCache 类（prefill / advance / reset）和 Engine.generate 的生成循环。注意力那一步在 gpt.py 里交给 FlashAttention 的 `flash_attn_with_kvcache`，由它原地更新缓存，细节不用深究。",
            why: "Karpathy 的完整小型 ChatGPT 实现，engine.py 就是一个极简推理引擎的雏形。",
            selfTest: [
              {
                q: "KVCache.prefill(other) 是做什么用的？为什么这样设计？",
                a: "把另一个缓存里已有的 K / V 复制进来。Engine 先用 batch = 1 对 prompt 做一次 prefill，再把这份缓存复制给 num_samples 行并行采样——prompt 只需计算一次。",
              },
              {
                q: "KVCache 为什么要预先按最大长度分配张量，再用 advance() 移动位置？",
                a: "避免每一步都拼接、重新分配张量：缓存一次分配好，每一步只往对应位置写入，再推进位置计数。这和 llama2.c 一次 calloc 好、按 pos 写入是同一个思路，只是换成了张量，并用 `cache_seqlens` 记录每一行写到了哪里。",
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------- C3
      {
        id: "c3",
        phase: "foundations",
        title: "推理算术",
        ready: true,
        goal:
          "学会用纸笔估算推理性能：显存够不够、能撑多少并发、延迟下限是多少。面试里的推理系统设计题，几乎都从这种估算开始。",
        materials: [
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 10: Inference",
            source: "Stanford CS336 · Percy Liang",
            url: "https://www.youtube.com/watch?v=fcgPYo3OtV0",
            minutes: 45,
            scope: "看 0:00 到 43:40，约 44 分钟，包括推理的几个指标、矩阵乘法的 arithmetic intensity、KV cache、prefill 和生成两个阶段各自的 intensity、用 Llama 2 13B 估算延迟和吞吐，以及 GQA。43:40 以后讲 MLA、局部注意力、量化、投机解码、continuous batching 和 PagedAttention，留到阶段二的相关周期再看。",
            why: "斯坦福 CS336 里专门讲推理的一课。用和 kipply、Scaling Book 同一套方法，也就是数 FLOPs 和搬运的字节数，推出 decode 为什么受带宽限制、batch 为什么重要。一课覆盖了下面几篇选读的核心内容。",
            selfTest: [
              {
                q: "什么是 arithmetic intensity？B × D 的矩阵乘以 D × F 的权重，B 远小于 D 和 F 时，intensity 约是多少？H100 的临界值是多少？",
                a: "计算量（FLOPs）除以搬运的字节数。这个矩阵乘法要做 2BDF 次运算，搬运 2BD + 2DF + 2BF 个字节，B 很小时 intensity 约等于 B。H100 的临界值是 989e12 / 3.35e12 ≈ 295，intensity 高于它是算力受限，低于它是带宽受限。B = 1 时就是矩阵乘向量，intensity 只有 1，生成阶段基本就是这种情况。",
              },
              {
                q: "不用 KV cache 时，生成 T 个 token 的计算量是什么量级？KV cache 每个序列要存多少字节？",
                a: "每生成一个 token 都要把全部历史重新过一遍模型，一次前向是 O(T²)，生成 T 个就是 O(T³)。每个序列的 KV cache = 序列长度 S × KV 头数 × 每个头的维度 × 层数 × 2（K 和 V）× 2（bf16 每个数 2 字节）。",
              },
              {
                q: "为什么 prefill 是算力受限，生成是带宽受限？为什么加大 batch 能帮 MLP，却帮不了 attention？",
                a: "MLP 的 intensity 约等于 B·T。prefill 时 T 就是 prompt 长度，很容易超过临界值。生成时 T = 1，只能靠同时处理的请求数 B 撑起来。attention 在生成时 intensity 小于 1，而且和 B 无关。原因是 MLP 的权重被所有请求共享，而 attention 里每个请求都要读自己的 KV cache，没有可以共享的部分。",
              },
              {
                q: "按课上 Llama 2 13B 在单张 H100 上的估算，batch 从 1 增大到 256，延迟、吞吐和显存怎样变化？",
                a: "每一步的延迟约等于（权重 + B × 每个序列的 KV cache）÷ 显存带宽，吞吐 = B ÷ 延迟。B = 1 时约 8 ms 生成一个 token，每秒约 124 个。B 增大后吞吐上升、延迟变差，而且吞吐的增长越来越慢。B = 256 时显存约需 240 GB，单卡放不下。另外，复制 M 份模型并行服务，延迟不变，吞吐变成 M 倍。",
              },
              {
                q: "TTFT 主要由哪个阶段决定？课上说 batch 大小对 TTFT 和吞吐各有什么影响？为什么拼 batch 对 prefill 和对生成的效果不一样？",
                a: "TTFT 基本就是 prefill 的时间，课上说它是算力受限的，想降低 TTFT 可以减小 batch，想提高吞吐就要增大 batch，两者是权衡。原因在于两个阶段的瓶颈不同：prefill 一个 prompt 就能把算力用满，一步里塞进的 prompt token 越多，这一步越慢，大家的 TTFT 都变长，吞吐却不会提高；生成阶段受带宽限制，batch 越大，读一次权重服务的请求越多，吞吐提高很多，代价是每一步稍慢。实际系统里，vLLM 每一步设一个 token 预算，先放所有 decode 请求，剩下的预算给 prefill，长 prompt 切块分几步做（chunked prefill，C4）；PD 分离则把两个阶段放到不同的 GPU 上分别配置（C9）。",
              },
              {
                q: "MHA、MQA、GQA 有什么区别？GQA 对推理有什么好处？",
                a: "MHA 的每个 query 头都有自己的一组 K、V 头。MQA 让所有 query 头共享一组 K、V。GQA 介于两者之间，把 N 个 query 头分成 K 组，每组共享一组 K、V。KV cache 因此缩小为原来的 K/N，同样的显存能放更大的 batch，吞吐更高，论文的实验显示精度基本不变。Llama 3 就采用了 GQA。",
              },
            ],
          },
          {
            type: "文章",
            title: "Transformer Inference Arithmetic",
            source: "kipply",
            url: "https://kipp.ly/transformer-inference-arithmetic/",
            minutes: 120,
            optional: true,
            scope:
              "推理估算的经典入门文，和上面那一课是同一套方法。精读 kv cache、capacity、latency calculations、batch sizes 四节，model parallelism 略读，flops counting 及之后可以跳过。注意文中的 KV cache 公式按“所有头都有 K / V”计算，现代模型要换成 KV 头数（见 GQA）。",
            why: "业内被广泛引用，比视频多讲了多卡张量并行时的延迟和通信开销。",
            selfTest: [
              {
                q: "写出文中每个 token 的 KV cache 字节数公式。现代模型（如 Llama 3）套用时要改什么？",
                a: "2 · 2 · n_layers · n_heads · d_head：第一个 2 是 K 和 V，第二个 2 是 16-bit 的字节数。使用 GQA 的模型只有少量 KV 头，要把 n_heads 换成 KV 头数，否则会高估好几倍。",
              },
              {
                q: "文中的 “208” 是怎么算出来的？它意味着什么？",
                a: "A100 的算力 312e12 FLOPs/s 除以显存带宽 1.5e12 bytes/s ≈ 208。意思是：加载一次权重，处理 1 个 token 和处理最多约 208 个 token 花的时间差不多；低于这个数是带宽受限，高于是算力受限。",
              },
              {
                q: "按文中思路，batch = 1 时生成一个 token 的延迟下限怎么估算？",
                a: "带宽受限时，延迟 ≈ 把全部权重读一遍的时间 = 参数量 × 2 bytes / 显存带宽。多卡时用总带宽，并加上卡间通信开销。",
              },
              {
                q: "70B 模型用 BF16 为什么至少需要 2 张 80 GB 的卡？多卡带来什么额外开销？",
                a: "权重约 140 GB，大于单卡 80 GB。张量并行切分后，每一层都需要卡间 all-reduce 通信，通信带宽和延迟成为新的开销；但多卡带宽叠加，也能降低单 token 延迟。",
              },
            ],
          },
          {
            type: "书·章节",
            title: "How To Scale Your Model · All About Rooflines",
            source: "Google DeepMind",
            url: "https://jax-ml.github.io/scaling-book/roofline/",
            minutes: 45,
            optional: true,
            scope: "想系统了解 roofline 图时读前半部分，讲 arithmetic intensity、roofline 图和矩阵乘法的例子。",
            why: "“计算受限 vs 带宽受限”的标准分析框架，后面所有优化都用这套语言。",
            selfTest: [
              {
                q: "什么是 arithmetic intensity？硬件的“临界 intensity”怎么算？",
                a: "arithmetic intensity = 计算量（FLOPs）/ 数据搬运量（字节）。硬件临界值 = 峰值算力 / 显存带宽（H100 BF16 约 989e12 / 3.35e12 ≈ 295）。低于它是带宽受限，高于它是算力受限。",
              },
              {
                q: "B × D 的矩阵乘 D × F 的权重矩阵，为什么 B 很小时一定是带宽受限？这和 decode 有什么关系？",
                a: "FLOPs ≈ 2BDF，搬运字节 ≈ 2(BD + DF + BF)。B 远小于 D、F 时，主要成本是读取权重 DF，intensity ≈ B。B 小于硬件临界值就是带宽受限——decode 时 B 就是一个 batch 里同时生成的 token 数。",
              },
            ],
          },
          {
            type: "书·章节",
            title: "How To Scale Your Model · All About Transformer Inference",
            source: "Google DeepMind",
            url: "https://jax-ml.github.io/scaling-book/inference/",
            minutes: 90,
            optional: true,
            scope:
              "CS336 那一课引用的就是这一章。精读 What do we actually want to optimize?、Linear operations: what bottlenecks us?、What about attention?、Theoretical estimates for LLM latency and throughput、What about memory? 这五节。",
            why: "把 roofline 套到 LLM 推理上，推导出 decode 为什么慢、batch 为什么重要。",
            selfTest: [
              {
                q: "为什么 decode 是带宽受限，而 prefill 是计算受限？",
                a: "decode 每一步每个请求只算 1 个 token，却要把全部权重读一遍：batch = 1 时 intensity ≈ 1，远低于硬件临界值。prefill 一次处理成百上千个 token，同一份权重被复用很多次，intensity 高，能吃满算力。",
              },
              {
                q: "为什么 decode 时线性层可以靠增大 batch 变成算力受限，attention 却不行？",
                a: "线性层的权重被 batch 里所有请求共享，batch 越大复用越多，intensity ≈ batch。attention 部分每个请求都要读自己的 KV cache，没有共享，intensity 低且恒定——所以生成阶段的 attention 基本总是带宽受限。",
              },
              {
                q: "增大 batch 对吞吐和单个请求的延迟分别有什么影响？",
                a: "在带宽受限区间，batch 增大几乎不增加每一步耗时，吞吐近似线性提升；越过拐点后每一步耗时随 batch 增长，单请求延迟变差。同时 KV cache 随 batch 线性增长，显存往往先成为上限。推理服务本质上是在延迟约束下尽量把 batch 做大。",
              },
            ],
          },
          {
            type: "视频",
            title: "Mastering LLM Inference Optimization: From Theory to Cost Effective Deployment",
            source: "Mark Moyou（NVIDIA）· AI Engineer World's Fair",
            url: "https://www.youtube.com/watch?v=9tvJ_GYJA-o&t=884s",
            minutes: 10,
            scope: "接着 C1 看过的部分，看 14:44 到 23:07，约 8 分钟，讲显存的粗略估算、TTFT 和 token 间延迟等指标、四种输入输出长度组合，以及在负载下怎样看这些指标。链接会从 14:44 开始播放。",
            why: "NVIDIA 架构师讲生产部署时实际盯的指标和显存账，和 CS336 的理论估算互相对照，C7 压测时也会用到。",
            selfTest: [
              {
                q: "演讲里估算显存的经验法则是什么？Llama 8B 放在一张 20 GB 显存的卡上，还剩多少给 KV cache？",
                a: "参数量（以十亿计）乘以 2，约等于 FP16 权重占用的 GB 数。8B 模型约 16 GB，只剩约 4 GB 给 KV cache。GPU 显存里除了模型权重，就是各个请求的 token 的 KV cache。",
              },
              {
                q: "TTFT、token 间延迟和总生成时间分别量的是什么？",
                a: "TTFT 是从请求到第一个 token 的时间，主要反映 prefill 处理 prompt 的速度。token 间延迟是之后相邻两个 token 之间的间隔，反映 decode 的速度。总生成时间是从请求到整个回答结束，约等于 TTFT + token 间延迟 × (输出 token 数 − 1)。",
              },
              {
                q: "四种输入输出长度组合里，哪种最占资源？为什么要统计线上请求的 ISL / OSL 分布？",
                a: "长输入、长输出最占资源。prefill 时间长，KV cache 占得多，生成又长，同一张卡上能同时服务的请求最少。线上请求的长度各不相同，基准测试往往只挑一两种组合。统计真实的输入长度（ISL）和输出长度（OSL）分布，才能定下最大长度，估算并发和成本，并据此配置推理引擎。",
              },
              {
                q: "在负载下看 token 间延迟和 TTFT 的曲线，什么样算好？",
                a: "token 间延迟随生成位置的变化应该基本平稳。序列越长波动越大，说明系统在高负载下吃不消。TTFT 随输入 token 数增长，这条线的斜率越平越好。",
              },
            ],
          },
          {
            type: "文档",
            title: "Key metrics for LLM inference",
            source: "LLM Inference Handbook",
            url: "https://handbook.modular.com/llm-inference-basics/llm-inference-metrics/",
            minutes: 20,
            optional: true,
            scope: "上面演讲的文字版，定义更严谨。全文讲 TTFT、TPOT、吞吐、goodput，以及延迟与吞吐的权衡。",
            why: "比演讲多讲了 goodput 和 P99，面试时会用到这些指标的准确定义。",
            selfTest: [
              {
                q: "TTFT、TPOT 和端到端延迟（E2EL）之间是什么关系？",
                a: "TPOT = (E2EL − TTFT) / (输出 token 数 − 1)，也就是 E2EL ≈ TTFT + TPOT × (输出 token 数 − 1)。",
              },
              {
                q: "goodput 和 throughput 有什么区别？为什么生产上更看重 goodput？",
                a: "throughput 只看单位时间处理了多少；goodput 只统计满足 SLO（如 TTFT、TPOT 达标）的请求。一味加大 batch 能抬高 throughput，但如果很多请求超出延迟要求，对用户就没有价值。",
              },
              {
                q: "为什么看延迟要看 P99，而不是只看平均值？聊天产品和离线批处理各自最关心哪些指标？",
                a: "平均值会掩盖长尾，P99 反映最慢那 1% 用户的体验；LLM 推理里排队、长 prompt 很容易造成长尾。聊天产品最关心 TTFT 和 TPOT；离线批处理最关心吞吐和单位成本。",
              },
            ],
          },
          {
            type: "文档",
            title: "Calculating GPU memory for serving LLMs",
            source: "LLM Inference Handbook",
            url: "https://handbook.modular.com/getting-started/calculating-gpu-memory-for-llms/",
            minutes: 15,
            optional: true,
            scope: "演讲里显存估算的展开版，可以试用页面里的计算器。",
            why: "快速估算显存的工程经验公式，和 kipply 的精确算法互相印证。",
            selfTest: [
              {
                q: "文中的显存经验公式是什么？为什么它对长上下文不够准？",
                a: "Memory (GB) = P × (Q / 8) × (1 + Overhead)，P 是参数量（十亿），Q 是位宽。Overhead 是一个固定百分比，而 KV cache 随序列长度、batch 和并发线性增长，长上下文需要的余量远超常见的 10–30%。",
              },
              {
                q: "文中提醒的硬件精度限制是什么？比如 A100 能原生跑 FP8 吗？",
                a: "不能。A100（Ampere）支持 INT8，但硬件不支持 FP8；原生 FP8 需要 Hopper、Ada 或更新的架构。选量化方案前要先确认 GPU 支持。",
              },
              {
                q: "Llama 3 70B 部署在 8 张 H100 上、每个请求 4K 上下文时，KV cache 显存大约够 325 个请求并发（见本周期最后一份材料的自测）。如果把上下文提到 32K，并发数变成多少？给出至少两种缓解方法。",
                a: "每个请求的 KV 增至 8 倍（约 10.7 GB），并发从约 325 降到约 40。缓解方法：KV cache 量化（如 FP8）、前缀缓存共享、把 KV 卸载到 CPU 内存 / SSD、用 PagedAttention 减少碎片、加卡或选 KV 头更少的模型。后面的周期会逐一学到。",
              },
            ],
          },
          {
            type: "论文",
            title: "GQA: Training Generalized Multi-Query Transformer Models",
            source: "Ainslie et al., 2023",
            url: "https://arxiv.org/abs/2305.13245",
            minutes: 10,
            optional: true,
            scope: "CS336 那一课 37:20 之后讲的就是这篇。只读摘要和 MHA / GQA / MQA 的对比示意图。",
            why: "现代模型（如 Llama 3）都用 GQA，算 KV cache 时必须按 KV 头数算，否则会差好几倍。",
            selfTest: [
              {
                q: "MHA、MQA、GQA 有什么区别？",
                a: "MHA：每个 query 头都有自己的 K / V 头。MQA：所有 query 头共享一组 K / V。GQA：把 query 头分组，每组共享一组 K / V，介于两者之间——质量接近 MHA，速度接近 MQA。",
              },
              {
                q: "论文如何把已有的 MHA 模型转换成 MQA / GQA？",
                a: "uptraining：从原模型的 checkpoint 转换结构（同组的 K / V 头取平均作为初始值），再用约 5% 的原预训练计算量继续训练。",
              },
              {
                q: "GQA 对推理的直接好处是什么？",
                a: "KV 头数减少，KV cache 按比例缩小（Llama 3 70B 从 64 降到 8，缩小 8 倍）：decode 时要读的数据更少，同样的显存能承载更多并发。",
              },
            ],
          },
          {
            type: "论文",
            title: "The Llama 3 Herd of Models",
            source: "Meta, 2024",
            url: "https://arxiv.org/abs/2407.21783",
            minutes: 5,
            scope: "只查 Table 3（模型结构超参数），下面的自测题要用。",
            why: "一手数据来源，养成从论文 / 配置文件取参数的习惯。",
            selfTest: [
              {
                q: "从 Table 3 读出 8B、70B、405B 的层数和 KV 头数，算出它们每个 token 的 KV cache 大小（BF16，head_dim 都是 128）。",
                a: "8B：32 层、8 个 KV 头 → 2 × 32 × 8 × 128 × 2 B = 128 KiB。70B：80 层 → 320 KiB。405B：126 层 → 504 KiB。三者 KV 头都是 8：模型大了约 50 倍，每 token 的 KV cache 只大了约 4 倍。",
              },
              {
                q: "把 70B（80 层、8 个 KV 头、head_dim 128、BF16）部署到 8 张 H100（每张 80 GB）上：权重占多少显存？预留 10% 给激活和框架开销后，还剩多少给 KV cache？每个请求按 4K（4096 token）上下文算，最多能并发多少个？如果不用 GQA（KV 头 = 64）呢？",
                a: "每个 token 的 KV cache 是 2 × 80 × 8 × 128 × 2 B = 327,680 B ≈ 320 KiB。权重 ≈ 70B × 2 B = 140 GB；总显存 640 GB × 90% = 576 GB，留给 KV ≈ 436 GB。每个请求 4096 × 327,680 B ≈ 1.34 GB，436 / 1.34 ≈ 325 个并发，这是理论上限，实际还受调度和碎片影响。不用 GQA 时 KV 头变成 8 倍，每个请求 ≈ 10.7 GB，只剩约 40 个并发。",
              },
              {
                q: "同样的部署，batch = 1 时 decode 每个 token 的理论最低延迟是多少？batch 增大到多少时，decode 会从带宽受限变成计算受限？（H100 SXM 带宽约 3.35 TB/s，BF16 稠密算力约 989 TFLOPS）",
                a: "每一步都要读一遍 140 GB 权重，8 卡总带宽 ≈ 26.8 TB/s，140 / 26,800 s ≈ 5.2 ms / token，约每秒 190 个 token 的上限，实际还要加上 KV 读取、卡间通信和 kernel 开销。每一步的计算量 ≈ 2 × 参数量 × batch（FLOPs），读取量 ≈ 2 × 参数量（字节），所以 arithmetic intensity ≈ batch。H100 的算力 / 带宽比 ≈ 989 / 3.35 ≈ 295，batch 约 300 时转为计算受限。实践中通常更早被 KV 显存或延迟 SLO 卡住。",
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------- C4–C9
      {
        id: "c4",
        phase: "engine",
        title: "批处理与调度",
        ready: true,
        goal: "理解推理引擎如何把多个请求组成 batch，以及 continuous batching 为什么是现代推理引擎的标配。",
        materials: [
          {
            type: "视频",
            title: "How LLM Serving Actually Works（批处理与调度片段）",
            source: "Jia-Bin Huang（马里兰大学）· 2026",
            url: "https://www.youtube.com/watch?v=T4SRu-trimA&t=361s",
            minutes: 6,
            scope: "看 6:01 到 11:58，约 6 分钟。6:01–7:49 用 Llama 3.1 8B 在 H100 上的数字回顾 C3：prefill 受算力限制，decode 受带宽限制，单个请求 decode 最多每秒约 210 个 token，GPU 算力 99% 以上的时间闲着。7:49–8:54 讲 scheduler 为什么要拼 batch，以及简单 batch 的问题。8:54–9:46 是 Orca 的 continuous batching 和按优先级调度。9:46–10:49 是 Sarathi-Serve 的 chunked prefill 和它的代价。10:49–11:58 是 goodput 和 PD 分离，属于 C9，先有个印象。前 6 分钟讲 KV cache，C2、C3 已经学过；11:58 以后的内容分散在 C5 到 C9 的第一项材料里。链接会从 6:01 开始播放。",
            why: "马里兰大学 Jia-Bin Huang 的动画讲解，2026 年 11 月发布，以 vLLM 和 SGLang 为例把推理服务从头到尾讲了一遍，C4 到 C9 每个周期的第一项都是它的对应片段。这 6 分钟用动画把本周期的三件事串起来：continuous batching、chunked prefill，以及 prefill 和 decode 为什么会互相干扰。先看它，再看后面两位原作者的演讲会轻松很多。视频里的数字和 C3 的估算方法一致。",
            selfTest: [
              {
                q: "视频里 Llama 3.1 8B 在 H100 上，prefill 1000 个 token 和 decode 1 个 token 的计算量各是多少？为什么一个受算力限制、一个受带宽限制？",
                a: "两者都要把约 16 GB 的权重读一遍。prefill 1000 个 token 约 16 万亿次运算，每个字节对应的计算足够多，是算力受限。decode 1 个 token 只有约 160 亿次运算，少了 1000 倍：读 16 GB 至少要 4.8 ms，计算只要约 1/50 ms，是带宽受限。所以单个请求 decode 最多每秒约 210 个 token，GPU 算力 99% 以上的时间闲着。",
              },
              {
                q: "scheduler 拼 batch 为什么能提高吞吐？简单的 batch 有什么问题？",
                a: "每一步 decode 都要读一遍权重，拼 batch 后这一次读取服务整批请求，吞吐随 batch 增大，直到算力用满，H100 上约 300 个请求。简单的 batch 要等整批里最长的回答结束：已经结束的位置空着，新请求只能在外面等这一批跑完。",
              },
              {
                q: "continuous batching 的核心思想是什么？空出来的位置给哪个等待的请求？",
                a: "每一步 decode 都重新组 batch：结束的请求马上离开，等待的请求马上补上空位，batch 一直是满的，GPU 一直有活干。默认先来先服务，也可以按优先级，比如交互式聊天优先于夜间的批处理任务，vLLM 支持按优先级调度。",
              },
              {
                q: "batch 满载运行时来了一个几千 token 的新 prompt，会出什么问题？chunked prefill 怎么缓解，代价是什么？",
                a: "这个 prefill 运行期间，batch 里所有正在 decode 的请求都要等，它们的 token 间隔突然变长。chunked prefill 把长 prompt 切成每块几百个 token，和 decode 放在一起跑，token 间隔就降回来了。代价是每块 prefill 仍会拖慢同一步的 decode，而这个 prompt 本身要更久才能处理完。根源是 prefill 受算力限制、decode 受带宽限制，在同一张卡上需求相反。",
              },
              {
                q: "什么是 goodput？大规模部署为什么把 prefill 和 decode 分到两组 GPU 上？",
                a: "TTFT 和 token 间隔都达标的请求才计入 goodput，也就是服务得好的请求的速率。分开以后，prefill 那组处理 prompt，算完把 KV cache 通过网络传给 decode 那组接着生成，两组可以按各自的任务分别配置。视频引用的数字：DistServe 能多服务 7.4 倍的请求，或者满足严 12.6 倍的延迟目标；微软的 Splitwise 吞吐高 1.4 倍、成本低 20%。这部分在 C9 详细学。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 10: Inference",
            source: "Stanford CS336 · Percy Liang",
            url: "https://www.youtube.com/watch?v=fcgPYo3OtV0&t=4650s",
            minutes: 3,
            scope: "只看 1:17:30 到 1:19:33，约 2 分钟。这一段回答了 C3 看过的 36:44 处那位同学的问题：多个用户的请求到达和结束的时间都不同，怎么放在一起 batch。讲了两个点：每生成一步就把控制权交回 scheduler，让新请求随时加入；以及 selective batching。1:19:33 以后讲 PagedAttention，留到 C5。链接会从 1:17:30 开始播放。",
            why: "C3 看过这一课的前 44 分钟。这 2 分钟由同一位老师把本周期要解决的问题和两个关键词先摆出来，后面 Orca 的演讲和论文就是这两个点的原始出处。",
            selfTest: [
              {
                q: "为什么说线上推理的 batch 比训练难做？",
                a: "训练拿到的是一整块整齐的 token，可以全速推过 GPU。线上请求到达的时间不同，结束的时间不同，长度也不同，有的还有共享前缀，非常不整齐。",
              },
              {
                q: "课上用“火车不等人”形容的调度方式是什么？worker 和 scheduler 要怎样配合？",
                a: "不等凑齐一批再出发，新请求来了就放进正在跑的 batch。为此 worker 每生成一个 token 就把控制权交回 scheduler，scheduler 把新到的请求塞进去再继续，GPU 不会空等请求。",
              },
              {
                q: "每个请求长度不同，为什么还能放进一个 batch？selective batching 怎么做？",
                a: "batching 要求维度一致，而每个请求长度不同。selective batching 把计算拆开：attention 每个请求单独处理；占计算大头的 MLP 里各请求互不影响，可以把不同长度的张量展平拼在一起，沿 batch 维度一起算。",
              },
            ],
          },
          {
            type: "视频",
            title: "OSDI '22 - Orca: A Distributed Serving System for Transformer-Based Generative Models",
            source: "USENIX OSDI '22 · Gyeong-In Yu 等（首尔大学、FriendliAI）",
            url: "https://www.youtube.com/watch?v=Ob9PPLxETYU",
            minutes: 20,
            scope: "全片约 16 分钟。0:00–4:30 回顾生成过程，其中 initiation phase 和 increment phase 就是 prefill 和 decode，已学过，可以倍速。4:32–6:56 讲按请求调度的两个问题。6:59–8:47 讲 iteration-level scheduling，用 X1 到 X5 一步步演示，建议暂停看图。8:50–11:31 讲为什么不同阶段、不同长度的请求没法直接 batch，以及 selective batching。11:35–13:10 是分布式执行引擎，属于 C9 的并行话题，略看。13:14–16:10 是实验和总结。",
            why: "continuous batching 的出处。原作者用一个 X1–X5 的例子讲清 iteration-level scheduling 和 selective batching，是本周期 continuous batching 部分的主讲。vLLM、TensorRT-LLM 等引擎都沿用了这个思路。",
            selfTest: [
              {
                q: "传统的 serving 系统（如 Triton 加 FasterTransformer）按请求调度，演讲指出了哪两个问题？根源是什么？",
                a: "一是先结束的请求（X2）不能立刻返回，要等整批跑完，延迟白白变长。二是 batch 开始后才到的请求（X3）只能等这批结束，哪怕引擎还有空位。根源是 serving 系统和执行引擎只在一批开始和结束时才交互。",
              },
              {
                q: "iteration-level scheduling 的一轮循环是什么样的？",
                a: "scheduler 从 request pool 里选出这一轮要跑的请求，最多 max batch size 个，按先来先服务选。引擎只跑一个 iteration，每个请求生成一个 token，然后返回结果。结束的请求立刻回给客户端，新请求下一轮就有机会被选中。",
              },
              {
                q: "为什么 X1、X3、X4 放在一起没法按传统方式 batch？selective batching 怎么解决？",
                a: "传统 batching 要求请求处于同一阶段、长度相同。X3 还在 initiation 阶段，输入是 3 × H；X1 在 increment 阶段，只有 1 × H，形状不同拼不起来，attention 还要读各自长度不同的 K/V。selective batching 把所有请求的 token 拼成一个 (ΣLᵢ) × H 的张量，LayerNorm、Linear 这类不需要区分请求的操作直接一起算；到 attention 前拆开，每个请求单独算，再合并回去。",
              },
              {
                q: "演讲报告的主要结果是什么？为什么延迟要按输出长度归一化？",
                a: "在相同的中位延迟目标下，Orca 服务 GPT-3 175B 的吞吐是基线的 36.9 倍，模型越大收益越大。基线是 FasterTransformer 加一个模仿 Triton 的调度器。每个请求生成的 token 数不同，处理时间大致和输出长度成正比，所以用每个 token 多少毫秒来比。",
              },
            ],
          },
          {
            type: "论文",
            title: "Orca: A Distributed Serving System for Transformer-Based Generative Models",
            source: "Gyeong-In Yu 等 · OSDI '22",
            url: "https://www.usenix.org/system/files/osdi22-yu.pdf",
            minutes: 35,
            optional: true,
            scope: "大纲点名的论文，只精读两部分：§3 Challenges and Proposed Solutions（C1、S1、C2、S2 四小节，配 Figure 3–5），以及 §4.2 Scheduling Algorithm（含 Algorithm 1）。§1 引言快速扫一遍，最后几段概括了全文。§2 前半讲 GPT 的推理过程，已学过，跳过；后半 ML inference serving systems 讲 Triton 和执行引擎的分工，可以读。§4.1 分布式架构和 pipeline 并行留到 C9，§5、§6 跳过。",
            why: "演讲 16 分钟讲不到的细节都在这里：三种没法 batch 的情况，为什么不 batch attention 几乎不吃亏，以及 scheduler 怎样用 max batch size 和预留 KV 显存来选请求。最后这一点正好引出 C5 的 PagedAttention。",
            selfTest: [
              {
                q: "为什么“先结束、后加入”的问题在训练里不存在，在生成式推理里却很严重？",
                a: "训练用 teacher forcing，一个 iteration 就处理完整批数据。生成要跑很多个 iteration，每个请求需要的数量不同。按请求调度时，引擎要一直带着已经结束的请求空算（Figure 3 里的“-”），结束的请求不能提前返回，新请求也要等整批结束。",
              },
              {
                q: "论文列出了哪三种情况，两个请求的下一个 iteration 没法按传统方式 batch？为什么 batch 越大问题越严重？",
                a: "两个请求都在 initiation 阶段，但输入 token 数不同；都在 increment 阶段，但处理的 token 位置不同，K/V 长度不同；一个在 initiation，一个在 increment。传统 batching 要求每个请求的操作和输入形状完全一致，得碰巧有这样的请求同时出现。batch 越大，凑齐的概率按指数下降，实际上用不了大 batch。",
              },
              {
                q: "不 batch attention，为什么对效率影响很小？",
                a: "attention 这一步没有模型参数。batching 的主要好处是一次读进来的权重给多个请求复用，减少显存读取；attention 读的是每个请求自己的 K/V，没有可以共享的部分。这和 C3 学过的“加大 batch 帮得了 MLP、帮不了 attention”是同一个道理。",
              },
              {
                q: "Orca 的 scheduler 每个 iteration 怎样选请求？它考虑了哪两个限制？",
                a: "按到达时间先来先服务，保证先到的请求跑过的 iteration 不少于后到的。限制一是 max batch size：batch 越大吞吐越高，延迟也越高，而且收益递减，由运维按延迟预算来调。限制二是显存：请求第一次被调度时，按它的 max_tokens 一次性预留存 K/V 的 slot，预留不下就先不收，这样已经在跑的请求不会因为 K/V 没地方放而卡死。",
              },
              {
                q: "按 max_tokens 一次性预留 K/V 空间，代价是什么？",
                a: "这是根据论文设计做的推论：多数请求用不满 max_tokens，提前结束时，预留了却没用上的空间就浪费了，同样的显存能同时跑的请求变少，batch 做不大。选读的 Anyscale 文章把这种做法叫 ahead-of-time allocation。C5 的 PagedAttention 改成按需分配来解决它。",
              },
            ],
          },
          {
            type: "文档",
            title: "Static, dynamic and continuous batching",
            source: "LLM Inference Handbook",
            url: "https://handbook.modular.com/inference-optimization/static-dynamic-continuous-batching/",
            minutes: 20,
            optional: true,
            scope: "大纲里的 Handbook 对应章节，读全文。先在顶部的 Batching Strategy Simulator 里切换 Static、Dynamic、Continuous 三种策略，对照下方的表格。然后读 Static、Dynamic、Continuous 三节。Chunked prefill 一节先读一遍，玩一下里面的 Chunked Prefill Scheduler，下一项 Sarathi-Serve 的演讲会讲透。最后的 FAQ 讲 padding 和 ragged tensor，对照 Orca 的展平做法读。",
            why: "三种 batching 的对比这一页讲得最完整，尤其是两个演讲都没讲的 dynamic batching。static 和 continuous 的区别第一项的动画已经讲过，所以列为选读：想弄清 dynamic batching、或者想玩一下页面里的模拟器时再看。和 C3 用的是同一本 Handbook。",
            selfTest: [
              {
                q: "static、dynamic、continuous batching 分别在什么时候开始处理？短请求要不要等最慢的那个？两批之间 GPU 会不会空闲？",
                a: "static：凑满固定数量才开始，短请求要等最慢的那个，两批之间 GPU 空闲。dynamic：凑满或时间窗口到了就开始，同样要等这批里最慢的，两批之间也空闲。continuous：有空位时请求一到就加入，跑完的立刻返回，GPU 不空等。页面表格里三者的延迟依次是高、中、低，吞吐是低到中、中、高。",
              },
              {
                q: "dynamic batching 解决了 static batching 的什么问题，又留下了什么问题？",
                a: "它像公交车，到点或坐满就发车，早到的请求不会被后来的请求无限期拖着。但发车时 batch 可能没坐满，GPU 利用率不一定最高；而且这批里最长的请求仍然决定整批什么时候结束，短请求还是要白等。",
              },
              {
                q: "chunked prefill 会改变计算结果吗？chunk 太大、太小各有什么问题？",
                a: "不会。每一块都把 K/V 写进 KV cache，后面的块通过 KV cache 看到前面所有 token，和一次算完在数学上等价；第一个 token 要等最后一块算完才出来。chunk 小，decode 能更频繁地插进来，ITL 的尖峰更少；chunk 大，新 prompt 算得更有效率，TTFT 通常更好；chunk 太小会降低 GPU 利用率，后面的块还要反复读前面块的 KV cache。",
              },
              {
                q: "一个 batch 里长度是 [1024, 1000, 50, 20]，padding 和 ragged tensor 各怎么处理？",
                a: "padding 把短序列补到 1024，张量是规整的矩形，方便 GPU kernel，但 50 和 20 的请求带着大量无用位置，浪费算力和显存。ragged tensor 只存真实 token，再另外记每个序列的长度、偏移或 KV block 位置等元数据，不用补齐。Orca 把各请求的 token 展平成 (ΣLᵢ) × H 就是这个思路。",
              },
              {
                q: "各框架里 continuous batching 叫什么？chunk 大小在 vLLM 和 SGLang 里用什么参数调？",
                a: "vLLM、SGLang、MAX 都支持；TensorRT-LLM 叫 in-flight batching，LMDeploy 叫 persistent batching。chunk 大小一般用每批的 token 预算来表达：vLLM 用 `--max-num-batched-tokens` 限制一个 iteration 最多发出多少 token，SGLang 用 `--chunked-prefill-size`，设为 -1 表示关闭。",
              },
            ],
          },
          {
            type: "视频",
            title: "OSDI '24 - Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve",
            source: "USENIX OSDI '24 · Amey Agrawal、Nitin Kedia 等（Georgia Tech、Microsoft Research India）",
            url: "https://www.youtube.com/watch?v=S8rq3pYboZY",
            minutes: 20,
            scope: "全片约 15.5 分钟。1:23–2:58 是演示：Llama 3 70B 跑在 H100 DGX 上，后台加了负载后，vLLM 的输出不时停顿。3:43–7:19 讲 prefill 和 decode 的差别、decode 为什么要靠 batch，以及新请求到来时先跑 prefill 还是先跑 decode 的两难。7:19–8:49 讲像 Orca 那样把 prefill 和 decode 混进一个 batch 也不够。8:49–10:30 用 arithmetic intensity 说明 decode batch 里有空闲的算力。10:33–11:41 是核心：chunked prefill 加 stall-free batching。11:41–12:48 是并排对比的演示。12:53 以后讲 TTFT、TBT、capacity 三个指标和结果。注意演讲里的 vLLM 是 2024 年 V0 的默认调度，现在的 V1 已经默认开启 chunked prefill，见后面的 vLLM 文档。",
            why: "chunked prefill 的原作者讲 chunked prefill，演示直观，是本周期 chunked prefill 部分的主讲。它接着 Orca 往下讲：continuous batching 提高了吞吐，但 prefill 会卡住 decode。",
            selfTest: [
              {
                q: "为什么 decode 要靠大 batch，prefill 却不需要？",
                a: "prefill 把 prompt 的所有 token 一起算，并行度高，本身就能用满 GPU。decode 每个请求每步只算一个 token，GPU 利用率很低。把多个请求的 decode 放进一个 batch，效率几乎随 batch size 线性增长，这是 LLM serving 吞吐提升的主要来源。",
              },
              {
                q: "什么是 generation stall？prefill-prioritizing 和 decode-prioritizing 两种调度各有什么问题？分别是谁在用？",
                a: "正在 decode 的请求被插进来的 prefill 卡住，输出停顿，就是 generation stall。prefill-prioritizing 先跑新请求的 prefill，让之后 decode 的 batch 更大，吞吐高，但正在 decode 的请求被拖慢，演讲里的 vLLM 就是这样。decode-prioritizing 先把手上的 decode 跑完再收新请求，没有停顿，但 batch 越跑越小，吞吐低，FasterTransformer 是这样。",
              },
              {
                q: "Orca 允许 prefill 和 decode 混在一个 batch 里，为什么还是解决不了延迟问题？",
                a: "混合 batch 的耗时主要由里面那个长 prefill 决定。演讲里的数据：batch size 为 64 的 decode batch 加进一个 prefill，延迟上升 5 倍，照样超出延迟 SLO。",
              },
              {
                q: "chunked prefill 为什么能“几乎免费”地算 prefill？chunk 大小怎么选？",
                a: "decode batch 受带宽限制，耗时主要花在从显存读权重上，在变成算力受限之前，和 batch 里的 token 数基本无关。所以把长 prefill 切成小块，每块刚好补满 decode batch 的空闲算力，和正在进行的 decode 一起算。这样每一步的耗时和纯 decode 差不多，decode 不再被卡住。延迟要求宽松时用大 chunk，严格时用小 chunk。",
              },
              {
                q: "演讲用哪三个指标评估？capacity 是什么意思？",
                a: "TTFT（从发请求到第一个 token）、TBT（相邻两个 token 的间隔）和 capacity。capacity 是在满足 TTFT、TBT 约束的前提下，系统能承受的最大 QPS，越高服务成本越低。",
              },
            ],
          },
          {
            type: "文档",
            title: "Optimization and Tuning（vLLM 官方文档，只读 Chunked Prefill 一节）",
            source: "vLLM Docs",
            url: "https://docs.vllm.ai/en/stable/configuration/optimization/",
            minutes: 10,
            scope: "只读 Chunked Prefill 和 Performance Tuning with Chunked Prefill 两小节，约 5 分钟，讲的是 vLLM V1 现在的默认行为。同页的 Preemption 留到 C5，Parallelism Strategies 留到 C9。读完到同一文档的 Engine Arguments 页查 `--max-num-batched-tokens`、`--max-num-seqs`、`--long-prefill-token-threshold` 三个参数的说明。前两个上限的默认值随 GPU 不同：按 2026 年 12 月的源码（`get_batch_defaults`），H100、H200 上 `vllm serve` 默认 8192 个 token、1024 个序列，A100 和显存较小的卡是 2048 和 256，以后的版本可能会变。C7 动手时会实际调这两个参数。",
            why: "两篇论文讲的是 2022 年和 2024 年的系统，这一节说明今天的 vLLM 实际怎么做：默认开启 chunked prefill，先排 decode，再用剩下的 token 预算排 prefill，思路和 Sarathi-Serve 一致，文档末尾也引用了 SARATHI 论文。",
            selfTest: [
              {
                q: "vLLM V1 默认开启 chunked prefill 吗？开启后每个 iteration 的 batch 怎么组？",
                a: "默认开启，只要模型支持。调度先放进所有正在 decode 的请求，`max_num_batched_tokens` 的预算还有剩余时再排等待中的 prefill，放不下的 prefill 自动切块。这样 decode 优先，ITL 更好；同一个 batch 里既有算力受限的 prefill 又有带宽受限的 decode，GPU 利用率也更高。",
              },
              {
                q: "`max_num_batched_tokens` 调大或调小分别有什么影响？",
                a: "调小（如 2048）时每步里的 prefill 少，decode 被拖慢得少，ITL 更好。调大时每步能算更多 prefill token，TTFT 更好；文档建议追求吞吐时设到 8192 以上，尤其是大 GPU 上的小模型。设成和 `max_model_len` 一样大，就基本回到 V0 的默认调度，只是仍然优先 decode。",
              },
              {
                q: "假设一步里有 3 个请求在 decode，这时来了一个 3000 token 的 prompt，`max_num_batched_tokens` 为 2048。按文档描述的策略，这一步和下一步怎么排？新请求的第一个 token 什么时候出来？",
                a: "这是按文档策略做的推算。这一步先放 3 个 decode，各 1 个 token，剩下的 2045 个 token 预算给新 prompt 的第一块。下一步仍然先放 3 个 decode，再算剩下的 955 个 prompt token。prompt 全部算完的那一步才产生第一个 token，所以 TTFT 会比不切块时长一些，换来的是老请求每一步都照常出 token。",
              },
              {
                q: "`--max-num-seqs` 和 `--max-num-batched-tokens` 分别限制什么？各对应前面哪份材料里的概念？",
                a: "`--max-num-seqs` 限制一个 iteration 最多处理多少个序列，相当于 Orca 的 max batch size；`--max-num-batched-tokens` 限制一个 iteration 最多处理多少个 token，相当于 Sarathi-Serve 的 token budget。前者管同时跑多少个请求，后者管每一步的计算量，也就间接决定了每一步的延迟。",
              },
            ],
          },
          {
            type: "论文",
            title: "Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve",
            source: "Amey Agrawal 等 · OSDI '24",
            url: "https://arxiv.org/abs/2403.02310",
            minutes: 45,
            optional: true,
            scope: "想看细节时读。最值得读的是三段伪代码：§2.5 的 Algorithm 1（request-level batching）和 Algorithm 2（当时 vLLM 的 iteration-level batching），以及 §4.2 的 Algorithm 3（stall-free batching），三者对照就是本周期的主线。另外读 §3.1（prefill 和 decode 的成本分析，Figure 3–6）、§3.2（generation stall，Figure 7）、§4.1–§4.3（chunked prefill、stall-free batching、怎样定 token budget）。§3.3 和 §5.3 讲 pipeline 并行的气泡，留到 C9；§5 其余的实验看图即可。",
            why: "演讲的完整版。三个算法对照着读，比文字解释更清楚；§3.1 给出了 decode 为什么要大 batch 的实测数据。",
            selfTest: [
              {
                q: "Figure 3 和 Figure 4 用 Mistral-7B 在单张 A100 上测出了哪些结论？",
                a: "decode 的吞吐随 batch size 大致线性增长，prefill 的吞吐在 batch 为 1 时就基本饱和。线性层占了运行时间的大头，即使序列很长也超过 80%。decode 的 arithmetic intensity 低，1 个 decode token 的线性层开销和 128 个 prefill token 差不多。",
              },
              {
                q: "A100 上的线性层理论上多少个 token 就进入算力受限？实测呢？这对塞 prefill chunk 意味着什么？",
                a: "论文脚注说理论上约 200 个 token，实测在较高的张量并行度下要到约 500–600 个 token，因为有固定开销。在这之前，batch 里多加 token 几乎不增加耗时，这部分空闲算力就是 chunked prefill 能“免费”利用的。",
              },
              {
                q: "Algorithm 3 每一轮按什么顺序填 batch？",
                a: "先放所有正在 decode 的请求，每个 1 个 token；再放已经开始但还没算完的 prefill 的下一块；最后在剩余的 token budget 里接纳新请求，每个新请求按剩余预算切出一块。执行这个混合 batch 后，过滤掉已结束的请求，进入下一轮。",
              },
              {
                q: "token budget 设得太小有什么代价？",
                a: "一是 GPU 利用率下降，kernel launch 等固定开销占比变大。二是每一块都要重新读前面所有块的 KV cache：切成 N 块时，第一块的 KV 要被读 N − 1 次。三是 tile quantization：chunk 取 257 时，prefill 时间可能比取 256 多 32%。论文用模拟器 Vidur 为具体的部署选 token budget。",
              },
              {
                q: "不切块、直接把整个 prefill 和 decode 混在一起，TBT 会差多少？Sarathi-Serve 相比 vLLM 的收益有多大？",
                a: "按 §4.2，朴素的混合 batch 会让 TBT 最多比纯 decode batch 高 28.3 倍。容量方面，Mistral-7B 在单张 A100 上是 vLLM 的 2.6 倍，Yi-34B 在两张 A100 上最多 3.7 倍；Falcon-180B 用 pipeline 并行时，端到端容量最多提高 5.6 倍。",
              },
            ],
          },
          {
            type: "文章",
            title: "vLLM V1: A Major Upgrade to vLLM's Core Architecture",
            source: "vLLM Team · 2025",
            url: "https://vllm.ai/blog/2025-01-27-v1-alpha-release",
            minutes: 5,
            optional: true,
            scope: "只读第 2 节 Simple & Flexible Scheduler，一段话加一张图。其余各节和本周期关系不大，其中前缀缓存留到 C6，张量并行留到 C9。",
            why: "vLLM 官方说明 V1 调度器的设计：不再区分 prefill 和 decode，每一步只决定给每个请求算多少个 token。理解了这一点，chunked prefill、前缀缓存、投机解码都能放进同一个调度框架。",
            selfTest: [
              {
                q: "V1 调度器每一步的决策长什么样？为什么说它不再区分 prefill 和 decode？",
                a: "就是一个字典 `{request_id: num_tokens}`，表示这一步给每个请求处理多少个 token。prompt 里的 token 和模型生成的 token 被同样对待，只是数量不同。文中说这个表示足以支持 chunked prefill、前缀缓存和投机解码。",
              },
              {
                q: "在这个框架下，chunked prefill 是怎么实现的？",
                a: "每一步有一个固定的 token 预算，scheduler 动态决定分给每个请求多少个 token。长 prompt 这一步只分到一部分，剩下的下一步接着算，自然就是 chunked prefill，不需要单独的机制。",
              },
            ],
          },
          {
            type: "文章",
            title: "How continuous batching enables 23x throughput in LLM inference while reducing p50 latency",
            source: "Anyscale · Cade Daniel 等 · 2023",
            url: "https://www.anyscale.com/blog/continuous-batching-llm-inference",
            minutes: 20,
            optional: true,
            scope: "业内引用最多的 continuous batching 科普文。概念部分和 Handbook 重复，可以略读；重点看 The basics of LLM inference 第 3 点的显存估算、Continuous batching 一节末尾关于术语的 Note，以及 Benchmarking results: Throughput 一节。PagedAttention and vLLM 一节留到 C5。注意文中说 prefill 和生成每个 token 的时间差不多，这只是对短 prompt 的粗略说法，长 prompt 不成立，Sarathi-Serve 的演讲里有反例。",
            why: "常被引用的“23 倍”出自这里。它把收益拆开了：只换成 continuous batching 是 8 倍，再加上 vLLM 的显存优化才到 23 倍，正好引出 C5。",
            selfTest: [
              {
                q: "23 倍、8 倍、4 倍分别是什么和什么比？",
                a: "都是和朴素的 static batching（Hugging Face Pipelines）比吞吐，模型是 OPT-13B，跑在单张 40 GB 的 A100 上。FasterTransformer 优化了模型实现，但仍是 static batching，约 4 倍。text-generation-inference 和 Ray Serve 上的 continuous batching 约 8 倍。vLLM 在 continuous batching 之外还做了显存优化，最多 23 倍。",
              },
              {
                q: "文中怎样估算 13B 模型在 40 GB 的 A100 上能 batch 多少个序列？这说明了什么？",
                a: "每个 token 的状态约 1 MB，26 GB 参数之外剩约 14 GB，能放约 14k 个 token。序列长 512 时最多约 28 个序列，2048 时只有 7 个，这还没算中间结果。吞吐主要取决于显存里能放下多大的 batch，所以省显存就等于提高吞吐。",
              },
              {
                q: "这篇文章说 continuous batching 也叫 dynamic batching，Handbook 却把 dynamic batching 当成另一种策略。听到 “dynamic batching” 该怎么理解？",
                a: "这个词有歧义。文中的 Note 说 continuous batching、dynamic batching、iteration-level scheduling 意思接近，但 dynamic batching 容易和 request-level 的批处理混淆。Handbook 和 Triton 里的 dynamic batching 是 request-level 的：到点或坐满就发车，整批跑完才换下一批。听到这个词，先问清楚 batch 是每个 iteration 重组，还是整批跑完才换。",
              },
              {
                q: "为什么输出长度的差异越大，continuous batching 相对 static batching 的优势越大？",
                a: "static batching 要等一批里最长的序列生成完，短序列结束后的位置一直空着，长度差异越大，空着的位置越多。文中的吞吐测试里，随着长度方差增大，朴素 static batching 的吞吐跌到 81 token/s；continuous batching 则立刻用新请求填上空位。",
              },
            ],
          },
        ],
        coding: {
          title: "In-Memory Database（4 级递进）",
          folder: "problems/p1-in-memory-db",
          minutes: 90,
          summary:
            "仿 CodeSignal 测评格式：一个系统分 4 级逐步加需求——基础读写 → 前缀扫描 → TTL 过期 → 备份与恢复。限时 90 分钟，只用标准库。这是面经里出现频率最高的题型。",
        },
      },
      {
        id: "c5",
        phase: "engine",
        title: "显存管理",
        ready: true,
        goal: "理解 KV cache 的显存碎片问题，以及 PagedAttention 如何借鉴操作系统的分页思想解决它。",
        materials: [
          {
            type: "视频",
            title: "How LLM Serving Actually Works（显存管理片段）",
            source: "Jia-Bin Huang（马里兰大学）· 2026",
            url: "https://www.youtube.com/watch?v=T4SRu-trimA&t=718s",
            minutes: 4,
            scope: "看 11:58 到 15:23，约 3.5 分钟。11:58–13:02 估算 KV cache 要多少显存，以及早期系统按最大长度预留造成的浪费。13:02–13:40 回顾操作系统的虚拟内存。13:40–14:40 是 PagedAttention：按块分配、block table、attention kernel 按表读取 K 和 V。14:40–15:23 讲显存满了怎么办：暂停请求、之后重算恢复。链接会从 11:58 开始播放。",
            why: "C4 看过的那个动画视频的下一段。先用 3 分多钟看懂 PagedAttention 借用了操作系统的哪个思路，再看下面原作者的演讲和 vLLM 的架构文档。",
            selfTest: [
              {
                q: "H100 跑 Llama 3.1 8B，视频估算 KV cache 能放多少个 token？为什么说 KV cache 的显存是推理服务的“货币”？",
                a: "80 GB 去掉 16 GB 权重，约剩 60 GB，能放约 45 万个 token，相当于约 110 个 4000 token 的对话，或者只有 3 个 128K 上下文的 agent。KV cache 能放多少直接决定 batch 能开多大，也就决定了吞吐。",
              },
              {
                q: "早期系统怎样给 KV cache 分配显存？浪费有多严重？",
                a: "每个请求的缓存每一步长一个 token，事先不知道最后会有多长，早期系统就按最长可能的回答预留空间，大部分都空着。vLLM 测量这类系统时，只有 20% 到 38% 的 KV 显存真正存着 token。",
              },
              {
                q: "PagedAttention 怎样借用操作系统虚拟内存的思路？浪费降到了多少？",
                a: "把每个请求的缓存切成固定大小的块，比如每块 16 个 token，上一块满了才分配新块。block table 像页表，记录每一块在显存里的位置，所以一个请求的块可以分散在显存的任何地方，attention kernel 按表去取 K 和 V。浪费只剩每个请求最后一块没填满的部分，vLLM 的 KV 显存利用率超过 96%，能放下更多请求，吞吐提高 2 到 4 倍。两个请求的开头相同时，block table 还能让它们指向同一个块。",
              },
              {
                q: "回答到一半显存满了怎么办？vLLM 现在怎样恢复被暂停的请求？",
                a: "暂停优先级最低的请求，释放它的块给其他请求用。等显存空出来，再从中断的地方继续：vLLM 用一次 prefill 重算它的 KV cache。以前还有一种做法，是把它的块换出到 CPU 内存，之后再换回来。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 10: Inference（PagedAttention 片段）",
            source: "Stanford CS336 · Percy Liang",
            url: "https://www.youtube.com/watch?v=fcgPYo3OtV0&t=4771s",
            minutes: 4,
            scope: "看 1:19:31 到 1:21:25，约 2 分钟。Percy 很快过了一遍 PagedAttention：请求随时进来又随时结束，按未知的输出长度预留空间，会产生内部碎片和外部碎片；借操作系统虚拟内存的思路，把 KV cache 切成小 block，哪里有空位就放哪里；多个序列共享前缀时，用引用计数和 copy-on-write。他把外部碎片说成“请求之间的 padding”，不够准确，以下面 SOSP talk 和论文的说法为准。1:21:25 之后是整节课的总结，约 1 分钟，可以顺手看完。前面 1:17:30 到 1:19:31 讲 continuous batching 和 selective batching，属于 C4。",
            why: "C3 看过的同一节课的最后几分钟。C3 算清了 KV cache 有多大，这里接着讲它在显存里怎么放。两分钟只够建立印象，细节看下一个视频。",
            selfTest: [
              {
                q: "按 Percy 的说法，KV cache 为什么会碎片化？PagedAttention 从操作系统借了什么？",
                a: "请求随时到来又随时结束，系统要先给每个请求分配空间，却不知道它会生成多少 token，用不完的部分就是内部碎片，请求和请求之间还会留下外部碎片。PagedAttention 借用虚拟内存的做法：把 KV cache 切成一个个 block，只保证 block 内部连续，block 本身可以放在显存里任何空闲的位置。",
              },
              {
                q: "多个序列共享同一段前缀的 block 时，copy-on-write 怎样工作？",
                a: "每个 block 维护一个引用计数，记录有几个序列在用它。某个序列要往共享的 block 里写入不同的内容时，先复制一份给自己，再把原 block 的引用计数减一。",
              },
            ],
          },
          {
            type: "视频",
            title: "SOSP '23 | Efficient Memory Management for Large Language Model Serving with PagedAttention",
            source: "ACM SOSP '23 · Woosuk Kwon & Zhuohan Li",
            url: "https://www.youtube.com/watch?v=UdNocRPQS3Y",
            minutes: 30,
            scope: "全长 23:37，看完正片 0:00–17:05，再听问答 17:11–23:32。0:00–4:00 是背景（自回归生成、batching、KV cache），C1–C3 都学过，可以开 1.5 倍速。4:02–4:54：以前的系统按最大长度给每个请求预分配一段连续显存，造成内部碎片和外部碎片。4:59–8:16：PagedAttention 本身，包括 KV block、逻辑块和物理块、block table、按需分配新 block、为什么碎片几乎为零，以及 block size 怎么选。8:19–10:54 换 Zhuohan Li 讲：并行采样和 beam search 怎样共享 block，copy-on-write 发生在哪一步。10:54–12:59：物理块用完时的抢占，swap 和 recompute 各自的代价。12:59–13:54：和操作系统虚拟内存的相同点与不同点。13:54–17:05：系统架构、实验结果和总结。问答里 17:11–18:05 关于专利的问题可以跳过；19:21–21:12 说明这里的外部碎片是应用层的概念，和 CUDA 自己的分配器无关；21:15–22:36 讲实际 batch 只从 7 左右提高到 30 左右，离算力饱和还很远，以及用类似操作系统的 watermark 避免频繁抢占；22:38–23:29 讲共享前缀可以像共享库一样常驻显存，C6 细讲。",
            why: "vLLM 的两位第一作者在 SOSP '23 上讲自己的论文，23 分钟覆盖了本周期的全部概念：碎片、block table、copy-on-write、swap 和 recompute。同一组作者在 Ray Summit 2023 还有一个 32 分钟的版本，讲得更慢，但没有抢占这一节，所以选这个。它讲的是 2023 年的设计，今天的 V1 改了什么，看后面的文档和代码。",
            selfTest: [
              {
                q: "以前的系统怎样给 KV cache 分配显存？为什么会同时出现内部碎片和外部碎片？talk 给出的利用率是多少？",
                a: "给每个请求按最大长度预分配一段连续空间。输出实际多长事先不知道，没用上的部分就是内部碎片；各请求的最大长度不同，分到的连续空间大小不一，彼此之间的空隙就是外部碎片。profiling 显示只有 20% 到 40% 的 KV cache 空间真正存了 token 的状态。问答里作者补充，这些碎片发生在应用层管理的 KV cache 空间里，和 CUDA 怎么分配显存无关。",
              },
              {
                q: "block table 记录什么？为什么 PagedAttention 的内部碎片很小、外部碎片为零？代价是什么？",
                a: "block table 记录每个请求的逻辑块对应哪个物理块：逻辑上 token 按顺序存在相邻的块里，物理上这些块可以散在任何位置。新 token 追加到最后一块，满了才分配新块，所以内部碎片只出现在每个序列的最后一块，上限是 block size，而 block size 比常见序列长度小几个数量级；所有块大小相同，所以没有外部碎片。综合起来 KV cache 利用率超过 96%，是以前系统的 2.5 到 5 倍。代价是 attention kernel 要按 block table 间接取数据，talk 说这个算子因此慢 10% 到 15%。",
              },
              {
                q: "block size 太大或太小各有什么问题？vLLM 默认用多少？",
                a: "太大，最后一块的内部碎片变多；太小，空间局部性差，GPU 读取 KV 不够高效，而且 swap 时会变成很多次小数据传输，开销更高。作者在不同数据集上测试后发现 16 普遍表现不错。",
              },
              {
                q: "并行采样时，两个样本的 prompt 部分怎样共享？copy-on-write 发生在什么时候？共享能省多少显存？",
                a: "prompt 只算一次、只存一份，两个样本的逻辑块映射到同一组物理块。两个样本生成出不同的 token、都要往 prompt 的最后一块里写时，用 copy-on-write 把这一块复制一份，各写各的，之后独立生成。所以除了最后一块，prompt 的块都能共享，prompt 越长省得越多。beam search 的候选之间还共享一部分已生成的块，共享关系一直在变，像反复 fork 出来的进程树。实验中共享为并行采样省了 30% 的显存，为 beam search 省了 60% 以上。",
              },
              {
                q: "物理块用完时有哪两种抢占方式？为什么总是整个请求一起换出或重算？作者最后默认用哪种？",
                a: "swap 把 GPU 上的 KV block 拷到更大、更便宜的 CPU 内存；recompute 直接删掉 KV cache，恢复时用请求已有的 token 重新算。生成新 token 需要之前所有 token 的 KV，只保留一部分没有用，所以按整个请求抢占。block 小时 swap 会变成大量小传输，开销大；recompute 能在 GPU 上并行处理所有 token，不用一个个生成，出乎意料地快，block 小时甚至比 swap 更快。为了简单，作者能 recompute 就 recompute，并按先来先服务决定抢占谁。",
              },
              {
                q: "和操作系统的虚拟内存相比，PagedAttention 有哪些相同点和不同点？",
                a: "相同：都用分页减少碎片；都允许多个进程（这里是多个样本）共享同一个物理页（块），减少浪费。不同：block table 比实际数据小得多，所以用简单的单级表，而不是操作系统的多级页表；作为 LLM 服务这个具体应用，可以按请求整体抢占，还可以靠重算恢复数据，论文 §8 指出操作系统做不到后一点。",
              },
            ],
          },
          {
            type: "文档",
            title: "Architecture Overview（vLLM V1 的进程架构、调度与抢占）",
            source: "vLLM 官方文档",
            url: "https://docs.vllm.ai/en/stable/design/arch_overview/",
            minutes: 20,
            scope: "当前 stable 版本是 v0.34.0。只读两节：V1 Process Architecture（API server、engine core、GPU worker、DP coordinator 四类进程，以及进程数怎么算），Scheduler（token budget、两种 Scheduling Policies、Preemption）。Entrypoints 的代码示例、Async Scheduling，以及 LLM Engine 之后的各节先跳过，C7 部署时再看。读完 Preemption，顺着末尾的链接读 Optimization and Tuning 页的 Preemption 一节（https://docs.vllm.ai/en/stable/configuration/optimization/#preemption）；那里的示例告警日志（Sequence group … PreemptionMode.RECOMPUTE）还是旧 V0 的格式，不用在意；文中说的 Prometheus 指标叫 `vllm:num_preemptions`。最后打开 vLLM V1 页（https://docs.vllm.ai/en/stable/usage/v1_guide/），在 Feature Support 表里找到 GPU <> CPU KV Cache Swapping 一行，状态是 Removed，再看下面 KV Cache features 一小节对它的说明。",
            why: "SOSP talk 讲的是 2023 年的 V0。V1 重写了引擎核心，这几段官方文档讲清了今天谁在管 KV block、抢占选谁、为什么不再 swap，也是下一项读代码的地图。",
            selfTest: [
              {
                q: "在一台 4 卡机器上执行 `vllm serve -tp=4`（文档里的例子），会起哪些进程？哪个进程管 KV cache 的 block？和 SOSP talk 里讲的架构比有什么变化？",
                a: "1 个 API server、1 个 engine core、4 个 GPU worker，共 6 个进程。API server 处理 HTTP 和分词，通过 ZMQ 把请求交给 engine core；engine core 运行调度器并管理 KV cache；每张卡一个 worker，负责加载权重、执行前向。分工和 talk 13:54 之后讲的一样：一个集中的调度器管 block table，worker 按它发来的指令执行。不同的是 V1 把这几部分拆成了独立的进程。",
              },
              {
                q: "KV cache 不够时，V1 抢占哪个请求？被抢占的请求接下来会怎样？",
                a: "默认的 FCFS 策略抢占最后被接纳的那个 running 请求；Priority 策略抢占优先级最低的请求（priority 值最大，相同时到达越晚越先）。被抢占的请求释放全部 KV block，进度清零，回到 waiting 队列：FCFS 下放在队首，Priority 下按 (priority, arrival_time) 插回。重新被调度时整段重算，不会从 CPU 内存换回；prefix caching 或 KV connector 能马上恢复其中一部分进度。",
              },
              {
                q: "论文同时实现了 swap 和 recompute，V1 为什么只剩 recompute？",
                a: "vLLM V1 页把 GPU <> CPU KV Cache Swapping 列为 Removed，理由是在新的简化核心架构下，处理抢占已经不需要 swap；Optimization 页也说 recompute 在 V1 架构下开销更低。SOSP talk 当年就讲过：block 小时 swap 会变成大量小传输，recompute 反而更快，所以作者那时就默认优先用 recompute。",
              },
              {
                q: "线上 preemption 很频繁，Optimization 页建议调哪些参数？各有什么代价？",
                a: "不设置或调高 `gpu_memory_utilization`：CUDA 和 ROCm 上默认启用 extensible KV cache，这个值默认就是 1.0，调低等于把显存从 KV cache 里拿走。调小 `max_num_seqs` 或 `max_num_batched_tokens`：同时跑的请求变少，需要的 KV cache 也少。加大 `tensor_parallel_size`：权重分到更多卡上，每张卡留给 KV cache 的显存更多，但同步开销可能变大。加大 `pipeline_parallel_size`：每张卡放的层更少，但可能增加延迟。抢占次数可以从 Prometheus 指标里监控。",
              },
            ],
          },
          {
            type: "代码",
            title: "vllm-project/vllm · vllm/v1/core（v0.34.0，KV block 管理与抢占）",
            source: "GitHub",
            url: "https://github.com/vllm-project/vllm/tree/v0.34.0/vllm/v1/core",
            minutes: 45,
            optional: true,
            scope: "固定在 v0.34.0 这个 tag 上读，行号才对得上。只看五处，合计约 250 行。① `kv_cache_utils.py` 第 166–190 行 `KVCacheBlock`：一个物理 block 的元数据，包括 `block_id`、`ref_cnt`、`block_hash`（C6 的 prefix caching 用）和空闲链表指针；第 254–275 行 `FreeKVCacheBlockQueue` 的注释：空闲 block 串成一个双向链表。② `block_pool.py` 第 107–165 行 `BlockPool` 的构造：启动时一次建好全部 block，放进空闲队列，0 号 block 留作 null block；第 681–722 行 `get_new_blocks` 从队头取块，`ref_cnt` 置为 1；第 774–792 行 `touch` 在别的请求命中同一前缀时给 `ref_cnt` 加一；第 798–839 行 `free_blocks` 把 `ref_cnt` 减一，减到 0 才放回队列（有 hash 的放队尾、没有的放队头，这是 C6 的 LRU 淘汰，先跳过）。③ `single_type_kv_cache_manager.py` 第 124–131 行 `req_to_blocks`：每个请求一个 `list[KVCacheBlock]`，下标是逻辑块号，元素是物理块，这就是调度器这边的 block table。④ `sched/scheduler.py` 第 809–811 行开始遍历 running 队列；第 927–996 行，`allocate_slots` 返回 None 就进入抢占循环；第 1853–1897 行 `_preempt_request`；第 1065–1066 行，这一步只要发生过抢占，就不再接纳 waiting 队列里的请求。⑤ `vllm/v1/worker/gpu/block_table.py` 第 402–409 行：worker 用 block table 把 token 位置翻译成 KV cache 里的 slot。Mamba、sliding window 等混合模型的 manager、KV connector、投机解码的 lookahead、encoder cache 和 async scheduling 都跳过。另外对照论文看两处变化：V1 去掉了 sequence group，`n > 1` 在 `vllm/v1/engine/async_llm.py` 第 555 行被拆成 n 个独立的子请求；beam search 移出了引擎核心，改成在外面一步一步发请求，靠 prefix caching 复用上一步的 KV（RFC #8306），C6 再讲。talk 问答里提到的 watermark，在 V1 里是 `SchedulerConfig.watermark`（`vllm/config/scheduler.py` 第 208 行），默认 0.0，即不启用。",
            why: "talk 和论文讲的是 2023 年 V0 的实现。这几处是今天 vLLM 真正在跑的代码，可以看到哪些概念原样保留（block、引用计数、block table、FCFS 下先抢占最晚的请求），哪些变了（没有 swap，没有 sequence group）。C6 的 prefix caching 也在这几个文件里；本周期的编程题同样是写一个请求调度器。",
            selfTest: [
              {
                q: "V1 代码里，物理 block 和 block table 分别是什么数据结构？K、V 的数值存在这些对象里吗？",
                a: "物理 block 是 `KVCacheBlock`，注释写明它只是 block 的元数据：编号、引用计数、hash 和空闲链表指针。调度器这边的 block table 是 `req_to_blocks[request_id]`，一个 `KVCacheBlock` 列表，第 i 个元素就是第 i 个逻辑块对应的物理块。K、V 的数值不在这些对象里，而在 GPU worker 管理的显存里；调度器只分配 block 编号，worker 按第 402–409 行算出的 slot 去读写。",
              },
              {
                q: "`get_new_blocks`、`touch` 和 `free_blocks` 怎样维护 `ref_cnt`？为什么减到 0 才放回空闲队列？",
                a: "分配时从空闲队列队头取出，`ref_cnt` 设为 1；另一个请求命中同一前缀时 `touch` 加一；释放时减一，只有减到 0 才放回队列。一个物理 block 可能同时被几个请求引用，某个请求结束时，不能把别人还在用的 block 收回去。这和论文给共享 block 加引用计数是同一个道理。",
              },
              {
                q: "`allocate_slots` 返回 None 以后，调度器做了什么？FCFS 下为什么抢占 `self.running[-1]`？",
                a: "进入一个循环：选一个受害者，把它从 running 队列移除，调用 `_preempt_request` 释放它的 block，再重试分配，直到成功；如果选中的就是当前请求自己，说明没有别人可抢，这一步放弃调度它。running 队列按接纳的先后排列，`running[-1]` 是最晚被接纳的请求。先抢占最晚的，保证先到的请求先完成，和 talk 里说的先来先服务一致。",
              },
              {
                q: "`_preempt_request` 做了哪几件事？为什么说把 `num_computed_tokens` 设为 0 就等于选择了 recompute？",
                a: "释放这个请求的全部 KV block，状态改为 PREEMPTED，`num_computed_tokens` 清零，`num_preemptions` 加一，再用 `prepend_request` 放回 waiting 队首。文档的 Scheduler 一节说，调度器每一步给请求分配 token，就是为了补上已算 token 和总 token 之间的差距。清零之后，它再次被调度时，prompt 加上已经生成的 token 会像 prefill 一样全部重算，没有任何数据搬到 CPU。如果开着 prefix caching，它刚释放、还没被别人占用的 block 可以直接命中，少算一部分；`KVCacheManager.free` 按倒序释放，就是为了让尾部的块先被淘汰。",
              },
              {
                q: "第 1065–1066 行：这一步只要发生过抢占，就不再接纳 waiting 队列里的请求。这样做有什么道理？",
                a: "代码只写了条件 `if not preempted_reqs`，没有解释。论文 §4.5 讲 swap 时也有类似规则：一旦发生抢占，先不接新请求。我的理解是：显存连正在跑的请求都不够用，这时接新请求，刚腾出来的 block 马上又被占满，只会引发更多抢占；被抢占的请求已经排在 waiting 队首，下次有空间时它最先回来。",
              },
              {
                q: "worker 怎样把 token 的位置翻译成 KV cache 里的 slot？和操作系统的页表翻译怎么对应？",
                a: "第 402–409 行：`位置 // block_size` 得到逻辑块号，相当于虚拟页号；`位置 % block_size` 是块内偏移，相当于页内偏移；用逻辑块号查这个请求的 block table 得到物理块号，相当于页框号；`物理块号 × block_size + 偏移` 就是 slot，相当于物理地址。",
              },
            ],
          },
          {
            type: "文章",
            title: "vLLM: Easy, Fast, and Cheap LLM Serving with PagedAttention",
            source: "vLLM Blog · Woosuk Kwon、Zhuohan Li 等",
            url: "https://vllm.ai/blog/2023-06-20-vllm",
            minutes: 10,
            optional: true,
            scope: "2023 年 6 月 vLLM 开源时发布的博客，原地址 blog.vllm.ai 现在会跳转到这里。只读 The Secret Sauce: PagedAttention 一节，重点看四张动图：KV cache 分块存放、生成过程中按需分配物理块、并行采样共享 prompt 的块、copy-on-write。开头 Beyond State-of-the-art Performance 的吞吐图扫一眼即可；LMSYS 部署和 Get started 两节跳过。",
            why: "SOSP talk 的幻灯片翻得快，这里把同样几张图做成了动画，可以慢慢看 block table 是怎么一步步填满的。作者和 talk 相同，内容一致，不是另一种讲法。",
            selfTest: [
              {
                q: "博客说以前的系统浪费了多少 KV cache 显存？vLLM 浪费多少？浪费出现在哪里？",
                a: "以前的系统因为碎片和过度预留，浪费了 60%–80% 的显存；vLLM 只浪费不到 4%，浪费只出现在每个序列的最后一个 block。",
              },
              {
                q: "博客说吞吐比 HuggingFace Transformers 高 24 倍，论文却说比当时最好的系统高 2–4 倍。为什么差这么多？",
                a: "比较对象不同。博客对比的是 HF Transformers（最高 24 倍）和 TGI（最高 3.5 倍）；论文对比的是 FasterTransformer 和 Orca，Orca 已经做了 iteration-level 调度，剩下的差距主要来自显存管理。看到这类倍数，先问清基线是谁。",
              },
            ],
          },
          {
            type: "论文",
            title: "Efficient Memory Management for Large Language Model Serving with PagedAttention",
            source: "Kwon et al., SOSP 2023",
            url: "https://arxiv.org/abs/2309.06180",
            minutes: 60,
            optional: true,
            scope: "按这个顺序读，约 60 分钟。§1 和 Figure 1、2（第 1–2 页）：显存里权重和 KV cache 的比例，三种基线各浪费在哪里。§3、§3.1 和 Figure 3（第 4–5 页）：OPT-13B 每个 token 800 KB 怎么算出来，三种浪费 reserved、internal fragmentation、external fragmentation 的定义。§4.1–4.3 和 Figure 5–7（第 5–6 页）：分块的 attention 公式、KV cache manager、block table 里记录的物理块号和已填位置数（# filled）、解码过程的逐步演示。§4.4 只读 Parallel sampling 和 Beam search 两段及 Figure 8、9（第 6–7 页），Shared prefix 一段（Figure 10）留给 C6。§4.5 Scheduling and Preemption（第 8 页）。§6.2–6.3 和 Figure 13、15（第 10–11 页）看结果数字。§7.1–7.3 和 Figure 18、19（第 12–13 页）：kernel 开销、block size 的取舍、swap 和 recompute 的实测对比。§8 Discussion（第 13 页）：为什么这个思路不适合训练和非 LLM 的模型服务。跳过 §2.1–2.2（C1 学过）、§2.3（C4）、§4.6 分布式执行（C9）、§5 实现细节、§6.4–6.5 和 §9。",
            why: "talk 的原文。talk 没展开的地方都在这里：第三种浪费 reservation、block table 里的 # filled、beam search 的完整例子、swap 和 recompute 的实测对比。只读和本周期有关的章节。",
            selfTest: [
              {
                q: "Figure 2 里，Orca (Max)、Orca (Pow2)、Orca (Oracle) 三种基线真正用来存 token 状态的显存各占多少？其余浪费在哪里？vLLM 是多少？",
                a: "Orca (Max) 只有 20.4%，另有 reservation 13.3%、internal frag. 57.3%、external frag. & others 8.9%。Orca (Pow2) 是 26.8%，另有 17.9%、13.6%、41.6%。Orca (Oracle) 是 38.2%，另有 reservation 25.2%、external frag. & others 36.6%，没有内部碎片，因为它假设事先知道输出长度。vLLM 是 96.3%。正文的总结是：现有系统只有 20.4% - 38.2% 的 KV cache 显存用来存实际的 token 状态。",
              },
              {
                q: "reserved、internal fragmentation、external fragmentation 三者有什么区别？为什么即使事先知道输出长度，预分配仍然浪费？",
                a: "reserved 是留给这个请求将来的 token 的位置，最终会用上，但整个生命周期都占着，别的请求用不了；internal fragmentation 是按最大长度多分配、最后也没用上的位置，请求结束后才知道；external fragmentation 来自 buddy allocator 这类分配器在各请求的连续块之间留下的空隙。即使知道长度，整块空间在请求的整个生命周期里都被预留，其他较短的请求无法使用其中暂时空着的部分。",
              },
              {
                q: "Figure 6 的例子：prompt 有 7 个 token，block size 是 4。prefill 和接下来两步解码之后，block table 分别是什么样？",
                a: "prefill 后，逻辑块 0 映射到物理块 7（已填 4 个），逻辑块 1 映射到物理块 1（已填 3 个），最后一块留一个空位。第一步解码，新 token 写进物理块 1 的空位，已填数从 3 变成 4。第二步解码，最后一块已满，分配物理块 3 给逻辑块 2，已填 1 个。显存只按需增长，每个请求的浪费都限制在一个块以内。",
              },
              {
                q: "并行采样和 beam search 中，块是怎样共享、何时复制的？Figure 15 测得省了多少显存？",
                a: "并行采样：两个样本的 prompt 逻辑块映射到同一组物理块，引用计数为 2；样本 A1 要往最后一个 prompt 块写时，发现引用计数大于 1，就分配新块、复制内容，并把原块计数减为 1，之后 A2 直接写原块。beam search 的候选之间还共享部分已生成的块，被淘汰的候选的块引用计数减到 0 就释放，复制只发生在新 token 落进旧的共享块时，每次只复制一个块。Alpaca 上，并行采样省了 6.1% - 9.8%，beam search 省了 37.6% - 55.2%；ShareGPT 上分别是 16.2% - 30.5% 和 44.3% - 66.3%。",
              },
              {
                q: "§4.5 的抢占策略是怎样的？§7.3 比较 swap 和 recompute 得出了什么结论？",
                a: "采用 FCFS，最晚到的请求最先被抢占；驱逐是 all-or-nothing，一个序列的块要么全部驱逐、要么都不动；同一请求的多个序列（比如 beam 候选）组成 sequence group，一起抢占、一起恢复。swap 把块拷到 CPU 内存，由 CPU block allocator 管理；recompute 把已生成的 token 拼到 prompt 后面，一次 prefill 就能重建全部 KV。§7.3：block 小时 swap 变成大量小的 PCIe 传输，开销过大；recompute 的开销与 block size 无关。所以小 block 适合 recompute、大 block 适合 swap，但原文说 “recomputation overhead is never higher than 20% of swapping's latency”，对照 Figure 19a，意思是 recompute 最多只比 swap 慢两成左右；block size 在 16 到 64 之间时，两者端到端表现相近。",
              },
              {
                q: "PagedAttention 的间接寻址有多大代价？为什么仍然划算？",
                a: "§7.1：访问 block table、多出的分支和变长序列处理，让 attention kernel 的延迟比高度优化的 FasterTransformer 高 20–26%（talk 里说的是 10% 到 15%，两处的比较对象可能不同，记论文的数字即可）。但它只影响 attention 这一个算子，而服务吞吐受显存限制。Table 1 中，13B 模型在 A100 40GB 上只有 12 GB 能放 KV cache，最多 15.7K 个 slot；Orca (Max) 每个请求预留 2048 个位置，最多只能放 7 个请求（15.7K ÷ 2048 ≈ 7.7，这一步是我算的），Figure 13a 中它平均 batch 正好是 7.00，vLLM 是 30.42。端到端，ShareGPT 上 vLLM 能承受的请求速率是 Orca (Oracle) 的 1.7×–2.7×、Orca (Max) 的 2.7×–8×，摘要总结为吞吐提升 2-4×。",
              },
            ],
          },
        ],
        coding: {
          title: "LLM Request Scheduler（4 级递进）",
          folder: "problems/p2-llm-request-scheduler",
          minutes: 90,
          summary:
            "推理平台风格的原创题：请求排队与按 token 预算批处理 → 取消与排队位置 → 租户级滑动窗口限流 → 优先级与排队超时。",
        },
      },
      {
        id: "c6",
        phase: "engine",
        title: "前缀缓存",
        ready: true,
        goal: "理解多个请求如何共享相同前缀的 KV cache，以及它对路由策略的影响。",
        materials: [
          {
            type: "视频",
            title: "How LLM Serving Actually Works（前缀缓存与路由片段）",
            source: "Jia-Bin Huang（马里兰大学）· 2026",
            url: "https://www.youtube.com/watch?v=T4SRu-trimA&t=923s",
            minutes: 10,
            scope: "分两段看，约 10 分钟。第一段 15:23 到 24:08：15:23 列举共享前缀的常见场景（系统提示、多轮对话、few-shot、agent 等）；16:40 是 vLLM 按块算哈希的 Automatic Prefix Caching；17:47 是 SGLang 的 RadixAttention；19:03 讲缓存满了怎么淘汰，以及把缓存延伸到 CPU 内存和磁盘的 HiCache；20:45 讲按最长前缀优先的 cache-aware 调度；22:56 是实验结果和公平性问题。第二段 39:10 到 40:21：有多个 replica 时，cache-aware router 把请求发到已经缓存了它前缀的 replica 上。24:08 到 26:38 讲结构化输出，不在本课程范围内，可以跳过。链接会从 15:23 开始播放。",
            why: "同一个动画视频的对应片段。把 vLLM 的哈希块和 SGLang 的 radix tree 两种做法放在一起比较，还讲了缓存感知的调度和路由，正好是本周期的三块内容。笔记第 20 节讨论过的 get(tokens)，这里有动画版。",
            selfTest: [
              {
                q: "为什么两个请求只要开头相同，这段前缀的 K、V 就完全一样？共享前缀有哪些常见场景？",
                a: "一个 token 的 K、V 只取决于它前面的 token。常见场景：聊天机器人每个请求前面都是同样的系统提示；多轮对话每轮都重发全部历史；few-shot 每个问题前面都是同样的示例；self-consistency 把同一个问题采样多次；agent 复用模板和之前的调用。视频提到，Chatbot Arena 上某个模型 74% 的 prompt token 已经在缓存里。",
              },
              {
                q: "vLLM 的 Automatic Prefix Caching 怎样查找缓存？它有什么局限？",
                a: "每个装满的块算一个哈希，哈希里包含前一块的哈希，所以一个哈希代表到这一块为止的整段前缀；同样的文字接在不同的开头后面，哈希也不同。一张哈希表把哈希映射到显存里的块。新请求逐块算哈希、查表，直到第一次没命中为止。简单又快，但只能整块匹配：匹配在一块的中间断开时，这一整块都要重算。",
              },
              {
                q: "SGLang 的 RadixAttention 怎样组织缓存？新请求在一条边的中间分叉时怎么办？",
                a: "用 radix tree：先看 trie，每个节点是一个 token，序列就是从根出发的一条路径；再把没有分叉的链压成一条边。每条边指向这些 token 在显存里的 KV cache，粒度到单个 token。新请求沿树往下匹配，匹配到的都是命中，prefill 只算剩下的部分。在一条边的中间分叉时，把这条边拆成两段，新分支挂在拆开的地方。树的操作在 CPU 上做，KV cache 留在 GPU 上。",
              },
              {
                q: "缓存满了怎么淘汰？HiCache 做了什么改进？",
                a: "淘汰最久没用的叶子节点，所以共享的祖先节点要等下面所有分支都被淘汰后才会被淘汰；正在被请求使用的节点有引用计数保护，不会被淘汰。被淘汰的前缀下次只能重新 prefill。HiCache 把 radix tree 往下延伸到 CPU 内存、磁盘和共享存储，淘汰时复制到下一层而不是删除，再需要时一边计算一边逐层加载回来，比重算便宜。视频引用 SGLang 的数字：吞吐最高提高 6 倍，TTFT 最多降低 80%。",
              },
              {
                q: "为什么先来先服务会造成 cache thrashing？cache-aware 调度怎么解决，代价是什么？",
                a: "假设缓存只放得下一个前缀，9 个请求分属 3 个前缀、混在一起排队。按到达顺序服务，就要在前缀之间来回切换，每次切换都把缓存里的前缀挤掉，9 个请求一共算了 9 次前缀。cache-aware 调度每一步先查每个等待的请求有多少前缀已经缓存，按命中长度排序，最长的先服务，相当于在树上深度优先地走，每个前缀只算一次，这个例子里只算 2 次。代价是公平性：总是优先命中多的，完全没命中的请求可能被一直推后，所以 SGLang 把它做成可选的策略。",
              },
              {
                q: "有多个 replica 时，为什么随机分发请求会浪费缓存？cache-aware router 怎么做？",
                a: "每个 replica 有自己的缓存，随机分发时，请求的前缀多半缓存在别的 replica 上。SGLang 的 cache-aware router 为每个 replica 维护一棵近似的 radix tree，把请求发到已经有它前缀的那个 replica，同时兼顾负载均衡。视频里 8 张 GPU、共享前缀的负载下，命中率从 20% 提高到 75%，吞吐提高 1.9 倍。",
              },
            ],
          },
          {
            type: "视频",
            title: "Efficient LLM Inference with SGLang（只看 RadixAttention 部分）",
            source: "AMD Advancing AI 2024 · Lianmin Zheng（SGLang 第一作者）",
            url: "https://www.youtube.com/watch?v=Ny4xxErgFgQ&t=224s",
            minutes: 15,
            scope: "看 3:44 到 14:55，约 11 分钟，链接会从 3:44 开始播放。3:44 起是 SGLang 后端架构，注意 4:32 讲的 page size 正好是 1 个 token。6:00 到 10:00 讲多轮对话、few-shot、并行采样、树搜索里哪些部分可以共享 KV cache。10:03 起是 RadixAttention：用基数树保存所有请求的 KV cache，逐步演示插入、前缀匹配、分裂节点和按 LRU 递归淘汰叶子，建议在树的几张图上暂停看清楚。13:30 起讲 cache-aware 调度：单机内按前缀匹配长度重排等待队列，多副本时用 router 跟踪各 worker 的缓存再分发。14:55 以后讲 JSON 约束解码、CPU 调度和 torch.compile，不属于本周期。",
            why: "SGLang 第一作者亲自讲 RadixAttention，十来分钟讲清本周期的核心：为什么能共享、树怎么维护、怎么淘汰、调度和路由怎么配合。下一条论文是同一组作者写的详细版。",
            selfTest: [
              {
                q: "为什么不同请求可以共享同一段 KV cache？演讲举了哪几类可以共享的工作负载？",
                a: "KV cache 只取决于前面的 token，也就是前缀，所以前缀相同的请求可以直接复用这一段，省掉重复的计算和显存。演讲举的例子有：多轮对话里不断累积的聊天历史；few-shot 里每个请求都相同的示例；对同一个问题并行采样多个答案再选最好的；用 MCTS 或 DFS 做树搜索时，各分支共享父节点。",
              },
              {
                q: "当时的推理引擎为什么做不到这种复用？RadixAttention 的做法有什么不同？",
                a: "早期引擎只为单次调用优化，请求结束就丢掉 KV cache；而且可复用的结构分散在多次调用里，状态很难追踪。RadixAttention 不丢弃，而是保留所有请求的 KV cache，放进一棵基数树（压缩过的前缀树）里统一管理，新请求到来时先在树上做前缀匹配。",
              },
              {
                q: "按演讲的例子，基数树在下面几种情况下怎么变化：第一轮对话、同一会话的第二轮、另一个用户开启新会话、显存不够？",
                a: "第一轮：system prompt、用户消息和模型回复拼成一条边，接到根节点下。第二轮：前缀匹配命中第一轮，复用它的 KV cache，新的一轮作为新的边和节点接在后面。新会话：在 system prompt 处把原来的边分裂成两支，两个会话共享公共部分。显存不够：递归地淘汰最近最少使用的叶子节点。",
              },
              {
                q: "cache-aware 调度在单机和多副本两种情况下分别做什么？",
                a: "单机：等待队列里请求很多时，按每个请求与缓存的前缀匹配长度重新排序，提高命中率。多副本：用一个 router 跟踪各个 worker 的缓存状态，把请求发给缓存了匹配前缀的那个 worker。",
              },
              {
                q: "演讲承认在线服务的树会很快分叉。那 RadixAttention 在哪类场景收益最大？",
                a: "在线服务里不同用户的请求很快就分叉了。树搜索和批处理任务的复用机会多得多，命中率高。演讲说树里维护几十万个 token 开销也很低；当时的测试里，开启 KV cache 复用后多种负载的吞吐最高提升 5 倍。",
              },
              {
                q: "SGLang 的 page size 是多少？演讲说这样设计有什么好处？",
                a: "正好 1 个 token。好处是完全没有 padding，可以做更细粒度的调度；基数树也能按 token 匹配，所以图片 token 和文本 token 都能复用。",
              },
            ],
          },
          {
            type: "论文",
            title: "SGLang: Efficient Execution of Structured Language Model Programs（§3 RadixAttention 与附录 A）",
            source: "NeurIPS 2024 · Lianmin Zheng、Ying Sheng 等",
            url: "https://arxiv.org/abs/2312.07104",
            minutes: 35,
            optional: true,
            scope: "看完视频后读 v2 的 PDF。第 3 节 Efficient KV Cache Reuse with RadixAttention：第 4 页下半到第 6 页的 Distributed Cases，包括第 5 页图 3 九个步骤的树变化。第 8 页 Production deployment 一段。附录 A.2 到 A.4（第 14 到 16 页）：Algorithm 1 调度伪代码、定理 3.1 的证明、多副本数据并行的 meta-tree。其余章节讲前端语言、压缩状态机解码和 API 投机执行，跳过。",
            why: "视频的详细版，同一组作者。补上了视频没讲的细节：引用计数、缓存和运行中的请求共用显存池、最长前缀优先为什么最优、会不会饿死，以及多副本时 router 怎样维护全局视图。",
            selfTest: [
              {
                q: "为什么每个树节点要维护引用计数？SGLang 有没有为缓存预留固定大小的显存？",
                a: "continuous batching 下，正在运行的 batch 用到的节点不能被淘汰。每个节点记录有多少个运行中的请求在用它，计数为 0 才能淘汰。SGLang 不预留固定大小的缓存池，缓存的 token 和运行中的请求共用同一个显存池，动态分配。等待的请求足够多时，系统会把缓存全部淘汰，换更大的 batch。",
              },
              {
                q: "为什么先淘汰叶子？",
                a: "先淘汰叶子，它们的公共祖先（比如共享的 system prompt）就还能继续被复用，直到祖先自己也变成叶子才会被淘汰。",
              },
              {
                q: "定理 3.1 说了什么？DFS 顺序为什么能达到最优命中率？贪心的最长前缀优先有什么代价？",
                a: "对一批已知的请求（离线情况），只要缓存容量不小于最长请求的长度，按这些请求组成的基数树做深度优先遍历，命中率最优；最长共享前缀优先的顺序就等价于 DFS。原因是每条边的 KV cache 至少要算一次。DFS 第一次算出某条边后，会接着处理它的整棵子树，期间这条边一直被命中、不会被淘汰；处理完就不再访问。所以每条边只算一次，正好达到下界。在线时新请求会打乱 DFS 顺序，只能近似。代价是可能饥饿：前缀匹配短的请求一直排不上，论文把它留作未来工作。",
              },
              {
                q: "fork 原语里的 frontend hint 是什么？为什么需要它？",
                a: "执行 fork 时，前端先把公共前缀单独发给运行时，保证这段前缀先被正确插入树中，然后再发各分支的 prompt。这样简化了运行时的调度和匹配，是前后端协同设计的例子。",
              },
              {
                q: "多副本（数据并行）时，附录 A.4 的 router 怎么知道每个 worker 缓存了什么？一致性如何？",
                a: "每个 worker 维护自己的子树，router 维护一棵 meta-tree，记录所有子树和它们所在的设备。新请求到来时，先在 meta-tree 上做前缀匹配，按与各 worker 共享前缀的长度等亲和度来分发。处理请求时 router 和 worker 各自更新自己的树；worker 淘汰时把记录提交到一个队列，router 在空闲时再更新 meta-tree，所以是弱一致的。论文在 4 个 worker、MMLU 上测得线性扩展和最优命中率，也指出数据局部性和并行效率之间有权衡。",
              },
              {
                q: "论文报告的命中率和线上效果是多少？哪类负载几乎没有加速？为什么？",
                a: "各基准上的命中率在 50% 到 99% 之间，cache-aware 调度平均达到最优命中率的 96%。在 Chatbot Arena 上线一个月，LLaVA-Next-34B 的命中率是 52.4%，Vicuna-33B 是 74.1%，Vicuna-33B 的首 token 延迟平均降低 1.7 倍。输出很长的多轮对话几乎没有加速：KV cache 复用主要省 prefill 时间，而这时 decode 占了大头，不同会话之间也没多少可共享的部分。",
              },
            ],
          },
          {
            type: "文档",
            title: "Automatic Prefix Caching（vLLM 设计文档）",
            source: "vLLM 官方文档",
            url: "https://docs.vllm.ai/en/stable/design/prefix_caching/",
            minutes: 20,
            optional: true,
            scope: "通读全文。先看开头块哈希的定义、多模态和 `cache_salt` 两个例子，再看 Data Structure、Operations（分配、释放、LRU 淘汰）和最后 Time 1 到 Time 6 的例子。读的时候和 RadixAttention 对照：同样是复用前缀，vLLM 用链式块哈希加一个空闲队列，而不是一棵树。当前版本默认开启前缀缓存（`vllm/config/cache.py` 里 `enable_prefix_caching` 默认为 `True`）。",
            why: "作为对照阅读。你在聊天里讨论过 `get_computed_blocks` 和“只缓存满块”，这篇是官方的设计说明。和 SGLang 的基数树放在一起看，能看清两种实现在匹配粒度和淘汰顺序上的取舍。",
            selfTest: [
              {
                q: "vLLM 一个块的哈希由哪几部分组成？为什么要包含父块的哈希？",
                a: "父块的哈希、本块的 token 元组，以及额外的哈希（LoRA ID、多模态输入的哈希、cache salt 等）。带上父块哈希，相当于每个块的哈希覆盖了它前面的整个前缀。前面任何一个 token 不同，这个块和之后所有块的哈希都不同，所以查找时从头逐块比对哈希就行。",
              },
              {
                q: "文档例子里 block size 是 4，请求 1 的前 10 个 token 和请求 0 相同，能命中几个 token？如果换成 page size 为 1 的 RadixAttention 呢？",
                a: "只命中 8 个，也就是前 2 个块，因为只缓存满块，第 3 个块只匹配了 4 个 token 中的 2 个。RadixAttention 按 token 匹配，10 个都能复用（这句是结合视频的推论）。也就是说，vLLM 里每段共享前缀末尾不满一块的部分都无法复用。",
              },
              {
                q: "请求结束时，它的块为什么以倒序加入空闲队列？这和 RadixAttention 的哪条规则相似？",
                a: "空闲队列从头部淘汰（LRU）。请求最后一个块哈希了最多的 token，最不容易被别的请求复用，应该最先淘汰，所以倒序加入，让它排在同一请求的其他块前面。这和 RadixAttention 先淘汰叶子、保留公共祖先是同一个思路。",
              },
              {
                q: "为什么要把双向链表指针直接放进 `KVCacheBlock`？`ref_cnt` 起什么作用？",
                a: "命中缓存的块要从空闲队列中间移出（touch），双向链表能 O(1) 完成，也省掉一层 Python 队列的包装。`ref_cnt` 记录有多少个请求正在用这个块：命中时加 1 并移出空闲队列，防止被淘汰；请求结束后降到 0 才放回空闲队列。",
              },
              {
                q: "`cache_salt` 解决什么问题？",
                a: "多租户环境下，攻击者可以通过延迟差异推断某段内容是否已被别人缓存过。请求带上 `cache_salt` 后，它会被注入第一个块的哈希，只有用同一个 salt 的请求才能复用彼此的缓存。另外从 v0.11 起默认哈希算法是 sha256，避免哈希碰撞。",
              },
            ],
          },
          {
            type: "视频",
            title: "Build Hour: Prompt Caching",
            source: "OpenAI · Erika Kettleson（Solutions Engineer）",
            url: "https://www.youtube.com/watch?v=tECAkJAI_Vk&t=156s",
            minutes: 45,
            scope: "看两段，共约 40 分钟，链接会从 2:36 开始播放。第一段 2:36 到 35:00：先讲收益和基本规则；9:36 到 11:58 讲请求在 OpenAI 内部怎样按前缀哈希选机器、再按 128 token 的块比对，是全片最重要的部分；之后是批量图片、分支聊天、长会话压缩三个演示，以及 `prompt_cache_key`、上下文工程、Responses API、Flex、`allowed_tools`、extended caching 等建议，最后是未命中原因清单。第二段 37:06 到 45:07：Warp 讲编程 agent 怎样按全局、用户、任务三个作用域组织 prompt。开头介绍、Warp 的产品演示和最后的问答可以跳过。注意视频发布于 2026 年 2 月，讲的是 GPT-5.6 之前的规则，之后的变化见下一条文档。",
            why: "OpenAI 的工程师从应用开发者的角度讲 prompt caching：请求先按前缀哈希路由到某台机器，再在这台机器上逐块比对。这是“前缀缓存影响路由”的一个真实例子。Warp 那段给出了 agent 产品的具体做法。",
            selfTest: [
              {
                q: "按视频，一个请求到达 OpenAI 后，怎样决定落到哪台机器、命中多少缓存？",
                a: "先对 prompt 开头 256 个 token 算哈希，带了 `prompt_cache_key` 就和 key 一起算，router 据此选 engine。每个 engine 对同一前缀大约只能承受每分钟 15 个请求；OpenAI 优先保证 engine 健康，超出时宁可把流量分散出去，牺牲一些命中率。选定 engine 后，按 128 token 一块往后比对，直到第一个不匹配的 token，之前算命中，之后重新计算。生成结束后，模型的输出也写进缓存，供下一轮使用。",
              },
              {
                q: "视频里缓存生效的基本条件是什么？缓存里存的是什么？",
                a: "prompt 至少 1024 个 token，之后按 128 token 的块缓存；必须是连续的前缀，内容和顺序都完全一样。缓存自动发生，不用改代码，也不另收费（这是 GPT-5.6 之前的规则）。默认在内存里保留 5 到 10 分钟，extended prompt caching 可以保留 24 小时，做法是把缓存从内存卸载到 GPU 本地存储，因此不符合 ZDR。存的是 KV 张量，不是原始文本、token 或 embedding。",
              },
              {
                q: "`prompt_cache_key` 为什么能提高命中率？粒度怎么选？",
                a: "缓存只有在前缀相同、又落到同一台机器时才有用。只看前 256 个 token 时，同前缀的大量请求会被分散到多台机器；分支聊天里 support 和 styling 两个流程的开头相同，也会被混在一起。加 key 后按“前缀哈希 + key”分组，相关请求更可能落到同一个 engine。视频建议把它当成数据库的分片键：让每个 key 的流量不超过约 15 RPM，可以按用户、按会话，或者把小流量用户归成一组。演示里加 key 后命中率从 75% 升到 83%；一个编程类客户从 60% 升到 87%。",
              },
              {
                q: "上下文工程（截断、压缩）和 prompt caching 为什么天然冲突？压缩演示说明了什么？",
                a: "上下文工程要改动模型看到的内容，prompt caching 要求内容和上次完全一样，一截断或总结，之后的缓存就失效。演示里每 20K token 就压缩一次的方案命中率最低，只有 45%，但输入 token 只有 82,000，反而最便宜；不压缩时输入累积到 245,000 token。结论是设计压缩策略要同时算命中率和输入 token 量，再用 eval 判断质量上的收益值不值得让缓存失效。Realtime API 的 retention ratio 也是这个思路：少截几次、每次多截一点，30 分钟的会话能省 70%。",
              },
              {
                q: "用推理模型时为什么要用 Responses API？要换可用的工具时怎样不破坏缓存？",
                a: "推理模型的隐藏思维链 token 只有 Responses API 会带到下一轮；Chat Completions 是无状态的，会丢掉它们，下一轮的前缀就和模型实际见过的不一样，缓存被打断。换成 Responses API 能把命中率从 40% 提到 80%。工具定义注入在 developer 指令之前，是前缀的一部分，改工具就会失效；应保持 `tools` 列表不变，用 `allowed_tools` 在每个请求上限定可用的工具。",
              },
              {
                q: "Warp 怎样按作用域组织 prompt？用户中途改了需求时应该怎么做？",
                a: "全局：system prompt 和工具对所有用户相同，去掉其中所有动态内容，首个请求就能命中约 15,000 个 token。用户级：规则、MCP 服务器等用户相关但稳定的配置，放进紧跟其后的单独 context 消息，同一用户并行启动的多个 agent 可以共享。任务级：一个任务内 prompt 逐轮增长，复用最强。用户改需求时不要回头改最初的用户消息，那样之后所有工具调用和结果都会失效；应在末尾追加一条消息说明意图变了。改用按任务划分的 `prompt_cache_key` 后，Warp 的命中率翻了一倍多。",
              },
            ],
          },
          {
            type: "文档",
            title: "Prompt caching（OpenAI API 文档）",
            source: "OpenAI 官方文档",
            url: "https://developers.openai.com/api/docs/guides/prompt-caching",
            minutes: 20,
            optional: true,
            scope: "看完 Build Hour 后读。重点读 How caching works、How prefix matching works、Cache lifetime、Cache location 和 Summary of model differences 这张表，再读 Escape the minimum cacheable length cost trap，以及 Gotchas 的第一个例子 A shared prefix is not always a cached prefix。代码示例和各语言的计费函数略过。文档把规则分成 GPT-5.6 及以后、更早的模型两套，读的时候注意区分。",
            why: "现行的官方说明（2026 年 12 月）。GPT-5.6 起变化很大：有了显式断点和写缓存计费，有效期改成 30 分钟和 12 小时两档，`prompt_cache_key` 也不再用来优化路由。视频讲的是旧规则，用这篇更新认识。",
            selfTest: [
              {
                q: "OpenAI 的缓存存在哪里？路由看哪些因素？为什么同一前缀的流量太大反而降低命中率？",
                a: "缓存存在单台机器上，请求只有到达持有匹配条目、且未过期的机器才能复用。路由取决于机器的负载和剩余容量、隐藏系统内容之后开头若干 token 的哈希（包括工具定义，哈希多少 token 因模型而异），以及请求带的 `prompt_cache_key`。流量超过每分钟约 15 个请求就可能溢出到其他机器，那里没有这份缓存。",
              },
              {
                q: "`prompt_cache_key` 在 GPT-5.6 前后的作用有什么不同？",
                a: "GPT-5.6 之前：给共享前缀的请求一个稳定的 key，帮助把它们路由到同一份缓存；流量大时每个 key 总共控制在约 15 RPM，超出就用确定性的映射拆成多个 key。key 只影响路由，不保证命中。GPT-5.6 及以后：路由由 OpenAI 自动处理，key 只用来给不同客户或用户分开计算缓存，也能防止跨用户的命中探测，即提交候选 prompt、看是否命中来推测别人缓存过什么。",
              },
              {
                q: "GPT-5.6 及以后，写缓存和读缓存怎么计费？写一次再完整复用一次，和不用缓存比成本各是多少？",
                a: "默认 30 分钟有效期，写入按普通输入价的 1.25 倍；Responses API 可以选 12 小时，写入 2.5 倍。这是总费率，不是额外加价。读取大多是 0.1 倍，GPT-6.2 Astra、GPT-6.2 Sol、GPT-6.1 Sol、GPT-6.1 Terra 是 0.05 倍，两档有效期读价相同。按 0.1 倍读价和 30 分钟写价，写一次再完整复用一次共 1.35 倍，不用缓存是 2 倍；十个请求是 2.15 倍对 10 倍。",
              },
              {
                q: "什么是“最小可缓存长度的成本陷阱”？按文档的例子，10 个请求时原前缀多长才值得补到 1,024 个 token？",
                a: "共享前缀短于最小可缓存长度 M 时根本不缓存。把它补到 M 要多付一些输入 token，但之后能享受读缓存折扣。盈亏平衡点是 M(r + (w − r)/N)。M = 1,024、r = 0.1、w = 1.25 时等于 102.4 + 1,177.6/N；N = 10 时，原前缀至少 221 个 token 才值得补。请求越多，这个点越接近 102.4。",
              },
              {
                q: "为什么“共享的前缀”不一定是“缓存了的前缀”？怎么修？",
                a: "隐式模式下，断点放在最后一条合格消息的末尾。如果请求是固定的 developer 消息加每次都变的 user 消息，写进缓存的前缀一直延伸到变化的内容，下一个请求对不上，而静态部分后面又没有单独的断点，所以无法复用。修法是在静态内容末尾放一个显式断点，并用 explicit 模式，避免把变化的内容写进缓存。",
              },
            ],
          },
          {
            type: "文档",
            title: "Prompt caching（Claude API 文档）",
            source: "Anthropic 官方文档",
            url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
            minutes: 25,
            scope: "跳过所有代码示例，读这几节：How prompt caching works；Pricing 表下面关于倍数的说明；Automatic caching 里多轮对话的那张表；Explicit cache breakpoints，重点是 How automatic prefix checking works 的三条原则和两个例子；Caching strategies and considerations 里的 Cache limitations、What invalidates the cache、Cache storage and sharing；以及 1-hour cache duration 到 Mixing different TTLs 之前。",
            why: "Anthropic 没有合适的视频，直接读官方文档。它的做法和 OpenAI 不同：要用 `cache_control` 主动开启，只在断点处写缓存，靠往前回看找命中。和 OpenAI 对照，能看清 API 层 prompt caching 的共同点（精确前缀、最小长度、有效期、读写分开计价）和设计差异。",
            selfTest: [
              {
                q: "Claude API 怎么开启 prompt caching？自动缓存和显式断点有什么区别？一个请求最多几个断点？",
                a: "要用 `cache_control` 主动开启。自动缓存是在请求顶层加一个 `cache_control`，系统把断点放在最后一个可缓存的块上，并随对话增长自动后移，适合多轮对话。显式断点是把 `cache_control` 放在具体的内容块上，适合各部分变化频率不同的情况。一个请求最多 4 个断点，自动缓存也占一个。",
              },
              {
                q: "“自动前缀检查”的三条原则是什么？按文档的例子，第 3 轮有 35 个块、断点在第 35 块时，为什么没有命中？",
                a: "一、只在断点处写缓存，写的是到这个块为止的前缀的哈希，哈希是累积的。二、读时先查断点处，查不到就一块一块往前回看，找的是之前请求写过的条目，不是“没变的内容”。三、每个断点最多回看 20 个位置，含断点本身。第 2 轮的条目写在第 15 块，第 3 轮从第 35 块往回看 20 个位置只到第 16 块，差一个没找到。在第 15 块再放一个断点就能命中。",
              },
              {
                q: "如果把 `cache_control` 放在“时间戳 + 用户消息”这个每次都变的块上，会怎样？应该放在哪？",
                a: "每个请求在这个块的前缀哈希都不一样，于是每次都写一条新缓存，却永远读不到；往前回看时，前面的块也从来没被写过，同样找不到。应该放在最后一个在各请求间都不变的块上，也就是静态前缀的末尾。自动缓存在这种结构下有同样的问题，要改用显式断点。",
              },
              {
                q: "缓存默认多久过期？读写怎么计价？什么时候值得用 1 小时缓存？",
                a: "默认 5 分钟，每次被使用都会免费刷新，时间从读或写这个缓存的请求开始时算起。5 分钟缓存的写入是基础输入价的 1.25 倍，1 小时缓存的写入是 2 倍，读取一般是 0.1 倍，个别模型更低。同一个 prompt 的调用间隔小于 5 分钟时，用 5 分钟缓存就够了，它会一直被免费刷新。间隔在 5 分钟到 1 小时之间时才值得用 1 小时缓存，比如运行超过 5 分钟的子 agent，或者用户可能隔几分钟才回复的长对话。缓存命中也不计入限流额度。",
              },
              {
                q: "哪些情况下即使标了 `cache_control` 也不会命中？",
                a: "前缀短于模型的最小可缓存长度（按模型是 512、1,024、2,048 或 4,096 个 token）时不缓存，也不报错，usage 里 `cache_creation_input_tokens` 和 `cache_read_input_tokens` 都是 0。缓存按 tools → system → messages 的层级失效：改工具定义会让整个缓存失效，改 `tool_choice` 或增删图片会让 messages 部分失效。并发请求时，要等第一个响应开始后缓存才可用。不同组织之间，以及 Claude API 等平台上不同 workspace 之间，缓存互相隔离。",
              },
            ],
          },
          {
            type: "文章",
            title: "KV-Cache Wins You Can See: From Prefix Caching in vLLM to Distributed Scheduling with llm-d",
            source: "llm-d 博客 · Maroon Ayoub、Tyler Smith 等（Red Hat、IBM、Google 等）",
            url: "https://llm-d.ai/blog/kvcache-wins-you-can-see",
            minutes: 25,
            scope: "通读正文，约 20 分钟：单机上前缀缓存的收益，多副本时普通负载均衡怎样打散缓存，用 KVEvents 建全局索引的 precise prefix-cache scorer，四种调度策略的对比结果，以及结尾的 Choosing the Right Strategy。附录 A.2（负载设计）和 A.3（索引开销）也值得看。llm-d 本身的部署架构（Inference Gateway、EPP）留到 C10。",
            why: "没找到把 cache-aware 路由讲深的视频，这篇是最好的单一来源。它从单机 vLLM 的前缀缓存讲起，用同一个实验比较随机、只看负载、近似前缀感知、精确前缀感知四种调度，直接回答“前缀缓存对路由有什么影响”。",
            selfTest: [
              {
                q: "为什么单机上很有效的前缀缓存，扩到多副本后会失效？后果是什么？",
                a: "每个 vLLM pod 各管各的 KV cache，普通负载均衡用与缓存无关的指标平均分发，同一个对话或 agent 的下一步请求可能被发到没有缓存的 pod。后果是：原 pod 上的缓存白白浪费，最贵的 prefill 被重复计算，TTFT 变长，GPU 忙于重复工作，整体吞吐下降。文中单机的例子是：约 10,000 token 的 prompt 第二次发给 Qwen3-32B，TTFT 从 4.3 秒降到 0.6 秒，打散后这部分收益就没了。",
              },
              {
                q: "近似和精确两种前缀感知调度有什么区别？精确调度的全局视图是怎么建立的？",
                a: "近似调度根据路由历史预测哪个 pod 可能有缓存，负载大或变化快时估计会不准。精确调度订阅每个 vLLM pod 的 KVEvents，块被创建或淘汰时都会发事件。`kvevents.Pool` 消费事件，维护“块哈希 → 所在 pod 和存储介质（GPU/CPU）”的 KV-Block Index；上层的 `kvcache.Index` 再把一段前缀映射到持有它的 pod，回答“这个请求的前缀有多少已在各个 pod 上”。",
              },
              {
                q: "实验用了什么负载？四种策略的 P90 TTFT 和吞吐各是多少？",
                a: "8 个 vLLM pod，共 16 张 H100；150 个企业客户，每个客户有 6,000 token 的共享上下文，各有 5 个用户并发提交 1,200 token 的问题，QPS 从 3 升到 60。缓存所有共享前缀需要集群 KV 容量的约 73%，约为单个 pod 的 6 倍。P90 TTFT：precise 0.542 秒，approximate 31.083 秒，load 94.865 秒，random 92.551 秒。输出吞吐：precise 8,730 tok/s，approximate 6,944.4，load 和 random 都是 4,428.7。precise 的 TTFT 比 approximate 快 57 倍，吞吐高 25%，是不感知缓存的策略的两倍多。",
              },
              {
                q: "为什么最终的路由决策不能只看缓存亲和分数？按 session 做亲和为什么不够？",
                a: "只看亲和分数，路由会非常“粘”，可能把一串请求都压到已经过载的 pod 上，其他 pod 却空着，所以要和负载分数结合。按 session 亲和只能让同一个用户留在同一处，会错过跨用户的复用：同一客户的 5 个用户共享 6,000 token 的上下文，按 session 会拆成 750 个独立会话，大部分可复用的计算都抓不到。",
              },
              {
                q: "全局索引的内存开销有多大？为什么这么小？",
                a: "索引只存块的哈希，不存 KV 张量。以 8 张 H200 跑 FP8 的 DeepSeek-R1 为例，365 GB 的 KV cache 池由许多 128 token 的块组成，每块约 8.6 MB，而在索引里只要一个 8 字节的 64 位哈希，总共约 339 KB，数据与元数据之比超过 1,000,000 比 1。",
              },
            ],
          },
          {
            type: "文档",
            title: "sgl-router README · Routing policies（附 ARCHITECTURE.md §1.4）",
            source: "SGLang 官方仓库",
            url: "https://github.com/sgl-project/sglang/blob/main/sgl-router/README.md#routing-policies",
            minutes: 15,
            optional: true,
            scope: "读 README 的 Architecture 和 Routing policies 两节，再从顶部的链接打开 ARCHITECTURE.md，读 1.4 Example: cache-aware and session-aware routing 和 Example A。REFERENCE.md 的 Pending prefixes 一节可选。这些文档描述的是 `--chat-routing reorg` 路径；不加这个参数时走旧路径，默认 `round_robin`。这个组件改得很频繁，以 2026 年 11 月底的 main 分支为准。",
            why: "SGLang 自己的多副本路由，和论文附录 A.4 一脉相承。在 reorg 路径下，router 用引擎上报的 KV events 维护一棵本地基数树，和 llm-d 的精确调度是同一思路。你在聊天里提到的 1024 token 最小匹配就出自这里。",
            selfTest: [
              {
                q: "`cache_aware` 策略怎样判定某个 engine “拥有”请求的前缀？它能用在 decode 引擎上吗？",
                a: "engine 持有的最长缓存前缀至少要有 `--cache-affinity-min-matched-tokens` 个 token（默认 1024）；如果设了 `--cache-affinity-min-match-ratio`，还要达到 prompt 的这个比例。它只用于 plain（同一引擎做 prefill 和 decode）和 prefill 引擎组，decode 组默认用 `power_of_two`，只能换成 `session_aware`。",
              },
              {
                q: "prefer 和 balanced 两种 affinity 模式有什么区别？balanced 模式什么时候放弃有缓存的 engine？",
                a: "prefer 是默认值：拥有前缀的最佳 engine A 只要通过准入检查就选它。balanced 会再用 `power_of_two` 挑一个普通 engine B，只有当 load(A) > 倍数 × load(B)，并且 load(A) − load(B) > 差值时才换到 B，默认倍数 2，差值 1024 token 或 4 个请求。默认负载指标是 prefill_tokens，即 engine 报告的待处理未缓存 token，加上这个请求要在它上面 prefill 的 token；对 `cache_aware` 会扣掉 A 已缓存的前缀，所以命中本身算 A 的优势。没有 A 或 A 没通过准入时，都退回 B。",
              },
              {
                q: "现在的 router 从哪里知道各 engine 缓存了什么？和论文附录 A.4 的 meta-tree 有什么不同？",
                a: "engine 发布负载报告和 KV events，router 据此维护一棵本地基数树，也可以换成外部的 KV indexer；新启动的 router 副本可以从已预热的副本拷贝这棵树（peer bootstrap）。旧的 `cache_aware_zmq` 策略和 `--cache-threshold`、`--balance-abs-threshold`、`--balance-rel-threshold` 参数已经删掉。论文里的 meta-tree 由 router 根据自己分发的请求更新，worker 的淘汰再通过队列异步同步回来，是弱一致的；现在以引擎上报的事件为准。",
              },
              {
                q: "pending prefixes 解决什么问题？",
                a: "KV events 到达之前，router 看不到一个冷前缀属于谁。一批共享同一个冷前缀的请求，比如并行采样、RL rollout、agent fan-out，会被分散到多个 worker，每个都重复 prefill 这段前缀。`--cache-pending-prefix-ttl-ms` 在把请求发给某个 worker 后，在这段时间内先把前缀记在它名下，让这批请求留在一起。默认关闭。",
              },
            ],
          },
          {
            type: "论文",
            title: "LMCache: An Efficient KV Cache Layer for Enterprise-Scale LLM Inference",
            source: "arXiv 2025 · Yuhan Liu、Junchen Jiang 等（TensorMesh、芝加哥大学）",
            url: "https://arxiv.org/abs/2510.09665",
            minutes: 30,
            optional: true,
            scope: "读 v2 的 PDF：第 1 节引言、第 2 节动机和使用统计、3.1 节三个挑战、第 4 节系统概览（第 1 到 6 页）；再读 8.7 节带宽与上下文长度的那张图（第 14 到 15 页）和第 9 节实际经验（第 15 到 16 页）。PD 分离相关的部分（如 8.5 节）留到 C9。",
            why: "显存装不下时，前缀缓存的下一步是把 KV cache 卸载到 CPU、磁盘或远端存储，并在多个实例之间共享。你在聊天里提过 LMCache，这是作者写的技术报告，讲清了为什么要卸载、难点在哪、什么时候从远端加载比重算快。",
            selfTest: [
              {
                q: "为什么要把 KV cache 移出 GPU 显存？论文说了哪两种场景？",
                a: "LMCache 的使用统计显示，用户存的 KV cache 总量增长很快，远超 GPU 显存，存在显存之外的 token 被复用的次数也在增加。两种场景：一是跨请求的上下文缓存，把 KV cache 存到更低层的存储，供之后前缀相同的请求复用；二是 PD 分离，prefill GPU 算出的 KV cache 要传给 decode GPU。",
              },
              {
                q: "分页的 KV cache 布局为什么让卸载和传输变难？LMCache 怎么应对？",
                a: "页很小，通常 16 到 64 KB（vLLM 跑 Llama-3.1-8B-Instruct 时一页 62.5 KB），而且不连续，导致大量小 I/O，带宽用不满；文中引用的数据是一次传输至少要 16 MB 才能跑满网络带宽。LMCache 按可配置的 chunk 批量存取，chunk 通常比页大得多；把存取和计算流水线化，比如算当前层时加载下一层；并尽量零拷贝。",
              },
              {
                q: "从远端存储加载 KV cache 一定比重新 prefill 快吗？",
                a: "不一定，取决于带宽和上下文长度。论文的实验里，32 Gbps 时只有上下文超过 256K token，加载才比 prefill 快；64 或 128 Gbps 时所有长度都是加载更快。所以要按情况选择加载还是重算。实际部署中，有用户从自己的远端对象存储加载，TTFT 比完整 prefill 低 22% 到 32%。",
              },
              {
                q: "截断上下文为什么会大幅降低前缀缓存命中率？论文给了什么数字？",
                a: "很多公司在输入超过上下文窗口时只保留最近的 token。截断后输入的开头变了，不再和之前缓存的前缀匹配。用 Company F 的真实 trace，截断让命中率从约 85% 降到 45%。这和 Build Hour 里“上下文工程与缓存冲突”是同一个道理。",
              },
              {
                q: "路由器为什么需要查询 KV cache 位置的接口？LMCache 提供了什么？",
                a: "路由器要把请求发给本地（比如 CPU 内存里）已有匹配前缀 KV cache 的实例，就得知道缓存在哪。LMCache 的 cache controller 维护一个 token pool，记录后端存了哪些 token；每个实例存入或淘汰时都会更新它，路由器等上层组件通过 lookup 查询。",
              },
            ],
          },
        ],
      },
      {
        id: "c7",
        phase: "engine",
        title: "动手部署与压测",
        ready: true,
        goal: "第一次在真实 GPU 上跑推理引擎，用数据验证前面学到的理论。",
        materials: [
          {
            type: "视频",
            title: "How LLM Serving Actually Works（CUDA graph 与总结片段）",
            source: "Jia-Bin Huang（马里兰大学）· 2026",
            url: "https://www.youtube.com/watch?v=T4SRu-trimA&t=1850s",
            minutes: 4,
            scope: "分两段看，约 4 分钟。第一段 30:50 到 33:18：kernel 启动的开销和 CUDA graph、torch.compile 的 kernel 融合、SGLang 的 overlap scheduling。vLLM 启动日志里的 torch.compile 编译、捕获 CUDA graph，以及 --enforce-eager 参数，说的就是这些。第二段 40:21 到 41:42 是全片总结，最后提到每种优化至少改善 TTFT、每个输出 token 的时间、吞吐、goodput 四个指标中的一个，正是本周期压测要测的东西。链接会从 30:50 开始播放。",
            why: "本周期第一次在真 GPU 上启动 vLLM，启动要等上一阵，日志里会出现编译和捕获 CUDA graph。这 2.5 分钟用动画讲清它们在做什么、为什么能让小 batch 的 decode 变快，读后面 Inside vLLM 那篇文章时更容易对上。",
            selfTest: [
              {
                q: "batch 小的时候，GPU 为什么会等 CPU？CUDA graph 怎么解决，有什么限制？",
                a: "一步 decode 由几百个小 kernel 组成，CPU 逐个启动，每次启动要几微秒。batch 小时整步只有几毫秒的 GPU 工作，GPU 算完一个 kernel 就在等下一个被启动。CUDA graph 先在捕获模式下跑一步，把所有 kernel 和输入按顺序录成一张图，之后 CPU 一次启动就能重放整张图。限制是录下来的形状和显存地址都是固定的，所以要为几种 batch size 各录一张，实际的 batch 补齐到最近的那一个，比如 5 个请求用 8 的那张图。attention 的形状随每个请求变化，vLLM 用 piecewise graph：attention 留在图外，只录它前后的部分。",
              },
              {
                q: "torch.compile 和 overlap scheduling 各省掉了什么？",
                a: "torch.compile 把一串小操作（比如归一化的几个步骤）融合成一个 kernel，只读一次输入、写一次结果，kernel 启动次数和显存往返都少了，视频里一层从 8 个 kernel 变成 5 个。overlap scheduling 让 CPU 在 GPU 跑当前这一步时就规划下一步，藏掉 CPU 做调度时 GPU 的空等，SGLang 默认开启，吞吐约提高 1.1 倍。",
              },
              {
                q: "视频总结的四个指标是什么？它们和 prefill、decode 怎么对应？",
                a: "TTFT、每个输出 token 的时间、吞吐和 goodput。视频 7:10 起讲过：prefill 对应 TTFT，decode 对应第一个 token 之后的出字速度；吞吐是所有用户加起来每秒生成多少 token；goodput 只统计 TTFT 和 token 间隔都达标的请求。这几个也是 vllm bench serve 输出的核心数字。",
              },
            ],
          },
          {
            type: "视频",
            title: "[vLLM Office Hours #28] GuideLLM: Evaluate your LLM Deployments for Real-World Inference",
            source: "vLLM Office Hours · Red Hat（Mark Kurtz、Jenny Yi）",
            url: "https://www.youtube.com/watch?v=crwoAti-mOI&t=968s",
            minutes: 25,
            scope: "看 16:08 到 37:22，约 21 分钟。16:08 起讲部署时准确率、延迟、成本三者的取舍，以及怎样先定 SLO，再讲为什么压测要用接近真实的输入、输出长度。20:31 起是用 GuideLLM 选模型、选硬件的流程和适用场景。23:43 起介绍 GuideLLM 测哪些指标。26:44 起讲几种负载模式（synchronous、throughput、concurrent、constant、poisson、sweep）和典型数据集，并用一张 L40 上量化过的 Llama 3.1 8B 跑一次 sweep（32:37 起，512 个 prompt token、256 个输出 token）。33:52 起读结果表，找出 p99 TTFT 仍满足 SLO 的最大 RPS（约 10.69）。35:08 到 37:22 介绍各种输出格式和还在开发的 UI，可以快速看。开头 16 分钟是社区动态和 vLLM 介绍，37:22 以后是 GuideLLM 的内部设计和路线图，都可以跳过。视频里的工具是 GuideLLM，动手时用 vllm bench serve，两者的负载模式一一对应，对应关系见 Parameter Sweeps 一项的自测题。幻灯片链接在视频简介里。",
            why: "GuideLLM 是 vLLM 项目下的压测工具，这一段由它的作者讲怎样压测推理服务：先定 SLO，再从低到高扫负载，最后从结果里读出容量。本周期的动手部分就是用 vllm bench 把这个流程做一遍。vLLM 文档也推荐用 GuideLLM 做生产环境的压测。",
            selfTest: [
              {
                q: "为什么要先定 SLO 再压测？视频里聊天机器人和 RAG 的 SLO 分别是什么？",
                a: "同一组压测数字，对一个应用合格，对另一个应用可能不合格，只有和目标比才有意义。视频里聊天机器人要求 99% 的请求 TTFT ≤ 200 ms、ITL ≤ 50 ms。RAG 更看重答案准确完整，放宽到 TTFT ≤ 300 ms、流式输出时 ITL ≤ 100 ms，整个请求 ≤ 3000 ms（99%）。",
              },
              {
                q: "为什么压测用的输入、输出长度要接近真实业务？",
                a: "prefill 偏算力受限，decode 偏显存带宽受限。输入长、输出短的负载和输入短、输出长的负载，压的是 GPU 的不同部分。用不真实的长度分布，性能和成本的估计都会偏，prefix caching、speculative decoding 这类优化的效果也会测不准。视频里聊天场景用的是 512 个 prompt token、256 个输出 token。",
              },
              {
                q: "GuideLLM 的 sweep 是怎么跑的？它的结果怎样回答“一台机器能扛多少流量”？",
                a: "先跑 synchronous（一次只发一个请求，得到最低负载下的延迟），再跑 throughput（所有请求同时发，得到最大吞吐），然后在两者之间等间隔取几个固定速率各跑一次。读结果时找 p99 TTFT 仍满足 SLO 的最高速率。例子里 SLO 是 TTFT < 200 ms，对应约 10.69 RPS，这就是单节点在 SLO 内的容量，可以用来算需要扩多少台。",
              },
            ],
          },
          {
            type: "文章",
            title: "Inside vLLM: Anatomy of a High-Throughput LLM Inference System（只读引擎构成和压测两节）",
            source: "vLLM Blog · Aleksa Gordić，2025",
            url: "https://vllm.ai/blog/2025-09-05-anatomy-of-vllm",
            minutes: 20,
            scope: "只读两部分，合计约 1500 词。第一部分从开头读到 “LLM Engine constructor” 一节结束，在 “Generate function” 之前停下，讲推理引擎由哪些组件构成，以及启动时 worker 做的三件事。第二部分是文末的 “Benchmarks and auto-tuning - latency vs throughput” 和 “How to benchmark in vLLM”。中间的 Generate function、Scheduler、chunked prefill、prefix caching、speculative decoding、多卡和分布式部署分别留给 C4、C5、C6、C8、C9。文章基于 2025 年 8 月的代码，有两处要按新版理解：一是 v0.34 在 CUDA 上默认用 extensible KV cache，先捕获 CUDA graph、做 warmup，再按实际剩余显存分配 KV cache，所以 gpu_memory_utilization 默认是 1.0（见 Optimization and Tuning）；二是文中说 vllm bench serve 会启动服务端、--max-concurrency 是服务端限制，这两点不对，它只是客户端，并发上限由客户端的 semaphore 控制。",
            why: "术语表里的“推理引擎”在这里有具体的样子：请求从 API 进来，经过 scheduler、KV cache manager、model executor，再变成输出，启动日志的每一步都能对上。最后一节用 roofline 把 C3 的“decode 受带宽限制”翻译成压测时会看到的延迟和吞吐曲线。",
            selfTest: [
              {
                q: "按这篇文章，一个推理引擎（以 vLLM 为例）由哪些部分组成？scheduler 和 KV cache manager 各管什么？",
                a: "外层有 processor（校验、分词，把输入变成 EngineCoreRequest）、engine core 和 output processor（把结果变成用户看到的 RequestOutput）。engine core 里有 model executor（驱动 GPU 上的前向计算）、structured output manager 和 scheduler。scheduler 决定下一步哪些请求进入 batch，维护 waiting 和 running 两个队列，策略是 FCFS 或 priority。KV cache manager 在 scheduler 里面，维护一个空闲 KV block 池（free_block_queue），是 paged attention 的核心。",
              },
              {
                q: "启动时每个 worker 做哪三件事？为什么 vllm serve 要等好几分钟才能接请求？",
                a: "一是初始化设备：分配 GPU，检查 dtype 和显存。二是加载模型：建模型结构、加载权重，可选 torch.compile。三是初始化 KV cache：算出显存里能放多少个 KV block，分配并绑定到各个 attention 层，再为若干个 batch size 捕获 CUDA graph（加了 --enforce-eager 就不捕获）。下载权重、编译和捕获 CUDA graph 都要时间。",
              },
              {
                q: "用文中的公式算：Llama 3.1 8B（32 层、8 个 KV 头、head_dim 128、BF16）一个 KV block 有多大？每个 token 呢？",
                a: "文中给的是每层一个 block 的大小：2（K 和 V）× block_size（默认 16）× num_kv_heads × head_size × 每个数的字节数 = 2 × 16 × 8 × 128 × 2 = 65,536 字节，即 64 KiB。乘以 32 层是 2 MiB，除以 16 个 token 就是每个 token 128 KiB，和 C3 从 Llama 3 论文算出的结果一样。（这是我按文中公式算的。）",
              },
              {
                q: "文中的 roofline 模型怎样解释“batch 变大，吞吐上升，ITL 也上升”？结合 C3，在 H100 上大约多大的 batch 会转为算力受限？",
                a: "batch 小于饱和点 B_sat 时，每一步的时间主要花在从 HBM 读权重上，算 1 个 token 和 10 个 token 用时差不多，所以 ITL 几乎不变，吞吐随 batch 近似线性增长。超过 B_sat 后 kernel 变成算力受限，每一步的时间随 B 增长，ITL 上升，吞吐不再明显增加。文章假设序列较短、读权重为主。按 C3，矩阵乘的 intensity 约等于 B，H100 的临界值约 295，所以只看权重时 B_sat 在几百的量级。序列很长时每一步还要读大量 KV cache，这部分不随 batch 摊薄，曲线会更早变平（后一句是结合 C3 的推论）。",
              },
              {
                q: "按同样的思路估算：在 H100 SXM 上用 Llama 3.1 8B，并发为 1 时 TPOT 的理论下限是多少？实测会更高还是更低？",
                a: "下面是我按 C3 的方法算的。batch = 1 时，每生成一个 token 都要把约 16.1 GB 的权重读一遍，H100 SXM 带宽约 3.35 TB/s，16.1 ÷ 3350 秒 ≈ 4.8 ms，这是下限。实测会更高，因为还要读 KV cache，还有 kernel 启动和调度的开销。带宽更低的卡（比如 PCIe 版 H100、A100）下限更高。并发为 1 的那一轮压测，就是用来对照这个数的。",
              },
              {
                q: "TTFT、ITL、TPOT、E2E latency、throughput、goodput 分别是什么？为什么做容量规划时 goodput 比 throughput 更有用？",
                a: "TTFT 是从提交请求到收到第一个输出 token。ITL 是相邻两个 token 的间隔。TPOT 是一个请求里所有输出 token 的平均 ITL。E2E latency 是从提交到收到最后一个 token，等于 TTFT 加上所有 ITL。throughput 是每秒处理的 token 数或请求数。goodput 只统计满足 SLO（比如最大 TTFT、TPOT 或 E2E）的请求。吞吐可以靠堆高并发继续往上推，但超出 SLO 的请求对用户没有价值，goodput 直接回答“在 SLO 之内能扛多少”。",
              },
            ],
          },
          {
            type: "视频",
            title: "Serving LLMs Efficiently with vLLM – Part II（DeepLearning.AI 短课 Fast & Efficient LLM Inference with vLLM 的一节）",
            source: "DeepLearning.AI × Red Hat · Cedric Clyburn",
            url: "https://learn.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm/lesson/2fnalo/serving-llms-efficiently-with-vllm-%E2%80%93-part-ii",
            minutes: 7,
            optional: true,
            scope: "整节 7 分钟，要免费注册 DeepLearning.AI 账号（选 Access as Audit）。动手之前想先看别人操作一遍再看：讲 vllm serve 命令里各参数的含义，用 OpenAI 客户端发请求，从 /metrics 读 running、waiting、KV cache 使用率，同时发 5 个请求观察 continuous batching，再用同一个 system prompt 观察 prefix cache 计数。课里说 --max-model-len 用来预先确定 KV cache block 池的大小，这个说法不准确：v0.34 的 KV cache 按启动后实际剩余的显存分配（见 Optimization and Tuning），--max-model-len 只限制单个请求的长度。同一门课的 Part I 讲 continuous batching、PagedAttention 和 prefix caching 的原理，留给 C4 到 C6；“Measuring What Matters” 一节和上面的 Office Hours 内容重复，不用看。",
            why: "Red Hat 讲师用一个跑着的 vLLM 服务演示 /metrics 怎么随请求变化，正好是本周期要做的监控部分的预演。时间很短，不想注册可以直接跳过。",
            selfTest: [
              {
                q: "课里从 /metrics 读了哪些指标？同时发 5 个请求时看到了什么？",
                a: "读了正在运行和正在排队的请求数、KV cache 使用率，以及累计的 prompt token 和 generation token 数。同时发 5 个请求时，5 个请求都在 running 里被 continuous batching 一起处理，总耗时比一个个发更短。",
              },
              {
                q: "课里怎样验证 prefix caching 在起作用？",
                a: "用同一个 system prompt 发 5 个不同的问题，在请求前后读 /metrics 里 prefix cache 的查询计数，从 235 涨到 550，说明 vLLM 在查找并复用共享前缀的 KV cache。课里也提到，prompt 很短时节省的时间看不出来，长 system prompt 或 few-shot 示例才明显。",
              },
            ],
          },
          {
            type: "文档",
            title: "Runpod GPU Cloud Pricing（租卡）",
            source: "Runpod",
            url: "https://www.runpod.io/pricing",
            minutes: 5,
            optional: true,
            scope: "只看 Pods 部分的单卡价格，按秒计费。页面 2026-11-26 更新时的按需价格：H100 PCIe 80 GB 约 $2.89/小时，H100 SXM 80 GB 约 $4.39/小时，A100 SXM 80 GB 约 $2.19/小时，L40S 48 GB 约 $1.09/小时，L4 24 GB 约 $0.69/小时，以租用时页面为准。本周期的实验租一张 80 GB 卡跑 3 到 4 小时，按这个价格大约 7 到 18 美元，A100 最便宜，H100 SXM 最贵。用完记得停掉 Pod，停机后磁盘还会收费。Serverless 和 Clusters 部分不用看。",
            why: "按秒计费、能直接拿到带 GPU 的容器，适合只用几个小时的实验。选卡的道理用 C3 的显存和带宽估算就能说清楚，见下面的自测题。",
            selfTest: [
              {
                q: "8B 模型 BF16 推理，为什么推荐租 80 GB 或 48 GB 的卡，而不是最便宜的 24 GB 卡？",
                a: "下面是我的估算。Llama 3.1 8B 有 8,030,261,248 个参数（Hugging Face 模型页的数字），BF16 权重约 16.1 GB，每个 token 的 KV cache 是 128 KiB。80 GB 的卡去掉权重和几 GB 的激活、CUDA graph 开销，约剩 60 GB 给 KV cache，约 45 万个 token。48 GB 的 L40S 约剩 25 到 30 GB。24 GB 的卡只剩几 GB，并发稍高 KV cache 就满了，扫不出完整的吞吐曲线，而且默认的最大长度 131072 都放不下，必须调小 --max-model-len。",
              },
              {
                q: "同样是 80 GB，H100 和 A100 测出来的 TPOT 会一样吗？",
                a: "不会。decode 受显存带宽限制，并发低时 TPOT 的下限约等于权重字节数除以显存带宽（C3 的结论）。带宽高的卡 TPOT 更低，所以记录结果时要写清楚用的是哪张卡，是 SXM 还是 PCIe 版本。另外，vLLM 在 H100 和 A100 上的 --max-num-seqs、--max-num-batched-tokens 默认值也不同（见 Engine Arguments 一项）。",
              },
            ],
          },
          {
            type: "文档",
            title: "vLLM Quickstart（安装与 Online Serving）",
            source: "vLLM 官方文档（stable，v0.34.0）",
            url: "https://docs.vllm.ai/en/stable/getting_started/quickstart/",
            minutes: 15,
            scope: "边装边读，约 15 分钟。读 Prerequisites、Installation 的 NVIDIA CUDA 标签和 Online Serving 一节，跳过 Offline Batched Inference。文档描述的是 2026-11-16 发布的 v0.34.0。模型用 meta-llama/Llama-3.1-8B-Instruct，需要先在 Hugging Face 申请访问并设置 HF_TOKEN。不想等审批就用 vLLM 压测文档示例里的 NousResearch/Hermes-3-Llama-3.1-8B，结构和 Llama 3.1 8B 完全相同，不用申请。启动命令：vllm serve <模型名> --max-model-len 8192，然后 curl http://localhost:8000/v1/models 确认服务已经起来。启动日志里找 “GPU KV cache size: … tokens, Maximum concurrency for 8,192 tokens per request: …x” 这一行，后面解释压测结果都要用到它。",
            why: "官方给的最短路径：装好 vLLM，起一个 OpenAI 兼容的服务，用 curl 或 openai SDK 发请求。后面的压测客户端打的就是这个接口。",
            selfTest: [
              {
                q: "vllm serve 起来的服务提供什么接口？你的应用要怎样改才能从 OpenAI 切到它？",
                a: "它实现了 OpenAI API 协议，默认监听 http://localhost:8000，一次服务一个模型，提供 /v1/models、/v1/completions、/v1/chat/completions 等接口。应用代码基本不用改，用 openai Python 包时把 base_url 改成 http://localhost:8000/v1 即可。需要鉴权时可以用 --api-key 或环境变量 VLLM_API_KEY。",
              },
              {
                q: "默认情况下服务端的采样参数从哪里来？做对比压测时要注意什么？",
                a: "默认会应用 Hugging Face 模型仓库里的 generation_config.json，模型作者推荐的采样参数会覆盖 vLLM 自己的默认值；不想这样就加 --generation-config vllm。做对比时，除了要比较的那个开关，几轮压测的服务端配置和采样参数要保持一致，否则数字不可比。",
              },
            ],
          },
          {
            type: "文档",
            title: "Engine Arguments（vllm serve 参数参考）",
            source: "vLLM 官方文档（stable，v0.34.0）",
            url: "https://docs.vllm.ai/en/stable/configuration/engine_args/",
            minutes: 10,
            scope: "页面很长，只用 Ctrl+F 查这几个参数：--max-model-len、--gpu-memory-utilization、--enable-extensible-kv-cache、--max-num-seqs、--max-num-batched-tokens、--enable-prefix-caching / --disable-prefix-caching、--enable-chunked-prefill / --disable-chunked-prefill、--block-size、--enforce-eager。v0.34 里关掉开关的正式写法是 --disable-xxx，旧写法 --no-enable-xxx 仍然能用。--max-num-seqs 和 --max-num-batched-tokens 的默认值随 GPU 变化（见 v0.34.0 源码 vllm/engine/arg_utils.py 的 get_batch_defaults）：显存 ≥ 70 GB 且不是 A100 的卡（如 H100）上，vllm serve 默认每步 8192 个 token、1024 个序列；A100 和显存更小的卡是 2048、256。实际值以启动日志打印的配置为准。",
            why: "把 C3 到 C6 的概念对到真实的开关上：batch 上限、每步的 token 预算、KV cache 显存、prefix caching、chunked prefill。压测时改的就是这几个参数。",
            selfTest: [
              {
                q: "这几个参数分别对应前面学过的什么概念：--max-num-seqs、--max-num-batched-tokens、--gpu-memory-utilization、--block-size、--enable-prefix-caching、--enable-chunked-prefill？",
                a: "--max-num-seqs 是一步里最多处理多少个序列，也就是 decode batch 的上限（C3、C4）。--max-num-batched-tokens 是一步里最多处理多少个 token，prefill 的分块和 decode 共用这个预算（C4 的 chunked prefill）。--gpu-memory-utilization 是这个实例能用的显存比例，扣掉权重和激活后剩下的给 KV cache。--block-size 是一个 KV cache block 放多少个 token（C5 的分页）。--enable-prefix-caching 对应 C6 的前缀缓存，--enable-chunked-prefill 对应 C4 的 chunked prefill。",
              },
              {
                q: "v0.34 在 CUDA 上 --gpu-memory-utilization 默认是多少？什么情况下才需要调低？",
                a: "不设时，在启用 extensible KV cache（CUDA 和 ROCm 上的默认）的情况下是 1.0，KV cache 按实际测到的空闲显存分配；不启用时是 0.92。只有当有 vLLM 测不到的显存占用时才需要调低，比如同一张卡上还有别的进程、CPU 和 GPU 共用内存的设备、强化学习里更新权重用的缓冲区、自己分配显存缓冲区的 KV connector。调低会直接减少 KV cache。",
              },
              {
                q: "--max-model-len 管什么？在 24 GB 的卡上用默认参数起 Llama 3.1 8B 会怎样？",
                a: "它是单个请求 prompt 加输出的最大长度。不设时从模型配置里读，设成 -1 或 auto 会自动选能放进显存的最大长度。下面是我的估算：Llama 3.1 8B 的配置里最大长度是 131072，每个 token 的 KV cache 128 KiB，一个满长度请求就要 16 GiB。24 GB 的卡放完约 16 GB 权重只剩几 GB，放不下，启动时会报错并给出估计能支持的最大长度（v0.34.0 源码 kv_cache_planning.py）。所以要加 --max-model-len 8192 之类，每个请求最多 1 GiB。",
              },
            ],
          },
          {
            type: "文档",
            title: "Optimization and Tuning",
            source: "vLLM 官方文档（stable，v0.34.0）",
            url: "https://docs.vllm.ai/en/stable/configuration/optimization/",
            minutes: 15,
            scope: "读 GPU Memory Utilization、Preemption、Chunked Prefill（含 Performance Tuning with Chunked Prefill）三节，约 15 分钟。开头的 Optimization Levels 和 Faster Startup 扫一眼，记住 --enforce-eager 能加快启动，但会拖慢稳态下的 decode。后面的并行策略、NUMA 绑定等留给 C9。做 chunked prefill 对比时注意：v0.34.0 源码里，对支持 chunked prefill 的生成模型手动加 --disable-chunked-prefill 会打印一条警告，说这不是官方支持的用法，可能崩溃或输出错误。更稳妥的做法是保持开启，只改 --max-num-batched-tokens（比如 2048 对比 16384），文档就把它当作调这个取舍的旋钮。",
            why: "这一页把 C4、C5 讲的调度和显存理论落到 V1 的实际默认值上：chunked prefill 默认开启、decode 优先，抢占默认用 recompute。读完就知道开关某个功能后，压测数据应该往哪个方向变。",
            selfTest: [
              {
                q: "V1 开启 chunked prefill 后，一步里怎样安排 prefill 和 decode？这对 ITL 和 GPU 利用率各有什么好处？",
                a: "decode 优先：先把所有等待中的 decode 请求放进 batch，max_num_batched_tokens 还有剩余时再安排 prefill，放不下的 prefill 自动切块。好处一是 decode 不会被长 prefill 堵住，ITL 更好；二是把算力受限的 prefill 和带宽受限的 decode 放进同一个 batch，GPU 利用得更充分。",
              },
              {
                q: "--max-num-batched-tokens 调小和调大分别会怎样？如果把它设成和 max_model_len 一样呢？",
                a: "调小（比如 2048）ITL 更好，因为拖慢 decode 的 prefill 更少。调大 TTFT 更好，因为一步能处理更多 prefill token。追求吞吐时文档建议设到 8192 以上，尤其是大 GPU 上的小模型。设成和 max_model_len 一样，基本等于 V0 的默认调度，只是仍然 decode 优先。",
              },
              {
                q: "如果关掉 chunked prefill，再用长 prompt 加持续到达的请求压测，预期 TTFT 和 ITL 怎样变？",
                a: "关掉后，长 prompt 的 prefill 要在一步里做完，而且 max_num_batched_tokens 必须大于 max_model_len，否则启动时可能崩溃。这一步会很长，正在 decode 的其他请求只能等着，ITL（尤其 p99）会出现明显的尖峰；长 prompt 自己的 TTFT 可能反而变好。这是上一题“预算越大 TTFT 越好、ITL 越差”推到极端的情况。",
              },
              {
                q: "什么是 preemption？V1 默认怎样处理？压测中频繁出现 preemption 该怎么办？",
                a: "KV cache 不够放下 batch 里所有请求时，vLLM 会抢占一部分请求，释放它们的 KV cache，等空间够了再重新计算。V1 默认用 RECOMPUTE 而不是 SWAP，因为在 V1 架构下重算的开销更低。抢占会拉高端到端延迟。对策是：不设或调高 gpu_memory_utilization，调低 max_num_seqs 或 max_num_batched_tokens，或者加大 tensor parallel、pipeline parallel。抢占次数可以从 Prometheus 指标里看到。",
              },
            ],
          },
          {
            type: "文档",
            title: "Production Metrics（/metrics 端点）",
            source: "vLLM 官方文档（stable，v0.34.0）",
            url: "https://docs.vllm.ai/en/stable/usage/metrics/",
            minutes: 10,
            scope: "读开头和 General Metrics 表，约 10 分钟。后面 speculative decoding、NIXL、HiSparse、CPU offload、MFU 的指标都跳过。压测时另开一个终端，每隔一两秒执行一次 curl -s localhost:8000/metrics | grep -E 'kv_cache_usage_perc|num_requests_(running|waiting)|num_preemptions|prefix_cache_(hits|queries)'，看这些数随并发怎样变化。",
            why: "压测客户端只能看到延迟和吞吐，/metrics 能告诉你服务端为什么变慢：KV cache 满没满、有多少请求在排队、有没有被抢占、prefix cache 命中了多少。C11 讲生产监控时还会用到同一组指标。",
            selfTest: [
              {
                q: "并发加到吞吐不再上涨时，怎样用 /metrics 判断是不是 KV cache 显存不够了？",
                a: "看三个指标：vllm:kv_cache_usage_perc 是否接近 1（1 表示 100%），vllm:num_requests_waiting 是否一直大于 0 而 vllm:num_requests_running 不再增加，vllm:num_preemptions 是否在涨。三者同时出现，说明 KV cache 装不下更多请求，多出来的并发只能排队，TTFT 会快速上升。如果 KV 使用率不高，running 却正好等于 --max-num-seqs，那卡住的是 batch 上限（这一句是我的推论）。",
              },
              {
                q: "怎样用 /metrics 算 prefix cache 的命中率？",
                a: "vllm:prefix_cache_queries 是查询过的 token 数，vllm:prefix_cache_hits 是命中的 token 数，两个都是累计计数器。压测前后各读一次，两个差值相除就是这段时间按 token 算的命中率。",
              },
              {
                q: "vllm:iteration_tokens_total 和 vllm:num_requests_running 分别反映什么？",
                a: "前者是每个 engine step 处理了多少个 token 的直方图，可以看出每一步离 --max-num-batched-tokens 的预算还有多远。后者是正在模型 batch 里执行的请求数，也就是当前 batch 里有多少个请求，压测时可以直接和 --max-concurrency、--max-num-seqs 对照。",
              },
            ],
          },
          {
            type: "文档",
            title: "Benchmark CLI（vllm bench serve）",
            source: "vLLM 官方文档（stable，v0.34.0）",
            url: "https://docs.vllm.ai/en/stable/benchmarking/cli/",
            minutes: 30,
            scope: "约 30 分钟。读页首的 Tip 和 Dataset Overview 表，然后展开 “Online Benchmark”：示例命令和输出、关于 prefix cache 的 Warning、Understanding the Latency Metrics、Saving Server-Side Per-Request Metrics、Load Pattern Configuration（重点）。再展开 “Prefix Caching Benchmark”，只看 Prefix Repetition Dataset。多模态、结构化输出、speculative decoding、embedding 等部分跳过。每个参数的含义和默认值查 vllm bench serve 的参考页 docs.vllm.ai/en/stable/cli/bench/serve/，--goodput ttft:500 tpot:50 这样的 SLO 参数也在那里，打开后结果里会多一行 Request goodput。扫并发的一个起点：--dataset-name random --random-input-len 1024 --random-output-len 256 --ignore-eos --request-rate inf --max-concurrency N（N 取 1、2、4 … 256），--num-prompts 取并发数的 10 倍左右，加上 --percentile-metrics ttft,tpot,itl,e2el --metric-percentiles 50,99 --save-result，每一轮换一个 --seed。",
            why: "vLLM 自带的压测客户端，本周期的曲线都用它来测。这一页最有用的是指标的精确定义和负载模式的说明，读完就知道每个数是在哪里测的、该用哪种负载。",
            selfTest: [
              {
                q: "vllm bench serve 里 TTFT、ITL、TPOT 分别怎样测？为什么普通解码时 ITL 和 TPOT 差不多，开了 speculative decoding 就不一样？",
                a: "三者都在客户端测。TTFT 是从发出请求到收到第一段流式输出。ITL 是相邻两段流式输出的间隔，所有请求的间隔放在一起统计。TPOT 每个请求算一次：（端到端延迟 − TTFT）÷（输出 token 数 − 1），再在请求之间汇总。普通解码时一段输出通常只有一个 token，所以两者接近。speculative decoding 一段输出可能带多个 token，ITL 只记段与段之间的间隔，TPOT 则平摊到每个 token 上。文档的例子里 ITL 是 40 ms，TPOT 是（180 − 100）÷（5 − 1）= 20 ms/token。",
              },
              {
                q: "--request-rate 和 --max-concurrency 有什么区别？两个一起设会怎样？生产压测最常用哪种组合？",
                a: "--request-rate 控制发请求的速率，默认 inf，即开始时一次全部发出；有限值时按 Poisson 或 gamma 分布生成到达时间。--max-concurrency 限制同时在途的请求数，模拟网关的并发上限。两个一起设时，如果服务端处理不过来，实际速率会低于设定值。文档说最常用的是 Maximum Throughput 模式：--request-rate inf 加 --max-concurrency N，模拟用户需求无限、网关限制并发，系统一直跑在并发上限上。设了并发上限时，可以把 client_queue_time 加进 --percentile-metrics，看请求在客户端排了多久。",
              },
              {
                q: "不加任何负载参数直接跑 vllm bench serve，测的是什么？这时的 TTFT 有什么问题？",
                a: "默认是 random 数据集（输入 1024、输出 128 个 token）、1000 个请求、--request-rate inf、不限并发，所以 1000 个请求在第 0 秒同时发出，测的是最大吞吐。这时大部分请求的 TTFT 主要是在服务端排队、等前面的 prefill，并不代表正常负载下用户的体验。要看延迟，就用 --max-concurrency 或有限的 --request-rate。",
              },
              {
                q: "为什么对同一个服务连跑两次同样的压测，第二次吞吐会变高？怎样避免？",
                a: "第一次的 prompt 还留在 prefix cache 里，第二次能直接复用，吞吐被抬高。random 数据集在 --seed 固定时是可复现的，而 --seed 默认是 0，所以每次生成的 prompt 都一样。办法是每轮换一个 --seed、重置或重启服务，或者用会在每轮之间清缓存的 vllm bench sweep serve。",
              },
              {
                q: "启动日志里的 “Maximum concurrency for 8,192 tokens per request: X” 是怎么算的？压测时怎样用？",
                a: "它等于 KV cache 能放的总 token 数除以 max_model_len，是每个请求都用满最大长度时理论上能同时跑的请求数。文档建议做容量规划时把 --max-concurrency 设在这个值的 80% 到 90%，做 SLA 验证时直接用这个值。实际请求通常比 max_model_len 短，能同时跑的请求会更多（这半句是我的补充）。",
              },
            ],
          },
          {
            type: "文档",
            title: "Parameter Sweeps（vllm bench sweep）",
            source: "vLLM 官方文档（stable，v0.34.0）",
            url: "https://docs.vllm.ai/en/stable/benchmarking/sweeps/",
            minutes: 10,
            scope: "读 Online Benchmark（Basic、Workload Explorer）和 Visualization（Basic、Pareto chart），Startup Benchmark 跳过。vllm bench sweep serve_workload --workload-var max_concurrency 一条命令就能跑出一条并发曲线。--serve-params 可以一次比较多组服务端配置，比如开关 prefix caching、不同的 max_num_batched_tokens，它在每两轮压测之间调用 /reset_*_cache 清缓存（v0.34.0 源码里，它启动服务时会设 VLLM_SERVER_DEV_MODE=1，否则这些接口不存在）。最后用 vllm bench sweep plot 和 plot_pareto 出图。",
            why: "手工一轮轮改并发，容易漏点，也容易忘记清缓存。这个命令把起服务、扫负载、清缓存、画图串在一起，正好产出本周期要的几条曲线。",
            selfTest: [
              {
                q: "serve_workload 怎样选要测的负载点？为什么文档更推荐用 max_concurrency 而不是 request_rate 作为变量？",
                a: "先一次只发一个请求（串行，延迟和吞吐都最低），再把所有请求一次发出（延迟和吞吐都最高），估出第二步对应的负载值，然后在两者之间均匀取剩下的点。max_concurrency 直接控制压到引擎上的负载，结果更可靠；默认用 request_rate 只是为了和 GuideLLM 的行为一致。",
              },
              {
                q: "文档给的三张图（TTFT 对并发、吞吐对并发、TTFT 对吞吐）预期是什么形状？用 C3 的理论解释。",
                a: "文档写的是：负载增加时延迟上升，吞吐逐渐饱和，两者之间有取舍。用 C3 解释：decode 受显存带宽限制，每一步主要在读权重，batch 变大时每一步的时间几乎不变，所以低并发时吞吐随并发近似线性增长，TPOT 基本平稳。之后会撞上三种上限之一：算力（intensity 约等于 batch，H100 的临界值约 295）、KV cache 显存（放不下更多请求，开始排队甚至抢占）、--max-num-seqs。撞上以后吞吐变平，多出来的并发只能排队，TTFT 急剧上升，TPOT 也逐渐变差。",
              },
              {
                q: "Pareto 图的横轴和纵轴是什么？它说明了什么取舍？",
                a: "横轴是每个用户的速度 tokens/s/user，等于输出吞吐除以并发数；纵轴是每张 GPU 的吞吐 tokens/s/GPU，等于输出吞吐除以 GPU 数。并发或 batch 越大，GPU 利用越充分，但每个用户越慢；并发越小，用户越快，GPU 却没被用满。Pareto 前沿是所有配置里最好的那些组合。",
              },
              {
                q: "Office Hours 视频里 GuideLLM 的 synchronous、concurrent、poisson、sweep 分别对应 vllm bench 的什么用法？",
                a: "synchronous（一次一个请求）相当于 --max-concurrency 1。concurrent（固定 N 路并发）相当于 --request-rate inf --max-concurrency N。poisson 相当于有限的 --request-rate，因为 --burstiness 默认是 1，就是 Poisson 到达。sweep 对应 vllm bench sweep serve_workload，文档说它就是 GuideLLM --profile sweep 的对应物。",
              },
            ],
          },
          {
            type: "文档",
            title: "Automatic Prefix Caching",
            source: "vLLM 官方文档（stable，v0.34.0）",
            url: "https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/",
            minutes: 5,
            scope: "读 Introduction、Example workloads 和 Limits，Hybrid Mamba 部分跳过，原理在 C6 讲。文档写“设 enable_prefix_caching=True 来开启”，但 V1 对 Llama 这类标准 decoder 模型默认就是开着的（v0.34.0 源码 arg_utils.py），所以对比实验要做的是关掉它。做法：用 Benchmark CLI 页 Prefix Repetition Dataset 的命令作为负载，服务端一次用默认配置，一次加 --disable-prefix-caching，各跑一遍，同时记录 /metrics 里的 prefix_cache_hits 和 prefix_cache_queries。手动对比时两轮之间要重启服务，或者用 VLLM_SERVER_DEV_MODE=1 启动，再 curl -X POST localhost:8000/reset_prefix_cache 清缓存（这个接口只能在开发环境用）。",
            why: "这一页的 Limits 一节直接说明关掉 prefix caching 后哪些数会变、哪些不会，可以先预测实验结果再去验证。",
            selfTest: [
              {
                q: "在 prefix_repetition 负载上关掉 prefix caching，预期 TTFT、TPOT 和吞吐怎样变？换成没有共享前缀的 random 负载呢？",
                a: "APC 只缩短 prefill 的时间，不缩短生成新 token 的时间。所以有共享前缀时，关掉后每个请求都要重算前缀，TTFT 上升、吞吐下降，TPOT 基本不变。random 负载没有共享前缀，开不开差别不大，文档说 APC 一般不会降低 vLLM 的性能。注意 random 数据集用同一个 --seed 连跑两遍时，第二遍也会命中缓存（见 Benchmark CLI 页的警告）。",
              },
              {
                q: "什么场景下 prefix caching 收益最大？什么场景基本没用？",
                a: "收益大的场景是反复针对同一份长文档提问，以及多轮对话，因为每轮都带着前面的历史。基本没用的场景是大部分时间花在生成长回答上，或者新请求和已有请求没有共同的前缀。",
              },
            ],
          },
          {
            type: "文章",
            title: "LLM Inference Benchmarking: Fundamental Concepts",
            source: "NVIDIA Technical Blog · Vinh Nguyen 等，2025",
            url: "https://developer.nvidia.com/blog/llm-benchmarking-fundamental-concepts/",
            minutes: 20,
            optional: true,
            scope: "读 “LLM inference metrics” 和 “Benchmarking parameters and best practices” 两部分，约 20 分钟。文中的工具是 NVIDIA 的 GenAI-Perf，指标定义和 vLLM 的略有不同，比如它把 ITL 和 TPOT 当成同一个东西，以 vLLM 文档的定义为准。想把并发和请求速率的区别、并发该扫到多大想得更清楚时再读。",
            why: "对 vllm bench 文档的补充：解释了为什么推荐按并发控制负载、并发应该扫到多大，以及系统吞吐和每用户速度为什么反向变化。",
            selfTest: [
              {
                q: "为什么文章建议用并发数而不是请求速率来控制压测负载？",
                a: "按速率发请求时，如果每秒请求数超过系统吞吐，在途请求会无限增长，延迟没有上界。按并发数控制时，系统里始终正好有 N 个请求，一个完成就补一个，负载是确定的。",
              },
              {
                q: "并发应该扫到多大？为什么？",
                a: "从 1 扫到略大于引擎的最大 batch size。并发超过最大 batch size 乘以副本数后，多出来的请求只能排队，TTFT 会因为排队而上升。所以吞吐一般在最大 batch size 附近饱和，而延迟会继续上升。",
              },
              {
                q: "系统的总 TPS 和每个用户的 TPS 随并发怎样变化？为什么压测时要设 ignore_eos？",
                a: "并发增加时，系统总 TPS 上升直到饱和，之后可能下降。每个用户的 TPS 等于输出长度除以端到端延迟，输出越长越接近 1/ITL，并发增加时它下降。ignore_eos 让模型一直生成到 max_tokens，输出长度固定，测量结果才一致。",
              },
            ],
          },
          {
            type: "文档",
            title: "SGLang Bench Serving Guide（可选：用 SGLang 做同样的实验）",
            source: "SGLang 官方文档",
            url: "https://docs.sglang.io/docs/developer_guide/bench_serving",
            minutes: 15,
            optional: true,
            scope: "只在想用 SGLang 代替 vLLM，或想拿两个引擎对比时读，约 15 分钟。读 Quick start、Datasets、Rate, concurrency, and streaming、Metrics explained、Goodput 几节。注意压测脚本已经从旧的 python3 -m sglang.bench_serving 改名为 python3 -m sglang.benchmark.serving，网上的旧教程还在用旧名字。它也能用 --backend vllm 去压 vLLM 的服务。",
            why: "SGLang 是另一个主流推理引擎，C6 讲的 RadixAttention 就来自它。这个脚本和 vllm bench serve 的参数、指标基本一一对应，换引擎时不用重新学一套。",
            selfTest: [
              {
                q: "用 SGLang 做同样的实验，起服务和压测的命令分别是什么？怎样关掉它的前缀缓存？",
                a: "起服务用 python3 -m sglang.launch_server --model-path meta-llama/Llama-3.1-8B-Instruct，文档示例的端口是 30000。压测用 python3 -m sglang.benchmark.serving --backend sglang --port 30000 …，--request-rate 和 --max-concurrency 的含义和 vLLM 一样。启动时加 --disable-radix-cache 关掉前缀缓存，有共享前缀的负载用 --dataset-name generated-shared-prefix。",
              },
              {
                q: "文档说扫请求速率时，throughput 和 goodput 的曲线有什么不同？",
                a: "过载时 throughput 会继续上升或者变平，goodput 则先升到峰值再下降。goodput 达到峰值的那个速率，就是这个部署在 SLO 之内能扛住的最高速率。",
              },
              {
                q: "用这个脚本打 vLLM 服务时，--flush-cache 需要什么前提？",
                a: "它在 warmup 之后调用 vLLM 的 /reset_prefix_cache，这个接口只有在服务端以 VLLM_SERVER_DEV_MODE=1 启动时才存在。没有这个环境变量时压测会直接报错，而不是悄悄在热缓存上测。",
              },
            ],
          },
        ],
      },
      {
        id: "c8",
        phase: "engine",
        title: "加速技术",
        ready: true,
        goal: "掌握主流推理加速技术的原理和取舍，做到面试时能讲清楚“什么时候用、代价是什么”。",
        materials: [
          {
            type: "视频",
            title: "How LLM Serving Actually Works（投机解码、FlashAttention 与量化片段）",
            source: "Jia-Bin Huang（马里兰大学）· 2026",
            url: "https://www.youtube.com/watch?v=T4SRu-trimA&t=1598s",
            minutes: 5,
            scope: "分两段看，约 5 分钟。第一段 26:38 到 30:50：26:38 讲投机解码的思路；27:44 讲几种 drafter（小模型、Medusa、EAGLE、n-gram）；29:14 讲一步 decode 由很多 kernel 组成，以及 FlashAttention 怎样用 online softmax 避免写出分数矩阵，分页的 KV 又怎样在 kernel 里按 block table 读取。第二段 33:18 到 34:14：把 KV cache 和权重存成 8 位甚至 4 位，每一步要读的字节就少了。中间 30:50 到 33:18 的 CUDA graph 和 torch.compile 已在 C7 看过。链接会从 26:38 开始播放。",
            why: "同一个动画视频的对应片段。本周期的三块内容（投机解码、FlashAttention、量化）都从“decode 受带宽限制”出发，这几分钟把它们串成一条线，再看 CS336 和 MIT 的长课。",
            selfTest: [
              {
                q: "投机解码为什么能利用 decode 闲着的算力？输出质量会不会变差？",
                a: "decode 受带宽限制，读一遍权重时算力大多闲着，所以大模型在一次前向里检查好几个 token，成本和生成一个差不多。做法是先由便宜的 drafter 猜后面几个 token，大模型一次前向验证全部，保留和它一致的最长一段，再加上一个自己生成的 token；第一个猜错之后的都丢掉。用 rejection sampling 时，输出的分布和只用大模型完全一样。",
              },
              {
                q: "有哪几种 drafter？为什么 batch 满了以后收益会变小？",
                a: "同系列的小模型，自回归地先跑几步；Medusa，给主模型加几个额外的头，每个头猜后面某一个位置，大模型按树形一起验证；EAGLE，一个很小的头，读大模型自己的 hidden state 提出一棵猜测树，视频里 Llama 3.1 8B 在一张 H100 上单个请求从每秒 158 提高到 373 个 token；n-gram，在 prompt 里找到最后几个词之前出现过的地方，直接复制后面的 token，适合改代码这类大量引用输入的场景。batch 满了，空闲的算力就少了，能花在猜测上的余量也就小了。",
              },
              {
                q: "普通 attention 慢在哪里？FlashAttention 怎样做到不写出分数矩阵，结果还是精确的？",
                a: "普通实现先算出全部分数，把整个分数矩阵写进显存，再读回来做 softmax；上下文长时，来回搬运比计算本身还贵。FlashAttention 把 Q、K、V 分块读进片上又小又快的存储，边读边做 softmax：每一行只记录当前的最大值和累加和，每来一块新的 K 就重新缩放。不需要一次拿到整行分数，结果是精确的 attention，显存读写只剩一小部分。推理服务里 K、V 存在分页的块里，FlashInfer 和分页版的 FlashAttention 在读每一块时按 block table 去找。",
              },
              {
                q: "KV cache 从 16 位换成 8 位，有哪两层好处？",
                a: "Llama 3.1 8B 每个 token 的 KV 从 128 KB 变成 64 KB：显存里能多放一倍的 token，batch 可以开得更大；每一步要读的字节也少了一半，decode 更快。权重也可以同样压到 8 位甚至 4 位，这就是量化。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 5: GPUs",
            source: "Stanford CS336 · Tatsunori Hashimoto",
            url: "https://www.youtube.com/watch?v=6OBtO9niT00&t=381s",
            minutes: 55,
            scope: "分两段看，共约 55 分钟。第一段 6:21 到 53:06：CPU 和 GPU 的设计目标（一个追求延迟，一个追求吞吐）、SM 和 block / warp / thread 执行模型、显存层级（SM 里的 shared memory 快，L2 和 global memory 也就是 HBM 慢一个数量级）、矩阵乘法为什么特别快、算力为什么比显存带宽涨得快得多；然后是让 GPU 跑快的几招：避免 warp 内分支、低精度、算子融合（kernel fusion）、重计算、合并访存（memory coalescing）、分块（tiling）。其中 16:34 到 19:13 讲 TPU，可以跳过。53:06 到 1:03:16 讲 tile 大小、对齐和 wave quantization 等矩阵乘法调优细节，跳过。第二段 1:03:16 到 1:14:14，约 11 分钟：先总结这些招数的共同目标是减少 HBM 读写，再把它们组合成 FlashAttention，讲分块、online softmax 和反向传播时的重计算。",
            why: "CS336 讲 GPU 硬件的一课。kernel、kernel fusion、HBM 和 SRAM 这些概念，是理解量化 kernel 和 FlashAttention 的基础。最后十分钟用前面讲过的招数一步步拼出 FlashAttention，比单独看 FlashAttention 的讲解更容易懂。思路和 C3 的 roofline、arithmetic intensity 一脉相承。",
            selfTest: [
              {
                q: "SM、block、warp、thread 是什么关系？为什么同一个 block 内交换数据便宜，跨 block 就贵？",
                a: "GPU 由很多个 SM（streaming multiprocessor）组成。一次计算被切成很多 block，每个 block 分给一个 SM 执行；block 里的 thread 每 32 个连续编号的一组构成一个 warp，同一个 warp 同时执行同一条指令，只是处理的数据不同。同一个 block 的 thread 可以通过 SM 里的 shared memory 交换数据；跨 block 的数据只能写到 global memory（也就是 HBM）再读出来，慢得多。",
              },
              {
                q: "课上说访问 SM 内的存储和访问 L2 / global memory 各要多少个时钟周期？为什么说现在的瓶颈多半在显存，而不是算力？",
                a: "SM 内的 L1 和 shared memory 大约 20 个时钟周期，L2 和 global memory 大约 200 到 300 个，差一个数量级。课上的图里，从 GDDR 到 HBM2E，显存带宽涨了约 100 倍，而矩阵乘法算力的曲线从 1 涨到了约 100,000。算力涨得远比带宽快，所以在 H100 这类卡上，更常见的是数据搬不过来，而不是算不过来。",
              },
              {
                q: "低精度为什么能加速受带宽限制的操作？用课上 ReLU 的例子说明。混合精度矩阵乘法里哪一步保留 FP32？",
                a: "对 n 个数做 ReLU，FP32 时每个元素读 4 字节、写 4 字节，每做一次运算要搬 8 字节；换成 FP16，运算量不变，字节数减半，相当于白得一倍带宽。混合精度矩阵乘法的输入是 16 位，部分和用 FP32 累加器累加，结果是 FP32，需要的话再降回 16 位。后面讲的权重量化是同一个道理：位数越少，要搬的字节越少。",
              },
              {
                q: "什么是 kernel fusion？课上 sin²x + cos²x 的例子里，不融合要启动几个 kernel？重计算是用什么换什么？",
                a: "不融合时，PyTorch 为 sin、cos、两次平方和最后的相加各启动一个 CUDA kernel，共 5 个，每个都从 global memory 读输入、再把结果写回去。融合后只有一个 kernel：读一次 x，在片上算完全部步骤，只写回最终结果。torch.compile 能自动做这类简单的融合。重计算是用算力换带宽：三个 sigmoid 叠加的例子里，前向不存中间结果，反向时现算，显存读写从 8 次降到 5 次。带宽不够、算力有富余时很划算。",
              },
              {
                q: "分块（tiling）为什么能减少 global memory 的读取？tile 大小受什么限制？",
                a: "N × N 的矩阵乘法不分块时，每个输入元素要从 global memory 读 N 次。分块后先把 T × T 的 tile 读进 shared memory 反复使用，每个元素只需从 global memory 读 N/T 次，读取量降为原来的 1/T。tile 不能超过 shared memory 的容量；矩阵尺寸最好是 tile 大小的整数倍，否则边上的 tile 几乎是空的，分到这些 tile 的 SM 就闲着。",
              },
              {
                q: "FlashAttention 要解决的是计算量问题还是显存读写问题？softmax 为什么是分块的难点，online softmax 怎么解决？",
                a: "是显存读写问题。注意力的计算量仍然是 N² 级别，但普通实现要把 N × N 的分数矩阵写进 HBM 再读出来。FlashAttention 用分块和重计算，把 HBM 读写降到低于 N² 的量级（sub-quadratic），平方级的代价只由算力承担。难点在于 softmax 要用整行的和来归一化，是一个全局操作。online softmax 边扫描边维护当前的最大值和归一化分母，最大值变了就修正之前的累加结果，所以可以一个 tile 一个 tile 地算，从不在 HBM 里存完整的 N × N 矩阵。反向传播时也不存这个矩阵，而是按 tile 重新算出来。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 6: Kernels, Triton",
            source: "Stanford CS336 · Tatsunori Hashimoto",
            url: "https://www.youtube.com/watch?v=E8Mju53VB00&t=2657s",
            minutes: 15,
            scope: "看 44:17 到 59:02，约 15 分钟：先回顾 kernel fusion，然后比较三种 GELU：用 PyTorch 运算拼出来的公式、PyTorch 自带的 GELU、自己用 C++ 写的 CUDA kernel，并用 profiler 看各自启动了几个 kernel。重点是 CUDA kernel 的结构：grid、block、thread 三层，每个线程怎么算出自己负责的下标，CPU 上的包装函数怎么启动 kernel。0:00 到 44:17 讲 benchmark 和 profiling 工具，59:02 以后讲 Triton、PTX 和 torch.compile，本周期不用看。",
            why: "和上一课同一位老师，紧接着讲。上一课讲了 kernel fusion 的原理，这一段用 15 分钟写出一个真实的 CUDA kernel，并测出融合前后的差距。面试被问到“kernel 是什么、为什么要融合”时，有一个具体的例子可讲。",
            selfTest: [
              {
                q: "一个 CUDA kernel 程序由哪两部分组成？每个线程怎么知道自己该处理哪个元素？为什么要检查 i < num_elements？",
                a: "一部分是用 `__global__` 标记的 kernel 函数，在 GPU 上运行；另一部分是在 CPU 上运行的包装函数，负责检查输入在 GPU 上而且内存连续、分配输出、算出需要多少个 block（元素数除以 block 大小，向上取整），然后启动 kernel。每个线程用 `blockIdx.x * blockDim.x + threadIdx.x` 算出自己的全局下标 i。最后一个 block 里可能有多出来的线程，不检查就会越界读写。",
              },
              {
                q: "课上三种 GELU 实现各用了多少时间？差距从哪里来？",
                a: "用 PyTorch 运算拼出来的公式要 8.1 ms，PyTorch 自带的 GELU 要 1.1 ms，自己写的 CUDA kernel 要 1.8 ms。拼出来的公式会启动多个 kernel（乘法、加法、tanh 各自一个，乘法的 kernel 还调用了三次），每个都要把整个张量从显存读一遍再写回去。后两种都只有一个 kernel，每个元素只读写一次。GELU 是逐元素操作，受带宽限制，少读写就快。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 10: Inference",
            source: "Stanford CS336 · Percy Liang",
            url: "https://www.youtube.com/watch?v=fcgPYo3OtV0&t=3893s",
            minutes: 15,
            scope: "看 1:04:53 到 1:17:30，约 13 分钟，分三部分。量化（1:04:53 到 1:09:06）：常见的数值格式、训练时量化和训练后量化、LLM.int8() 怎么处理异常值、AWQ。剪枝加蒸馏（1:09:06 到 1:11:09）。投机解码（1:11:09 到 1:17:30）：为什么“验证”比“生成”快、接受概率 min(1, q/p) 和被拒后的修正采样、为什么结果和只用大模型完全相同、Medusa 和 EAGLE。1:17:30 以后讲 continuous batching 和 PagedAttention，分别在 C4 和 C5 学。43:40 到 1:04:53 讲 MLA、局部注意力、SSM 等改模型架构的方法，见本周期最后的选学。",
            why: "C3 看过的同一课的后半段。Percy 用 C3 学的“decode 受带宽限制”把两种技术串起来：量化是少搬字节，投机解码是用闲着的算力一次验证多个 token。节奏很快，适合当总览，量化的细节由下一项 Song Han 的课补上。",
            selfTest: [
              {
                q: "量化为什么能降低延迟、提高吞吐？课上列了哪些数值格式，各自用在什么场合？",
                a: "推理受显存带宽限制，数字的位数少了，每一步要搬的字节就少，延迟降低、吞吐提高，代价是精度。FP32 用于训练，推理基本不用；BF16 是推理的默认格式；再往下是 FP8 和 INT8，INT8 只能表示 −128 到 127 的整数；更激进的是 INT4。课上还提到，数据以 INT8 搬运，做运算时有时要先转回浮点数。",
              },
              {
                q: "训练时量化和训练后量化（post-training quantization）有什么区别？LLM.int8() 怎么处理异常值，代价是什么？",
                a: "训练时量化要重新训练模型；训练后量化直接拿训练好的模型来量化，更常用。量化时先找出数值范围（最大值），按它缩放成整数，反量化时再缩放回去。大模型里会出现少数特别大的异常值，破坏 INT8 的精度。LLM.int8() 把这些异常值挑出来用 16 位算，其余绝大部分用 INT8。效果好但更慢，它的目的是让模型装得进显存，而不是加速。",
              },
              {
                q: "课上怎么介绍 AWQ？剪枝加蒸馏的流程和效果怎样？",
                a: "AWQ 量化的是权重，但根据激活值来判断哪些权重重要、需要特别处理，可以降到 INT3，课上说能带来约 3 倍加速。剪枝：用一个小的校准集给层、注意力头和隐藏维度打分，删掉不重要的部分，再用原模型蒸馏来修复。NVIDIA 的例子里，15B 的模型剪到 8B，MMLU 几乎不掉；剪到 4B 有一些下降。量化和剪枝都是有损的。",
              },
              {
                q: "投机解码为什么能加速？说出一轮的完整步骤。",
                a: "生成是一个 token 一个 token 地来，受带宽限制，很慢；给定一串 token 让大模型打分则像 prefill，可以并行算，受算力限制，效率高。所以“检查”比“生成”快。一轮里，小的草稿模型 p 先自回归地生成 K 个 token；目标模型 q 一次前向给这 K 个位置都算出概率；然后从前往后逐个以 min(1, q/p) 的概率接受；遇到第一个被拒的位置，就从 q 减去 p 后剩下的正数部分（归一化后）里采样一个 token 替代，后面的草稿全部作废。",
              },
              {
                q: "为什么投机解码的输出分布和只用大模型完全一样？加速多少取决于什么？草稿模型怎么选？",
                a: "它本质上是以 p 为提议分布、以 q 为目标分布的拒绝采样，接受概率和被拒后的修正采样合在一起，保证每个 token 恰好服从目标模型的分布。和普通拒绝采样不同，被拒后不再重试，而是直接从修正后的分布里采一个。课上的结果是约 2 倍加速，加速多少取决于接受率。草稿模型要小得多，比如目标是 8B，草稿可以用 1B，而且越接近目标模型越好，用蒸馏训练草稿效果更好。Medusa 让草稿一次并行猜多个 token，EAGLE 把目标模型的高层特征喂给草稿模型。",
              },
            ],
          },
          {
            type: "视频",
            title: "EfficientML.ai Lecture 13: LLM Deployment Techniques (MIT 6.5940, Fall 2024)",
            source: "MIT 6.5940 · Song Han",
            url: "https://www.youtube.com/watch?v=sTz2tXG1T0c",
            minutes: 55,
            scope: "看 0:00 到 55:16，约 55 分钟，是这一课的量化部分，分三段。SmoothQuant（0:00 起）：为什么 LLM 的激活值难量化、权重好量化，怎样把量化难度从激活值迁移到权重上，做到 W8A8。AWQ 和 TinyChat（16:11 起）：为什么单个请求的 decode 用 W8A8 不够、需要 W4A16，怎样按激活值找出 1% 的重要权重并用缩放保护它们；这一段后半部分讲多模态模型 VILA 和 TinyChat 在笔记本、Jetson 上的演示，可以快进。QServe（44:33 起）：云端服务常用 W8A8KV8、端侧常用 W4A16KV16，为什么当时的 W4A4 在 GPU 上反而不快，W4A8KV4 怎样兼顾两边。55:16 以后讲剪枝和稀疏，再往后讲 PagedAttention、FlashAttention、投机解码和 batching，和本周期及 C4、C5 的主材料重复，不用看。",
            why: "Song Han 是 SmoothQuant、AWQ、QServe 的作者，AWQ 获 MLSys 2024 最佳论文。CS336 只用 4 分钟带过量化，这一课讲清了“权重和激活都量化（W8A8）”与“只量化权重（W4A16）”各自适合什么 batch、难点在哪，正好回答“什么时候用、代价是什么”。",
            selfTest: [
              {
                q: "为什么 W8A8 在 CNN 上早就是工业标准，到了 LLM 却会严重掉精度？SmoothQuant 怎么解决？",
                a: "模型超过 6.7B 后，激活值里会出现系统性的异常值，少数通道的数值特别大，很难量化；权重的分布则很均匀，很容易量化。SmoothQuant 给每个输入通道一个系数 s，把激活值除以 s、权重乘以 s，矩阵乘法的结果不变，相当于把一部分量化难度从激活值迁移到权重上。迁移强度 α 要取在中间：太大权重变得难量化，太小激活值仍然难量化。",
              },
              {
                q: "SmoothQuant 带来什么收益？为什么课上说 W8A8 适合批量服务，单个请求却需要 W4A16？",
                a: "SmoothQuant 不需要微调就基本保持精度，能加速推理，显存占用减半：OPT-175B 用 4 张卡就能跑，FP16 要 8 张；MT-NLG 530B 在相近延迟下所需 GPU 减半，一台机器就放得下。W8A8 适合大 batch（比如 batch size 128）：这时矩阵乘法受算力限制，INT8 的峰值算力是 FP16 的两倍。单个请求（batch 为 1）的 decode 仍然严重受带宽限制，主要时间花在读权重上，所以需要把权重压到 4 位的 W4A16。",
              },
              {
                q: "AWQ 为什么按激活值、而不是按权重大小来挑重要的权重？为什么用缩放，而不是直接把它们保留成 FP16？",
                a: "激活值里有异常值，和大激活值相乘的那些权重通道对输出影响最大，所以要按激活值的分布来挑；按权重大小挑几乎没有帮助。只保留约 1% 的重要通道不量化，perplexity 就能大幅改善，但这会形成混合精度，对硬件不友好。AWQ 改为把这些通道的权重乘以系数 s、对应的输入除以 s（这一步合并进前一个算子），数学上等价；只要 s 不太大，重要通道的量化误差大约缩小为 1/s。s 太大又会伤到其他通道，所以按平均激活值的大小搜索最合适的 s，目标是让输出的误差最小。",
              },
              {
                q: "按 QServe 那部分的数据，在 A100 上服务 Llama-2-7B 时，TensorRT-LLM 的 FP16、W4A16、W8A8 吞吐各是多少？为什么 W4A16 在这里几乎没有优势？",
                a: "每秒分别约 817、986 和 2,104 个 token。服务时 batch 大，矩阵乘法受算力限制，省带宽的收益变小；W4A16 仍然用 FP16 做乘法，还要在 GEMM 的主循环里用 CUDA core 把 4 位权重反量化，所以只比 FP16 快一点。W8A8 直接用 INT8 tensor core（A100 上峰值是 FP16 的两倍），反量化只在 GEMM 的收尾（epilogue）做一次，所以最快。课上的结论是云端服务最常用 W8A8KV8，端侧最常用 W4A16KV16。",
              },
              {
                q: "当时的 W4A4 方法为什么没能取代 W8A8？QServe 的 W4A8KV4 想兼顾什么？",
                a: "Atom、QuaRot 这类 W4A4 方法一是精度损失明显，二是在现有 GPU 上跑不快。以 Atom 为例，它要在主循环里对部分和做反量化，计算和寄存器开销都大。A100 上 Llama-2-7B 的吞吐约每秒 1,470 个 token，低于 TensorRT-LLM W8A8 的 2,104。QServe 用 4 位权重省带宽，用 8 位激活利用 INT8 tensor core 的峰值算力，KV cache 也降到 4 位，并用寄存器级并行降低主循环里反量化的开销，避免对部分和做反量化。",
              },
            ],
          },
          {
            type: "论文",
            title: "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness",
            source: "Tri Dao 等 · NeurIPS 2022",
            url: "https://arxiv.org/abs/2205.14135",
            minutes: 30,
            optional: true,
            scope: "读第 1 节引言、第 2 节背景（GPU 显存层级、compute-bound 和 memory-bound、kernel fusion、普通注意力的实现）和第 3.1 节算法，看 Figure 1 和 Figure 2。第 3.2 节 IO 复杂度只看定理的结论，证明、第 3.3 节 block-sparse 和第 4 节实验可以跳过。",
            why: "FlashAttention 的原始论文，Lecture 5 最后一段讲的就是它。第 2 节用一页讲清 GPU 显存层级和 kernel fusion，正好复习 Lecture 5；Figure 2 的数字说明 FlashAttention 算得更多，却快得多。",
            selfTest: [
              {
                q: "论文给出的 A100 显存层级是怎样的？哪些操作属于 memory-bound？",
                a: "A100 有 40 到 80 GB 的 HBM，带宽 1.5 到 2.0 TB/s；108 个 SM 每个有 192 KB 的片上 SRAM，带宽估计约 19 TB/s。SRAM 比 HBM 快一个数量级，但容量小好几个数量级。内维度大的矩阵乘法是 compute-bound；逐元素操作（激活函数、dropout）和归约操作（sum、softmax、batch norm、layer norm）大多是 memory-bound。",
              },
              {
                q: "Figure 2 里，普通注意力和 FlashAttention 的 GFLOPs、HBM 读写量、运行时间各是多少？说明了什么？",
                a: "在 A100 上跑 GPT-2 medium 的注意力（序列长 1024，前向加反向）：GFLOPs 是 66.6 对 75.2，HBM 读写是 40.3 GB 对 4.4 GB，运行时间是 41.7 ms 对 7.3 ms。FlashAttention 因为重计算多做了运算，但 HBM 读写少了约 9 倍，所以快得多。运行时间主要由 HBM 访问决定，而不是 FLOPs。",
              },
              {
                q: "FlashAttention 是近似注意力吗？HBM 访问量和显存占用怎样变化？论文报告了哪些加速？",
                a: "不是，它算的是精确的注意力。普通注意力需要 Θ(Nd + N²) 次 HBM 访问，FlashAttention 需要 Θ(N²d²M⁻¹) 次，其中 d 是 head 维度，M 是 SRAM 大小；显存占用随序列长度线性增长，而不是平方增长。论文报告：BERT-large（序列长 512）比 MLPerf 1.1 的训练速度纪录快 15%，GPT-2（序列长 1K）快 3 倍，long-range arena（序列长 1K 到 4K）快 2.4 倍；只看注意力计算本身，GPT-2 上最高快 7.6 倍。",
              },
            ],
          },
          {
            type: "论文",
            title: "AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration",
            source: "MIT HAN Lab · Ji Lin、Song Han 等 · MLSys 2024",
            url: "https://arxiv.org/abs/2306.00978",
            minutes: 25,
            optional: true,
            scope: "读第 1 节引言、第 3 节方法（3.1 保护 1% 的重要权重，3.2 用按通道缩放代替混合精度）、第 4.1 节为什么 AWQ 能加速（含 Figure 3 的 roofline 分析）和第 4.2 节开头的现场反量化。第 5 节实验只看 5.3 节校准集那两段，其余扫一眼表格即可。",
            why: "AWQ 的原始论文，MLSys 2024 最佳论文，对应 Song Han 课上 AWQ 那一段。Figure 3 用 roofline 说明为什么小 batch 的生成阶段适合只量化权重，是“权重量化为什么能加速 decode”这个问题的直接出处。",
            selfTest: [
              {
                q: "论文怎样用 roofline 说明只量化权重（W4A16）能加速生成阶段？",
                a: "RTX 4090 的算力是 165 TFLOPS，带宽 1 TB/s，arithmetic intensity 低于 165 的负载都受带宽限制。FP16 下端侧 LLM 生成阶段的 intensity 约为 1，而且读权重的量远大于读激活值的量。把权重量化到 4 位，intensity 提高到约 4，理论峰值性能提高 4 倍。",
              },
              {
                q: "和 GPTQ 相比，AWQ 对校准集的依赖有什么不同？",
                a: "AWQ 不做反向传播，也不做回归重建，只统计每个通道激活值的平均大小，所以需要的校准数据少，也不容易过拟合校准集。论文里 AWQ 用 16 条序列就比 GPTQ 用 192 条效果好；校准集和评测集来自不同分布时，AWQ 的 perplexity 只变差 0.5 到 0.6，GPTQ 变差 2.3 到 4.9。",
              },
              {
                q: "W4A16 的反量化有什么开销？论文实测加速多少？",
                a: "每个 4 位权重在用之前要现场反量化：1 次移位、1 次按位与、1 次 FMA 缩放，而真正的计算只有 1 次 FMA。所以要靠权重打包和 kernel fusion，才能把理论收益变成实测收益。论文的 TinyChat 在桌面、笔记本和移动 GPU 上比 Huggingface 的 FP16 实现平均快 3.2 到 3.3 倍。",
              },
            ],
          },
          {
            type: "论文",
            title: "GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers",
            source: "IST Austria · Elias Frantar、Dan Alistarh 等 · ICLR 2023",
            url: "https://arxiv.org/abs/2210.17323",
            minutes: 25,
            optional: true,
            scope: "读第 1 节引言、第 3 节背景（逐层量化和 OBQ）的思路、第 4 节 GPTQ 算法的三步（任意顺序、lazy batch 更新、Cholesky 分解），公式推导可以跳过；第 5 节只看 Practical Speedups 一段和 Table 6，再看附录 A.2.2 的最后一段，那里说明了它的 kernel 只针对小 batch。",
            why: "GPTQ 的原始论文。它和 AWQ 都是训练后、只量化权重的方法，但思路不同：AWQ 靠缩放保护重要通道，GPTQ 靠二阶信息逐列补偿误差。论文还明确说了它的 kernel 适合什么场景。",
            selfTest: [
              {
                q: "GPTQ 怎样量化一个权重矩阵？",
                a: "逐层处理，目标是让量化后这一层在校准数据上的输出和原来尽量接近。它按固定顺序逐列量化，每量化一列，就用这一层输入算出的 Hessian（H = 2XXᵀ）的逆，去调整还没量化的列，补偿刚产生的误差。为了在 GPU 上跑得快，一次处理 128 列（lazy batch 更新），并用 Cholesky 分解保证数值稳定。175B 的模型大约 4 个 GPU 小时就能量化到 3 或 4 位，精度损失可以忽略。",
              },
              {
                q: "GPTQ 报告的推理加速是多少？它的 kernel 适合什么场景，不适合什么场景？",
                a: "3 位的 OPT-175B 在单张 A100 上，每个 token 的平均耗时比 FP16（要 5 张卡）快约 3.25 倍；在 A6000 上，从 FP16 用 8 张卡的 589 ms 降到 2 张卡的 130 ms，快 4.5 倍。它的 kernel 做的是“量化矩阵乘全精度向量”，用的时候现场反量化，激活值不量化。论文说明这只针对小 batch 的生成：这时是矩阵乘向量，受带宽限制；大 batch 或非生成任务会变成受算力限制，这个 kernel 就不直接适用。",
              },
            ],
          },
          {
            type: "文档",
            title: "vLLM Docs · Quantization（含 FP8 W8A8、INT4 W4A16 两页）",
            source: "vLLM 官方文档",
            url: "https://docs.vllm.ai/en/stable/features/quantization/",
            minutes: 15,
            optional: true,
            scope: "先看总览页的 Supported Hardware 表，了解 AWQ、GPTQ、Marlin、INT8 W8A8、FP8 W8A8 各支持哪些 GPU。再从列表里点进 LLM Compressor 下的 FP8 W8A8 和 INT4 W4A16 两页，读开头的说明和 Quantization Process，代码不用记。",
            why: "看主流引擎现在实际支持哪些量化方案、各要什么硬件。和论文对照：FP8 W8A8 是权重和激活都量化，INT4 W4A16 对应 GPTQ、AWQ 这类只量化权重的方法。",
            selfTest: [
              {
                q: "按 vLLM 文档，FP8 W8A8 需要什么 GPU？在 A100 上跑 FP8 模型会怎样？文档说它能带来什么收益？",
                a: "FP8 计算需要 compute capability ≥ 8.9 的 GPU，也就是 Ada Lovelace、Hopper、Blackwell。Turing 和 Ampere（A100 属于 Ampere）也能加载 FP8 模型，但只能用 Marlin kernel 按只量化权重的 W8A16 来跑。文档称 FP8 能让模型的显存需求减半，吞吐最多提高 1.6 倍，对精度影响很小。",
              },
              {
                q: "FP8 的 E4M3 和 E5M2 有什么区别？文档推荐的 FP8_DYNAMIC 方案为什么不需要校准数据？",
                a: "E4M3 是 1 位符号、4 位指数、3 位尾数，最大能表示 ±448；E5M2 是 5 位指数、2 位尾数，范围到 ±57344，但精度更低。FP8_DYNAMIC 对权重做静态的逐通道量化，用简单的四舍五入（RTN）就够；激活值在运行时逐 token 动态算缩放系数。两步都不需要数据，所以不用校准集。",
              },
              {
                q: "文档说 INT4 W4A16 适合什么场景？和 FP8 W8A8 相比，准备过程多了什么？",
                a: "适合压缩模型，并在低 QPS 的负载下保持低延迟。它需要校准数据来估计权重的更新和缩放系数，示例用 ultrachat 的 512 条样本，用 GPTQ 算法生成 W4A16、group size 128 的模型。FP8 W8A8 不需要校准数据。",
              },
            ],
          },
          {
            type: "论文",
            title: "Fast Inference from Transformers via Speculative Decoding",
            source: "Google Research · Yaniv Leviathan、Matan Kalman、Yossi Matias · ICML 2023",
            url: "https://arxiv.org/abs/2211.17192",
            minutes: 30,
            optional: true,
            scope: "读第 1 节、第 2 节算法（重点是 2.3 speculative sampling）、第 3.1 到 3.5 节的结论（期望生成的 token 数、加速比、额外运算量、怎么选 γ），以及第 4.1 节的 Table 2，证明可以跳过。注意论文里 M_p 是目标模型、M_q 是草稿模型，和 Percy 课上的记号正好相反。",
            why: "投机解码的原始论文之一（DeepMind 的 Chen 等人同时期独立提出了同样的方法）。第 3 节的几个公式把“接受率、草稿成本、一次猜几个”这几个取舍量化了，面试时可以用来回答“什么时候值得开”。",
            selfTest: [
              {
                q: "设每个草稿 token 的平均接受率为 α，每轮猜 γ 个，一轮平均能产出多少个 token？α = 0.8、γ = 5 时约是多少？",
                a: "论文的公式（假设各位置的接受相互独立）是 (1 − α^(γ+1)) / (1 − α)，上限是 γ + 1 个。α = 0.8、γ = 5 时，按公式自己算得 (1 − 0.8⁶) / 0.2 ≈ 3.69，也就是目标模型每跑一次，平均产出约 3.7 个 token。",
              },
              {
                q: "Table 2 里，为什么用 T5-small（77M）当草稿比用 T5-large（800M）加速更多？",
                a: "加速比是 (1 − α^(γ+1)) / ((1 − α)(γc + 1))，c 是草稿模型和目标模型单步耗时之比。英德翻译、temperature 为 0 时，T5-large 的接受率更高（α = 0.82，T5-small 是 0.75），但它自己跑一步更贵，c 更大，结果只快 1.7 倍，T5-small 则快 3.4 倍。草稿模型要在“猜得准”和“跑得快”之间取平衡。",
              },
              {
                q: "投机解码的代价是什么？论文的加速是在什么条件下测出来的？",
                a: "目标模型每轮要并行算 γ + 1 个位置，被拒的草稿等于白算，总运算量会增加，论文给出的倍数是 (1 − α)(γĉ + γ + 1) / (1 − α^(γ+1))。论文假设有足够的空闲算力来做这些并行计算，实验是在单张 TPU-v4 上、batch size 为 1 时测的。temperature 为 0 时接受率更高：英德翻译 temp = 0 快 3.4 倍，temp = 1 快 2.6 倍。",
              },
            ],
          },
          {
            type: "文档",
            title: "vLLM Docs · Speculative Decoding",
            source: "vLLM 官方文档",
            url: "https://docs.vllm.ai/en/stable/features/speculative_decoding/",
            minutes: 10,
            optional: true,
            scope: "读开头一段、Method Selection at a Glance 表格和 Lossless guarantees of Speculative Decoding 一节。中间的配置项表格扫一眼，知道用 `--speculative-config` 指定 `method` 和 `num_speculative_tokens` 即可。",
            why: "看 vLLM 现在实际支持哪些投机方法、官方建议在什么负载下用，以及工程实现里“无损”的边界。",
            selfTest: [
              {
                q: "vLLM 文档说投机解码适合什么负载？有哪几类方法，各有什么特点？",
                a: "适合在中低 QPS、受带宽限制的负载下降低 inter-token latency。基于模型的方法，比如 EAGLE、MTP（目标模型自带 multi-token prediction 时最好）和独立的草稿模型，降延迟最多；n-gram 和 suffix decoding 不需要额外的模型，收益较小，但在流量高峰时不会额外增加多少负担。",
              },
              {
                q: "vLLM 的投机解码能保证输出和不开时完全一样吗？",
                a: "用标准的 rejection sampler 时，理论上是无损的，只受硬件浮点精度的影响；vLLM 用测试验证了拒绝采样的分布收敛，以及贪心解码时开不开投机结果相同。但浮点误差和 batch 大小的变化仍可能让输出略有不同，vLLM 也不保证 logprob 稳定。另外，FLy verification 是故意放松验证的有损方法，不保证分布不变。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 10: Inference（选学：改模型架构的加速思路）",
            source: "Stanford CS336 · Percy Liang",
            url: "https://www.youtube.com/watch?v=fcgPYo3OtV0&t=2620s",
            minutes: 22,
            optional: true,
            scope: "看 43:40 到 1:04:53，约 21 分钟：MLA（43:40）、跨层共享 KV 的 CLA（45:47）、局部注意力以及和全局层交替使用（47:46）、问答（51:07）、状态空间模型和线性注意力（52:47）、扩散语言模型（1:01:16），最后是小结（1:03:39）。这一段紧挨在必看的 1:04:53 之前。",
            why: "这些方法在设计模型时就决定了 KV cache 有多大、能不能并行生成。推理工程师选不了模型架构，但要能判断不同模型的部署成本。MLA 是 C3 的术语，但 C3 的材料停在 43:40，没讲到。",
            selfTest: [
              {
                q: "GQA、MLA、CLA、局部注意力分别从哪个方向缩小 KV cache？各有什么代价？",
                a: "GQA 减少 KV 头的数量。MLA（DeepSeek-V2）不减少头数，而是把 K、V 投影到低维空间，课上的例子从 16,000 维降到 512 维，但它和 RoPE 不兼容，要额外加几维来放位置信息。CLA 让多层共用同一份 KV。局部注意力只看最近的 K 个 token，KV cache 大小固定，不随序列变长而增长，但丢掉了长距离依赖，所以要和全局注意力层交替使用，比如 Character.AI 每 6 层里只有 1 层是全局注意力。",
              },
              {
                q: "状态空间模型和线性注意力为什么对推理有利？代价是什么？",
                a: "它们把随序列长度增长的 KV cache 换成固定大小的状态。早期的 SSM 在关联回忆（associative recall）这类任务上表现差，Mamba 等改进后在 1B 规模能追平 Transformer；AI21 的 52B 模型每 8 层才放一层 Transformer，MiniMax 的 456B 模型主要用线性注意力。但它们仍要保留少量全注意力层；状态越小，能记住的信息越少，回忆类任务越难。",
              },
              {
                q: "扩散语言模型为什么可能比自回归模型快？",
                a: "它不是一个一个 token 地生成，而是并行生成所有 token，再反复迭代修正，所以容易把 GPU 算力用满。课上展示 Inception Labs 的模型在代码任务上每秒生成的 token 数远超 Transformer 模型，但它能否成为通用模型还有待观察。",
              },
            ],
          },
        ],
      },
      {
        id: "c9",
        phase: "engine",
        title: "分布式推理",
        ready: true,
        goal: "理解大模型如何跨多卡、多机部署，以及 prefill / decode 分离这一主流架构。",
        materials: [
          {
            type: "视频",
            title: "How LLM Serving Actually Works（多卡并行片段）",
            source: "Jia-Bin Huang（马里兰大学）· 2026",
            url: "https://www.youtube.com/watch?v=T4SRu-trimA&t=2054s",
            minutes: 5,
            scope: "看 34:14 到 39:10，约 5 分钟。34:14 用 DeepSeek-V3 说明单卡放不下时的张量并行；35:13 讲 MLA 的 latent 缓存为什么没法按头切，以及 SGLang 的 data-parallel attention；36:13 讲 MoE 的专家层为什么成为 decode 的瓶颈，以及 wide expert parallelism 和负载均衡。PD 分离在 C4 看过的 10:49 到 11:58 讲过，可以重温。36:13 起 DeepSeek-V4.1-Flash 和 vLLM 集群的数字来自视频引用的 2026 年 10 月 vLLM 博客，没有单独核对。链接会从 34:14 开始播放。",
            why: "同一个动画视频的对应片段。张量并行、data-parallel attention、专家并行，以及为什么 prefill 和 decode 两边的部署形状不同，几分钟内串成一条线，再看 CS336 的并行和 MoE 两课。",
            selfTest: [
              {
                q: "DeepSeek-V3 为什么必须多卡部署？张量并行怎样切，每层要通信几次？用 GQA 时 KV cache 怎么分？",
                a: "671B 参数，即使每个参数只占 1 字节也约 670 GB，一张 H200 只有 141 GB，要用一台 8 卡的机器（共 1128 GB）。张量并行把每个权重矩阵切成 8 片，每张卡乘自己那一片，再用 all-reduce 把部分结果加起来，每层两次。用 GQA 时 KV 头也按同样的方式分开，每张卡只缓存自己那几个头。",
              },
              {
                q: "MLA 的 KV cache 为什么不适合张量并行？SGLang 怎么做？",
                a: "MLA 把每个 token 每层的 K、V 压成一个 576 维的 latent 向量，每个 token 约 70 KB，标准的多头注意力约 4 MB。但这个向量没法按头切分，张量并行时每张卡都得存一份完整的缓存，同样的数据存 8 份。SGLang 让 attention 按数据并行的方式跑：每张卡处理自己的请求、只存自己的缓存，到专家层再合起来分工。8 张 H100 上 decode 吞吐提高 1.9 倍。",
              },
              {
                q: "MoE 的专家层为什么会成为 decode 的瓶颈？wide expert parallelism 怎么缓解，又带来什么新问题？",
                a: "每个 token 只选几个专家，但一个 batch 里有很多 token，各选各的，合起来几乎会用到全部专家，每个被用到的专家每一步都要读一遍权重；视频里 decode 一步中专家占 62% 的时间，attention 只占 13%。wide EP 把专家分散到很多张卡上，每张卡要读的权重变少，token 被发到持有它专家的卡上，算完再发回来；从 4 卡增加到 32 卡，每一步的专家时间从 13.4 ms 降到 6 ms。新问题是每一层都要同步，一张卡负载过重，其他卡都得等它，所以要统计哪些专家忙，移动或复制专家来平衡负载，视频里负载均衡度从 0.35 提高到 0.94。",
              },
              {
                q: "视频说 prefill 和 decode 的部署形状很不一样，具体是什么样？",
                a: "decode 受带宽限制，要靠很宽的专家并行把每张卡要读的权重摊薄；prefill 受算力限制，vLLM 只用两张卡一组来跑 prefill，容易保持同步。所以 prefill 池和 decode 池是两种完全不同的形状，这也是要把两者分开部署的又一个理由（最后一句是我的理解）。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 7: Parallelism 1",
            source: "Stanford CS336 · Tatsunori Hashimoto",
            url: "https://www.youtube.com/watch?v=l1RJcDjzK8M",
            minutes: 35,
            scope: "分四段看，共约 28 分钟。0:00 到 12:31：单机 8 卡之间走 NVLink / NVSwitch，跨机要走 InfiniBand，慢得多；集合通信 all-reduce、broadcast、reduce、all-gather、reduce-scatter，以及 all-reduce 等于 reduce-scatter 加 all-gather。45:14 到 51:24：为什么需要模型并行；流水线并行按层切分，bubble 是怎么来的，怎样用 micro-batch 缩小它，为什么 PP 适合放在慢速链路上。55:25 到 1:03:31：张量并行，MLP 的两个矩阵怎么切，前向一次 all-reduce，为什么 TP 一般不超过单机 8 卡，TP 和 PP 的对比，以及机内 TP、机间 PP 的组合。1:12:25 到 1:13:10：专家并行的简短介绍。跳过 12:31 到 45:14（数据并行、ZeRO 和 FSDP，都是训练时切分优化器状态、梯度和参数的技术）、51:24 到 55:25（zero bubble、DualPipe 等训练用的流水线调度）、1:03:31 到 1:12:25（激活显存和序列并行），以及 1:13:10 以后的总结表和训练案例。课上的例子都是训练，有反向传播；推理只做前向，只需关心前向的那部分通信。",
            why: "CS336 里讲并行的一课，和 C3 的 Lecture 10 是同一门课。对象虽然是训练，但切分方式和通信代价在推理里是一样的。四段合起来覆盖本周期需要的集合通信、PP、TP 和 EP 的基本直觉。",
            selfTest: [
              {
                q: "all-reduce 做了什么？它和 reduce-scatter、all-gather 是什么关系？通信量大约是多少？",
                a: "每个 rank 各有一份数据，all-reduce 把它们归约（比如求和），再把结果复制到所有 rank。课上说它的通信量约是数据量的 2 倍，broadcast 约 1 倍。all-reduce 可以拆成 reduce-scatter（每个 rank 拿到其中一段的求和结果）加 all-gather（把各段复制给所有 rank），在带宽受限时两种做法代价相同。",
              },
              {
                q: "单机内和跨机的 GPU 通信差多少？这对选择并行方式有什么影响？",
                a: "单机 8 张卡通过 NVSwitch / NVLink 直连，非常快。跨机要经过网卡和交换机，课上的例子是 HDR InfiniBand，每条 lane 大约慢 8 倍；超过约 256 张卡还会再慢一级。所以通信量大、每层都要同步的 TP 放在机内，通信少、只需点对点传输的 PP 放在机间。",
              },
              {
                q: "张量并行怎样切一个 MLP？前向要通信几次？为什么 TP 一般不超过 8？",
                a: "第一个矩阵 A 切成 A1、A2，第二个矩阵 B 切成 B1、B2（课上的图来自 Megatron-LM：A 按列切，B 按行切）。每张卡拿到同样的输入 X，一张算 XA1 再乘 B1，另一张算 XA2 再乘 B2，最后用一次 all-reduce 把两份部分和加起来。前向一次 all-reduce，反向一次。每层都要同步，通信量大，必须有高速互联，所以通常限制在单机 8 卡内。课上引用 Hugging Face 的数据：TP 到 8 时吞吐约降 10%，到 16 降 42%，到 32 降 65%。",
              },
              {
                q: "流水线并行的 bubble 是怎么来的？怎样缩小？什么时候才需要 PP？",
                a: "按层切分后，后一段要等前一段算完才能开始。只送一份数据时，同一时刻只有一张卡在工作，每张卡只有 1/n 的时间在干活。把 batch 切成多个 micro-batch 依次送进去，各段就能同时工作，bubble 的占比约为（stage 数 − 1）/ micro-batch 数。PP 只在相邻 stage 之间点对点传激活，通信少，适合放在慢速的跨机链路上。课上的经验是：模型放不下才用 PP，放得下就用 TP 加数据并行。",
              },
              {
                q: "TP 和 PP 在通信量和对 batch 的要求上有什么不同？",
                a: "PP 每个 micro-batch 只点对点传一次 batch × 序列长度 × 隐藏维度的激活；TP 每层都要做 all-reduce，课上说大约是 PP 的 8 倍，而且是集合通信。PP 要有足够多的 micro-batch 才能填满流水线；TP 没有 bubble，也不需要更大的 batch。常见做法是机内 TP，机间 PP 或数据并行。",
              },
            ],
          },
          {
            type: "论文",
            title: "Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism（只读第 3 节）",
            source: "NVIDIA · Mohammad Shoeybi et al., 2019",
            url: "https://arxiv.org/abs/1909.08053",
            minutes: 15,
            optional: true,
            scope: "只读第 3 节 Model Parallel Transformers 的前半部分，约一页半，配合图 3 和图 4：MLP 的第一个矩阵为什么按列切、第二个按行切；self-attention 怎样按注意力头切；一层 Transformer 前向只需两次 all-reduce。词表 embedding 的切分和后面的训练实验可以跳过。",
            why: "L7 只画了 MLP 的切法，没有讲 attention。TP 的原始出处在这里，按头切 attention 的做法也在这一节。vLLM 的 TP 实现就是这个算法。",
            selfTest: [
              {
                q: "MLP 的第一个矩阵为什么按列切，而不是按行切？",
                a: "如果按行切 A（输入 X 相应按列切），每张卡算出的只是部分和。GeLU 是非线性的，GeLU(X1A1 + X2A2) 不等于 GeLU(X1A1) + GeLU(X2A2)，所以必须在 GeLU 之前先同步一次。按列切 A，每张卡得到输出的一部分列，可以各自做 GeLU；第二个矩阵按行切，直接接着算，最后只需一次 all-reduce。",
              },
              {
                q: "self-attention 怎么切？一层 Transformer 的前向一共要几次 all-reduce？",
                a: "Q、K、V 的投影矩阵按列切，让每个注意力头的计算完全落在一张卡上，算 attention 本身不需要通信；之后的输出投影按行切，最后做一次 all-reduce。MLP 和 attention 各一次，所以一层前向只要两次 all-reduce，反向另有两次。推理只做前向，按论文推下来就是每层两次。",
              },
            ],
          },
          {
            type: "视频",
            title: "Stanford CS336 Spring 2025 · Lecture 4: Mixture of experts",
            source: "Stanford CS336 · Tatsunori Hashimoto",
            url: "https://www.youtube.com/watch?v=LPv1KfUXLCo",
            minutes: 45,
            scope: "分五段看，共约 38 分钟。0:00 到 9:04：MoE 是什么，把 FFN 换成一个路由器加多个专家，每个 token 只激活其中几个，参数变多而 FLOPs 不变；DeepSeek-V2 按激活参数比较的图；专家天然可以分到不同设备上，这就是专家并行。15:37 到 27:47：路由方式，token choice 和 expert choice 的取舍，几乎所有大模型都用 token choice top-k；路由器就是一次内积加 softmax 再取 top-k；为什么训练和推理都必须保留 top-k。32:01 到 36:15：DeepSeek 引入的细粒度专家和共享专家。58:53 到 1:04:45：不做负载均衡时少数专家把 token 都抢走；专家并行的 all-to-all dispatch 和 combine；token dropping 让一个请求的输出受同一 batch 里其他请求影响。1:10:10 到 1:16:47：DeepSeek MoE、V2、V3 的演变，总参数和激活参数，为控制通信先选 top-M 个设备再选专家，以及推理时为什么要求单条序列内也负载均衡。跳过 9:04 到 15:37（历史和为什么难训练）、27:47 到 32:01（问答）、36:15 到 58:53（常见配置表和训练路由器的各种方法，包括辅助损失的推导）、1:04:45 到 1:10:10（训练稳定性、微调和 upcycling），以及 1:16:47 以后的 MLA 和 MTP。",
            why: "MoE 的结构和专家并行的通信方式都在这一课里，也为后面读 DeepSeek 推理系统打基础。讲者和 L7 是同一人，不用切换风格。",
            selfTest: [
              {
                q: "MoE 层和普通 FFN 有什么不同？总参数和激活参数分别影响推理的什么？",
                a: "MoE 把一个大 FFN 换成一个路由器和多个专家，每个 token 只送到其中 top-k 个。参数总量变大，但每个 token 的计算量只取决于被激活的那几个专家。课上的例子：DeepSeek-V2 共 236B 参数，激活 21B；V3 共 671B，激活 37B。课上的说法是需要很多显存，但推理的 FLOPs 并不高：显存要装下全部参数，计算量看激活参数。",
              },
              {
                q: "token choice top-k 路由是怎样算的？为什么不能去掉 top-k，直接用 softmax 给所有专家加权？",
                a: "把 token 的隐藏向量和每个专家对应的向量做内积，经过 softmax 得到亲和度，取最大的 k 个作为门控权重，其余置零。输出是这 k 个专家输出的加权和，再加回残差。如果不取 top-k，每个 token 都要经过全部 N 个专家，计算量回到稠密模型，MoE 的效率优势就没有了，所以训练和推理都要保持稀疏激活。",
              },
              {
                q: "什么是细粒度专家和共享专家？DeepSeek 最早的 MoE 用的是什么配置？",
                a: "细粒度专家是把每个专家切小（比如把 FFN 的中间层倍数从 4 降到 2 或更小），专家数量变多，激活的个数也增加，但 FLOPs 不变。共享专家是每个 token 都会经过的少数专家，负责通用的处理。课上给的 DeepSeek（v1）配置：64 个细粒度专家，路由激活 6 个，另有 2 个共享专家，每个专家约是常规大小的 1/4。",
              },
              {
                q: "专家并行在一个 MoE 层里要做哪两次通信？负载不均为什么是个问题？",
                a: "路由器选好专家后，先用 all-to-all（dispatch）把每个 token 发到持有对应专家的卡上；专家算完后再做一次集合通信（combine），把结果送回 token 原来所在的卡并合并。如果某个专家被大量 token 选中，持有它的卡就会成为瓶颈。课上的消融显示，不做负载均衡时，两个专家抢走了大部分 token，8 个专家里另外 6 个几乎没用上。",
              },
              {
                q: "为什么 MoE 推理时，一个请求的结果可能受同一 batch 里其他请求的影响？",
                a: "每个专家能接收的 token 数有上限（load factor）。如果一个 batch 里很多 token 都选中同一个专家，超出上限的 token 会被丢弃，这一层的 MLP 对它相当于输出 0，只靠残差连接往下传。一个 token 会不会被丢，取决于它和谁在同一个 batch，所以推理结果会带有跨 batch 的随机性。",
              },
              {
                q: "DeepSeek-V2 / V3 为什么要先选 top-M 个设备，再在这些设备上选专家？V3 为什么还要求单条序列内负载均衡？",
                a: "专家切得很细、激活的又多时，一个 token 可能要发到很多设备，通信量随之增长。先按得分选出最多 M 个设备，再在其中选 top-k 专家，就限制了每个 token 的通信范围。单条序列内的均衡是因为推理时无法控制收到什么请求，分布外的序列可能压垮某些专家。",
              },
            ],
          },
          {
            type: "视频",
            title: "DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving",
            source: "USENIX OSDI '24 · Yinmin Zhong",
            url: "https://www.youtube.com/watch?v=WwJvecXOeUA",
            minutes: 18,
            scope: "全片约 15 分钟，都看。0:17 到 3:26：两个阶段、TTFT 和 TPOT、SLO attainment 和 per-GPU goodput 的定义。3:26 到 6:50：现有系统把 prefill 和 decode 放在同一批 GPU 上的两个问题，一是互相干扰，二是两个阶段被迫用同一种并行策略。6:50 到 9:29：拆开之后的效果，13B 模型在单张 A100 上的例子和 2P1D 的计算。9:29 到 12:45：拆开的代价（KV cache 要在实例之间传）以及 DistServe 的做法：按集群带宽选两种放置算法、用 pull 方式传 KV、周期性重新规划。12:45 到 14:40：实验结果。演讲里的 intra-operator parallelism 就是 TP，inter-operator parallelism 就是 PP。自动字幕把 8:08 的 40 milliseconds 错识别成了 40 million tokens。",
            why: "PD 分离最常被引用的论文，由第一作者在 OSDI 上讲。它用 goodput 而不是吞吐来论证为什么要拆开，正好接上 C1、C3 学过的 prefill 和 decode 的差别。continuous batching 和 chunked prefill 在 C4 讲，这里只需知道它们是 PD 分离的对照方案。",
            selfTest: [
              {
                q: "什么是 per-GPU goodput？DistServe 为什么不直接优化吞吐？",
                a: "在满足 SLO attainment 目标（比如 90% 的请求同时满足 TTFT 和 TPOT 的 SLO）的前提下，每张 GPU 能承受的最大请求速率。吞吐高不代表延迟达标。服务商关心的是在延迟达标的前提下用最少的卡，所以目标是每卡 goodput，它直接对应每个请求的成本。",
              },
              {
                q: "prefill 和 decode 放在同一批 GPU 上，会带来哪两个问题？",
                a: "一是互相干扰：prefill 一步比 decode 一步长得多，混在一个 batch 里会拖慢 decode，TPOT 变长；decode 混进来也会让 TTFT 增加。二是资源和并行策略被绑在一起：prefill 计算受限，适合用更多的 intra-op 并行（TP）缩短执行时间来满足 TTFT；decode 带宽受限，最佳并行配置取决于 batch 大小。绑在一起只能照顾更苛刻的那个 SLO，往往要多配资源。",
              },
              {
                q: "用演讲里 13B 模型的例子算一下：混合部署和 2P1D 的每卡 goodput 各是多少？",
                a: "SLO 设为 TTFT 400 ms、TPOT 40 ms，达标率 90%。单张 A100 混合部署时，只看 TTFT 能撑约 3 rps，只看 TPOT 只有 1.6 rps，取较小值，goodput 是 1.6 rps。拆开后，一张卡只做 prefill 约 5.6 rps，只做 decode 约 10 rps。两张 prefill 卡配一张 decode 卡，prefill 合计 11.2 rps（2 × 5.6，我的计算），decode 10 rps，系统取 10 rps，除以 3 张卡约 3.3 rps，约是原来的 2 倍（论文写作 2.1x）。",
              },
              {
                q: "PD 分离的主要代价是什么？DistServe 怎样让它不成为瓶颈？",
                a: "prefill 实例算出的 KV cache 要传给 decode 实例。如果集群跨机带宽高（比如 InfiniBand），传输时间可以忽略，两阶段的并行配置可以分别优化。如果跨机带宽低，就加一个约束：prefill 和 decode 实例的同一个流水线 stage 放在同一台机器上，用机内 NVLink 传 KV。传输用 pull 方式，把 prefill 实例的显存当作队列缓冲，应对突发流量。实验中 KV 传输占总延迟不到 0.1%，超过 95% 的请求传输延迟低于 30 ms。",
              },
            ],
          },
          {
            type: "论文",
            title: "DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving",
            source: "OSDI '24 · Yinmin Zhong et al.（北大、UCSD）",
            url: "https://arxiv.org/abs/2401.09670",
            minutes: 40,
            optional: true,
            scope: "读第 1 到 3 节，约 6 页。重点是 §2.3 里 chunked prefill 为什么不能消除干扰，§3.1 和 §3.2 两个阶段各自偏好哪种并行，§3.3 传 KV cache 需要多少带宽。第 4 节的放置算法只需看懂高带宽和低带宽两种集群的区别；第 6 节只看 6.3 的延迟分解。",
            why: "演讲里没时间展开的两点在论文里：和 chunked prefill 的比较，以及 TP、PP 在 prefill 和 decode 两个阶段的取舍。",
            selfTest: [
              {
                q: "论文认为 chunked prefill（加 piggyback）为什么替代不了 PD 分离？",
                a: "它能减轻但不能消除 decode 被拖慢的问题，而且 prefill 自己也变慢。chunk 太小，GPU 吃不满，prefill 执行时间变长；chunk 大到接近吃满 GPU，就没剩多少空位捎带 decode。另外每算一个 chunk 都要重新读之前所有 chunk 的 KV cache，切成 N 块一共要读 O(N²) 块，上下文越长开销越大。",
              },
              {
                q: "对 prefill 实例，TP（intra-op）和 PP（inter-op）各在什么情况下更好？decode 呢？",
                a: "论文用 M/D/1 排队模型分析 prefill：TP 缩短单个请求的执行时间，但受通信影响，两路 TP 的加速比 K 只在 1 和 2 之间；PP 不缩短单个请求的时间（stage 间通信还会让它略微变长），但能让处理能力近似线性增长，减少排队。所以请求速率低、TTFT SLO 紧时 TP 更好，速率高、排队占主导时 PP 更好。decode 也类似：TP 降低延迟但收益递减，PP 几乎线性提高吞吐；TPOT SLO 严格时先用 TP 达标，再用 PP 提吞吐。",
              },
              {
                q: "论文怎样估算 KV 传输需要的带宽？",
                a: "例子是 OPT-66B，一个 512 token 请求的 KV cache 约 1.13 GB。平均 10 rps 时每秒要传 11.3 GB，约 90 Gbps。很多 LLM 集群配有 800 Gbps 的 InfiniBand，足够。跨机带宽不够时，就依靠机内 NVLink（A100 之间峰值 600 GB/s），代价是 prefill 和 decode 实例的放置要受约束。",
              },
            ],
          },
          {
            type: "视频",
            title: "Mooncake: Trading More Storage for Less Computation — A KVCache-centric Architecture for Serving LLM Chatbot",
            source: "USENIX FAST '25 · Ruoyu Qin（Moonshot AI）",
            url: "https://www.youtube.com/watch?v=-Lpx9QuCEsw",
            minutes: 20,
            scope: "全片约 17 分钟，都看。0:16 到 3:50：Kimi 的背景，长上下文让 prefill 很贵（128k 输入的 TTFT 超过 5 秒），decode 受 TBT 约束。3:53 到 6:37：为什么要把 KV cache 存到更大的地方，线上约一半 token 的 KV cache 可以复用，但单机缓存放不下（prefix caching 本身在 C6 细讲，这里只需理解动机）。6:37 到 8:24：整体架构，prefill 池、decode 池和全局调度器 Conductor。8:24 到 11:45：Mooncake Store，用集群里闲置的 CPU 内存和 SSD 组成分布式 KV cache 池，按前缀哈希分块存储；以及支持 GPUDirect RDMA 等多种传输方式的 transfer engine。11:45 到 15:02：实验结果。15:02 以后是接入 vLLM 的计划，那是 2025 年初的状态，现在 vLLM 文档里已经有 MooncakeConnector。演讲里的 TBT 是相邻两个 token 的间隔，和 TPOT 一样衡量 decode 速度。",
            why: "DistServe 说明了为什么要拆，Mooncake 展示了一个大规模线上系统（Kimi）怎样拆，并把 KV cache 本身当作要存储、传输和调度的核心资源。KV 的存储和传输正是 PD 分离落地时最难的部分。",
            selfTest: [
              {
                q: "Mooncake 为什么叫 KVCache-centric？它和 DistServe 的关注点有什么不同？",
                a: "它不只把 prefill 和 decode 放到不同节点，还把 GPU 集群里没用满的 CPU 内存、SSD 和网卡带宽组成一个分布式 KV cache 池（Mooncake Store），全局调度器 Conductor 根据 KV cache 在哪里、各实例负载如何来分配请求。DistServe 关注两阶段拆开后怎样选并行配置和放置；Mooncake 关注怎样存储、复用和传输 KV cache，也就是标题里的“用更多存储换更少计算”。",
              },
              {
                q: "“用存储换计算”的依据是什么？为什么单机缓存不够？",
                a: "对 Kimi 线上负载的分析显示，约 50% token 的 KV cache 可以复用，全存下来就能省下将近一半的 GPU 计算。但只用单机本地缓存（容量约 300 万 token）时命中率明显下降。KV cache 又很大：演讲举例 Llama 3 70B 即使用了 GQA，100 万 token 的上下文也要 320 GB（按 80 层、8 个 KV 头、头维度 128、bf16 算，每个 token 约 320 KB，这是我的验算）。所以需要跨节点的大容量缓存和高带宽传输。",
              },
              {
                q: "Mooncake Store 怎样组织 KV cache？为什么自己做传输引擎，而不直接用 NCCL？",
                a: "KV cache 按块存成对象，每块 16 到 512 个 token，块的哈希由自身内容和前缀共同决定。新请求到来时逐块匹配，直到第一个不一致的块，前面的就能复用；prefill 实例只算增量部分，再把新的 KV 块传给 decode 实例；缓存满了按 LRU 淘汰。传输引擎支持 GPUDirect RDMA、TCP、NVMe over Fabric 等方式，针对一台机器多张网卡做了优化。和 NCCL 相比，它不需要先建进程组，节点可以随时加入或退出，适合弹性扩缩容。",
              },
              {
                q: "演讲报告了哪些收益？",
                a: "线上统计：和之前的系统相比，Kimi 在 A800 和 H800 集群上分别多处理了 115% 和 107% 的请求；Mooncake 承担了 Kimi 80% 以上的流量，成本降低一半以上。实验中有效请求容量（满足延迟要求的请求数，也就是 goodput）最多提升 498%；prefill 阶段的 GPU 计算时间省下 29% 到 61%，开了 chunked prefill 的 vLLM 的 GPU 开销是 Mooncake 的 2 到 3 倍。",
              },
            ],
          },
          {
            type: "论文",
            title: "Mooncake: Trading More Storage for Less Computation — A KVCache-centric Architecture for Serving LLM Chatbot",
            source: "FAST '25 · Ruoyu Qin et al.（Moonshot AI、清华）",
            url: "https://www.usenix.org/conference/fast25/presentation/qin",
            minutes: 40,
            optional: true,
            scope: "从页面上的 PDF 链接读 FAST 版本。读第 1 节、§2.2（复用 KV cache 需要多少带宽才划算）、§3.1（一个请求的四个步骤）和 §3.3（prefill 池为什么用 chunked pipeline parallelism，而不是跨机 TP）。§3.2 传输引擎的细节、第 4 节调度、第 5 节实验挑着看。arXiv 2407.00079 是另一个版本，标题和数字都不同，引用数字时以 FAST 版为准。",
            why: "论文补充了演讲没展开的部分：KV 按层流式传输、和 prefill 重叠，以及长上下文 prefill 跨机时为什么选 PP 而不是 TP。这把本周期前半段的 TP / PP 取舍和 PD 分离连了起来。",
            selfTest: [
              {
                q: "一个请求在 Mooncake 里经过哪四步？KV 传输的延迟怎样隐藏？",
                a: "一是 KV cache 复用：选中的 prefill 节点从远端 CPU 内存把可复用的前缀 KV 读进显存。二是增量 prefill：只算没命中的 token，超过阈值（通常大于 1000 token）就分块流水执行。三是 KV 传输：和增量 prefill 重叠进行，把每一层新生成的 KV 流式写到目标 decode 节点的 CPU 内存。四是 decode：KV 全部到达后，请求以 continuous batching 的方式加入下一个 batch。",
              },
              {
                q: "长上下文 prefill 需要多台机器时，Mooncake 为什么用 chunked pipeline parallelism，而不是把 TP 扩到多机？",
                a: "把 TP 扩到多机，每层要做两次昂贵的基于 RDMA 的 all-reduce，prefill 节点的 MFU 会明显下降。序列并行对短请求 MFU 低，而且跨机通信频繁，会和 KV 传输抢网络。CPP 把一个请求的输入切成 chunk，交给流水线上的不同节点，只在 stage 边界跨机通信，容易和计算重叠，对短请求也没有明显开销。",
              },
              {
                q: "复用 KV cache 什么时候比重新计算更划算？",
                a: "复用要把前缀 KV（大小为 p × l × (2 × d / gqa) × s）读进显存，只有加载带宽 B 相对于算力 G 足够大时 TTFT 才会变好。论文按 Llama 3 70B、前缀 8192 token 算：8×A800 的机器至少要 6 GB/s，8×H800 要 19 GB/s；实测每台 A800 HGX 用满一张 100 Gbps 网卡就够。模型越大（d 越大），这个条件越容易满足。",
              },
            ],
          },
          {
            type: "文章",
            title: "Day 6: One More Thing, DeepSeek-V3/R1 Inference System Overview",
            source: "DeepSeek · open-infra-index",
            url: "https://github.com/deepseek-ai/open-infra-index/blob/main/202502OpenSourceWeek/day_6_one_more_thing_deepseekV3R1_inference_system_overview.md",
            minutes: 20,
            scope: "全文约 7 KB，连图一起读完。重点：为什么要做大规模跨节点 EP；prefill 和 decode 两个阶段各用多大的 EP 和 DP；用两个 micro-batch 让通信和计算重叠；三种负载均衡器各自平衡什么；最后的线上统计和成本、利润估算。文中链接的 profile-data 仓库不用看。注意 DeepSeek-V3 技术报告 §3.4 写的是另一套部署（decode 单元 40 个节点、320 张卡，attention 用 TP4），本文是 2025 年 2 月的线上配置，两者不同，以本文为准。",
            why: "把本周期的三件事放进一个真实系统：MoE、大规模 EP 和 PD 分离。文章短，数字具体，是面试里常被提到的案例。",
            selfTest: [
              {
                q: "DeepSeek 为什么要用大规模跨节点 EP？它带来了哪两方面的复杂度？",
                a: "V3 / R1 每层 256 个专家只激活 8 个，非常稀疏，要让每个专家分到足够大的 batch，总 batch 必须非常大。EP 一方面扩大了 batch，提高矩阵乘的效率和吞吐；另一方面每张卡只放少数专家，访存少，延迟低。代价是引入了跨节点通信，要设计好让通信和计算重叠；多节点也意味着要做数据并行，并在各 DP 实例之间做负载均衡。",
              },
              {
                q: "prefill 和 decode 的部署单元各多大？每张卡放几个专家？attention 怎么并行？",
                a: "prefill：路由专家 EP32，MLA 和共享专家 DP32，一个单元 4 个节点，带 32 个冗余路由专家，每张卡 9 个路由专家加 1 个共享专家。decode：EP144、DP144，一个单元 18 个节点，同样 32 个冗余专家，每张卡 2 个路由专家加 1 个共享专家。我的验算：256 + 32 = 288 = 32 × 9 = 144 × 2。attention（MLA）用的是 DP，不是 TP。",
              },
              {
                q: "怎样隐藏 EP 的通信开销？",
                a: "把一个 batch 拆成两个 micro-batch（dual-batch overlap）。prefill 时两个 micro-batch 交替执行，一个的通信藏在另一个的计算后面。decode 阶段各步耗时不均衡，所以把 attention 再拆成两步，用 5 级流水实现通信和计算的重叠。",
              },
              {
                q: "三个负载均衡器分别平衡什么？为什么这么重要？",
                a: "prefill 均衡器：各 DP 实例的请求数和序列长度不同，要平衡 core-attention 的计算量和每张卡的输入 token 数（dispatch 发送量）。decode 均衡器：平衡各卡的 KV cache 用量（对应 attention 计算）和请求数。EP 均衡器：有些专家天生负载高，要让各卡的专家计算量均衡，也就是让各卡 dispatch 接收量的最大值尽量小。任何一张卡过载都会拖慢整个系统，其他卡只能空等。",
              },
              {
                q: "文中的线上数字有哪些值得记住？",
                a: "统计的 24 小时内，V3 和 R1 共输入 608B token，其中 342B（56.3%）命中磁盘上的 KV cache；输出 168B token，平均输出速度 20 到 22 token/s。每台 H800 节点在 prefill 时平均约 73.7k token/s 输入（含缓存命中），decode 时约 14.8k token/s 输出。节点占用峰值 278 个，平均 226.75 个，每节点 8 张 H800，按每卡每小时 2 美元算，日成本 87,072 美元。若全部按 R1 定价计费，理论日收入 562,027 美元，成本利润率 545%，实际收入要低得多。",
              },
            ],
          },
          {
            type: "视频",
            title: "SIGCOMM '25 · MegaScale-Infer: Efficient Mixture-of-Experts Model Serving with Disaggregated Expert Parallelism",
            source: "ACM SIGCOMM '25 · Ruidong Zhu、Chao Jin 等（北京大学、字节跳动 Seed）",
            url: "https://www.youtube.com/watch?v=eXHC8OpI2hk&t=19s",
            minutes: 16,
            scope: "看 0:19 到 15:58，约 16 分钟，之后是问答，可以跳过。0:19–1:50 回顾 MoE：每层用多个专家代替一个 FFN，每个 token 只走 top-k 个，模型变大而计算量不跟着线性增长。1:50–2:49 回顾 prefill 和 decode：decode 时 attention 受带宽限制，FFN 可以靠拼 batch 变成算力受限。2:49–4:16 现有做法：PD 分离和大规模专家并行（token 要用 all-to-all 发给各个专家，算完再收回来）。4:16–5:14 问题：decode 时 GPU 利用率低，一是 attention 本来就受带宽限制，二是 MoE 稀疏，每个专家只分到 batch 里的一部分 token。5:14–7:24 解法：把 attention 和 FFN 放到不同的节点上，两个好处和两个挑战。7:34–9:30 disaggregated expert parallelism 和 ping-pong pipeline，8:41 起用 4 个 micro-batch 的例子演示，建议暂停看图。9:38–11:30 部署方案搜索的约束、H20 和 L40S 的异构部署、M2N 通信库。11:30–14:28 实验结果。14:28–15:31 线上经验：近万张 GPU，专家和 attention 两边都有负载不均衡。演讲语速较快，建议打开字幕；12:33 口头说的 3.24 倍和 1.86 倍，论文里指的是单位成本的 decode 吞吐。链接会从 0:19 开始播放。",
            why: "Attention-FFN 分离（attention 和 FFN 放到不同的 GPU 上）的代表工作，由作者在 SIGCOMM 2025 上讲。它把 C3 的四格 intensity 再往前推了一步：MoE 让每个专家只分到 batch 的一小部分 token，decode 时连 FFN 也变成带宽受限；把 attention 和专家分开以后，多个 attention 副本的 token 汇总给专家，专家的 batch 就够大了，两边还可以用不同的硬件。它建立在本周期的 PD 分离和大规模专家并行之上，是同一条思路的延伸。",
            selfTest: [
              {
                q: "为什么 MoE 模型在 decode 时，连 FFN 都很难用满算力？用论文里 Mixtral 8x22B 在 A100 上的例子算一下。",
                a: "每个专家只处理路由给它的那部分 token。A100 的算力 312 TFLOPS、带宽 2 TB/s，线性层一步要约 156 个 token 才能用满算力。Mixtral 8x22B 有 8 个专家，每个 token 选 2 个，batch 为 156 时每个专家平均只分到 156 × 2 ÷ 8 = 39 个 token，FFN 的理论利用率只有 25%。专家越多、越稀疏，问题越严重。dense 模型的 FFN 可以靠拼 batch 用满算力，MoE 的专家做不到。",
              },
              {
                q: "把 attention 和 FFN 分到不同的节点上，有哪两个好处？",
                a: "一是两边可以独立扩缩、用不同的并行方式：attention 按数据并行复制多份，每份处理自己的请求；专家按专家并行切分，每个专家接收所有 attention 副本发来的 token，batch 变大，FFN 从带宽受限变成算力受限。二是可以用异构硬件：attention 受带宽和显存容量限制，用单位成本带宽和容量高的 H20；专家受算力限制，用单位成本算力高的 L40S。",
              },
              {
                q: "分开以后带来哪两个新问题？ping-pong pipeline 怎么解决第一个？",
                a: "一是互相等待：每一层都要先算 attention 再算专家，一边在算时另一边闲着，还要等网络传输。二是通信量大：PD 分离每个请求只多一次传输，这种做法每一层要多两次（attention 发给专家、专家发回 attention），是 M 个 attention 节点到 N 个专家节点的 M2N 通信，用 NCCL 的中位延迟和尾延迟都太高，所以作者自己写了通信库。ping-pong pipeline 把一个 batch 切成几个 micro-batch，轮流在 attention 和专家之间传递，用别的 micro-batch 的计算盖住通信。演讲里的实验，网络带宽较高时 3 个 micro-batch 就能完全盖住，4 个没有额外收益。",
              },
              {
                q: "attention 节点和专家节点的数量怎么配？配错了会怎样？",
                a: "要让两边处理一个 micro-batch 的时间接近。attention 节点太少时，专家分到的 token 少、算得快，专家在等 attention，这时增加 attention 节点能提高吞吐而不增加延迟。超过某个点以后，专家的计算时间超过 attention，又不平衡了，延迟上升、吞吐下降。所以要按模型（专家数、top-k）、硬件和负载（序列长度）去搜索部署方案，目标是在满足 SLO 的前提下单位成本的吞吐最高。",
              },
              {
                q: "实验和线上部署的主要结果是什么？这种做法的代价是什么？",
                a: "同构集群上，单卡 decode 吞吐最高是 vLLM 的 7.11 倍、TensorRT-LLM 的 1.9 倍；H20 加 L40S 的异构集群上，单位成本的 decode 吞吐最高是两者（跑在 H20 上）的 3.24 倍和 1.86 倍。线上部署在近万张 GPU 的集群上，同样的流量成本降低 1.5 到 2 倍。代价是每一层都要跨节点通信：ping-pong 只能把通信藏在别的 micro-batch 的计算后面，不能降低单个 micro-batch 的单 token 延迟，为了用满 GPU 甚至会更慢一点。线上还发现专家负载很不均衡（decode 时比较稳定，prefill 时波动大），attention 节点也会因为序列长度不同而快慢不一，要按预估的执行时间来组 batch。",
              },
            ],
          },
          {
            type: "论文",
            title: "MegaScale-Infer: Serving Mixture-of-Experts at Scale with Disaggregated Expert Parallelism",
            source: "Ruidong Zhu 等 · 字节跳动 Seed、北京大学 · SIGCOMM '25",
            url: "https://arxiv.org/abs/2504.02263",
            minutes: 40,
            optional: true,
            scope: "读第 1 节；§2.3（MoE 的稀疏为什么让 decode 时的 FFN 也受带宽限制，Mixtral 8x22B 在 A100 上的例子和利用率公式）；§4.1 ping-pong pipeline 的三个约束和 micro-batch 数的下限；§4.3 和 Table 3，异构部署怎样按单位成本的带宽和算力选卡；§7.2 的实验结果，包括这种做法对单 token 延迟的影响；第 8 节线上部署的经验。§4.2 的搜索算法、第 5 节通信库的实现细节可以跳过。arXiv 最新版的标题和 ACM 正式版（Efficient Mixture-of-Experts Model Serving with Disaggregated Expert Parallelism）略有不同，是同一篇论文。",
            why: "演讲讲得比较快，论文把 MoE 稀疏带来的利用率问题、ping-pong 的条件和异构选卡的依据都写成了公式和表格，可以用 C3 的方法自己验算。",
            selfTest: [
              {
                q: "论文给出的 FFN 理论利用率公式是什么？MoE 和 dense 模型差在哪里？",
                a: "记 b 为一步的 token 数，F 为算力，B 为带宽。dense 模型是 util = min(B/F × b, 1)，MoE 是 min(topk/#expert × B/F × b, 1)。多出来的 topk/#expert 就是每个专家分到的 token 比例：专家越多、越稀疏，要用满算力需要的总 batch 就越大，而 batch 又受显存和延迟的限制。",
              },
              {
                q: "ping-pong pipeline 要同时满足哪三个约束？为什么 micro-batch 至少要 3 个？",
                a: "记 Ta、Te 为 attention 和专家处理一个 micro-batch 的计算时间，Tf = max(Ta, Te)，Tc 为单向通信时间，m 为 micro-batch 数。一是 Ta ≈ Te，减少层与层之间的空等；二是 Tc < Tf，一个 micro-batch 的通信时间要小于计算时间；三是 m × Tf ≥ 2 × (Tf + Tc)，一层里所有 micro-batch 的计算，要够盖住一个 micro-batch 走完这一层（算 attention、传过去、算专家、传回来）。由第三条得 m ≥ 2 × (1 + Tc/Tf)，而 0 < Tc/Tf < 1，所以至少要 3 个。",
              },
              {
                q: "异构部署按什么选卡？为什么 vLLM 和 TensorRT-LLM 单独跑在 L40S 上效果不好？",
                a: "attention 节点受带宽和显存容量限制，选单位成本带宽和容量高的卡（H20）；专家节点受算力限制，选单位成本算力高的卡（L40S）。同样的功耗下，L40S 算力更高，H20 带宽更高，所以异构部署也能提高单位功耗的吞吐。L40S 只有 48 GB 显存，卡间和机间通信也弱，两个基线在它上面都要多机部署，GPU 利用率很低；只把算力密集的专家放在 L40S 上，才能发挥它的长处。",
              },
            ],
          },
          {
            type: "文档",
            title: "vLLM Docs: Parallelism and Scaling",
            source: "vLLM",
            url: "https://docs.vllm.ai/en/stable/serving/parallelism_scaling/",
            minutes: 20,
            optional: true,
            scope: "本页读 Distributed inference strategies for a single-model replica 和 Single-node deployment 两节；Ray 集群搭建、GPUDirect RDMA 配置等运维内容留到 C10。再读同一站点的两页：Expert Parallel Deployment（/en/stable/serving/expert_parallel_deployment/）中 Single Node Deployment 下的 Configuration、Layer Behavior with EP Enabled 和 Example Command，跳过依赖安装和各种 all-to-all 后端；Disaggregated Prefilling（/en/stable/features/disagg_prefill/）开头的 Why disaggregated prefilling 一节。以 2026 年 12 月的 stable 文档（v0.34）为准。",
            why: "学完概念后，对照 vLLM 的参数看它们在引擎里怎么用：`--tensor-parallel-size`、`--pipeline-parallel-size`、`--enable-expert-parallel` 和 `--kv-transfer-config`。C7 动手部署时会用到。",
            selfTest: [
              {
                q: "按 vLLM 文档，模型一张卡放不下时怎样设置 TP 和 PP？机内 GPU 之间没有 NVLink 时呢？",
                a: "单机多卡放得下就只用 TP，`tensor_parallel_size` 设为卡数。单机放不下就 TP 加 PP：TP 设为每台机器的卡数，PP 设为机器数，例如 2 台 8 卡机器用 TP 8、PP 2。卡数不能均分模型时可以改用 PP，因为它按层切，支持不均匀切分。如果机内 GPU 之间没有 NVLink（比如 L40S），文档建议用 PP 代替 TP，吞吐更高、通信更少。",
              },
              {
                q: "vLLM 开启 `--enable-expert-parallel` 后，MoE 层和 attention 层分别怎样并行？",
                a: "EP 的大小自动等于 TP × DP。专家层分布在所有 EP rank 上。attention 层在 TP = 1 时在各 DP rank 上各放一份完整副本，TP > 1 时在每个 DP 组内按 TP 切分。例如 TP 2、DP 4 共 8 张卡：专家层组成大小为 8 的 EP 组，attention 在 4 个 DP 组里各做 TP 2。不开 EP 时，MoE 层按大小为 TP × DP 的 TP 来切，和稠密模型一样。",
              },
              {
                q: "vLLM 文档怎样描述 PD 分离的好处？它说 PD 分离“不提高吞吐”，这和 DistServe 的结论矛盾吗？",
                a: "文档给了两个理由：可以分别调 TTFT 和 ITL，比如两边用不同的 TP、PP；可以控制尾部 ITL，避免 decode 过程中被插入 prefill。chunked prefill 配上合适的 chunk 大小也能做到，但实际中很难选对，所以 PD 分离更可靠。文档明确写着 PD 分离不提高吞吐。这和 DistServe 不矛盾：DistServe 提高的是满足 SLO 前提下的每卡 goodput，不是不限延迟时的原始吞吐（这是我的解读）。",
              },
            ],
          },
        ],
      },

      // ---------------------------------------------------------------- C10–C13
      {
        id: "c10",
        phase: "platform",
        title: "K8s 上的推理平台",
        ready: false,
        goal: "把推理引擎放进生产平台：这是最能发挥你分布式系统和云服务经验的部分。",
        outline: [
          "llm-d、NVIDIA Dynamo、Gateway API Inference Extension",
          "GPU 扩缩容、冷启动与权重加载",
          "多模型、多 LoRA 部署",
        ],
      },
      {
        id: "c11",
        phase: "platform",
        title: "生产运维",
        ready: false,
        goal: "从“能跑”到“能在生产上稳定跑”：容量、可靠性与可观测性。",
        outline: [
          "容量规划、多区域 / 多云、故障切换",
          "GPU 故障处理",
          "SLO 与监控指标：TTFT、TPOT、队列深度、KV 利用率",
        ],
      },
      {
        id: "c12",
        phase: "platform",
        title: "作品项目（上）",
        ready: false,
        goal: "开始做一个能在面试中深入讲的作品项目：LLM 推理网关。",
        outline: [
          "OpenAI 兼容 API、SSE 流式输出",
          "按 token 限流",
          "多副本路由",
        ],
      },
      {
        id: "c13",
        phase: "platform",
        title: "作品项目（下）",
        ready: false,
        goal: "把项目做出亮点，并用数据说话。",
        outline: [
          "感知前缀缓存的路由、fallback、监控指标",
          "用 eval 对比量化前后的输出质量",
          "开始找内推（面试流程通常要好几周）",
        ],
      },

      // ---------------------------------------------------------------- C14–C20
      {
        id: "c14",
        phase: "interview",
        title: "实战编码 ①",
        ready: false,
        goal: "适应“逐步加需求”的编码面试形式。",
        outline: ["KV + TTL", "限流器", "银行系统", "每题限时 90 分钟"],
      },
      {
        id: "c15",
        phase: "interview",
        title: "实战编码 ② + 算法",
        ready: false,
        goal: "补齐并发题，并对前面刷过的算法题做一次限时复盘（Google DeepMind / Meta 会考算法题）。",
        outline: ["并发爬虫", "事件聚合", "算法题限时复盘：重做前面卡住过的题，每题 25 分钟"],
      },
      {
        id: "c16",
        phase: "interview",
        title: "系统设计 ①：推理类",
        ready: false,
        goal: "用前面学到的知识回答 AI 公司特有的系统设计题。",
        outline: ["LLM 推理 API", "多租户按 token 限流与计费", "GPU 调度"],
      },
      {
        id: "c17",
        phase: "interview",
        title: "系统设计 ②：通用类",
        ready: false,
        goal: "巩固常规后端系统设计题，这是你的强项，重点在表达。",
        outline: ["webhook", "job queue / DLQ", "分布式缓存", "RAG 服务"],
      },
      {
        id: "c18",
        phase: "interview",
        title: "推理深挖演练",
        ready: false,
        goal: "准备面试官最常追问的推理细节，以及作品项目的讲法。",
        outline: [
          "30 个常见追问：batch 越大越好吗？长上下文怎么办？PD 分离何时不划算？……",
          "作品项目的讲述结构",
        ],
      },
      {
        id: "c19",
        phase: "interview",
        title: "行为面与简历",
        ready: false,
        goal: "讲好你的转型故事，并准备好使命 / 价值观相关问题。",
        outline: [
          "Anthropic Core Views on AI Safety / RSP、OpenAI Charter",
          "6–8 个经历故事",
          "简历改写为“分布式系统 → 推理平台”主线",
        ],
      },
      {
        id: "c20",
        phase: "interview",
        title: "模拟面试与投递",
        ready: false,
        goal: "实战检验，正式投递。",
        outline: ["mock 面试", "找内推", "投出第一批申请"],
      },

      // ---------------------------------------------------------------- A1
      {
        id: "a1",
        phase: "appendix",
        appendix: true,
        title: "张量版反向传播：手写 makemore 的 backward",
        ready: true,
        goal:
          "把 P1 里在标量上手写的反向传播搬到张量上：不调用 `loss.backward()`，自己推导并写出交叉熵、线性层、tanh、BatchNorm 和 embedding 的梯度，看清 PyTorch autograd 在张量层面到底算了什么。附录是选学内容，不计入总进度，学完 P2 后随时可以做。",
        materials: [
          {
            type: "视频",
            title: "Building makemore Part 3: Activations & Gradients, BatchNorm",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=P6sfmUTpUmc",
            minutes: 180,
            scope: "全看并跟着敲代码（视频约 1 小时 55 分钟）。这一集是 Part 4 的前置：Part 4 直接在这一集带 BatchNorm 的 MLP 上手写反向。",
            why: "不先看懂 BatchNorm 的前向，Part 4 就没法对它求导。这一集讲的激活值饱和、梯度消失，也解释了 P1 里用 sigmoid 训练为什么慢。",
            selfTest: [
              {
                q: "初始 loss 应该大约是多少？视频里一开始的 loss 偏大说明什么，怎么修？",
                a: "刚初始化时，模型应该对 27 个字符给出差不多均匀的概率，loss ≈ −ln(1/27) ≈ 3.30。初始 loss 明显偏大，说明 logits 太极端，模型在“很有把握地猜错”。把输出层的权重缩小（比如乘 0.01）、bias 设为 0 即可。",
              },
              {
                q: "tanh 饱和是什么？会带来什么问题？怎么从图上看出来？",
                a: "输入的绝对值很大时，tanh 的输出贴近 ±1，导数 1 − tanh² 接近 0，梯度几乎传不回去，对应的神经元学不动。把隐藏层激活值画成直方图，如果大量值堆在 ±1 附近，就是饱和了。解决办法是缩小第一层权重的初始化，例如 Kaiming 初始化：标准差 = gain / √fan_in，tanh 的 gain 取 5/3。",
              },
              {
                q: "BatchNorm 做了什么？训练和推理时有什么不同？",
                a: "对一个 batch 内每个神经元的预激活值做标准化（减均值、除以标准差），再用可学习的 gain 和 bias 缩放、平移。训练时用当前 batch 的均值和方差；推理时往往只有一个样本，所以改用训练过程中滑动平均得到的 running mean / running std。",
              },
            ],
          },
          {
            type: "视频",
            title: "Building makemore Part 4: Becoming a Backprop Ninja",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=q8SA3rM6ckI",
            minutes: 120,
            scope: "视频约 1 小时 55 分钟，配合下面的“练习”一起做：先自己写，卡住了再放视频看答案。",
            why: "P1 的 micrograd 是标量版的 autograd，这一集是张量版：同样的链式法则，只是每个节点变成了一整个矩阵。做完就能看懂 PyTorch 每个运算的 backward 在算什么。",
            selfTest: [
              {
                q: "softmax + 交叉熵的 loss 对 logits 的梯度，化简后是什么？",
                a: "dlogits = (softmax(logits) − one_hot(y)) / n。也就是先算出概率，把正确答案那一列减 1，再除以 batch 大小 n（因为 loss 是整个 batch 的平均）。",
              },
              {
                q: "前向时发生了广播，比如 `probs = counts * counts_sum_inv`，其中 counts_sum_inv 的形状是 (32, 1)。反向时它的梯度怎么算？",
                a: "广播相当于把同一个值复制给了一整行的 27 个位置，即被用了 27 次，所以梯度要沿被广播的维度加起来：`(counts * dprobs).sum(1, keepdim=True)`。这和 micrograd 里同一个节点被用多次、梯度要累加是同一回事。",
              },
              {
                q: "`logits = h @ W2 + b2` 的反向怎么写？不想背公式时怎么推？",
                a: "dh = dlogits @ W2.T，dW2 = h.T @ dlogits，db2 = dlogits.sum(0)。推导技巧：每个梯度的形状必须和对应的原张量一样，按这个要求，矩阵乘法只有一种转置和顺序能对得上；b2 被广播到了每一行，所以沿第 0 维求和。",
              },
              {
                q: "embedding 查表 `emb = C[Xb]` 的反向是什么？",
                a: "把 demb 里每个位置的梯度加回 C 中它查的那一行。同一个字符被查了多次，它那一行的梯度就要累加多次。",
              },
            ],
          },
        ],
        practice: {
          title: "不用 loss.backward()，手写整个反向传播",
          minutes: 240,
          intro: "Karpathy 说这一集不适合只看：先在练习 notebook 里自己做，卡住了再放视频看答案。",
          steps: [
            "打开视频配套的练习 notebook，在浏览器里就能运行，不用装环境：https://colab.research.google.com/drive/1WV2oi2fh9XXyldh02wupFQX0wh5ZC-z-?usp=sharing",
            "Exercise 1：按前向的倒序，逐个中间张量手写梯度。每写一个就用 `cmp` 和 PyTorch 算出的 `.grad` 对比，直到全部显示 `approximate: True`。",
            "Exercise 2：写出交叉熵对 logits 的导数并化简，一行算出 `dlogits`。",
            "Exercise 3：同样推导 BatchNorm 对输入的导数，一行算出 `dhprebn`。",
            "Exercise 4：去掉 `loss.backward()`，用自己写的梯度完整训练一遍，确认 loss 和用 autograd 训练时差不多。",
            "做完后对照参考答案：https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures/makemore/makemore_part4_backprop.ipynb",
            "回看自己的 micrograd：每个手写的张量梯度，分别对应 `operators.py` 里哪个运算的 `backward`？",
          ],
        },
      },

      // ---------------------------------------------------------------- A2
      {
        id: "a2",
        phase: "appendix",
        appendix: true,
        title: "数学补课：微积分、线性代数与概率",
        ready: true,
        goal:
          "只补深度学习真正用到的数学：导数与链式法则、矩阵乘法怎样反向传播、向量和矩阵乘法、softmax 与交叉熵、期望与方差。不必一次学完，学 P2 及以后遇到卡点时，回来看对应的那一份就行。标为选看的是补充背景，跳过不影响后面。",
        materials: [
          {
            type: "视频",
            title: "微积分的本质（第 01–05 集）",
            source: "3Blue1Brown 官方中文字幕",
            url: "https://www.bilibili.com/video/BV1qW411N7FU",
            minutes: 90,
            scope: "看 P1–P5（约 85 分钟）：导数是什么、用几何求导、链式法则和乘积法则、指数函数求导。P6 以后的隐函数、极限、积分、泰勒级数暂时用不到。",
            why: "用动画讲清导数和链式法则为什么成立，而不只是背公式。反向传播就是链式法则；第 05 集正好讲了 eˣ 和 aˣ 的导数为什么是那样。",
            selfTest: [
              {
                q: "链式法则说的是什么？在 micrograd 里对应哪一步？",
                a: "复合函数 f(g(x)) 的导数 = f′(g(x)) × g′(x)：外层对中间量的变化率，乘以中间量对 x 的变化率。micrograd 里每个运算的 backward 都是“传回来的 out_grad × 本运算的局部导数”，就是一次链式法则。",
              },
              {
                q: "乘积法则 (f·g)′ 是什么？和 `Mul.backward` 有什么关系？",
                a: "(f·g)′ = f′·g + f·g′。`Mul.backward` 返回 (out_grad × b, out_grad × a)：对 a 求导时 b 当常数，对 b 求导时 a 当常数，和乘积法则是一回事。",
              },
              {
                q: "为什么 eˣ 的导数是它自己？aˣ 的导数又是什么？",
                a: "eˣ 的增长速度恰好等于它当前的值。任意 aˣ = e^(x·ln a)，按链式法则导数是 ln a · aˣ；e 就是让这个系数 ln a 恰好等于 1 的那个底数。",
              },
            ],
          },
          {
            type: "视频",
            title: "Building makemore Part 4: Becoming a Backprop Ninja（线性层的反向传播）",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=q8SA3rM6ckI&t=2504s",
            minutes: 12,
            scope: "只看 41:44 到 53:36，约 12 分钟，链接会从 41:44 开始播放。讲 `logits = h @ W2 + b2` 怎么反向传播。附录 A1 会从头完整看这一集，这里只看这一段。",
            why: "Karpathy 不用矩阵求导公式：把 2 × 2 的矩阵乘法在纸上全部展开，用 micrograd 的办法逐个求导，再看出规律。他还说自己从来记不住这些公式，只要让形状对上就能写对。",
            selfTest: [
              {
                q: "视频里不查公式，是怎样推出 D = A @ B + C 的反向的？",
                a: "拿 2 × 2 的小例子把矩阵乘法全部展开，比如 d11 = a11·b11 + a12·b21 + c1，全是乘法和加法，用 micrograd 的办法逐个求导。a11 同时出现在 d11 和 d12 里，两条路的梯度要加起来。整理后发现 dL/dA = dL/dD @ B.T，dL/dB = A.T @ dL/dD，dL/dC 是 dL/dD 沿第 0 维求和。",
              },
              {
                q: "为什么每个梯度的形状一定和对应的参数一样？这怎样帮你写对矩阵乘法的反向？",
                a: "loss 是一个数，每个参数里的每个元素都有一个偏导，排起来就和参数本身同形状，所以能直接写 `p -= lr * p.grad`。写反向时先定下目标形状，比如 h 是 32 × 64，dh 也必须是 32 × 64；dlogits 是 32 × 27、W2 是 64 × 27，能乘出 32 × 64 的只有 dlogits @ W2.T。",
              },
            ],
          },
          {
            type: "视频",
            title: "线性代数的本质（第 01–04 集 + 第 07 集）",
            source: "3Blue1Brown 官方中文字幕",
            url: "https://www.bilibili.com/video/BV1ys411472E",
            minutes: 60,
            scope: "看 P2–P5（01 向量、02 线性组合、03 矩阵与线性变换、04 矩阵乘法与线性变换复合）和 P10（07 点积与对偶性），约 55 分钟。03 在 P1 看过的话可以跳过。",
            why: "从几何上理解矩阵乘法和点积：神经网络的每一层就是一次矩阵乘法，attention 的核心就是点积。",
            selfTest: [
              {
                q: "矩阵乘以向量，在几何上是什么意思？",
                a: "对向量做一次线性变换。矩阵的每一列，就是基向量 i、j 变换后落到的位置；向量变换后的位置，就是这几列按向量的坐标加权相加。",
              },
              {
                q: "为什么矩阵乘法对应“两次变换的复合”？为什么 AB 一般不等于 BA？",
                a: "(AB)x = A(Bx)：先做变换 B，再做变换 A。先旋转再剪切和先剪切再旋转，结果不一样，所以顺序不能随便换。",
              },
              {
                q: "点积的几何意义是什么？为什么能衡量相似度？",
                a: "a·b = |a| |b| cos θ。方向相同时为正且最大，垂直时为 0，方向相反时为负。所以点积越大，两个向量越“同向”。",
              },
            ],
          },
          {
            type: "视频",
            title: "Neural Networks Part 5: ArgMax and SoftMax",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=KpKog-L9veg",
            minutes: 14,
            scope: "全看，约 14 分钟。用的是 StatQuest 前一集的鸢尾花分类网络（输入花瓣和花萼的宽度，输出 3 个品种的原始值），开头会交代，不用先看前一集。",
            why: "makemore 和后面的 GPT 最后一层都做 softmax。这一集讲清训练时为什么用 softmax、而不用直接挑最大值的 argmax，还用具体数字把 softmax 的导数算了一遍。",
            selfTest: [
              {
                q: "网络输出 1.43、−0.40、0.23 三个原始值，argmax 和 softmax 分别给出什么？",
                a: "argmax 把最大的 1.43 设成 1，其余设成 0。softmax 对每个值取 e 的幂，再除以三者之和，视频里得到 0.69、0.10、0.21：都在 0 到 1 之间，加起来是 1，大小顺序不变。",
              },
              {
                q: "为什么训练时不能用 argmax？",
                a: "argmax 的输出只有 0 和 1 两种常数，原始值稍微变一点，输出不变，所以导数是 0（在跳变的那一点上没有定义）。链式法则里乘上一个 0，所有参数的梯度都是 0，梯度下降一步也走不动。所以常见做法是训练时用 softmax，预测时用 argmax 挑类别。",
              },
              {
                q: "softmax 输出的 setosa 概率，对 setosa 的原始值求导是多少？对另外两个原始值呢？",
                a: "对自己：p_setosa × (1 − p_setosa) = 0.69 × 0.31 ≈ 0.21。对 versicolor 的原始值：−p_setosa × p_versicolor = −0.69 × 0.10 ≈ −0.07。对 virginica 的：−0.69 × 0.21 ≈ −0.15。导数不为 0，就能做反向传播。",
              },
              {
                q: "为什么视频说别太相信 softmax 给出的“概率”？",
                a: "这些值取决于权重和偏置，而权重和偏置又取决于随机选的初始值。换一组初始值，可能训练出分类效果一样好、但原始值不同的网络，softmax 出来的概率也就不同。",
              },
            ],
          },
          {
            type: "视频",
            title: "Neural Networks Part 6: Cross Entropy",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=6ArSys5qHAU",
            minutes: 10,
            scope: "全看，约 10 分钟。",
            why: "makemore 里的负对数似然就是交叉熵。这一集讲清它在神经网络里为什么只剩 −ln(正确答案的概率) 一项，以及为什么不用残差平方。",
            selfTest: [
              {
                q: "第一个样本是 setosa，模型给 setosa 的概率是 0.57，交叉熵是多少？完整公式里另外两项去哪了？",
                a: "−ln 0.57 ≈ 0.56。完整公式对 3 个类别求和，每一项是“观测概率 × ln 预测概率”再取负。观测到的是 setosa，它的观测概率是 1，另两个是 0，那两项乘 0 就没了。三个样本的交叉熵 0.56、0.54、0.65 加起来是 1.75，就是总误差。",
              },
              {
                q: "既然有观测概率和预测概率，为什么不直接用残差平方当 loss？",
                a: "预测概率只在 0 到 1 之间。正确答案的概率越接近 0，交叉熵涨得越快，切线也越陡；残差平方在这个范围里变化小得多。反向传播的步长部分取决于导数，所以预测很差时，交叉熵能让网络迈一大步去改正。",
              },
            ],
          },
          {
            type: "视频",
            title: "Neural Networks Part 7: Cross Entropy Derivatives and Backpropagation",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=xBEh66V9gZo",
            minutes: 22,
            scope: "全看，约 22 分钟。视频只对一个偏置 b3 求导。b3 直接加在 setosa 的原始输出上，所以算出来的也就是交叉熵对 setosa 那个原始输出（logit）的导数。",
            why: "把 softmax 和交叉熵连起来求导，得到一个很简洁的结果：预测概率减观测概率。A1 手写 makemore 的反向传播时，第一步 `dlogits` 用的就是它。",
            selfTest: [
              {
                q: "交叉熵对 b3 的导数是什么？分两种情况说。",
                a: "样本是 setosa 时，导数是 p_setosa − 1；样本是另外两种时，导数是 p_setosa。合起来就是“预测概率 − 观测概率”，也就是 softmax 的输出减去 one-hot 标签。",
              },
              {
                q: "用视频里的数走一步梯度下降：b3 从 −2 开始，三个样本（setosa、virginica、versicolor）给 setosa 的预测概率分别是 0.15、0.04、0.04，学习率是 1。",
                a: "导数 = (0.15 − 1) + 0.04 + 0.04 = −0.77。步长 = −0.77 × 1 = −0.77，新的 b3 = −2 − (−0.77) = −1.23。一直重复，到 b3 = −0.03 时预测不再明显变好，就停下。",
              },
            ],
          },
          {
            type: "视频",
            title: "Entropy (for data science) Clearly Explained!!!",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=YtebGVx-Fxw",
            minutes: 17,
            optional: true,
            scope: "全看，约 17 分钟。视频用 log₂，神经网络里一般用自然对数 ln，两者只差一个常数倍。",
            why: "交叉熵里的“熵”就是从这里来的：先定义一件事有多意外（surprise），熵就是平均有多意外。想知道交叉熵为什么叫这个名字时看。",
            selfTest: [
              {
                q: "surprise 是怎么定义的？为什么不直接用 1/p？",
                a: "surprise = log(1/p)。直接用 1/p 的话，一定会发生的事（p = 1）意外程度是 1，而不是 0；取对数后 log 1 = 0，概率越小越意外。",
              },
              {
                q: "一枚正面概率为 0.9 的硬币，熵是多少？熵是什么意思？",
                a: "正面的 surprise 是 log₂(1/0.9) ≈ 0.15，反面是 log₂(1/0.1) ≈ 3.32，按概率加权平均：0.9 × 0.15 + 0.1 × 3.32 ≈ 0.47。熵就是 surprise 的期望，也就是每抛一次平均有多意外。",
              },
              {
                q: "A 地 6 只橙鸡 1 只蓝鸡，B 地 1 只橙鸡 10 只蓝鸡，C 地两种一样多。哪块地的熵最大？这和交叉熵有什么关系？",
                a: "A 约 0.59，B 约 0.44，C 是 1。两种一样多时熵最大，越偏向一种熵越小。交叉熵 −ln p 就是用模型预测的概率去算“真实答案出现时有多意外”：模型给正确答案的概率越高，意外越小，loss 越低。",
              },
            ],
          },
          {
            type: "视频",
            title: "But what is the Central Limit Theorem?（均值、方差与 √n）",
            source: "3Blue1Brown",
            url: "https://www.youtube.com/watch?v=zeJD6dqJ5lo&t=673s",
            minutes: 4,
            scope: "只看 11:13 到 15:04，约 4 分钟，链接会从 11:13 开始播放。前面讲的是：反复掷一个各面概率不同的骰子，把 n 次的点数加起来，看这个和的分布。这一段讲均值、方差、标准差，以及和的方差怎么变。",
            why: "用图把期望、方差、标准差讲清楚，最后落到“标准差只按 √n 增长”。attention 打分时要除以 √d，就是这个原因。",
            selfTest: [
              {
                q: "均值（期望）、方差、标准差分别怎么算？有了方差为什么还要标准差？",
                a: "期望是每个可能的值乘以它的概率，再加起来。方差是“每个值减去均值、再平方”的期望，衡量分布有多散。方差的单位是平方，没法直接当成图上的距离，开根号得到的标准差才能看成距离。",
              },
              {
                q: "把 n 个独立、同分布的随机数加起来，和的均值、方差、标准差各是多少？",
                a: "均值是 n·μ，方差是 n·σ²，标准差是 √n·σ。能直接相加的是方差，不是标准差，所以分布虽然越来越散，但只按 √n 的速度变宽。",
              },
              {
                q: "q 和 k 是长度为 d 的向量，每个分量独立、均值为 0、方差为 1。点积 q·k 的标准差大约是多少？",
                a: "点积是 d 个乘积相加，每个乘积的方差是 1，所以和的方差是 d，标准差是 √d。d 越大，打分的数就越大，softmax 会把几乎全部权重给最大的那个。attention 里除以 √d，就是把标准差拉回 1 左右。",
              },
            ],
          },
          {
            type: "视频",
            title: "Expected Values, Main Ideas!!!",
            source: "StatQuest with Josh Starmer",
            url: "https://www.youtube.com/watch?v=KLs_7b7SKi4",
            minutes: 14,
            optional: true,
            scope: "全看，约 14 分钟。上面 3Blue1Brown 一句话带过的“期望”，这里用打赌的例子慢慢讲。",
            why: "想把期望理解得更具体时看。",
            selfTest: [
              {
                q: "17% 的人听说过电影 Troll 2。打赌：下一个人听说过，你输 1 美元；没听说过，你赢 1 美元。平均每次能赚多少？",
                a: "期望 = (−1) × 0.17 + 1 × 0.83 = 0.66，平均每次赚 66 美分。每一次的结果只可能是输 1 美元或赢 1 美元，期望说的是赌很多次之后的平均。",
              },
              {
                q: "换个赌法：听说过，你赢 10 美元；没听说过，你输 1 美元。期望是多少？",
                a: "10 × 0.17 + (−1) × 0.83 = 0.87，平均每次赚 87 美分。",
              },
            ],
          },
        ],
        practice: {
          title: "用手算检验这几个概念",
          minutes: 60,
          intro: "先手算，再用代码验证。第 3、4 题需要 PyTorch，本机环境没装好时可以在 Colab 里跑。",
          steps: [
            "推导 micrograd `main.py` 第一个测试的期望输出：y = sigmoid(w·x + b)，w = 3、x = 2、b = 1。用链式法则算出 w.grad 和 b.grad。提示：sigmoid 的导数是 σ(z)(1 − σ(z))。",
            "对 A = [[1, 2, 3], [4, 5, 6]]，手算 `A @ A.T`、`A.sum(dim=0)`、`A.sum(dim=1)` 的结果和形状。",
            "logits = [2.0, 1.0, 0.1]，正确类别是 0：手算 softmax 概率、交叉熵 loss，以及 loss 对 logits 的梯度；再用 `F.cross_entropy` 加 `backward()` 验证。",
            "用 `torch.randn` 生成几千对长度为 d 的随机向量，分别取 d = 16、64、256，看它们点积的标准差是否约等于 √d。",
          ],
          answer: [
            "z = 7，σ(7) ≈ 0.999089，σ′ = σ(1 − σ) ≈ 0.000910221。b.grad = σ′ ≈ 0.000910221；w.grad = σ′ × x ≈ 0.00182044。和 `main.py` 里的期望值一致。",
            "`A @ A.T` = [[14, 32], [32, 77]]，形状 (2, 2)；`A.sum(dim=0)` = [5, 7, 9]，形状 (3,)；`A.sum(dim=1)` = [6, 15]，形状 (2,)。",
            "softmax ≈ [0.659, 0.242, 0.099]；loss = −ln 0.659 ≈ 0.417；梯度 = softmax − one_hot ≈ [−0.341, 0.242, 0.099]。",
            "标准差分别约为 4、8、16，也就是 √16、√64、√256。",
          ],
        },
      },

      // ---------------------------------------------------------------- A3
      {
        id: "a3",
        phase: "appendix",
        appendix: true,
        title: "张量形状与 N 维广播",
        ready: true,
        goal:
          "把二维的广播直觉推广到任意维。N 维张量不需要在脑子里画出来，把形状当成一串数字，右对齐后一维一维比较即可。高维张量可以理解成“一批批矩阵”，前面的维度只是编号。学完后能看懂 GPT 代码里 (B, T, C)、(B, nh, T, T) 这类形状的运算，建议在 C2 跟写 GPT 之前学。",
        materials: [
          {
            type: "视频",
            title: "回看：makemore 第 1 集里讲广播的一段",
            source: "Andrej Karpathy",
            url: "https://www.youtube.com/watch?v=PaCmpygFfXo&t=2177s",
            minutes: 15,
            scope: "从 36:17 看到 50:14，约 14 分钟。这段讲按行归一化时为什么要加 `keepdim=True`，以及广播怎样一维一维地对齐。P2 看过的话可以快速回顾。",
            why: "二维的例子讲得最透。N 维的规则和二维完全相同，只是维数更多，所以先把这一段吃透。",
            selfTest: [
              {
                q: "27×27 的计数矩阵 N 除以 `N.sum(1)` 时，为什么不报错却算错了？",
                a: "`N.sum(1)` 的形状是 (27,)，广播时从最后一维对齐，被当成 (1, 27) 的行向量，于是第 j 列都除以了第 j 行的和。加上 `keepdim=True` 得到 (27, 1)，才是每一行除以自己的行和。只有行数恰好等于列数时才会悄悄算错，否则会直接报错。",
              },
              {
                q: "两个形状能够广播，每一维要满足什么条件？结果的形状怎么定？",
                a: "从最后一维开始往前逐维比较，每一维满足其中一条即可。两个数相等，或者其中一个是 1，或者其中一个张量已经没有这一维。结果的每一维取两者中较大的那个。",
              },
            ],
          },
          {
            type: "视频",
            title: "Lesson 11 2022: Deep Learning Foundations to Stable Diffusion · 广播",
            source: "Jeremy Howard · fast.ai",
            url: "https://www.youtube.com/watch?v=Tf-8F5q8Xww&t=5154s",
            minutes: 25,
            scope: "只看 1:25:54 到结尾，约 22 分钟，讲标量和向量的广播、`expand_as` 与 stride、用 `None` / `unsqueeze` 插入维度、用广播做外积、广播规则，以及用广播给矩阵乘法提速。链接会从 1:25:54 开始播放。前面讲论文和 Numba 的部分不用看。",
            why: "fast.ai 创始人 Jeremy Howard 讲广播最细的一段。他会展示广播在内存里其实没有复制数据，并把规则用到三维图片的例子上。",
            selfTest: [
              {
                q: "形状为 (3,) 的向量 c 加形状为 (3, 3) 的矩阵 m，c 加到了哪里？`c.expand_as(m)` 真的把数据复制了 3 份吗？",
                a: "c 被当作 (1, 3) 的行向量，加到 m 的每一行上。expand_as 没有复制数据，结果在被扩展的那一维上 stride 是 0，三行都指向同一块内存，只是表现得像一个 3×3 矩阵。所以广播又快又省内存。",
              },
              {
                q: "`c[None, :]` 和 `c[:, None]` 的形状各是什么？两者相乘得到什么？",
                a: "(1, 3) 和 (3, 1)。相乘时两者各自沿长度为 1 的那一维复制，得到 3×3 的外积矩阵。`None` 和 `unsqueeze` 的作用相同，都是在指定位置插入一个长度为 1 的维度。",
              },
              {
                q: "形状为 (256, 256, 3) 的图片乘以长度为 3 的数组，为什么可以？",
                a: "从最后一维开始往左逐维比较。最后一维都是 3，相等。再往左，数组已经没有这些维度，缺失的维度当作 1。于是 3 个系数分别乘到每个像素的 3 个颜色通道上，常用来按通道做归一化。",
              },
            ],
          },
          {
            type: "文档",
            title: "广播语义（PyTorch 中文文档）",
            source: "PyTorch 官方文档中文版",
            url: "https://docs.pytorch.ac.cn/docs/stable/notes/broadcasting.html",
            minutes: 15,
            optional: true,
            scope: "官方给出的完整规则。读“通用语义”和“就地语义”两节，“向后兼容性”可以跳过。每个例子都先把两个形状右对齐写在纸上，自己推出结果，再往下看答案。",
            why: "例子都是 3 维、4 维的，正好用来练 N 维，还讲了就地操作在广播上的限制。",
            selfTest: [
              {
                q: "(5, 3, 4, 1) 和 (3, 1, 1) 相加，结果是什么形状？(5, 2, 4, 1) 和 (3, 1, 1) 呢？",
                a: "第一个的结果是 (5, 3, 4, 1)。从右往左看，最后一维都是 1，倒数第二维 4 和 1 取 4，倒数第三维都是 3，最前面一维 (3, 1, 1) 没有，按 1 处理。第二个在倒数第三维是 2 和 3，既不相等也没有 1，所以报错。",
              },
              {
                q: "就地操作（比如 `x.add_(y)`）在广播上有什么限制？",
                a: "结果只能写回 x 本身，所以 x 的形状不能因为广播而变大。例如形状为 (1, 3, 1) 的 x 执行 `add_` 一个 (3, 1, 7) 的 y，广播后的形状是 (3, 3, 7)，比 x 大，会报错。",
              },
            ],
          },
          {
            type: "文档",
            title: "Broadcasting（NumPy 官方文档）",
            source: "NumPy 官方文档（英文）",
            url: "https://numpy.org/doc/stable/user/basics.broadcasting.html",
            minutes: 20,
            optional: true,
            scope: "看 General broadcasting rules 和 Broadcastable arrays 两节。重点是 256×256×3 的图片乘以 3 个颜色系数、8×1×6×1 和 7×1×5 相加这两个例子，以及后面列向量加行向量得到二维表的示意图。",
            why: "PyTorch 的广播规则就是照搬 NumPy 的。这篇的示意图把“长度为 1 的维度被复制”画得很直观。",
            selfTest: [
              {
                q: "形状为 (256, 256, 3) 的图片乘以形状为 (3,) 的系数，每个系数作用在哪些元素上？",
                a: "(3,) 右对齐后对应最后一维，也就是颜色通道。第 c 个系数会乘到每个像素的第 c 个通道上，相当于这 3 个系数被复制了 256×256 份。",
              },
              {
                q: "(8, 1, 6, 1) 和 (7, 1, 5) 相加，结果是什么形状？",
                a: "(8, 7, 6, 5)。(7, 1, 5) 前面补 1 变成 (1, 7, 1, 5)，然后每一维取较大的那个。",
              },
            ],
          },
          {
            type: "文章",
            title: "A Visual Intro to NumPy and Data Representation",
            source: "Jay Alammar（英文）",
            url: "https://jalammar.github.io/visual-numpy/",
            minutes: 25,
            optional: true,
            scope: "重点看 In more dimensions、Transposing and Reshaping、Yet More Dimensions 三节，以及最后 Practical Usage 里把图片、文本表示成张量的例子。",
            why: "用图把三维张量画成“一摞矩阵”，帮你建立高维张量的画面感。",
            selfTest: [
              {
                q: "怎样在脑子里想象一个形状为 (4, 2, 3) 的张量？更高维的呢？",
                a: "看成 4 个 2×3 的矩阵叠在一起，第 0 维是“第几个矩阵”，后两维是矩阵本身。更高维也一样，前面的维度都只是编号，就像外层嵌套的 for 循环，真正需要画出来的只有最后两维。",
              },
            ],
          },
        ],
        practice: {
          title: "形状推演：从二维到 GPT 里的四维",
          minutes: 60,
          intro:
            "每题先在纸上把形状右对齐，写出预测的结果形状，或者判断会报错，再用 PyTorch 验证。下面的形状都来自 C1、C2 里 GPT 的代码，B 是 batch 大小，T 是序列长度，C 是向量维度。",
          steps: [
            "（1）外积。x 的形状是 (3,)，`x[:, None] * x[None, :]` 得到什么形状、什么值？这里的 `None` 起什么作用？",
            "（2）token embedding 加位置编码。`tok_emb` 是 (4, 8, 32)，`pos_emb` 是 (8, 32)，相加得到什么形状？同一个位置上的 4 个样本，加的是不是同一个位置向量？",
            "（3）按最后一维做归一化，也就是 LayerNorm 的第一步。x 是 (4, 8, 32)，`x - x.mean(-1, keepdim=True)` 是什么形状？去掉 `keepdim=True` 会怎样？",
            "（4）带批次维的矩阵乘法。(4, 8, 32) @ (32, 27) 得到什么形状？",
            "（5）attention 分数和因果掩码。q、k 都是 (4, 2, 8, 16)，`q @ k.transpose(-2, -1)` 是什么形状？再用一个 (8, 8) 的下三角掩码去做 `masked_fill`，掩码是怎样广播的？",
            "（6）一个会报错的例子。(4, 8, 32) 加上 (4, 32) 为什么报错？怎样只插入一个维度，让它变成“每个样本的所有位置都加上自己那一行向量”？",
            "（7）选做：Sasha Rush 的 Tensor Puzzles，21 道题只许用广播、索引和算术来实现 NumPy 的常用函数，是练广播最好的题集。按 README 里的 Open In Colab 按钮在浏览器里做即可：https://github.com/srush/Tensor-Puzzles",
          ],
          answer: [
            "（1）以 x = [1, 2, 3] 为例，结果是 (3, 3)，值为 [[1, 2, 3], [2, 4, 6], [3, 6, 9]]。`x[:, None]` 在第 1 维插入一个长度为 1 的维度，变成 (3, 1) 的列向量，`x[None, :]` 变成 (1, 3) 的行向量。两者各自沿长度为 1 的维度复制，得到 (3, 3)。`None` 和 `unsqueeze` 的作用相同，就是在指定位置插入长度为 1 的维度，是手动控制广播方向的主要工具。",
            "（2）(4, 8, 32)。(8, 32) 前面补 1 变成 (1, 8, 32)，再沿第 0 维复制 4 份，所以 4 个样本在同一个位置上加的是同一个位置向量。",
            "（3）(4, 8, 32)。`x.mean(-1, keepdim=True)` 的形状是 (4, 8, 1)，最后一维复制 32 份，每个位置减去自己的均值。去掉 `keepdim=True` 后均值是 (4, 8)，右对齐时 8 要和 32 比较，会报错。这和 makemore 里按行归一化是同一个道理。",
            "（4）(4, 8, 27)。矩阵乘法只把最后两维当矩阵，(8, 32) @ (32, 27) 得到 (8, 27)。前面的维度当作批次，按广播规则对齐。(32, 27) 前面补 1，所以 4 个样本共用同一个权重矩阵。",
            "（5）`k.transpose(-2, -1)` 是 (4, 2, 16, 8)，乘积是 (4, 2, 8, 8)，也就是每个样本、每个注意力头各有一张 8×8 的分数表。(8, 8) 的掩码前面补成 (1, 1, 8, 8)，复制到所有样本和所有头上。",
            "（6）右对齐后倒数第二维是 8 和 4，不相等也没有 1，所以报错。写成 `b[:, None, :]`，形状变成 (4, 1, 32)，第 1 维复制 8 份，每个样本的 8 个位置都加上自己那一行向量。",
          ],
        },
      },

      // ---------------------------------------------------------------- A4
      {
        id: "a4",
        phase: "appendix",
        appendix: true,
        title: "手推 RNN 的反向传播",
        ready: true,
        goal:
          "只看 vanilla RNN 的前向，自己写出一个时间步的反向传播，并解释每一行为什么这样写。这是一个用来反复温习的练习：隔一段时间回来做一遍，直到能合上材料一次写对。建议在 P3 写完自己的 RNN 之后开始。",
        materials: [
          {
            type: "视频",
            title: "CS231n Lecture 10 · min-char-rnn 逐行讲解",
            source: "Andrej Karpathy · Stanford CS231n（2016）",
            url: "https://www.youtube.com/watch?v=yCC09vCHzF8&t=820s",
            minutes: 10,
            scope: "只看 13:40 到 21:10，约 8 分钟。链接会从 13:40 开始播放。重点是 19:00 以后讲 lossFun 的反向部分：从第 25 步倒着走回第 1 步，权重的梯度用 `+=` 累加。P3 看过的话，温习时可以直接从 18:00 看起。",
            why: "Karpathy 一边讲一边对照 min-char-rnn 的代码，把整个反向传播过程过了一遍，是这个练习最直接的参照。",
            selfTest: [
              {
                q: "反向传播为什么要从最后一个时间步倒着往前走？",
                a: "第 t 步的 h 还被第 t+1 步用到了，它的梯度里有一部分要从第 t+1 步传回来。只有先算完后面的时间步，才能拿到这一份，所以只能倒着走。",
              },
              {
                q: "为什么 `dWhh`、`dWxh`、`dWhy` 都用 `+=`？",
                a: "每个时间步用的都是同一组权重。同一个参数被用了多少次，就会收到多少份梯度，加起来才是它的总梯度。",
              },
              {
                q: "每次只取 25 个字符训练，`hprev` 带过去的是什么？梯度会跨过这 25 步传到更早的地方吗？",
                a: "带过去的是上一段最后的隐藏状态，所以记忆能延续到下一段。梯度不会跨段传，反向传播到这一段的第一步就停了，这就是截断的反向传播。",
              },
            ],
          },
          {
            type: "代码",
            title: "karpathy/min-char-rnn.py · lossFun",
            source: "GitHub Gist",
            url: "https://gist.github.com/karpathy/d4dee566867f8291f086",
            minutes: 15,
            optional: true,
            scope: "只看 `lossFun` 里 backward pass 那十几行，对照下面练习的答案逐行比对。注意它用的是列向量在右的写法（`np.dot(Wxh, x)`），矩阵乘法那条规则要整体转置。",
            why: "视频里讲的那份原始代码，写完练习后用来核对。",
            selfTest: [
              {
                q: "代码里的 `dy = np.copy(ps[t]); dy[targets[t]] -= 1` 算的是什么？",
                a: "loss 对 logits 的梯度，等于 softmax 概率减去正确答案的 one-hot。减去 one-hot 就是只在正确答案那个位置上减 1。",
              },
              {
                q: "反向开始前，`dhnext` 初始化成什么？反向结束后，`np.clip` 做了什么？",
                a: "`dhnext` 初始化成全零，因为最后一步的 h 后面没有人再用它。反向结束后，`np.clip` 把每个梯度限制在 −5 到 5 之间，防止梯度爆炸。",
              },
            ],
          },
        ],
        practice: {
          title: "手推一个时间步的反向传播",
          minutes: 60,
          intro:
            "合上上面的材料，只看下面的前向，自己写出反向。用行向量在左的写法，也就是 `x @ W`，和 my-makemore 里的 RNN 代码一致。前向为：`a = x @ Wxh + h_prev @ Whh + bh`，`h = tanh(a)`，`y = h @ Why + by`，`p = softmax(y)`，`loss = -log(p[target])`。",
          steps: [
            "（1）默写 5 条局部规则：矩阵乘法 `out = x @ W`、加法、tanh、softmax 加交叉熵，以及一个变量被用了多次时怎么办。",
            "（2）写出一个时间步的反向，算出 `dWxh`、`dWhh`、`dWhy`、`dbh`、`dby`，以及要交给前一个时间步的 `dhnext`。不确定哪里要转置时，按形状凑：梯度的形状一定和变量本身一样。",
            "（3）回答：`dh` 为什么是两项相加？反向开始前，`dhnext` 和 5 个参数梯度分别初始化成什么？",
            "（4）数值手算，可以用计算器。词表 2 个字符，隐藏层 1 维，走 2 步。`Wxh = [[0.5], [-0.5]]`，`Whh = [[1.0]]`，`Why = [[1.0, -1.0]]`，两个偏置都是 0。输入依次是字符 0、字符 1，目标依次是字符 1、字符 0。先算出两步的 h、p 和总 loss，再倒着算出 5 个参数的梯度。",
            "（5）用 PyTorch 验证：同样的前向用 autograd 跑一遍，调用 `loss.backward()`，再和第（4）题手算的结果比较。如果把第（2）题写成代码，注意 `x`、`h` 是一维张量，`.T` 不起作用，要用 `torch.outer(x, da)` 算权重梯度，再用 `torch.allclose` 和 autograd 的结果比对。",
            "（6）回答：梯度每往前传一个时间步，要乘上哪两样东西？为什么序列一长，vanilla RNN 就容易梯度消失或爆炸？",
          ],
          answer: [
            "（1）矩阵乘法 `out = x @ W`：`dW += x.T @ dout`，`dx += dout @ W.T`。加法：梯度原样分给两边。tanh：`da = (1 - out * out) * dout`。softmax 加交叉熵：`dy = p - onehot(target)`，p 是 softmax 之后的概率，dy 是对 softmax 之前的 logits 的梯度。一个变量被用了多次：每处传回来的梯度相加，所以用 `+=`。",
            "（2）从最后一行往上，每一行套一条规则：`dy = p - onehot(target)`；`dWhy += h.T @ dy`；`dby += dy`；`dh = dy @ Why.T + dhnext`；`da = (1 - h * h) * dh`；`dWxh += x.T @ da`；`dWhh += h_prev.T @ da`；`dbh += da`；`dhnext = da @ Whh.T`。对每个时间步，从最后一步往前各执行一遍。",
            "（3）h 被用了两次：一次算这一步的输出 y，一次算下一步的 h。所以它的梯度也有两份：`dy @ Why.T` 来自这一步的输出，`dhnext` 来自下一步。反向开始前，5 个参数梯度清零，因为它们是累加的。`dhnext` 也设为 0，因为最后一步的 h 后面没有人再用。",
            "（4）前向：第 1 步 a = 0.5，h = tanh(0.5) ≈ 0.4621，y ≈ [0.4621, −0.4621]，p ≈ [0.7159, 0.2841]。第 2 步 a = −0.5 + 0.4621 ≈ −0.0379，h ≈ −0.0379，p ≈ [0.4811, 0.5189]。loss = −ln 0.2841 − ln 0.4811 ≈ 1.9902。反向先算第 2 步：dy ≈ [−0.5189, 0.5189]，`dy @ Why.T` ≈ −1.0378，这是最后一步，dhnext 为 0，所以 dh ≈ −1.0378，da = (1 − 0.0379²) × dh ≈ −1.0364，传给第 1 步的 dhnext ≈ −1.0364。再算第 1 步：dy ≈ [0.7159, −0.7159]，`dy @ Why.T` = 0.7159 + 0.7159 ≈ 1.4318，加上第 2 步传回来的 dhnext，dh ≈ 1.4318 − 1.0364 = 0.3954，da = (1 − 0.4621²) × 0.3954 ≈ 0.3110。合计：`dWxh` ≈ [[0.3110], [−1.0364]]，`dWhh` ≈ [[−0.4789]]，`dbh` ≈ [−0.7254]，`dWhy` ≈ [[0.3505, −0.3505]]，`dby` ≈ [0.1970, −0.1970]。",
            "（5）autograd 算出的梯度应该和第（4）题完全一致，在小数点后 4 位以内相同。如果某个参数对不上，通常是漏了 `+=`、漏了 `dhnext` 那一项，或者用一维张量的 `.T` 算出了点积而不是外积。",
            "（6）每往前传一步，`dhnext = da @ Whh.T`，而 `da` 又是 dh 乘上 tanh 的导数 1 − h²。所以每一步都要乘一次 Whh 的转置，再乘一次 tanh 的导数。传 T 步就是连乘 T 次：乘的数整体大于 1 就会越来越大，梯度爆炸；小于 1 就会越来越小，梯度消失。梯度爆炸用梯度裁剪解决，梯度消失要靠 LSTM、GRU 这类用加法更新状态的结构。",
          ],
        },
      },
      // ---------------------------------------------------------------- A5
      {
        id: "a5",
        phase: "appendix",
        appendix: true,
        title: "术语表：自查与查漏",
        ready: true,
        goal:
          "把整个计划会遇到的术语集中列在一起，随时自查：看到一个词说不出它是什么，就点它旁边的周期编号回去补。和其他附录一样不计入总进度，学到后面可以反复回来对照。",
        glossary: [
          {
            title: "基础算术",
            terms: [
              { term: "除法（division）", def: "求一个数里包含几个另一个数，或者把它平均分成几份。12 ÷ 3 = 4 读作 twelve divided by three equals four。" },
              { term: "被除数（dividend）", def: "除法里被分的那个数：12 ÷ 3 = 4 里的 12。dividend 在金融里还有“股息”的意思。" },
              { term: "除数（divisor）", def: "除法里拿来分的那个数：12 ÷ 3 = 4 里的 3。除数不能是 0，除以 0 叫 division by zero。" },
              { term: "商（quotient）", def: "除法的结果：12 ÷ 3 = 4 里的 4。整数除法只取整数部分，Python 里 `//` 算的就是商。" },
              { term: "余数（remainder）", def: "整数除法除不尽剩下的部分：13 ÷ 3 = 4 余 1 里的 1。Python 里 `%` 算的就是余数，这个运算叫取模（modulo）。" },
              { term: "分子（numerator）", where: "p3", def: "分数线上面的数：3/4 里的 3。softmax 的分子是当前这个 logit 的 exp。" },
              { term: "分母（denominator）", where: "p3", def: "分数线下面的数：3/4 里的 4，不能是 0。softmax 的分母是所有 exp(logit) 的和，作用是让结果加起来等于 1。" },
              { term: "加法、减法与乘法（addition / subtraction / multiplication）", def: "除法以外的三种基本运算。3 + 2 读作 three plus two，3 − 2 读作 three minus two，3 × 2 读作 three times two，也说 three multiplied by two。" },
              { term: "被加数与加数（augend / addend）", def: "3 + 2 = 5 里，3 是被加数，2 是加数。日常英语很少区分，两个都常叫 addend 或 term。" },
              { term: "被减数与减数（minuend / subtrahend）", def: "5 − 2 = 3 里，5 是被减数，2 是减数。" },
              { term: "被乘数与乘数（multiplicand / multiplier）", def: "3 × 4 = 12 里，3 是被乘数，4 是乘数；两个都可以叫因数（factor）。" },
              { term: "和、差与积（sum / difference / product）", def: "加法的结果叫和，减法的结果叫差，乘法的结果叫积。点积叫 dot product，就是这个 product。" },
              { term: "分数（fraction）", def: "形如 3/4 的数，读作 three quarters 或 three over four；1/2 是 one half，1/3 是 one third。" },
              { term: "小数与小数点（decimal / decimal point）", def: "0.75 是小数，中间的点叫小数点，读作 zero point seven five。小数点后第几位叫 decimal place。" },
              { term: "百分比与百分点（percentage / percentage point）", def: "25% 读作 twenty-five percent。准确率从 80% 升到 85%，是提高了 5 个百分点（percentage points），不是提高了 5%。" },
              { term: "倒数（reciprocal）", def: "1 除以这个数：4 的倒数是 1/4。缩放点积注意力除以 √d，就是乘以 √d 的倒数。" },
              { term: "相反数（opposite / additive inverse）", def: "符号相反、相加为 0 的数：3 的相反数是 −3。负号读作 minus 或 negative。" },
              { term: "整除、因数与倍数（divisible / factor / multiple）", def: "12 能被 3 整除（12 is divisible by 3），3 是 12 的因数，12 是 3 的倍数。nanoGPT 把词表补到 64 的倍数（a multiple of 64）。" },
              { term: "最大公约数与最小公倍数（greatest common divisor / least common multiple，GCD / LCM）", def: "12 和 18 的最大公约数是 6，最小公倍数是 36。Python 里是 `math.gcd` 和 `math.lcm`。" },
              { term: "质数与合数（prime number / composite number）", def: "大于 1、只能被 1 和自己整除的整数叫质数（也叫素数），比如 2、3、5、7；其余大于 1 的整数叫合数。" },
              { term: "奇数与偶数（odd number / even number）", def: "不能被 2 整除的整数是奇数，能被 2 整除的是偶数。" },
              { term: "整数（integer）", def: "没有小数部分的数：…、−1、0、1、2、…。编程里的 int 就是 integer 的缩写。" },
              { term: "正数与负数（positive number / negative number）", def: "大于 0 的是正数，小于 0 的是负数，0 既不是正数也不是负数。大于等于 0 叫非负（non-negative）。" },
              { term: "有理数与无理数（rational number / irrational number）", def: "能写成两个整数之比的是有理数；不能的是无理数，比如 √2、π、e。" },
              { term: "实数（real number）", def: "有理数和无理数合起来就是实数，数轴上每个点对应一个实数。论文里写 x ∈ ℝᵈ，意思是 x 是一个 d 维的实数向量。" },
              { term: "平方与立方（square / cube）", def: "x² 读作 x squared，x³ 读作 x cubed。均方误差（mean squared error）里的“方”就是平方。" },
              { term: "平方根（square root）", def: "平方等于这个数的那个数：√9 = 3，读作 the square root of nine。缩放点积注意力要除以 √d。" },
              { term: "幂、底数与指数（power / base / exponent）", def: "2³ = 8 里，2 是底数，3 是指数，8 是幂。读作 two to the power of three，也说 two to the third。" },
              { term: "四舍五入（rounding）", def: "取最接近的整数或位数：2.6 四舍五入是 3。注意 Python 的 round() 遇到 .5 会取最近的偶数，round(2.5) 是 2。" },
              { term: "向上取整与向下取整（ceiling / floor）", def: "向上取整取不小于它的最小整数，⌈2.1⌉ = 3；向下取整取不大于它的最大整数，⌊2.9⌋ = 2。Python 里是 math.ceil 和 math.floor，`//` 就是向下取整的除法（floor division）。" },
              { term: "大于、小于与约等于（greater than / less than / approximately equal to）", def: "a > b 读作 a is greater than b，a ≤ b 读作 a is less than or equal to b，≈ 读作 approximately equal to。" },
              { term: "比与比例（ratio / proportion）", def: "3:4 是一个比；两个比相等叫成比例。压缩率（compression ratio）就是一个比。" },
              { term: "正比与反比（directly proportional / inversely proportional）", def: "一个量变成几倍、另一个也变成几倍是正比，y = kx；一个变大、另一个按比例变小是反比，y = k/x。KV cache 的大小和序列长度成正比。" },
              { term: "科学计数法（scientific notation）", def: "把数写成 a × 10ⁿ：1.2 × 10⁹，代码里写作 1.2e9。学习率 3e-4 就是 3 × 10⁻⁴。" },
              { term: "数量级（order of magnitude）", def: "按 10 的幂来衡量的大小：1000 比 10 大两个数量级。" },
            ],
          },
          {
            title: "代数与函数",
            terms: [
              { term: "方程与不等式（equation / inequality）", def: "含未知数的等式叫方程，比如 2x + 1 = 5；用 >、< 这类符号连接的式子叫不等式。" },
              { term: "未知数与解（unknown / solution）", def: "方程里要求的量叫未知数；让方程成立的值叫解，x = 2 是 2x + 1 = 5 的解。" },
              { term: "变量与常数（variable / constant）", def: "会变化的量叫变量，固定不变的叫常数。" },
              { term: "系数（coefficient）", def: "和变量相乘的那个数：3x² 里的 3。线性组合里每个向量前面的数也叫系数。" },
              { term: "多项式（polynomial）", def: "若干项相加，每项是系数乘变量的非负整数次幂：3x² + 2x + 1。最高的次数叫多项式的次数（degree）。" },
              { term: "一次函数与二次函数（linear function / quadratic function）", def: "y = 2x + 1 是一次函数，图像是直线；y = x² 是二次函数，图像是抛物线（parabola）。" },
              { term: "自变量与因变量（independent variable / dependent variable）", def: "y = f(x) 里，x 是自变量，y 是因变量。" },
              { term: "定义域与值域（domain / range）", def: "自变量能取的所有值叫定义域，函数能取到的所有值叫值域。sigmoid 的值域是 (0, 1)，tanh 是 (−1, 1)。" },
              { term: "单调递增与单调递减（monotonically increasing / monotonically decreasing）", def: "自变量变大时函数值一直变大是单调递增，一直变小是单调递减。exp 单调递增，所以 softmax 不会改变 logits 的大小顺序。" },
              { term: "最大值与最小值（maximum / minimum）", def: "函数能取到的最大和最小的值，合称极值（extremum）。训练就是在找 loss 的最小值。" },
              { term: "局部最小值与全局最小值（local minimum / global minimum）", def: "只比附近的点都小的叫局部最小值，比所有点都小的叫全局最小值。梯度下降一般只能保证走到某个局部最小值。" },
              { term: "鞍点（saddle point）", def: "梯度为 0，但沿某些方向是最低点、沿另一些方向是最高点，形状像马鞍。高维的 loss 曲面上鞍点很常见。" },
              { term: "凸函数（convex function）", def: "图像像碗一样向上弯、任意两点的连线都不在图像下方的函数。它的局部最小值就是全局最小值；神经网络的 loss 一般不是凸的。" },
              { term: "分段函数（piecewise function）", def: "不同区间用不同表达式的函数。ReLU 就是分段函数：x < 0 时是 0，否则是 x。" },
              { term: "复合函数（composite function）", def: "一个函数的输出作为另一个函数的输入：f(g(x))。神经网络就是一层层复合起来的函数，链式法则就是给复合函数求导。" },
              { term: "反函数（inverse function）", def: "把输入和输出对调得到的函数：exp 和 log 互为反函数。" },
              { term: "连续与可导（continuous / differentiable）", def: "图像不断开叫连续，每一点都有导数叫可导。ReLU 处处连续，但在 0 点不可导。" },
              { term: "渐近线（asymptote）", def: "曲线无限接近、但永远碰不到的直线。sigmoid 有 y = 0 和 y = 1 两条水平渐近线。" },
              { term: "线性、平方与指数增长（linear / quadratic / exponential growth）", where: "p3", def: "随 n 成比例增长是线性，随 n² 增长是平方（二次），随 2ⁿ 增长是指数。注意力的计算量随序列长度平方增长，KV cache 随长度线性增长。" },
              { term: "集合、元素与子集（set / element / subset）", def: "放在一起的一组对象叫集合，其中每个对象叫元素；A 的元素都在 B 里，A 就是 B 的子集。x ∈ A 读作 x is in A，也说 x belongs to A。" },
              { term: "交集与并集（intersection / union）", def: "两个集合共有的元素组成交集 A ∩ B，合在一起组成并集 A ∪ B。" },
              { term: "区间（interval）", def: "[0, 1] 是闭区间（closed interval），包含两端；(0, 1) 是开区间（open interval），不包含两端。" },
              { term: "无穷大（infinity）", def: "∞，读作 infinity。注意力里被 mask 的位置填 −∞（negative infinity），softmax 之后就是 0。" },
              { term: "下标与上标（subscript / superscript）", def: "x₁ 里的 1 是下标，读作 x sub one；x² 里的 2 是上标。W_O 里的 O 就是下标。" },
            ],
          },
          {
            title: "几何与三角",
            terms: [
              { term: "坐标、横轴与纵轴（coordinates / x-axis / y-axis）", def: "点的位置用坐标 (x, y) 表示；水平的 x 轴是横轴（horizontal axis），竖直的 y 轴是纵轴（vertical axis）。" },
              { term: "原点（origin）", def: "所有坐标都是 0 的点。线性变换总是让原点保持不动。" },
              { term: "角与直角（angle / right angle）", def: "从同一点出发的两条射线组成角；90° 的角叫直角。" },
              { term: "平行与垂直（parallel / perpendicular）", def: "两条直线永不相交叫平行，相交成直角叫垂直。" },
              { term: "正交（orthogonal）", def: "两个向量的点积为 0，几何上就是互相垂直。正交的方向互不影响，比如平面上的 x 方向和 y 方向。" },
              { term: "勾股定理（Pythagorean theorem）", def: "直角三角形两条直角边的平方和等于斜边（hypotenuse）的平方：a² + b² = c²。向量的 L2 长度就是它推广到多维。" },
              { term: "圆、半径与直径（circle / radius / diameter）", def: "圆心到圆上的距离是半径，穿过圆心的弦是直径；圆的周长叫 circumference，圆周率 π 读作 pi。" },
              { term: "周长、面积与体积（perimeter / area / volume）", def: "图形一圈的长度是周长，平面所占的大小是面积，立体所占的空间是体积。" },
              { term: "正弦、余弦与正切（sine / cosine / tangent）", where: "p3", def: "直角三角形里，对边比斜边是正弦 sin，邻边比斜边是余弦 cos，对边比邻边是正切 tan。原始 Transformer 的位置编码和 RoPE 都用到 sin 和 cos。" },
              { term: "弧度（radian）", def: "用弧长和半径之比来量角度，180° = π 弧度。程序里 sin、cos 的输入都是弧度。" },
              { term: "对角线（diagonal）", def: "连接多边形不相邻两个角的线段。矩阵里从左上到右下的那一条叫主对角线（main diagonal）。" },
              { term: "欧几里得距离（Euclidean distance）", def: "两点之间的直线距离，等于两个向量之差的 L2 范数。" },
            ],
          },
          {
            title: "符号与标点",
            terms: [
              { term: "撇号（apostrophe）", where: "c1", def: "you're 里的 '，读作 /əˈpɒstrəfi/。代码里同一个字符叫单引号（single quote）。GPT-2 的预切分正则会先切出 're、'll 这类缩写。" },
              { term: "单引号与双引号（single quote / double quote）", def: "' 是单引号；双引号是两撇并排的那个符号。Python 里两种都能用来包字符串，合称引号（quotation marks）。" },
              { term: "圆括号、方括号与花括号（parentheses / square brackets / curly braces）", def: "( ) 是圆括号，单个叫 parenthesis；[ ] 是方括号；{ } 是花括号。英式英语常把圆括号叫 brackets。" },
              { term: "尖括号（angle brackets）", def: "< >。特殊 token 常写成尖括号包起来的样子，比如 GPT-2 的 `<|endoftext|>`。" },
              { term: "逗号、句号、冒号与分号（comma / period / colon / semicolon）", def: ", 是逗号，. 是句号（英式叫 full stop），: 是冒号，; 是分号。代码里的 . 也读作 dot。" },
              { term: "斜杠与反斜杠（slash / backslash）", def: "/ 是斜杠，也叫 forward slash；Windows 路径里的那个反方向的是反斜杠。" },
              { term: "下划线与连字符（underscore / hyphen）", def: "snake_case 里的 _ 是下划线；self-attention 里的 - 是连字符。同一个字符当减号时叫 minus sign，更长的破折号叫 dash。" },
              { term: "星号（asterisk）", def: "*，读作 asterisk，口语也说 star。Python 里乘法、解包和 ** 乘方都用它。" },
              { term: "井号（hash / pound sign）", def: "#，英式叫 hash，美式常叫 pound sign，也叫 number sign。Python 和 Shell 的注释符号。" },
              { term: "竖线（vertical bar / pipe）", def: "|。Shell 里叫管道（pipe）；正则里表示“或”；数学里 |x| 表示绝对值。" },
              { term: "波浪号（tilde）", def: "~，读作 TIL-duh。数学里 x ~ N(0, 1) 读作 x is distributed as N(0, 1)，意思是 x 服从标准正态分布。" },
              { term: "@ 符号（at sign）", def: "@，读作 at。PyTorch 里 `x @ W` 是矩阵乘法。" },
              { term: "& 符号（ampersand）", def: "&，读作 ampersand。代码里是按位与，`&&` 是逻辑与。" },
              { term: "^ 符号（caret）", def: "^，读作 caret。正则里表示开头；Python 里是按位异或，不是乘方，乘方要写 **。" },
              { term: "反引号（backtick）", def: "`，在键盘左上角。Markdown 用它把代码包起来。" },
              { term: "省略号（ellipsis）", def: "…，读作 ellipsis。Python 里三个点也是一个对象，张量切片 `x[..., 0]` 就用到它。" },
              { term: "分隔符（delimiter）", def: "用来隔开字段的符号，比如 CSV 里的逗号、TSV 里的制表符（tab）。" },
              { term: "空格、制表符与换行符（space / tab / newline）", def: "tokenizer 要处理的几种空白字符（whitespace）。Linux 的换行是 LF 一个字符，Windows 是 CR LF 两个。" },
            ],
          },
          {
            title: "数学基础",
            terms: [
              { term: "导数（derivative）", where: "p1", def: "输入变化一点点时，输出变化多少的比例。f(x) = x² 在 x = 3 处的导数是 6：x 增加 0.001，f 大约增加 0.006。" },
              { term: "偏导数（partial derivative）", where: "a2", def: "函数有多个输入时，只改变其中一个、其余保持不变，输出的变化率。" },
              { term: "梯度（gradient）", where: "p1", def: "把函数对每个参数的偏导数排成一个向量。它指向函数增长最快的方向，训练时沿它的反方向走，loss 就下降。" },
              { term: "链式法则（chain rule）", where: "p1", def: "复合函数的导数等于各层局部导数相乘：dz/dx = dz/dy × dy/dx。反向传播就是在计算图上一遍遍套用它。" },
              { term: "点积（dot product）", where: "a2", def: "两个等长向量对应位置相乘再求和。方向越一致结果越大，注意力里 query 和 key 的打分就是点积。" },
              { term: "矩阵乘法（matrix multiplication）", where: "p1", def: "(m×k) 乘 (k×n) 得到 (m×n)，结果第 i 行第 j 列是左边第 i 行和右边第 j 列的点积。神经网络的线性层就是一次矩阵乘法，代码写成 `x @ W`。" },
              { term: "转置（transpose）", where: "a1", def: "行列互换，(m×n) 变成 (n×m)，写作 Wᵀ 或 `W.T`。反向传播里 `dx = dout @ W.T` 就用到它。" },
              { term: "argmax", where: "a2", def: "返回最大值所在的位置（下标），而不是最大值本身：argmax([0.1, 0.7, 0.2]) = 1。生成时每一步取概率最大的 token，就是对概率做 argmax，也叫 greedy。它不可导，所以训练时用 softmax。" },
              { term: "期望（expected value）", where: "a2", def: "按概率加权的平均值。掷一个公平的骰子，点数的期望是 3.5。" },
              { term: "方差与标准差（variance / standard deviation）", where: "a2", def: "方差是数据偏离均值的平方的平均，标准差是它的平方根。独立的随机量相加时方差相加，n 个相加，标准差变成 √n 倍；初始化按 1/√d 缩放就是为了抵消这一点。" },
              { term: "中心极限定理（central limit theorem）", where: "a2", def: "很多独立的随机量相加，和的分布会趋近正态分布（钟形曲线），不管每个量本身是什么分布。" },
              { term: "熵（entropy）", where: "a2", def: "一个概率分布的平均“意外程度”：−Σ p log p。分布越平均熵越大，概率全压在一个结果上时熵为 0。" },
              { term: "交叉熵（cross-entropy）", where: "p2", def: "用模型分布 q 去描述真实分布 p 的平均代价：−Σ p log q。语言模型里真实答案是 one-hot，交叉熵就等于 −log q(正确答案)，也就是负对数似然。二分类时叫二元交叉熵（binary cross-entropy，BCE）。" },
              { term: "逆矩阵（inverse matrix）", where: "p1", def: "和 A 相乘得到单位矩阵的矩阵 A⁻¹，相当于把 A 的变换撤销。只有方阵、而且行列式不为 0 时才存在。神经网络训练不靠求逆解方程，而是用梯度下降一步步逼近。" },
              { term: "线性变换（linear transformation）", where: "p1", def: "保持原点不动、直线还是直线的变换。任何线性变换都可以写成一个矩阵，矩阵乘向量就是做这个变换。" },
              { term: "外积（outer product）", where: "a4", def: "一个长 n 的向量和一个长 m 的向量相乘，得到 n×m 的矩阵。单个样本的权重梯度就是输入和输出梯度的外积，代码写成 `torch.outer(x, d)`。" },
              { term: "低秩（low rank）", where: "c1", def: "一个大矩阵可以写成两个“瘦”矩阵的乘积（d×r 乘 r×d，r 远小于 d），它最多只能表达 r 个方向。3Blue1Brown 讲的 value down × value up、LoRA 都是低秩。" },
              { term: "正态分布（normal / Gaussian distribution）", where: "a2", def: "钟形曲线的分布，由均值和标准差决定。`torch.randn` 抽的就是均值 0、标准差 1 的标准正态分布。" },
              { term: "意外程度（surprisal / information content）", where: "a2", def: "−log p：概率越小，出现时越意外；必然发生的事是 0。正确答案的意外程度就是这一步的 NLL loss，按概率对所有结果的意外程度取平均就是熵。" },
              { term: "标量、向量与矩阵（scalar / vector / matrix）", where: "p1", def: "标量是单个数；向量是一列数，可以看成空间里的一个点或一支箭头；矩阵是二维的数表，可以看成一个线性变换。再往上加维度就是张量。" },
              { term: "维度（dimension）", where: "p2", def: "一个向量有几个数就是几维；张量的每个轴也叫一个维度（dim）。比如 GPT-3 的 embedding 是 12288 维。" },
              { term: "线性组合（linear combination）", where: "p1", def: "几个向量各乘一个系数再相加。矩阵乘向量，就是用向量的各个坐标作系数，对矩阵的各列做线性组合。" },
              { term: "基向量（basis vector）", where: "p1", def: "一组用来表示空间里所有向量的向量，比如平面上的 i-hat 和 j-hat；任何向量都是它们的线性组合。" },
              { term: "投影（projection）", where: "p1", def: "把向量变换到另一个方向或空间里。Transformer 用 W_Q、W_K、W_V 把 embedding 变成 query、key、value，这几个矩阵就叫投影矩阵。" },
              { term: "线性代数与微积分（linear algebra / calculus）", where: "a2", def: "神经网络的两门数学基础：线性代数管向量、矩阵和线性变换，对应前向计算；微积分管导数、梯度和积分，对应反向传播和优化。" },
              { term: "求和（summation）", where: "p1", def: "把一串数加起来，记号是 Σ（sigma）。loss 取平均，就是先求和再除以个数。" },
              { term: "斜率（slope）", where: "p1", def: "直线的倾斜程度：纵向变化除以横向变化。函数在某一点的导数，就是曲线在这一点切线的斜率。" },
              { term: "极限（limit）", where: "a2", def: "自变量无限接近某个值时，函数值趋近的那个值。导数就是用极限定义的：h 趋于 0 时 (f(x+h) − f(x)) / h 的极限。" },
              { term: "积分（integral）", where: "a2", def: "求曲线下的面积，是求导的逆运算。连续分布落在一段区间里的概率，就是概率密度在这段区间上的积分。" },
              { term: "绝对值（absolute value）", where: "p1", def: "去掉正负号后的大小，|−3| = 3。" },
              { term: "范数（norm）", where: "p3", def: "衡量向量“长度”的量，最常用的是 L2 范数：各分量平方和再开方。梯度裁剪就是看梯度的范数有没有超过阈值。" },
              { term: "概率与概率分布（probability / probability distribution）", where: "p2", def: "概率是一件事发生的可能性，在 0 到 1 之间；概率分布给出所有可能结果各自的概率，加起来等于 1。语言模型每一步输出的就是下一个 token 的概率分布。" },
              { term: "均匀分布（uniform distribution）", def: "每个结果（或区间里每个值）可能性都一样的分布。`torch.rand` 就是从 0 到 1 的均匀分布里抽数。" },
              { term: "对数（logarithm，log）", where: "p2", def: "指数运算的逆运算，机器学习里一般指以 e 为底的自然对数 ln。取对数能把概率连乘变成连加，所以有对数概率和负对数似然。" },
              { term: "指数函数（exponential function，exp）", where: "a2", def: "e 的 x 次方，永远大于 0，增长很快。softmax 先对 logits 取 exp，再除以总和变成概率。" },
              { term: "均值（mean）", where: "a2", def: "一组数的总和除以个数，也叫平均值（average）。LayerNorm 和 BatchNorm 都要先减去均值。" },
              { term: "逐元素（element-wise）", where: "p2", def: "两个形状相同的张量，对应位置的元素分别运算。PyTorch 里 `*` 是逐元素相乘，`@` 才是矩阵乘法。" },
              { term: "加权和与加权平均（weighted sum / weighted average）", where: "p1", def: "每一项先乘一个权重再相加是加权和；权重都不小于 0 且加起来等于 1 时就是加权平均。神经元算的是输入的加权和，注意力的输出是 value 的加权平均。" },
              { term: "余弦相似度（cosine similarity）", where: "p3", def: "两个向量夹角的余弦，等于点积除以两个向量长度的乘积，范围 −1 到 1，衡量两个方向有多接近。" },
              { term: "浮点数（floating-point number）", where: "p1", def: "计算机表示小数的格式，由符号位、指数位和尾数位组成。FP32、FP16、BF16 的区别就在这几部分各占几位。" },
              { term: "数值梯度（numerical gradient）", where: "p1", def: "不用求导公式，让输入加一个很小的 h，用 (f(x+h) − f(x)) / h 估算导数。常用来检查反向传播算出的梯度对不对。" },
              { term: "行与列（row / column）", def: "矩阵横的一排叫行，竖的一排叫列。m × n 矩阵有 m 行 n 列，读作 m by n。" },
              { term: "方阵与单位矩阵（square matrix / identity matrix）", def: "行数等于列数的矩阵叫方阵；主对角线全是 1、其余全是 0 的方阵叫单位矩阵，记作 I，乘任何矩阵都不改变它。" },
              { term: "对角矩阵（diagonal matrix）", def: "只有主对角线上有非零元素的方阵。" },
              { term: "上三角矩阵与下三角矩阵（upper triangular matrix / lower triangular matrix）", where: "c2", def: "主对角线下方全是 0 的是上三角矩阵，上方全是 0 的是下三角矩阵。因果掩码用的就是下三角矩阵，PyTorch 里是 torch.tril。" },
              { term: "对称矩阵（symmetric matrix）", def: "转置后不变的方阵，Aᵀ = A。协方差矩阵就是对称矩阵。" },
              { term: "行列式（determinant）", def: "方阵对应的一个数，表示这个线性变换把面积或体积放大了多少倍；等于 0 说明空间被压扁了，矩阵没有逆。" },
              { term: "秩（rank）", def: "矩阵里线性无关的行（或列）最多有几个，也就是变换之后空间还剩几维。" },
              { term: "线性无关（linearly independent）", def: "一组向量里，没有哪一个能由其他向量线性组合出来。" },
              { term: "特征值与特征向量（eigenvalue / eigenvector）", def: "矩阵作用在某个向量上，只把它拉长或缩短、不改变方向，这个向量叫特征向量，拉伸的倍数叫特征值。RNN 梯度会爆炸还是消失，和循环权重矩阵特征值的大小有关。" },
              { term: "稀疏与稠密（sparse / dense）", def: "大部分元素是 0 叫稀疏，大部分不是 0 叫稠密。MoE 每个 token 只激活少数专家，所以叫稀疏模型；普通模型叫 dense model。" },
              { term: "随机变量（random variable）", def: "取值由随机结果决定的量，比如掷骰子得到的点数。" },
              { term: "离散与连续（discrete / continuous）", def: "取值能一个个数出来的是离散的，比如 token ID；能取一段区间里任意值的是连续的，比如身高。" },
              { term: "条件概率（conditional probability）", def: "已知 B 发生时 A 发生的概率，记作 P(A | B)，读作 the probability of A given B。语言模型算的就是 P(下一个 token | 前面的 token)。" },
              { term: "联合概率与边缘概率（joint probability / marginal probability）", def: "P(A, B) 是 A 和 B 同时发生的概率；把其他变量都加起来消掉、只看一个变量的概率叫边缘概率。" },
              { term: "独立（independent）", def: "A 发生与否不影响 B 发生的概率，这时 P(A, B) = P(A) · P(B)。" },
              { term: "独立同分布（independent and identically distributed，i.i.d.）", def: "每个样本相互独立，而且都来自同一个分布。很多训练理论都假设数据是 i.i.d. 的。" },
              { term: "贝叶斯定理（Bayes' theorem）", def: "P(A | B) = P(B | A) · P(A) / P(B)，用新证据更新对一件事的概率判断。" },
              { term: "先验与后验（prior / posterior）", def: "看到数据之前对概率的估计叫先验，看到数据之后更新得到的叫后验。" },
              { term: "最大似然估计（maximum likelihood estimation，MLE）", def: "选让观测到的数据出现概率最大的参数。最小化负对数似然（交叉熵）就是在做最大似然估计。" },
              { term: "中位数与众数（median / mode）", def: "排序后正中间的数是中位数，出现次数最多的数是众数。延迟监控里的 P50 就是中位数。" },
              { term: "协方差与相关系数（covariance / correlation coefficient）", def: "协方差衡量两个量是不是一起变大变小；除以两者标准差的乘积就是相关系数，范围 −1 到 1。" },
              { term: "概率密度函数（probability density function，PDF）", def: "连续分布在每一点的“密度”，在一段区间上积分才是概率。正态分布的钟形曲线就是它的图像。" },
              { term: "累积分布函数（cumulative distribution function，CDF）", def: "P(X ≤ x)，也就是取值不超过 x 的概率。GELU 就是 x 乘以标准正态分布的 CDF。" },
              { term: "置信区间（confidence interval）", def: "用样本估计一个量时给出的范围，比如 95% 置信区间。比较两个模型的评测分数时，要看差距是否超出这个范围。" },
              { term: "统计显著性（statistical significance）", def: "差异大到不太可能只是随机波动造成的，常用 p 值（p-value）来判断。" },
              { term: "异常值（outlier）", def: "明显偏离其他数据的值。LLM 激活里少数特别大的异常值会让量化变难，LLM.int8() 和 SmoothQuant 就是为它设计的。" },
              { term: "直方图（histogram）", where: "a1", def: "把数据分段计数画成的柱状图，用来看分布。把激活值画成直方图，能看出 tanh 有没有饱和。" },
              { term: "求导与微分（differentiation）", def: "求导数这个运算叫求导（differentiate）。自动微分（automatic differentiation）就是让程序自动求导。" },
              { term: "二阶导数（second derivative）", def: "导数的导数，表示斜率变化得有多快，也就是曲线的弯曲程度。牛顿法这类优化方法会用到它。" },
              { term: "泰勒展开（Taylor expansion）", def: "在一个点附近用多项式逼近函数：f(x + h) ≈ f(x) + f′(x)·h + …。梯度下降只用到了其中的一阶项。" },
              { term: "定积分与不定积分（definite integral / indefinite integral）", def: "有上下限、结果是一个数的是定积分（面积）；没有上下限、结果是一族函数的是不定积分，也就是原函数（antiderivative）。" },
            ],
          },
          {
            title: "神经网络与训练",
            terms: [
              { term: "神经元（neuron）", where: "p1", def: "对输入加权求和、加上偏置，再过一个激活函数，输出一个数。" },
              { term: "权重与偏置（weight / bias）", where: "p1", def: "权重是乘在每个输入上的系数，偏置是最后额外加上的常数。两者都是训练要学的参数。" },
              { term: "参数（parameter）", where: "p1", def: "模型里由训练来调整的数，主要就是各层的权重和偏置。“7B 模型”指有 70 亿个参数。" },
              { term: "超参数（hyperparameter）", where: "p2", def: "训练前由人定好、不靠梯度学习的设置，比如学习率、batch size、层数、隐藏层宽度。" },
              { term: "激活函数（activation function）", where: "p1", def: "接在线性层后面的非线性函数。没有它，多少层线性层叠起来都还是一个线性函数，表达能力不会增加。" },
              { term: "sigmoid", where: "p1", def: "1 / (1 + e⁻ˣ)，把任意数压到 0 到 1 之间。两端很平、导数接近 0，深层网络里容易梯度消失，现在主要用在 LSTM 的门里。" },
              { term: "tanh", where: "p1", def: "把任意数压到 −1 到 1 之间，以 0 为中心。micrograd 的神经元和 RNN、LSTM 里都用它。" },
              { term: "ReLU（rectified linear unit）", where: "p1", def: "max(0, x)：负数变 0，正数原样输出。计算简单，正半轴导数恒为 1，是最常用的激活函数之一。" },
              { term: "GELU（Gaussian error linear unit）", def: "ReLU 的平滑版本：0 附近是一条光滑的曲线，不是折角。GPT-2、GPT-3 的 MLP 用它。" },
              { term: "MLP（multilayer perceptron，多层感知机）", where: "p1", def: "多层“线性层 + 激活函数”叠起来的网络，每个输出都连着上一层的所有输入，所以也叫全连接网络（fully connected network）。Transformer 每一层里的 FFN 也是一个 MLP。" },
              { term: "前向传播（forward pass）", where: "p1", def: "从输入开始一层层算到输出，训练时最后再算出 loss。推理只做前向。" },
              { term: "损失函数（loss）", en: "loss function", where: "p1", def: "衡量预测和正确答案差多远的一个数。训练的目标就是让它变小。" },
              { term: "反向传播（backpropagation）", where: "p1", def: "从 loss 出发，沿计算图倒着用链式法则，一次算出 loss 对每个参数的梯度。" },
              { term: "计算图（computational graph）", where: "p1", def: "把计算过程记成一张图：节点是值，边是运算，是一张有向无环图（DAG）。micrograd 和 PyTorch 都靠它自动做反向传播。" },
              { term: "autograd（automatic differentiation，自动微分）", where: "p2", def: "PyTorch 的自动求导：前向时记录计算图，调用 `loss.backward()` 就自动算出所有 `requires_grad=True` 的张量的梯度。推理时用 `torch.no_grad()` 关掉记录。" },
              { term: "梯度下降（gradient descent）", where: "p1", def: "每一步把参数沿梯度的反方向挪一小步：w ← w − 学习率 × 梯度。" },
              { term: "学习率（learning rate）", where: "p1", def: "梯度下降每一步走多远。太大会来回震荡甚至发散，太小学得很慢。" },
              { term: "minibatch 与 batch size", where: "p2", def: "每次只取一小批样本算 loss 和梯度来更新参数，比用全部数据快得多；梯度虽然有噪声，方向大致对就够用。一批的样本数就是 batch size。" },
              { term: "epoch", where: "p2", def: "把整个训练集完整过一遍。" },
              { term: "训练集、验证集、测试集（train / validation / test）", en: "training set / validation set / test set", where: "p2", def: "训练集用来学参数，验证集（validation set，Andrej 叫 dev）用来调超参数、判断有没有过拟合，测试集只在最后用一次，报告最终效果。" },
              { term: "过拟合（overfitting）", where: "p2", def: "训练集上的 loss 很低，没见过的数据上却明显更差：模型把训练数据背下来了，没有学到规律。" },
              { term: "正则化（regularization）", where: "p2", def: "防止过拟合的各种手段，比如把参数的平方和加进 loss（L2，也叫 weight decay）、dropout、label smoothing（标签平滑：训练目标不用纯 one-hot，给其他词也留一点概率）。makemore 里给计数加平滑也是一种。" },
              { term: "初始化（initialization）", where: "a1", def: "训练开始前参数取什么值。太大会让激活饱和，太小信号会越传越弱，常按 1/√fan_in（fan_in 是输入个数）缩放，比如 Kaiming 初始化。" },
              { term: "饱和（saturation）", where: "a1", def: "tanh、sigmoid 的输入太大或太小时，落在函数平坦的两端，导数接近 0，梯度传不过去，这个神经元就学不动了。" },
              { term: "BatchNorm（batch normalization）", where: "a1", def: "用当前这一批样本的均值和方差，把每个特征标准化。它依赖 batch，训练和推理时行为不同；语言模型里基本被 LayerNorm 取代。" },
              { term: "优化器（optimizer）：Adam / AdamW", where: "c2", def: "优化器决定拿到梯度之后怎样更新参数。Adam 根据每个参数自己梯度的历史大小单独调步长，比纯梯度下降收敛快；AdamW 把 weight decay 和梯度更新分开处理。GPT 类模型基本都用 AdamW 训练。min-char-rnn 用的是 Adagrad，另外常见的还有 RMSprop。" },
              { term: "dropout", where: "c2", def: "训练时随机把一部分神经元的输出置 0，逼模型不依赖个别神经元，用来防止过拟合。推理时关掉。" },
              { term: "梯度消失与梯度爆炸（vanishing / exploding gradients）", where: "p3", def: "反向传播要把很多项连乘起来。乘数整体小于 1，梯度越往前越小，前面的层学不动；大于 1 就越来越大，训练发散。" },
              { term: "梯度裁剪（gradient clipping）", where: "p3", def: "梯度的范数超过一个阈值时，按比例把它缩小到阈值，专门对付梯度爆炸。" },
              { term: "线性层（linear layer）", where: "p1", def: "y = xW + b，一次矩阵乘法加偏置，PyTorch 里是 `nn.Linear`。中间不加激活函数的话，叠多少层都等于一层。" },
              { term: "均方误差（MSE，mean squared error）", where: "p1", def: "预测值和真实值之差的平方再取平均，回归问题常用。micrograd 里训练小网络用的就是平方误差。" },
              { term: "随机梯度下降（SGD，stochastic gradient descent）", where: "p1", def: "每次只用一小批样本估计梯度就更新，而不是算完全部数据才走一步。现在说的 SGD 基本都指 minibatch 版本。" },
              { term: "拓扑排序（topological sort）", where: "p1", def: "把有向无环图的节点排成一列，保证每条边都从前指向后。micrograd 的 backward 先做拓扑排序再倒序遍历，保证一个节点的梯度收齐之后才往前传。" },
              { term: "梯度累加与梯度清零（gradient accumulation / zero_grad）", en: "gradient accumulation / zeroing gradients (zero_grad)", where: "p1", def: "一个变量被用了多次，各条路径传回的梯度要相加，所以反向传播用 `+=`。PyTorch 的 `.grad` 也是累加的，每一步更新前要先 `zero_grad()` 清零。训练里说的 gradient accumulation，还常指显存不够时跑几个小 batch、梯度先攒着再更新一次。" },
              { term: "叶子张量（leaf tensor）", where: "p2", def: "直接创建、不是由别的运算算出来的张量，比如模型参数。`backward()` 之后，只有 `requires_grad=True` 的叶子张量默认会把梯度存进 `.grad`。" },
              { term: "雅可比矩阵与 VJP（Jacobian / vector-Jacobian product）", en: "Jacobian matrix / vector-Jacobian product (VJP)", where: "p2", def: "向量函数对每个输入的偏导排成的矩阵叫雅可比矩阵。反向传播从不真的把它算出来，而是直接算“上游梯度向量 × 雅可比矩阵”，也就是 VJP；autograd 就是一串 VJP。" },
              { term: "学习率衰减（learning rate decay）", where: "p2", def: "训练后期把学习率调小，让参数在最低点附近稳定下来。Andrej 在 makemore 里先用 0.1 训练，最后改成 0.01。" },
              { term: "学习率区间测试（learning rate range test）", where: "p2", def: "让学习率从很小按指数增大，同时记录 loss，看 loss 在哪一段下降最快，就从那一段里挑学习率。makemore 第 2 集就是这样找的。" },
              { term: "早停（early stopping）", where: "p2", def: "验证集上的 loss 不再下降时就停止训练，防止过拟合。" },
              { term: "指数移动平均（EMA，exponential moving average）", where: "p3", def: "新的平均 = 0.999 × 旧的平均 + 0.001 × 当前值，这种越近权重越大的平滑平均。min-char-rnn 的 smooth loss、BatchNorm 的 running mean、Adam 里的梯度平均都是 EMA。" },
              { term: "死神经元（dead neuron）", where: "a1", def: "ReLU 的输入一直是负数（或 tanh 一直落在饱和区）的神经元，梯度永远是 0，再也学不动。初始化不当或学习率太大时容易出现。" },
              { term: "线性可分与 XOR 问题（linear separability）", en: "linear separability / XOR problem", where: "p1", def: "一条直线（高维时是一个平面）能把两类点分开，叫线性可分。XOR 的四个点做不到，所以没有隐藏层和非线性的模型学不会 XOR。" },
              { term: "模型检查点（checkpoint）", where: "p3", def: "训练中途或结束时保存下来的模型权重文件。部署时加载的就是 checkpoint；Transformer 原论文还把最后几个 checkpoint 的参数取了平均。" },
              { term: "非线性（nonlinearity）", where: "p1", def: "输出不能写成输入的线性组合。激活函数给网络加入非线性；没有它，多少层线性层叠起来都还是一个线性变换。" },
              { term: "样本与标签（sample / label）", where: "p1", def: "一条训练数据叫一个样本（也叫 example）；标签是这条数据对应的正确答案。语言模型的标签就是真实的下一个 token。" },
              { term: "拟合与欠拟合（fit / underfitting）", where: "p2", def: "让模型逼近训练数据叫拟合。欠拟合是模型连训练集都学不好：train 和 dev 的 loss 都偏高，通常要加大模型或者多训练。" },
              { term: "归一化（normalization）", where: "p2", def: "把数值调整到统一的范围或尺度。计数表每行除以行和得到概率是归一化；LayerNorm 把每个向量调成均值 0、方差 1，也是归一化。" },
              { term: "二分类与多分类（binary / multi-class classification）", def: "二分类只有两个类别，常用 sigmoid 输出一个概率；多分类有多个类别，用 softmax 输出一个概率分布。预测下一个 token 就是一个类别数等于词表大小的多分类。" },
              { term: "收敛与发散（convergence / divergence）", def: "训练中 loss 逐渐稳定在一个较低的值叫收敛；loss 越来越大甚至变成 NaN 叫发散，常见原因是学习率太大。" },
              { term: "迭代（iteration）", where: "p1", def: "重复执行同一个步骤。训练里一次迭代通常指处理一个 minibatch、更新一次参数，和 step 常常混用。" },
            ],
          },
          {
            title: "语言模型入门",
            terms: [
              { term: "token", where: "c1", def: "模型处理文本的最小单位，可以是一个字符、一个词，或者词的一部分。英文里平均一个 token 大约 4 个字符。" },
              { term: "词表（vocabulary）", where: "p2", def: "模型认识的全部 token 的集合，每个 token 对应一个整数 ID。makemore 的词表是 27 个字符，GPT-2 是 50257 个 token。" },
              { term: "语言模型（language model）", where: "p2", def: "给定前面的文本，输出下一个 token 的概率分布的模型。" },
              { term: "自回归（autoregressive）", where: "p2", def: "每次生成一个 token，把它接到输入末尾，再预测下一个，如此循环。GPT 生成文本就是这样。" },
              { term: "n-gram：unigram 与 bigram", where: "p2", def: "n-gram 指连续的 n 个 token，unigram 是 n = 1。bigram 是 n = 2，也指只看前一个 token 来预测下一个的最简单语言模型，makemore 第 1 集先用计数、再用神经网络各实现了一遍。" },
              { term: "似然与负对数似然（likelihood / NLL）", en: "likelihood / negative log-likelihood (NLL)", where: "p2", def: "似然是模型给训练数据里每个正确答案的概率之积。连乘会小到下溢，所以取 log 变成求和，再加负号、取平均，就是负对数似然：越小越好，最理想是 0。" },
              { term: "logits", where: "p2", def: "模型最后一层输出的原始分数，可以是任意实数，经过 softmax 才变成概率。" },
              { term: "softmax", where: "p2", def: "对每个分数取 eˣ，再除以它们的总和，得到一组都在 0 到 1 之间、加起来等于 1 的概率，大小顺序不变。" },
              { term: "one-hot", where: "p2", def: "长度等于词表大小、只有对应位置是 1、其余全是 0 的向量，用来表示“正确答案是第几个 token”。" },
              { term: "embedding（嵌入）", where: "p2", def: "把每个 token ID 映射成一个可以训练的向量。实现上就是查表：用 ID 取 embedding 矩阵的那一行。训练后意思相近的 token，向量也相近。" },
              { term: "张量（tensor）", where: "p2", def: "多维数组，有形状（shape）和数据类型（dtype）。标量、向量、矩阵分别是 0 维、1 维、2 维张量。" },
              { term: "广播（broadcasting）", where: "p2", def: "形状不同的两个张量做逐元素运算时，大小为 1 的维度会自动“复制”成和对方一样大，不真的占用内存。从最后一维往前对齐。" },
              { term: "采样（sampling）", where: "p2", def: "按模型给出的概率分布随机抽一个 token（PyTorch 里是 `torch.multinomial`），而不是每次都取概率最大的那个。" },
              { term: "困惑度（perplexity）", def: "e 的“平均 NLL”次方。可以理解成模型每一步平均在几个候选之间犹豫，越低越好；每一步都有把握地猜对时是 1。" },
              { term: "平滑（smoothing）", where: "p2", def: "给每个计数先加上一些假的次数（fake counts），避免没见过的组合概率为 0、loss 变成无穷大。神经网络版里，它相当于把权重往 0 拉的正则化。" },
              { term: "对数概率（log probability / logprob）", where: "p2", def: "概率取 log 后的值，总是 ≤ 0。连乘变成连加、不会下溢，所以模型内部和 API 都用它；OpenAI、vLLM 的 `logprobs` 参数返回的就是每个 token 的对数概率。" },
              { term: "预训练词向量（GloVe、word2vec）", en: "pretrained word vectors / word embeddings", where: "p2", def: "在大量文本上单独训练出来的固定词向量，以前常拿来初始化 embedding 层。现在的 LLM 都是和整个模型一起从头训练 embedding。" },
              { term: "归约（reduction）：dim 与 keepdim", where: "p2", def: "sum、mean、max 这类把某一维“压掉”的操作叫归约。`dim` 指定压哪一维，`keepdim=True` 保留这一维、大小变成 1，方便接着做广播。" },
              { term: "view 与 reshape（stride、contiguous）", where: "a3", def: "都用来改张量形状。张量在内存里是一维排开的，stride 记录每一维走一步要跳过几个元素。`view` 只改这层解读、不复制数据，要求内存布局连续（contiguous）；`reshape` 必要时会复制一份。" },
              { term: "padding（填充）", where: "p3", def: "一批序列长短不一时，把短的补上特殊的 pad token，凑成一样长才能组成矩形张量一起算，注意力里要用 mask 忽略这些位置。vLLM 这类推理引擎把一批请求的 token 拼成一个长序列来算，避免了 padding 的浪费。" },
            ],
          },
          {
            title: "序列模型",
            terms: [
              { term: "RNN（recurrent neural network，循环神经网络）", where: "p3", def: "按顺序一次读一个 token，用一个隐藏状态把前面的信息带到后面；每一步用的是同一组权重。最基础的这种也叫 vanilla RNN。" },
              { term: "隐藏状态（hidden state）", where: "p3", def: "RNN 每一步算出、再传给下一步的向量，相当于对“到目前为止读过的内容”的压缩记忆。" },
              { term: "BPTT（backpropagation through time，随时间反向传播）", where: "p3", def: "把 RNN 按时间步展开（unroll）成一个很深的网络，再做普通的反向传播。序列越长连乘越多，越容易梯度消失或爆炸。" },
              { term: "LSTM（long short-term memory）", where: "p3", def: "在 RNN 里加了一条细胞状态（cell state）和三个门：遗忘门（forget gate）、输入门（input gate）、输出门（output gate）。细胞状态主要靠加法更新，梯度能传得更远，所以能记住更长的依赖。" },
              { term: "GRU（gated recurrent unit）", where: "p3", def: "LSTM 的简化版，只有更新门和重置门，没有单独的细胞状态，参数更少。" },
              { term: "seq2seq（sequence-to-sequence）", where: "p3", def: "编码器先把整个输入序列读完，解码器再根据它一个个生成输出序列。最早用于机器翻译。" },
              { term: "编码器与解码器（encoder / decoder）", where: "p3", def: "编码器负责读懂输入，解码器负责生成输出。原始 Transformer 两部分都有，GPT 只保留了解码器。" },
              { term: "上下文向量（context vector）", where: "p3", def: "早期 seq2seq 里编码器最后的隐藏状态。整句信息都要挤进这一个向量，句子一长就记不住（信息瓶颈，bottleneck），这正是引入注意力的原因。" },
              { term: "注意力（attention）", where: "p3", def: "生成每一步时，给输入的每个位置打一个相关度分数，softmax 成权重，再对这些位置的向量加权求和。相当于每一步都能直接回头看最需要的那几个词。" },
              { term: "teacher forcing", where: "p3", def: "训练解码器时，每一步的输入用正确答案，而不是模型自己上一步的预测。训练更稳定，而且所有位置可以并行计算。" },
              { term: "BLEU", def: "机器翻译的自动评分：统计译文和参考译文有多少相同的 n-gram，越高越好。Transformer 原论文就用它报告翻译效果。" },
              { term: "hidden size（隐藏层大小）", where: "p3", def: "隐藏状态向量的长度，也就是每层有多少个单元。它决定了 RNN、LSTM 每层权重矩阵的大小。" },
              { term: "多层 RNN（stacked RNN）", where: "p3", def: "把几层 RNN 或 LSTM 叠起来，下层每一步的隐藏状态作为上层的输入。和加大 hidden size 是两个独立的方向：一个加深，一个加宽。" },
              { term: "截断 BPTT 与 detach（truncated BPTT）", zh: "截断 BPTT", where: "p3", def: "序列太长时，只往回反向传播固定的步数。实现上把隐藏状态传给下一段之前先 `detach()`，切断它和前面计算图的联系：数值照样往后传，梯度不再往回传。" },
              { term: "注意力分数与注意力权重（attention score / attention weights）", where: "p3", def: "query 和每个 key 打出的原始分数叫 attention score；经过 softmax、加起来等于 1 的叫 attention weights，早期论文也叫 alignment。" },
              { term: "Bahdanau 注意力与 Luong 注意力", en: "Bahdanau attention / Luong attention", where: "p3", def: "给 seq2seq 加注意力的两种早期做法。Bahdanau（2014）用一个小网络给 query 和 key 打分，叫 additive attention；Luong（2015）直接用点积这类乘法打分，叫 multiplicative attention。Transformer 的缩放点积注意力属于后一类。" },
              { term: "遗忘门、输入门、输出门（forget / input / output gate）", where: "p3", def: "LSTM 的三个门，每个都是 0 到 1 之间的系数：遗忘门决定旧的 cell state 留下多少，输入门决定写进多少新信息，输出门决定 cell state 有多少作为 hidden state 输出。" },
            ],
          },
          {
            title: "Transformer 结构",
            terms: [
              { term: "Transformer", where: "p3", def: "去掉 RNN、完全靠注意力处理序列的结构，所有位置可以并行计算。2017 年的论文《Attention Is All You Need》提出。" },
              { term: "自注意力（self-attention）", where: "p3", def: "序列里每个位置都对同一个序列的所有位置做注意力，让每个 token 的向量吸收上下文的信息。" },
              { term: "Q、K、V（query / key / value）", where: "p3", def: "每个 token 的向量分别乘三个矩阵得到。query 表示“我在找什么”，key 表示“我能提供什么”，两者的点积决定注意力权重；value 是按权重加权求和、真正传过去的内容。" },
              { term: "缩放点积注意力（scaled dot-product attention）", where: "p3", def: "softmax(QKᵀ / √d_k) V。除以 √d_k 是因为维度大时点积会很大，softmax 会变得非常尖锐、梯度很小。" },
              { term: "因果掩码（causal mask）与 masked self-attention", where: "c1", def: "做 softmax 之前，把“看后面 token”的分数设成 −∞，让每个位置只能看自己和前面。decoder-only 模型训练和推理都用它；也正因为前面的 token 不受后面影响，它们的 K、V 才可以缓存。" },
              { term: "多头注意力（multi-head attention）", where: "c1", def: "把 Q、K、V 按维度切成 h 份，每个头在自己的小空间里各做一次注意力，结果拼接后再乘输出矩阵 W_O。总参数和一个全尺寸的单头一样，但能同时关注好几种关系。" },
              { term: "输出矩阵 W_O（output projection）", where: "c1", def: "多头注意力最后乘的矩阵：把各头拼接的结果混合、映射回 embedding 的坐标，再加到残差上。3Blue1Brown 把它理解成所有头的 value up 矩阵拼在一起。" },
              { term: "交叉注意力（cross-attention）", where: "p3", def: "query 来自解码器、key 和 value 来自编码器的注意力，翻译模型靠它在生成时看原文。也叫编码器-解码器注意力，decoder-only 模型没有它。" },
              { term: "位置编码（positional encoding）", where: "p3", def: "注意力本身不知道 token 的先后顺序，所以要把位置信息加进输入。原始 Transformer 用正弦函数，GPT-2 用可学习的位置向量，LLaMA 用 RoPE。" },
              { term: "RoPE（rotary position embedding，旋转位置编码）", where: "c2", def: "按 token 的位置，把 q、k 的每两个维度旋转一个角度，使 q 和 k 的点积只和两个 token 的相对距离有关。LLaMA 等现代模型都用它。" },
              { term: "残差连接（residual connection）", where: "p3", def: "把每个子层的输出加回它的输入：x ← x + f(x)。梯度可以沿着加法直接传回前面的层，几十上百层的网络才训练得动。这个做法最早来自图像模型 ResNet。" },
              { term: "LayerNorm（layer normalization）", where: "p3", def: "对每个 token 自己的向量做标准化：减去均值、除以标准差，再乘可学习的 γ、加上 β。和 BatchNorm 不同，它不依赖 batch。" },
              { term: "RMSNorm（root mean square normalization）", where: "c2", def: "LayerNorm 的简化版：不减均值，只除以均方根，再乘 γ。计算更省，LLaMA 用它。" },
              { term: "pre-norm 与 post-norm", where: "p3", def: "Norm 放在子层之前（x + f(Norm(x))），还是残差相加之后（Norm(x + f(x))）。原论文用 post-norm，GPT-2 以后基本都用 pre-norm，层数多时更好训练。" },
              { term: "FFN（feed-forward network，前馈网络）", where: "p3", def: "Transformer 每一层里注意力后面那个两层的 MLP，中间层通常是 4 倍宽。它对每个 token 单独计算（原论文叫 position-wise），模型的大部分参数都在这里。" },
              { term: "SwiGLU", where: "c2", def: "LLaMA 等模型 FFN 里用的结构：输入走两路线性变换，一路过 SiLU 激活后和另一路逐元素相乘，再变换回去。效果比 ReLU、GELU 好。" },
              { term: "decoder-only", where: "c1", def: "只保留 Transformer 解码器、只用 masked 自注意力的结构，GPT、LLaMA 都是。prompt 和回答被当成一段连续的文本，回答就是续写。" },
              { term: "上下文长度（context length / context window）", where: "c1", def: "模型一次能处理的最多 token 数，GPT-3 是 2048。prompt 加上生成的内容不能超过它，超出的部分模型看不到。" },
              { term: "unembedding 与 lm_head（language model head）", abbr: "lm_head", where: "c1", def: "最后把隐藏向量映射成词表大小的 logits 的那个矩阵。3Blue1Brown 叫它 unembedding，代码里通常叫 `lm_head`。" },
              { term: "权重共享（weight tying）", where: "c2", def: "`lm_head` 直接复用输入的 embedding 矩阵，不再单独建一个，能省下大量参数。GPT-2 就是这样做的。" },
            ],
          },
          {
            title: "分词与生成",
            terms: [
              { term: "tokenizer（分词器）", where: "c1", def: "把文本切成 token 并转成 ID 的工具；反过来把 ID 还原成文本叫 detokenize。每个模型有自己的 tokenizer，不能混用。" },
              { term: "BPE（byte pair encoding，字节对编码）", where: "c1", def: "从单个字节开始，反复把训练语料里最常一起出现的相邻两个 token 合并（merge）成一个新 token，直到词表达到目标大小。GPT 系列都用它。" },
              { term: "特殊 token（special token）", where: "c1", def: "不对应普通文字、有特殊用途的 token，比如表示文本结束的 `<|endoftext|>`，或者对话里标记谁在说话的 token。" },
              { term: "EOS 与 BOS（end / beginning of sequence）", where: "c1", def: "EOS 表示“生成结束”，模型生成出它，推理就停止；BOS（有时写作 SOS）放在序列开头，表示“从这里开始”。makemore 用同一个 `.` 兼做两者。" },
              { term: "对话模板（chat template）", where: "c1", def: "把多轮对话按模型训练时的格式拼成一段文本，用特殊 token 标出 system、user、assistant 的边界，最后留一个“轮到 assistant 说话”的标记，让模型从那里开始续写。" },
              { term: "greedy decoding（贪心解码）", where: "c1", def: "每一步都选概率最大的 token，也就是对概率做 argmax。结果确定、速度快，但容易重复，也可能错过整体概率更高的句子。" },
              { term: "beam search（束搜索）", where: "c1", def: "每一步保留整体概率最高的 k 个候选句子（k 是 beam 宽度）。每个候选都往后接一个 token，再从所有扩展结果里留下最好的 k 个，最后选整体概率最高的一句。适合翻译、摘要；开放式聊天里输出偏平淡、容易重复，一般不用。" },
              { term: "temperature（温度）", where: "c1", def: "做 softmax 之前把 logits 都除以 T。T < 1 分布更尖锐、输出更保守，T > 1 更平坦、更随机，T → 0 就等于 greedy。" },
              { term: "top-k 采样（top-k sampling）", where: "c1", def: "只在概率最高的 k 个 token 里按概率采样，砍掉长尾里离谱的词。缺点是 k 固定，不随分布的形状变化。" },
              { term: "top-p 采样（nucleus sampling）", where: "c1", def: "把 token 按概率从高到低累加，只在累计概率刚超过 p 的那一小批里采样。分布尖锐时候选很少，平坦时候选多，相当于自适应的 k。" },
              { term: "重复惩罚（repetition penalty）", where: "c1", def: "生成时压低已经出现过的 token 的分数，减少车轱辘话。OpenAI API 的 presence_penalty、frequency_penalty 也属于这一类。更硬的做法是禁止重复的 n-gram：已经出现过的连续 n 个 token，不允许再完整出现一次。" },
              { term: "预训练（pretraining）", where: "c1", def: "在海量文本上训练“预测下一个 token”，这是最贵的一步。得到的模型叫基础模型（base model）。" },
              { term: "基础模型（base model）", where: "c1", def: "只做过预训练的模型，只会续写：问它一个问题，它可能接着编出更多问题，而不是回答。" },
              { term: "指令微调（SFT，supervised fine-tuning）", def: "用大量“指令 → 好回答”的样本继续训练基础模型，让它学会按指令回答问题。" },
              { term: "RLHF（reinforcement learning from human feedback）", where: "c1", def: "让人对模型的多个回答排序，训练一个打分的奖励模型，再用强化学习调整语言模型，让输出更符合人的偏好。" },
              { term: "长度归一化（length normalization / length penalty）", where: "c1", def: "整句概率是一路连乘，句子越长越小，beam search 会偏爱短句。比较候选时按长度做归一化，比如除以长度的某个次方，来抵消这种偏向。" },
              { term: "重排序（re-ranking）", where: "c1", def: "先生成多个完整的候选（比如 beam search 留下的前 N 名，叫 n-best 列表），再用另一个标准给整句打分，挑最好的：困惑度、事实性、风格，或者专门的打分模型。" },
              { term: "best-of-N", def: "生成 N 个回答，用奖励模型打分，选分数最高的那个。是重排序的一种，现在很常见；代价是 decode 的计算量大约变成 N 倍，好在 N 个回答可以共享 prompt 的 KV cache。" },
              { term: "奖励模型（reward model）", def: "给一个回答打分、代表人类偏好的模型。RLHF 用它来训练语言模型，best-of-N 用它来挑回答。" },
              { term: "对比解码（contrastive decoding）", where: "c1", def: "同时跑一大一小两个模型，按 log p_大 − log p_小 选词，抵消两者共有的毛病，比如重复和空话。还要加一个约束：只在大模型概率不低于最高概率 0.1 倍的词里选，否则会选出两个模型都不看好的怪词。" },
              { term: "unlikelihood 训练（unlikelihood training）", where: "c1", def: "在普通 loss 之外，再加一项把“不该出现的词”（比如前文已经出现过的词）的概率往下压，让模型自己学会少重复。" },
              { term: "coverage loss", where: "c1", def: "用在带注意力的编码器-解码器上：把之前每一步的注意力权重累加起来，如果又重点去看已经看过很多次的原文位置就加惩罚，避免把同一句话总结好几遍。" },
              { term: "typical sampling（典型采样）", where: "c1", def: "按每个词的意外程度离熵（平均意外程度）有多近来排序，只在最接近的那一批里采样。太好猜的词和太离谱的词都可能被排除，HuggingFace 里的参数叫 `typical_p`。" },
              { term: "min-p 采样（min-p sampling）", def: "只保留概率 ≥ min_p × 最高概率的词。下限跟着模型的把握程度变化，能避免 top-p 在分布不尖不平时拉进大量长尾词。vLLM 和 HuggingFace 都支持。" },
            ],
          },
          {
            title: "推理基础与推理算术",
            terms: [
              { term: "推理（inference）", where: "c1", def: "用训练好的模型处理请求、生成输出，参数不再更新，只做前向。推理平台关心的就是怎样又快又便宜地做这件事。" },
              { term: "prefill", where: "c1", def: "推理的第一阶段：把整个 prompt 一次并行算完，填好每一层的 KV cache，并得到第一个输出 token。计算量大，能把 GPU 的算力用满。" },
              { term: "decode", where: "c1", def: "prefill 之后，每一步只为一个新 token 做前向。每一步都要把全部权重和 KV cache 从显存读一遍，计算量却很小，所以受显存带宽限制。" },
              { term: "KV cache（key-value cache）", where: "c1", def: "把每一层、每个已处理 token 的 K 和 V 存在显存里。生成新 token 时只算它自己的 q、k、v，再和缓存的 K、V 做注意力，不用重算前文。每个 token 占用 = 层数 × 2 × 每层 K 的维度 × 每个数的字节数。" },
              { term: "TTFT（time to first token，首 token 延迟）", where: "c3", def: "Time To First Token：从请求到达到返回第一个 token 的时间，主要由排队时间和 prefill 决定。" },
              { term: "TPOT 与 ITL（time per output token / inter-token latency）", where: "c3", def: "相邻两个输出 token 之间隔多久，主要由 decode 决定，也就是用户看到的打字速度。TPOT 通常指平均值，ITL 指每一个间隔。" },
              { term: "吞吐（throughput）", where: "c3", def: "单位时间内处理的 token 数或请求数。batch 越大吞吐通常越高，但每个请求的延迟也会变长，两者需要权衡。" },
              { term: "goodput", where: "c3", def: "只统计满足 SLO 的那部分请求的吞吐，比如 TTFT 和 TPOT 都达标的。比单纯的吞吐更能反映服务的实际能力。" },
              { term: "FLOPs（floating point operations）", where: "c3", def: "浮点运算次数。经验值：每处理一个 token，前向大约需要 2 × 参数量 次运算（每个参数一次乘法、一次加法）。大写 S 的 FLOPS 是每秒运算次数，是硬件指标。" },
              { term: "HBM 与显存带宽（memory bandwidth）", zh: "高带宽显存与显存带宽", en: "HBM (high-bandwidth memory) / memory bandwidth", where: "c3", def: "HBM 是 GPU 上的高带宽显存，存放权重和 KV cache；带宽是每秒能读写多少字节，H100 大约 3.35 TB/s。decode 的速度主要卡在这里。" },
              { term: "算术强度（arithmetic intensity）", where: "c3", def: "每从显存搬 1 个字节做多少次运算（FLOPs ÷ 字节数）。高于硬件的临界值（H100 约 295）是算力受限，低于是带宽受限。" },
              { term: "roofline 模型", en: "roofline model", where: "c3", def: "用“算力上限”和“带宽 × 算术强度”两条线，画出一个计算最快能跑多快，一眼看出瓶颈在算力还是带宽。" },
              { term: "算力受限与带宽受限（compute-bound / memory-bound）", where: "c3", def: "瓶颈在 GPU 的计算速度，还是在从显存搬数据的速度。prefill 通常是算力受限，batch 小的 decode 通常是带宽受限。" },
              { term: "MFU（model FLOPs utilization）", def: "Model FLOPs Utilization：实际完成的有效运算占 GPU 峰值算力的比例，衡量 GPU 被用得有多满。" },
              { term: "精度：FP32、FP16、BF16", en: "precision (FP32 / FP16 / BF16)", where: "c3", def: "每个数分别占 4、2、2 个字节。BF16 的指数位和 FP32 一样多，表示范围大、不容易溢出，训练和推理都常用。估算权重显存：参数量 × 每个数的字节数，70B 模型用 BF16 约 140 GB。" },
              { term: "MQA 与 GQA（multi-query / grouped-query attention）", where: "c2", def: "多查询注意力、分组查询注意力：多个 query 头共用同一组 K、V。MQA 是所有头共用一组，GQA 是分组共用。KV cache 成倍缩小，质量几乎不变。LLaMA 2 70B 和 LLaMA 3 都用 GQA。" },
              { term: "MLA（multi-head latent attention）", where: "c3", def: "DeepSeek-V2、V3 用的注意力：把每个 token 的 K、V 压缩成一个很短的潜在向量（latent）存进 KV cache，用的时候再还原，KV cache 比 GQA 还小。" },
              { term: "ISL 与 OSL（input / output sequence length）", where: "c3", def: "输入、输出序列的 token 数，压测时用来描述负载：ISL 决定 prefill 的工作量，OSL 决定 decode 要走多少步。" },
              { term: "端到端延迟（E2E latency）", en: "end-to-end (E2E) latency", where: "c3", def: "从发出请求到收完最后一个 token 的总时间，大约等于 TTFT + TPOT × (输出 token 数 − 1)。" },
              { term: "A100 与 H100", where: "c3", def: "NVIDIA 的两代数据中心 GPU：A100 是 Ampere 架构，H100 是 Hopper 架构。H100 SXM 的 BF16 稠密算力约 989 TFLOPS，显存 80 GB，带宽约 3.35 TB/s。" },
            ],
          },
          {
            title: "推理引擎：批处理、显存与缓存",
            terms: [
              { term: "推理引擎（inference engine）", where: "c7", def: "负责把模型在 GPU 上高效跑起来的软件：管请求调度、批处理、KV cache 显存和 GPU kernel。常见的有 vLLM、SGLang、TensorRT-LLM。" },
              { term: "vLLM", where: "c5", def: "最流行的开源推理引擎之一，PagedAttention 就出自它的论文，也支持 continuous batching、前缀缓存等。" },
              { term: "SGLang", where: "c6", def: "另一个主流开源推理引擎，以 RadixAttention 前缀缓存和高效的调度著称。" },
              { term: "static batching（静态批处理）", where: "c4", def: "凑齐一批请求一起跑，要等这批里最长的那个生成完，整批才结束，下一批才能开始。短请求跑完后只能干等。" },
              { term: "continuous batching（连续批处理）", where: "c4", def: "也叫 iteration-level scheduling（来自 Orca 论文）：每生成一步就重新组一次 batch，跑完的请求立刻离开，新请求立刻加入，GPU 不再空等，吞吐大幅提高。" },
              { term: "chunked prefill（分块 prefill）", where: "c4", def: "把长 prompt 的 prefill 切成小块，和其他请求的 decode 放在同一批里一起跑，避免一个很长的 prompt 卡住所有人的输出。" },
              { term: "PagedAttention", where: "c5", def: "借鉴操作系统的分页：把 KV cache 切成固定大小的块（block），用到了才分配，用一张 block table 记录每个请求的第几块放在显存的哪里，几乎消除了显存碎片。" },
              { term: "内部碎片与外部碎片（internal / external fragmentation）", where: "c5", def: "内部碎片是分配了却没用上的空间，外部碎片是空闲空间被切得太零碎、凑不出一整块。按最大长度给每个请求预留连续显存时，两种碎片都很严重。" },
              { term: "抢占（preemption）：swap 与 recompute", where: "c5", def: "显存不够时先暂停一些请求。swap 是把它的 KV cache 挪到 CPU 内存，之后再搬回来；recompute 是直接丢掉，恢复时重新做一遍 prefill。" },
              { term: "前缀缓存（prefix caching）", where: "c6", def: "多个请求开头相同时（比如同一段 system prompt），直接复用已经算好的那段 KV cache，跳过重复的 prefill，省下算力，TTFT 也更短。" },
              { term: "RadixAttention", where: "c6", def: "SGLang 的前缀缓存：用基数树（压缩过的字典树）索引所有缓存过的 token 序列，自动找到最长的公共前缀，显存不够时按 LRU 淘汰。" },
              { term: "prompt caching", where: "c6", def: "API 层面的前缀缓存（Anthropic、OpenAI 都有）：命中缓存的输入 token 计费更便宜，首 token 也更快。" },
              { term: "cache-aware 路由（cache-aware routing）", where: "c6", def: "有多个副本时，把请求优先发给已经缓存了它前缀的那个副本，提高缓存命中率。" },
            ],
          },
          {
            title: "加速与分布式",
            terms: [
              { term: "量化（quantization）", where: "c8", def: "用更少的位数存权重（有时也包括激活值和 KV cache），比如从 16 位降到 8 位或 4 位。省显存、读得更快，代价是一点精度。" },
              { term: "FP8、INT8、INT4", where: "c8", def: "分别是 8 位浮点、8 位整数、4 位整数格式。H100 原生支持 FP8 计算。" },
              { term: "GPTQ 与 AWQ（activation-aware weight quantization）", abbr: "AWQ", where: "c8", def: "两种常用的训练后、只量化权重的方法。GPTQ 逐列量化，并调整还没量化的权重来补偿误差；AWQ 根据激活值的大小找出少数重要的权重通道，量化前先把它们放大来保护。" },
              { term: "投机解码（speculative decoding）", where: "c8", def: "先用一个小的草稿模型连续猜几个 token，再让大模型一次前向同时验证，猜对的全部收下。输出的概率分布和只用大模型完全一样，但大模型的 decode 步数变少了。" },
              { term: "GPU kernel 与 CUDA", where: "c8", def: "kernel 是在 GPU 上执行的一个函数，比如一次矩阵乘法或一次注意力计算，通常用 NVIDIA 的 CUDA 编写。把几步合进一个 kernel（kernel fusion）能减少显存读写。" },
              { term: "FlashAttention", where: "c8", def: "一种注意力的 GPU kernel：把 Q、K、V 分块（tiling）放进 GPU 片上很快的 SRAM 里算，不把完整的 T×T 注意力矩阵写回显存。结果和普通注意力完全一样，但显存读写少得多，更快也更省显存。" },
              { term: "张量并行（tensor parallelism，TP）", where: "c9", def: "把每一层的权重矩阵切开放到多张卡上，每张卡算一部分，再用 all-reduce 汇总。每层都要通信，适合一台机器内用 NVLink 高速互联的卡。" },
              { term: "流水线并行（pipeline parallelism，PP）", where: "c9", def: "按层切分：不同的卡负责不同的层，数据像流水线一样依次经过。通信少，但卡之间会互相等待，出现空闲（气泡）。" },
              { term: "MoE（mixture of experts，混合专家）", where: "c9", def: "把 FFN 换成很多个“专家”网络，每个 token 只交给路由器选出的少数几个专家处理。总参数很多，但每个 token 的计算量小。DeepSeek-V3、Mixtral 都是 MoE。" },
              { term: "专家并行（expert parallelism，EP）", where: "c9", def: "MoE 模型的并行方式：不同的专家放在不同的卡上，每个 token 被路由到哪个专家，就发到那张卡上计算。" },
              { term: "all-reduce", where: "c9", def: "一种集合通信：每张卡各有一份部分结果，通信后每张卡都得到所有部分加起来的总和。NVIDIA 的 NCCL 库负责实现。" },
              { term: "PD 分离（prefill / decode disaggregation）", where: "c9", def: "把 prefill 和 decode 放到不同的 GPU 组上，互不干扰、可以各自扩缩容；prefill 算好的 KV cache 再传给 decode 节点。代表系统有 DistServe、Mooncake。" },
              { term: "multi-token prediction 与 Medusa", where: "p3", def: "一次前向就预测后面好几个 token。Medusa 在模型最后多加几个预测头，分别猜第 2、第 3 … 个 token，再像投机解码那样由模型验证，猜对的一次收下。" },
            ],
          },
          {
            title: "平台与生产",
            terms: [
              { term: "SLO（service level objective，服务水平目标）", where: "c11", def: "对服务质量的量化目标，比如“P99 TTFT 小于 1 秒”。容量规划和告警都围绕它来定。" },
              { term: "P50 与 P99（percentile，分位数）", where: "c11", def: "延迟的分位数：50% 或 99% 的请求比这个值快。P99 反映最慢那一小部分请求的体验，也就是尾延迟。" },
              { term: "队列深度与 KV 利用率（queue depth / KV cache utilization）", where: "c11", def: "推理服务最关键的两个负载指标：有多少请求在排队，KV cache 显存用掉了多少。比 GPU 利用率更能说明服务还能不能接更多请求。" },
              { term: "冷启动（cold start）", where: "c10", def: "新副本从启动到能接请求的时间，主要花在拉取镜像和把几十到上百 GB 的权重加载进显存上，往往要好几分钟，所以扩容要提前。" },
              { term: "LoRA（low-rank adaptation）", where: "c10", def: "一种省资源的微调方法：冻结原来的权重，只训练两个很小的低秩矩阵，加到原权重上。部署时一份基础模型可以同时挂很多个 LoRA 适配器，服务不同的客户。" },
              { term: "推理网关（inference gateway）：llm-d、NVIDIA Dynamo 等", where: "c10", def: "在 K8s 上部署推理服务的开源方案，核心是在负载均衡这一层感知推理特有的状态，比如每个副本的排队长度、缓存了哪些前缀，再决定把请求发到哪里。" },
              { term: "OpenAI 兼容 API（OpenAI-compatible API）", where: "c12", def: "和 OpenAI 相同的接口格式，比如 `/v1/chat/completions`。vLLM、SGLang 都提供，客户端不用改代码就能切换后端。" },
              { term: "SSE 流式输出（Server-Sent Events）", where: "c12", def: "服务器通过一个一直不关的 HTTP 响应持续往客户端推送数据。LLM 每生成一个或几个 token 就推一次，用户不用等整段生成完。" },
              { term: "按 token 限流（token-based rate limiting）", where: "c12", def: "不同 LLM 请求的成本差别很大，所以按 token 数（输入加输出）而不是按请求数来限流和计费。" },
              { term: "eval（evaluation，评测）", where: "c13", def: "用一组固定的测试题自动衡量模型的输出质量，比如对比量化前后答对率有没有下降。" },
              { term: "RAG（retrieval-augmented generation，检索增强生成）", where: "c17", def: "先从文档库里检索出和问题相关的内容，拼进 prompt，再让模型回答，让模型能用上训练时没见过的知识。" },
              { term: "RSP（Responsible Scaling Policy）", where: "c19", def: "Anthropic 的负责任扩展政策：按模型能力划分安全等级（ASL），能力越强，要求的安全措施越严格。面试 Anthropic 时常会聊到。" },
            ],
          },
        ],
      },
    ],
  },
];
