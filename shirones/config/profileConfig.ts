import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "@/utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
    avatar: "/images/avatar.jpg",
    name: "Yujingsea",
    bio: "记录技术、学习与生活。",
    links: [{ name: "GitHub", icon: "fa7-brands:github", url: "https://github.com/yujingsea" }],
});
