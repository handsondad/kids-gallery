import type { Work } from "../../work/types.ts";

const work: Work = {
  id: "paper-bridge",
  title: "桥",
  about: "在幼儿园和姥爷一起做的小桥，彩纸条用胶带贴在白纸上。",
  said: "这个是桥，每个桥可以连起来，变成一个循环的桥",
  intro: "我和姥爷做了桥。彩纸条一条接一条，连起来变成一个圈，是循环的桥！",
  heard: true,
  when: { date: "2026-12-18", label: "幼儿园做的" },
  kind: "craft",
  medium: "彩纸 + 胶带",
  by: ["nian", "laoye"],
  photo: "photo.jpg",
  alt: "白纸上贴着蓝、黄、绿、浅黄、粉的彩纸条，用白胶带固定",
};

export default work;
