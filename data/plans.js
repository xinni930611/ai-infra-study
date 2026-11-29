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
        practice: {
          title: "用自己写的 micrograd 训练一个小网络",
          minutes: 60,
          intro: "跟着视频写完代码后再做这个练习。",
          steps: [
            "用视频里的 4 个小样本训练 MLP，画出 loss 随迭代次数的曲线。",
            "学习率分别取 0.001、0.05、0.5，各跑 50 步，比较 loss 的变化，写下“太小”和“太大”分别会怎样。",
            "故意去掉梯度清零那一行，观察 loss 会出现什么现象，并解释原因。",
            "数一数你的 MLP 一共有多少个参数，和 3Blue1Brown 网络的 13,002 个比一比。",
          ],
        },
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
        practice: {
          title: "改造 makemore 的 MLP",
          minutes: 45,
          intro: "在跟着视频写好的 MLP 版本上做实验。",
          steps: [
            "把 embedding 维度从 2 改成 10，记录 train / dev loss 的变化。",
            "把上下文长度从 3 个字符改成 5 个，再记录一次。",
            "根据 train 与 dev loss 的差距，判断每次修改后是欠拟合还是过拟合，写下理由。",
            "数一数模型的参数量，其中 embedding 表占多少？",
          ],
        },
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
            why: "主讲人就是写 RNN 那篇经典博客和 min-char-rnn 的 Karpathy。课上逐行讲解了本周期练习要跑的 min-char-rnn，还讲了梯度消失和爆炸的原因。LSTM 的部分讲得比较快，接着看下面 StatQuest 的视频补上。",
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
        practice: {
          title: "读懂并跑通 min-char-rnn",
          minutes: 90,
          intro:
            "Karpathy 用约 110 行 numpy 写的字符级 RNN 语言模型（GitHub Gist：karpathy/min-char-rnn.py），只依赖 numpy，CPU 就能跑。",
          steps: [
            "下载 min-char-rnn.py（https://gist.github.com/karpathy/d4dee566867f8291f086），准备一个几十 KB 的英文文本作为 input.txt，运行并观察生成的文本怎样随训练变好。",
            "逐行加注释，找到隐藏状态更新的那一行 `hs[t] = np.tanh(...)`，对照 CS231n 第 10 讲里 Karpathy 逐行讲解 min-char-rnn 的那一段。",
            "回答：`seq_length = 25` 是什么意思？为什么训练时只“展开”固定的步数？",
            "回答：为什么这个前向循环没法在时间维度上并行？",
            "回答：`hidden_size = 100` 时，不管读了多少字符，模型的“记忆”一共是多少个数？和 C3 将要计算的 KV cache 对比一下。",
          ],
          answer: [
            "seq_length = 25：每次只把 RNN 展开 25 步做前向和反向传播（截断的反向传播），隐藏状态在相邻片段之间延续。展开越长，占用的内存越多，梯度也越难传回去。",
            "并行：hs[t] 依赖 hs[t−1]，必须等上一步算完才能算这一步，所以时间维度上只能串行。C1 会看到 Transformer 如何一次处理所有位置。",
            "记忆：始终是 100 个数（隐藏状态向量），与读了多少字符无关。Transformer 为每个 token 都保留 K / V 向量，KV cache 随序列长度线性增长——这正是推理时显存压力的来源。",
          ],
        },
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
        practice: {
          title: "画出一个请求的完整生命周期",
          minutes: 60,
          intro: "纸笔或 Excalidraw 都可以，重点是自己能讲清楚。",
          steps: [
            "以一个 chat 请求“用一句话解释什么是 KV cache”为例，画出从 HTTP 请求进入到流式返回的全过程。",
            "必须包含：tokenize → embedding → N 层 Transformer（attention + MLP）→ logits → sampling → detokenize → 流式返回。",
            "标出哪一段属于 prefill、哪一段属于 decode，循环发生在哪里，有哪些停止条件。",
            "在图上圈出：哪些计算在每生成一个 token 时都被重复做了？（为 C2 做铺垫）",
          ],
        },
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
                a: "每一步都对整个（裁剪后的）序列做完整前向，却只取最后一个位置的 logits（logits[:, -1, :]）来采样。前面位置的计算每一步都在重复——这正是本周期练习要用 KV cache 消除的浪费。",
              },
              {
                q: "照这种写法，生成第 t 个 token 的计算量大约与什么成正比？加了 KV cache 之后呢？",
                a: "无缓存时每一步都对全部 t 个 token 做前向：线性层 O(t)，attention O(t²)；生成 n 个 token 累计约为线性层 O(n²)、attention O(n³)。有缓存后每一步只处理 1 个新 token：线性层 O(1)，attention O(t)；累计约为线性层 O(n)、attention O(n²)。",
              },
            ],
          },
          {
            type: "视频",
            title: "LLaMA explained: KV-Cache, Rotary Positional Embedding, RMS Norm, Grouped Query Attention, SwiGLU",
            source: "Umar Jamil",
            url: "https://www.youtube.com/watch?v=Mn_9W1nCFLo&t=2422s",
            minutes: 15,
            scope: "只看 40:22 到 54:00 讲 KV cache 的一段，约 14 分钟。链接会从 40:22 开始播放。前面的 RMSNorm、旋转位置编码和后面的 GQA、SwiGLU 暂时不用看，GQA 在 C3 会学到。",
            why: "用一步步展开的矩阵图讲清 KV cache 省掉了哪些重复计算，以及为什么只缓存 K 和 V。",
            selfTest: [
              {
                q: "不加缓存时，生成第 4 个 token 的那一步里，哪些计算是重复的？",
                a: "4 个 token 都要重新算 Q、K、V，得到 4 × 4 的注意力矩阵和 4 个输出，但只用得到最后一个位置的输出。前 3 行的点积在前几步就已经算过了。",
              },
              {
                q: "为什么只缓存 K 和 V，不缓存 Q？",
                a: "因为有 causal mask，每个 token 只和它之前的 token 交互，旧 token 的结果不会再变。新的一步只需要新 token 那一行，也就是用新 token 的 q 去乘全部历史的 K，再对全部历史的 V 加权求和。旧 token 的 q 以后再也用不到，所以不用存。",
              },
              {
                q: "用了 KV cache 之后，每一步 attention 的矩阵形状变成什么？",
                a: "q 是 1 × d，缓存的 K 是 t × d，点积得到 1 × t 的分数，再乘 t × d 的 V，只得到新 token 的一个输出。新 token 的 k、v 追加进缓存，留给下一步用。",
              },
            ],
          },
          {
            type: "视频",
            title: "Build A Reasoning Model From Scratch 2: Loading a Base Model, Text Generation, and KV Caching",
            source: "Sebastian Raschka",
            url: "https://www.youtube.com/watch?v=BJua0yjO5dk&t=4474s",
            minutes: 15,
            scope: "只看 1:14:34 到 1:24:31，约 10 分钟，讲 KV cache 的原理、怎样改生成代码和测速。链接会从 1:14:34 开始播放。有兴趣再看 1:30:33 到 1:35:32，对比 KV cache 和 torch.compile 叠加的效果。前面加载 Qwen3、逐个 token 生成的部分可以快速浏览。",
            why: "《Understanding and Coding the KV Cache in LLMs from Scratch》作者本人边写代码边讲，和本周期练习要改的地方一一对应。",
            selfTest: [
              {
                q: "给生成函数加上 KV cache 时，改了哪几处？",
                a: "按层数初始化缓存，Qwen3 有 28 层，每一层各存一份 K、V。每个新请求开始前清空缓存。第一步把整个 prompt 输入一次，也就是 prefill。之后每一步只把新生成的那一个 token 输入模型，其余的从缓存里读。",
              },
              {
                q: "不加缓存时，为什么生成越往后越慢？加了以后呢？",
                a: "不加缓存时，每一步都要把越来越长的全部文本重新输入一遍，attention 的计算量随长度增长。加了缓存以后，每一步只处理一个新 token，只剩新 token 的 q 和所有缓存 k 的点积随长度增长，速度基本稳定。",
              },
              {
                q: "作者在 CPU 上测到多大的加速？他说这份实现在哪方面不是最优的？",
                a: "从每秒约 5 个 token 提升到约 29 个，再加上 torch.compile 还能再快将近一倍。这份实现为了在 CPU、Mac（MPS）和 CUDA 上都能跑，没有专门针对 GPU 优化，他另外准备了一份更复杂的优化版本。",
              },
            ],
          },
          {
            type: "文章",
            title: "Understanding and Coding the KV Cache in LLMs from Scratch",
            source: "Sebastian Raschka",
            url: "https://magazine.sebastianraschka.com/p/coding-the-kv-cache-in-llms",
            minutes: 45,
            optional: true,
            scope: "上面视频的文字版，代码基于 GPT-2。重点看代码改动，包括缓存 K / V、位置偏移、何时清空缓存。",
            why: "比视频多讲了 KV cache 的代价，以及新 token 的位置编码要从哪里接着算。",
            selfTest: [
              {
                q: "文中列出的 KV cache 的代价有哪些？",
                a: "代码更复杂；显存占用增加（这是作者最初没把它放进书里的主要原因）；而且不能用于训练。",
              },
              {
                q: "加入 KV cache 时，模型的前向逻辑需要改哪几处？",
                a: "缓存每一层的 K / V，每次只为新 token 计算 K / V 并拼接到缓存后面；记录当前位置，让新 token 拿到正确的位置嵌入（不是从 0 开始）；开始新的生成前清空（reset）缓存。",
              },
              {
                q: "作者在小模型上测到多大的加速？他说这份实现在哪方面没有优化？",
                a: "124M 参数的模型、200 个 token，在 CPU 上约 5 倍加速。这份实现以可读性为主，每一步都拼接张量；要在 GPU 上跑得快，需要预先分配缓存张量，而不是反复拼接。",
              },
            ],
          },
          {
            type: "文章",
            title: "KV Cache from scratch in nanoVLM",
            source: "Hugging Face",
            url: "https://huggingface.co/blog/kv-cache",
            minutes: 25,
            optional: true,
            scope: "换一个代码库再看一遍同一件事。精读 Where Redundancy Creeps In、How KV Caching Fixes It，以及 Prefill vs Decode in the Generation Loop。",
            why: "附带真实的加速数据，并把 prefill 和 decode 在生成循环里的分工写得很清楚。",
            selfTest: [
              {
                q: "文中说的“冗余”具体在哪里？",
                a: "每生成一个新 token，都要把之前所有 token 的 K、V 重新算一遍，而它们其实没有变化。",
              },
              {
                q: "为什么只缓存 K 和 V，不缓存 Q？",
                a: "由于 causal mask，旧 token 的结果不再变化；新 token 只需要用它自己的 Q 去查询所有历史 K / V。旧 token 的 Q 在后续步骤里再也不会被用到，所以无需保存。",
              },
              {
                q: "nanoVLM 加入 KV cache 时改动了哪三个部分？有了缓存后 prefill 和 decode 各做什么？",
                a: "改了 attention 模块（接收并更新 KV cache）、语言模型（逐层跟踪各自的缓存）、生成循环（区分 prefill 和 decode）。prefill 用完整 prompt 做一次前向，填满各层缓存；decode 每一步只输入一个新 token，把它的 K / V 追加进缓存，用它的 Q 对全部缓存做 attention。",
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
            scope: "看 KVCache 类（prefill / advance / reset）和 Engine.generate 的生成循环。",
            why: "Karpathy 的完整小型 ChatGPT 实现，engine.py 就是一个极简推理引擎的雏形。",
            selfTest: [
              {
                q: "KVCache.prefill(other) 是做什么用的？为什么这样设计？",
                a: "把另一个缓存里已有的 K / V 复制进来。Engine 先用 batch = 1 对 prompt 做一次 prefill，再把这份缓存复制给 num_samples 行并行采样——prompt 只需计算一次。",
              },
              {
                q: "KVCache 为什么要预先按最大长度分配张量，再用 advance() 移动位置？",
                a: "避免每一步都拼接、重新分配张量（Raschka 文中提到的未优化之处）：缓存一次分配好，每一步只往对应位置写入，再推进位置计数。",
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
        ],
        practice: {
          title: "给玩具 GPT 加上 KV cache 并测速",
          minutes: 90,
          intro: "测速不依赖模型训练得好不好，少训练几步也可以。",
          steps: [
            "实现 `generate_with_cache`：先对 prompt 做一次 prefill，之后每一步只输入 1 个新 token，复用缓存的 K / V。",
            "正确性：在 greedy 解码下，与无缓存版本逐 token 输出完全一致。",
            "测速：总长度（prompt + 生成）分别取 64、128、256，记录两种方式的总耗时，以及“每个 token 耗时随位置的变化”。",
            "思考并写下：生成长度超过 block_size 时，有缓存的版本应该怎么处理（截断？滑动窗口？报错？），各有什么代价。",
          ],
        },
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
                q: "TTFT 主要由哪个阶段决定？课上建议 prefill 和生成分别用什么样的 batch？",
                a: "TTFT 基本就是 prefill 的时间。prefill 用较小的 batch，让第一个 token 更快出来。生成阶段用较大的 batch，提高吞吐。",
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
                q: "如果把上下文从 4K 提到 32K，本周期练习 (c) 的并发数变成多少？给出至少两种缓解方法。",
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
            scope: "只查 Table 3（模型结构超参数），练习要用。",
            why: "一手数据来源，养成从论文 / 配置文件取参数的习惯。",
            selfTest: [
              {
                q: "从 Table 3 读出 8B、70B、405B 的层数和 KV 头数，算出它们每个 token 的 KV cache 大小（BF16，head_dim 都是 128）。",
                a: "8B：32 层、8 个 KV 头 → 2 × 32 × 8 × 128 × 2 B = 128 KiB。70B：80 层 → 320 KiB。405B：126 层 → 504 KiB。三者 KV 头都是 8：模型大了约 50 倍，每 token 的 KV cache 只大了约 4 倍。",
              },
            ],
          },
        ],
        practice: {
          title: "估算练习：用 8×H100 部署 Llama 3 70B",
          minutes: 60,
          intro:
            "已知：Llama 3 70B 为 80 层、hidden 8192、64 个 query 头、8 个 KV 头（GQA）、head_dim 128，权重 BF16。H100 SXM：80 GB 显存，带宽约 3.35 TB/s，BF16 稠密算力约 989 TFLOPS。先自己算，再展开参考答案对照。",
          steps: [
            "(a) 每个 token 的 KV cache 占多少字节？",
            "(b) 8 卡张量并行时，权重占多少显存？预留 10% 给激活和框架开销后，还剩多少给 KV cache？",
            "(c) 每个请求按 4K（4096 token）上下文算，最多能同时服务多少请求？",
            "(d) 如果模型不用 GQA（KV 头 = 64），(c) 的答案变成多少？",
            "(e) batch = 1 时，decode 每个 token 的理论最低延迟是多少？（只考虑读权重）",
            "(f) 增大 batch 时，大约在多大的 batch 下，decode 会从带宽受限变成计算受限？",
          ],
          answer: [
            "(a) 2 × 80 × 8 × 128 × 2 B = 327,680 B ≈ 320 KiB / token。",
            "(b) 权重 ≈ 70B × 2 B = 140 GB；总显存 640 GB × 90% = 576 GB；留给 KV ≈ 576 − 140 = 436 GB。",
            "(c) 每个请求 4096 × 327,680 B ≈ 1.34 GB → 436 / 1.34 ≈ 325 个并发（理论上限，实际还受调度和碎片影响）。",
            "(d) KV 头变为 8 倍 → 每个请求 ≈ 10.7 GB → 只剩约 40 个并发。",
            "(e) 每一步都要读一遍 140 GB 权重；8 卡总带宽 ≈ 26.8 TB/s → 140 / 26,800 s ≈ 5.2 ms / token（约 190 token/s 上限）。实际还要加上 KV 读取、卡间通信和 kernel 开销。",
            "(f) 每一步计算量 ≈ 2 × 参数量 × batch（FLOPs），读取量 ≈ 2 × 参数量（字节）→ arithmetic intensity ≈ batch。H100 的算力 / 带宽比 ≈ 989 / 3.35 ≈ 295 → batch 约 300 时转为计算受限。实践中通常更早被 KV 显存或延迟 SLO 卡住。",
          ],
        },
      },

      // ---------------------------------------------------------------- C4–C9
      {
        id: "c4",
        phase: "engine",
        title: "批处理与调度",
        ready: false,
        goal: "理解推理引擎如何把多个请求组成 batch，以及 continuous batching 为什么是现代推理引擎的标配。",
        outline: [
          "Orca 论文：iteration-level scheduling",
          "static / dynamic / continuous batching 的区别",
          "chunked prefill：长 prompt 如何不阻塞 decode",
          "LLM Inference Handbook 对应章节",
        ],
        deliverable: "用 Python 写一个 continuous batching 调度模拟器（用假模型代替真模型）。",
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
        ready: false,
        goal: "理解 KV cache 的显存碎片问题，以及 PagedAttention 如何借鉴操作系统的分页思想解决它。",
        outline: [
          "vLLM PagedAttention 论文：block table",
          "显存碎片：内部碎片与外部碎片",
          "请求抢占：swap 与 recompute",
        ],
        deliverable: "给 C4 的模拟器加上分页 KV 分配器和抢占机制。",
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
        ready: false,
        goal: "理解多个请求如何共享相同前缀的 KV cache，以及它对路由策略的影响。",
        outline: [
          "SGLang RadixAttention",
          "API 层的 prompt caching（Anthropic / OpenAI）",
          "cache-aware 路由",
        ],
        deliverable: "给模拟器加上前缀缓存，统计命中率。",
      },
      {
        id: "c7",
        phase: "engine",
        title: "动手部署与压测",
        ready: false,
        goal: "第一次在真实 GPU 上跑推理引擎，用数据验证前面学到的理论。",
        outline: [
          "租一张 GPU 跑 vLLM 或 SGLang（8B 模型）",
          "测 TTFT / TPOT / 吞吐随并发的变化",
          "开关 prefix cache、chunked prefill 做对比",
        ],
        deliverable: "一页压测报告 + 曲线图。",
      },
      {
        id: "c8",
        phase: "engine",
        title: "加速技术",
        ready: false,
        goal: "掌握主流推理加速技术的原理和取舍，做到面试时能讲清楚“什么时候用、代价是什么”。",
        outline: [
          "量化：FP8 / INT4、AWQ / GPTQ",
          "speculative decoding",
          "FlashAttention",
        ],
        deliverable: "一张 trade-off 速查表。",
      },
      {
        id: "c9",
        phase: "engine",
        title: "分布式推理",
        ready: false,
        goal: "理解大模型如何跨多卡、多机部署，以及 prefill / decode 分离这一主流架构。",
        outline: [
          "张量并行 / 流水线并行 / 专家并行（TP / PP / EP）与 MoE 服务",
          "PD 分离：DistServe、Mooncake",
          "DeepSeek 推理系统概述",
        ],
        deliverable: "画出 PD 分离架构图，讲清楚什么时候值得做、什么时候不划算。",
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
        deliverable: "一份推理平台架构设计文档。",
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
        deliverable: "为 C10 的设计补上 SLO 和告警方案。",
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
        deliverable: "能跑通的 v1。",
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
        deliverable: "GitHub 仓库，README 里附压测数据。",
      },

      // ---------------------------------------------------------------- C14–C20
      {
        id: "c14",
        phase: "interview",
        title: "实战编码 ①",
        ready: false,
        goal: "适应“逐步加需求”的编码面试形式。",
        outline: ["KV + TTL", "限流器", "银行系统", "每题限时 90 分钟"],
        deliverable: "3 道题完整通过全部测试。",
      },
      {
        id: "c15",
        phase: "interview",
        title: "实战编码 ② + 算法",
        ready: false,
        goal: "补齐并发题，并对前面刷过的算法题做一次限时复盘（Google DeepMind / Meta 会考算法题）。",
        outline: ["并发爬虫", "事件聚合", "算法题限时复盘：重做前面卡住过的题，每题 25 分钟"],
        deliverable: "并发题 2 道 + 错题限时重做。",
      },
      {
        id: "c16",
        phase: "interview",
        title: "系统设计 ①：推理类",
        ready: false,
        goal: "用前面学到的知识回答 AI 公司特有的系统设计题。",
        outline: ["LLM 推理 API", "多租户按 token 限流与计费", "GPU 调度"],
        deliverable: "每题 45 分钟口述并录音复盘。",
      },
      {
        id: "c17",
        phase: "interview",
        title: "系统设计 ②：通用类",
        ready: false,
        goal: "巩固常规后端系统设计题，这是你的强项，重点在表达。",
        outline: ["webhook", "job queue / DLQ", "分布式缓存", "RAG 服务"],
        deliverable: "每题 45 分钟口述并录音复盘。",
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
        deliverable: "30 个问题的口头答案。",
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
        deliverable: "简历 + 故事稿。",
      },
      {
        id: "c20",
        phase: "interview",
        title: "模拟面试与投递",
        ready: false,
        goal: "实战检验，正式投递。",
        outline: ["mock 面试", "找内推", "投出第一批申请"],
        deliverable: "投出申请。",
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
            scope: "视频约 1 小时 55 分钟，配合下面“动手产出”里的练习一起做：先自己写，卡住了再放视频看答案。",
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
