import { defineClientConfig } from "vuepress/client";
import { defineComponent, h, onMounted, onUnmounted, ref } from "vue";

// 评论组件（Waline）只在接近视口时才挂载，避免文章页进入时立即发起跨域请求与加载评论脚本
export default defineClientConfig({
  enhance({ app }) {
    const CommentService = app.component("CommentService");

    if (!CommentService) return;

    app.component(
      "CommentService",
      defineComponent({
        name: "LazyCommentService",
        inheritAttrs: false,
        setup(_props, { attrs }) {
          const placeholder = ref<HTMLElement | null>(null);
          const visible = ref(false);
          let observer: IntersectionObserver | undefined;

          onMounted(() => {
            if (!("IntersectionObserver" in window)) {
              visible.value = true;
              return;
            }

            observer = new IntersectionObserver(
              (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                  visible.value = true;
                  observer?.disconnect();
                }
              },
              { rootMargin: "600px 0px" }
            );

            if (placeholder.value) observer.observe(placeholder.value);
          });

          onUnmounted(() => observer?.disconnect());

          return () =>
            h("div", { ref: placeholder, class: "comment-lazy" }, [
              visible.value ? h(CommentService, attrs) : null,
            ]);
        },
      })
    );
  },
});
