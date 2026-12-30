// 数据模型
const state = {
  activeCategoryIndex: 0,
  totalCount: 0,
  categories: [
    {
      id: "c1",
      name: "注意！",
      emoji: "📢",
      dishes: [
        {
          name: "注意！不可贪心！想一下能不能吃！",
          img: "⚠️",
          tag: "店规",
          tagType: "rare",
          desc: "大厨会尽力完成，但保留因懒取消的权利 🫡",
          isRule: true,
          count: 0,
        },
      ],
    },
    {
      id: "c2",
      name: "喝的",
      emoji: "🧋",
      dishes: [
        {
          name: "奶茶",
          img: "images/milktea.png?v=2",
          tag: "热门",
          tagType: "hot",
          desc: "瑞幸/霸王茶姬/茶百道/喜茶/雪王随你选，备注口味甜度",
          count: 0,
        },
        {
          name: "西瓜冰",
          img: "🍉",
          tag: "夏日必备",
          tagType: "hot",
          count: 0,
        },
        {
          name: "冰沙",
          img: "🍧",
          tag: "热门",
          tagType: "hot",
          desc: "听说黄瓜味的很好吃哦",
          count: 0,
        },
        {
          name: "尖叫",
          img: "images/drink/jjblue.png?v=2",
          tag: "挤着喝",
          tagType: "new",
          desc: "备注颜色",
          count: 0,
        },
        {
          name: "营养快线",
          img: "images/drink/yykx.png?v=2",
          tag: "酸奶饮料",
          tagType: "free",
          desc: "备注口味",
          count: 0,
        },
        {
          name: "其他",
          img: "✨",
          tag: "自定义",
          tagType: "free",
          desc: "想喝点别的？备注说明",
          count: 0,
        },
      ],
    },
    {
      id: "c3",
      name: "路边摊",
      emoji: "🍢",
      dishes: [
        {
          name: "淀粉肠 / 花刀肠",
          img: "images/sossage.png?v=2",
          tag: "香",
          tagType: "hot",
          desc: "世界上最大的超市特有",
          count: 0,
        },
        {
          name: "麻辣烫基础套餐",
          img: "",
          tag: "必点",
          tagType: "hot",
          desc: "有别的想加的备注上",
          count: 0,
        },
        {
          name: "香辣烤面筋",
          img: "🍢",
          tag: "深夜灵魂",
          tagType: "hot",
          desc: "可能没那么想吃吧",
          count: 0,
        },
        {
          name: "糖醋铁板烧",
          img: "images/tbs.png?v=2",
          tag: "独家",
          tagType: "love",
          desc: "宝藏小店",
          count: 0,
        },
        {
          name: "烤冷面",
          img: "🍱",
          tag: "东北味儿",
          tagType: "love",
          desc: "我俩还是一起去买吧",
          count: 0,
        },
        {
          name: "其他",
          img: "✨",
          tag: "自定义",
          tagType: "free",
          desc: "想吃点别的？备注说明",
          count: 0,
        },
      ],
    },
    {
      id: "c4",
      name: "快餐",
      emoji: "🍔",
      dishes: [
        {
          name: "McDonald's",
          img: "🍟",
          tag: "神圣",
          tagType: "hot",
          desc: "我钟意食牡丹楼",
          count: 0,
        },
        {
          name: "Taco / 塔克星",
          img: "🌮",
          tag: "新品",
          tagType: "new",
          desc: "Taco Tuesday!",
          count: 0,
        },
        {
          name: "KFC",
          img: "🍗",
          tag: "疯四限定",
          tagType: "hot",
          desc: "不用V我50",
          count: 0,
        },
        {
          name: "其他",
          img: "✨",
          tag: "自定义",
          tagType: "free",
          desc: "想吃点别的？备注说明",
          count: 0,
        },
      ],
    },
    {
      id: "c5",
      name: "甜点",
      emoji: "🎂",
      dishes: [
        {
          name: "蛋糕",
          img: "🎂",
          tag: "随时可点",
          tagType: "love",
          desc: "想吃蛋糕需要什么理由呢",
          count: 0,
        },
        {
          name: "滨寿司",
          img: "🍣",
          tag: "漂亮饭",
          tagType: "love",
          desc: "不要再错过排队了！",
          count: 0,
        },
        {
          name: "零食大礼包",
          img: "🍩",
          tag: "上新",
          tagType: "new",
          desc: "超市自选，推着购物车跟你走",
          count: 0,
        },
        {
          name: "其他",
          img: "✨",
          tag: "自定义",
          tagType: "free",
          desc: "想吃点别的？备注说明",
          count: 0,
        },
      ],
    },
    {
      id: "c6",
      name: "仓鼠局",
      emoji: "🐹",
      dishes: [
        {
          name: "带鸡蛋出门遛弯",
          img: "🐹",
          tag: "专属",
          tagType: "love",
          desc: "带鸡蛋出来晒太阳啃草皮",
          count: 0,
        },
        {
          name: "给鸡蛋加餐",
          img: "🥗",
          tag: "营养套餐",
          tagType: "new",
          desc: "帮你去买仓鼠零食/粮食",
          count: 0,
        },
        {
          name: "鸡蛋专属写真",
          img: "📸",
          tag: "限定",
          tagType: "rare",
          desc: "谁说我拍照不好看！",
          count: 0,
        },
        {
          name: "其他",
          img: "✨",
          tag: "自定义",
          tagType: "free",
          desc: "其他关于鸡蛋的需求？",
          count: 0,
        },
      ],
    },
    {
      id: "c7",
      name: "游戏局",
      emoji: "🎮",
      dishes: [
        {
          name: "打王者",
          img: "👑",
          tag: "开黑",
          tagType: "hot",
          desc: "全程配合，你carry我辅助，输了不甩锅，我保证！",
          count: 0,
        },
        {
          name: "打蛋仔派对",
          img: "🥚",
          tag: "最爱",
          tagType: "love",
          desc: "小红保驾护航，输了算我炸单",
          count: 0,
        },
        {
          name: "瓦",
          img: "images/valorant.png?v=2",
          tag: "随缘",
          tagType: "love",
          desc: "fps界的低山臭水来了",
          count: 0,
        },
        {
          name: "双人成行",
          img: "images/ittakestwo.png?v=2",
          tag: "随缘",
          tagType: "love",
          desc: "哪有打不过怪美甲的啊",
          count: 0,
        },
        {
          name: "随便玩你选",
          img: "🎲",
          tag: "自由点",
          tagType: "free",
          desc: "你说玩什么就玩什么，永远奉陪",
          count: 0,
        },
      ],
    },
    {
      id: "c8",
      name: "约会局",
      emoji: "🌅",
      dishes: [
        {
          name: "湖边坐着发呆",
          img: "🌊",
          tag: "情侣套餐",
          tagType: "love",
          desc: "挑眉emoji",
          count: 0,
        },
        {
          name: "逛街（背包服务）",
          img: "🛍️",
          tag: "体力活",
          tagType: "hot",
          desc: "在我手上试妆ba",
          count: 0,
        },
        {
          name: "陪你看电影",
          img: "🎬",
          tag: "限时",
          tagType: "new",
          desc: "看电影有点暧昧了",
          count: 0,
        },
        {
          name: "拼豆",
          img: "images/pindou.png?v=2",
          tag: "创意",
          tagType: "new",
          desc: "一个屋子一待就是一天",
          count: 0,
        },
        {
          name: "夜晚散步",
          img: "🌙",
          tag: "浪漫",
          tagType: "love",
          desc: "这项有点多余",
          count: 0,
        },
        {
          name: "接放学",
          img: "images/qinzi.png?v=2",
          tag: "亲子",
          tagType: "love",
          desc: "别的小孩儿放学都有人接",
          count: 0,
        },
        {
          name: "其他",
          img: "✨",
          tag: "自定义",
          tagType: "free",
          desc: "有别的约会计划？",
          count: 0,
        },
      ],
    },
    {
      id: "c9",
      name: "充电局",
      emoji: "📚",
      dishes: [
        {
          name: "一起自习",
          img: "📖",
          tag: "高效",
          tagType: "free",
          desc: "",
          count: 0,
        },
        {
          name: "不开心",
          img: "images/sad.png?v=2",
          tag: "emo",
          tagType: "rare",
          desc: "找我聊天吧",
          count: 0,
        },
        {
          name: "生气了，需要哄",
          img: "💆",
          tag: "呵护",
          tagType: "love",
          desc: "想咬人的来",
          count: 0,
        },
        { name: "需要静一静", img: "images/quiet.png?v=2", count: 0 },
        {
          name: "其他",
          img: "✨",
          tag: "自定义",
          tagType: "free",
          desc: "有别的充电方式？",
          count: 0,
        },
      ],
    },
    {
      id: "c10",
      name: "其他",
      emoji: "⚠️",
      dishes: [
        {
          name: "骚扰大厨",
          img: "✨",
          tag: "自定义",
          tagType: "free",
          desc: "有别的需求？在这里备注说明吧",
          count: 0,
        },
      ],
    },
  ],
};
const $ = (s) => document.querySelector(s),
  box = $("dialog"),
  body = $("#bodyBox");
