import type { I18nConfig } from "@/types/i18nConfig.ts";
import { withUserConfig } from "@/utils/config-overlay.ts";

export const i18nConfig: I18nConfig = withUserConfig("i18n", {
	zh_CN: {
		moments: "瞬间",
		momentsBanner: "随手记下生活里的小事。",
		momentsCount: "条瞬间",
		momentsCounts: "条瞬间",
		momentsNoResults: "暂无相关瞬间",
		gamesBanner: "从天际的雪山到泰拉瑞亚的地底。",
		gamesStatusWishlist: "收藏",
		friendsBanner: "去朋友的博客逛逛。",
	},
});
