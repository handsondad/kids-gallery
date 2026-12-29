import type { Work } from "../../work/types.ts";

const work: Work = {
  id: "decorated-tree",
  title: "我做的一棵树",
  about: "小念和姥爷用颜料拓印、剪贴，做出一棵有很多装饰的树。",
  said: "一颗树，树上还有很多装饰",
  // intro: "用小念的口吻介绍，≤60 字；念给他听过再 npm run voice",
  // heard: true, // 小念听过 intro、点头了
  // 做出来的那天，首页时间绳按这个排
  when: { date: "2026-12-29" },
  kind: "craft",
  medium: "颜料拓印、剪贴",
  by: ["nian", "laoye"],
  photo: "photo.jpg",
  alt: "黑色纸上有一棵树，周围点缀着红、白、绿色的颜料拓印",
};

export default work;