const cats = state.categories.slice(1),
  dishes = cats.flatMap((c) => c.dishes);
let current = cats[0],
  timer;
function el(tag, text, parent, click) {
  const e = document.createElement(tag);
  e.textContent = text;
  if (click) e.onclick = click;
  parent.append(e);
  return e;
}
function toast(msg) {
  const o = $("output");
  (box.open ? box : document.body).append(o);
  o.hidden = false;
  o.textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(() => (o.hidden = true), 2400);
}
function read(key) {
  try {
    const a = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(a)) return a;
  } catch {}
  return [];
}
function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
const selected = () => dishes.filter((d) => d.count);
const total = () => selected().reduce((a, d) => a + d.count, 0);
for (const item of read("ivyDraft")) {
  const d = dishes[item?.index];
  if (
    d &&
    Number.isInteger(item.count) &&
    item.count > 0 &&
    total() + item.count <= 3
  ) {
    d.count = item.count;
    d.remark = String(item.remark || "");
  }
}
function modal(title) {
  $("#titleBox").textContent = title;
  body.replaceChildren();
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}
$("#closeBox").onclick = () => box.close();
function pop(e) {
  e.classList.remove("pop");
  void e.offsetWidth;
  e.classList.add("pop");
}
const letters = [
  "鸡蛋把小心心送给你啦 ♡",
  "今天也很想见你。",
  "偷偷告诉你，大厨最喜欢的是你。",
  "本店的拥抱不限量，随时来领。",
  "要不要牵着手去散个步？",
];
let letter = 0;
$("#pet").onclick = () => {
  pop($("#pet"));
  toast(letters[letter++ % letters.length]);
};
function changed() {
  render();
  if (
    !save(
      "ivyDraft",
      selected().map((d) => ({
        index: dishes.indexOf(d),
        count: d.count,
        remark: d.remark,
      })),
    )
  )
    toast("浏览器无法保存草稿");
  pop($("#pet"));
}
function step(d, parent, reviewing = false) {
  const wrap = el("div", "", parent);
  wrap.className = "step";
  function adjust(n) {
    if (n > 0 && total() >= 3) return toast("最多选 3 件，先减一件吧");
    d.count += n;
    if (!d.count) d.remark = "";
    changed();
    if (reviewing) total() ? review() : box.close();
  }
  if (d.count) {
    el("button", "−", wrap, () => adjust(-1)).ariaLabel = "减少" + d.name;
    el("span", d.count, wrap);
  }
  el("button", "+", wrap, () =>
    d.tag === "自定义" && !d.count ? edit(d) : adjust(1),
  ).ariaLabel = "增加" + d.name;
}
function render() {
  const menu = $("#menu");
  menu.replaceChildren();
  $("#heading").textContent = current.name + " · " + current.dishes.length;
  for (const d of current.dishes) {
    const card = el("article", "", menu),
      info = el("button", "", card, () => edit(d));
    const fig = el("figure", "", info);
    if (d.img.startsWith("images/")) {
      const img = el("img", "", fig);
      img.alt = "";
      img.src = d.img;
      img.onerror = () => (fig.textContent = current.emoji);
    } else fig.textContent = d.img || "🍲";
    const label = el("span", "", info);
    el("strong", d.name, label);
    el(
      "em",
      d.remark ? "备注：" + d.remark : d.desc || d.tag || "点击写备注",
      label,
    );
    step(d, card);
  }
  $("#summary").textContent = "已选  " + total() + " / 3 件";
  $("#review").disabled = !total();
}
for (const c of cats) {
  const btn = el("button", c.name, $("nav"), () => {
    $("nav .active").className = "";
    btn.className = "active";
    current = c;
    render();
    btn.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  if (c === current) btn.className = "active";
}
function edit(d, back = false, random = false) {
  modal((random ? "抽到了 · " : "") + d.name);
  el("p", d.desc || "有什么想告诉大厨的？", body);
  const input = el("input", "", body);
  input.maxLength = 100;
  input.value = d.remark || "";
  input.placeholder =
    d.tag === "自定义" ? "写下你的心愿" : "备注口味、时间等（选填）";
  el("button", d.count ? "保存备注" : "加入心愿单", body, () => {
    if (!d.count && total() >= 3) return toast("最多选 3 件，先减一件吧");
    if (d.tag === "自定义" && !input.value.trim())
      return toast("先写下你的心愿吧");
    d.remark = input.value.trim();
    d.count ||= 1;
    changed();
    back ? review() : box.close();
  }).className = "primary";
  if (random) el("button", "换一个", body, draw);
}
function draw() {
  if (total() >= 3) return toast("心愿单已满啦");
  const pool = dishes.filter((d) => !d.count && d.tag !== "自定义");
  edit(pool[Math.floor(Math.random() * pool.length)], false, true);
  pop(box);
}
$("#luck").onclick = draw;
const line = (d) =>
  d.name +
  " × " +
  d.count +
  (d.remark && d.remark !== "无备注" ? "（" + d.remark + "）" : "");
function share(items) {
  modal("给大厨的心愿单");
  el("p", "复制后发给大厨，才算送达哦。", body);
  const area = el(
    "textarea",
    "蛋蛋今天想要 ♡\n" + items.map(line).join("\n"),
    body,
  );
  area.readOnly = true;
  el("button", "复制心愿单", body, async () => {
    try {
      await navigator.clipboard.writeText(area.value);
      toast("已复制，快去发给大厨吧");
    } catch {
      area.select();
      toast("请长按选中的文字复制");
    }
  }).className = "primary";
}
function review() {
  modal("我的心愿单");
  for (const d of selected()) {
    const row = el("div", "", body);
    row.className = "row";
    const btn = el("button", d.name, row, () => edit(d, true));
    el("em", d.remark || "写备注 ✎", btn);
    step(d, row, true);
  }
  el("p", "大厨会尽力完成，但保留因懒取消的权利。", body);
  el("button", "保存并生成分享文字", body, () => {
    const items = selected().map((d) => ({
      name:
        d.name === "其他"
          ? cats.find((c) => c.dishes.includes(d)).name + " · 其他"
          : d.name,
      count: d.count,
      remark: d.remark,
    }));
    const order = { id: Date.now(), time: new Date().toLocaleString(), items };
    const ok = save("orderHistory", [order, ...read("orderHistory")]);
    if (ok) {
      selected().forEach((d) => {
        d.count = 0;
        d.remark = "";
      });
      changed();
    }
    share(items);
    if (!ok) el("p", "保存失败，已保留当前选择。", body);
  }).className = "primary";
  el("button", "清空心愿单", body, () => {
    if (confirm("清空这次选择和备注？")) {
      selected().forEach((d) => {
        d.count = 0;
        d.remark = "";
      });
      box.close();
      changed();
    }
  });
}
$("#review").onclick = review;
function historyList() {
  modal("历史订单");
  const list = read("orderHistory");
  el(
    "p",
    list.length
      ? "仅保存在本机浏览器，记录不代表已送达。"
      : "还没有订单，去挑一个心愿吧。",
    body,
  );
  for (const order of list) {
    if (!Array.isArray(order?.items)) continue;
    const row = el("div", "", body);
    row.className = "row";
    const b = el("button", order.time, row, () => share(order.items));
    el("em", order.items.map(line).join("、"), b);
    el("button", "删除", row, () => {
      if (confirm("删除这条记录？"))
        save(
          "orderHistory",
          list.filter((x) => x !== order),
        )
          ? historyList()
          : toast("删除失败");
    });
  }
  if (list.length)
    el("button", "清空历史", body, () => {
      if (confirm("删除所有历史订单？"))
        save("orderHistory", []) ? historyList() : toast("删除失败");
    });
}
$("#past").onclick = historyList;
render();
