import { arraySidebar } from "vuepress-theme-hope";

export const dev = arraySidebar([
    {
        text: "杂谈",
        icon: "/performance.svg",
        prefix: "other/",
        collapsible: false,
        children: [
            "1-remote-debug.md",
            "2-performance-optimization.md",
            "3-config-ssh-clone.md",
            "4-mapstruct.md",
            "5-idea-integration-asprof.md",
            "7-config-access-token-clone.md",
        ],
    }
]);