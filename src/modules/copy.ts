export async function copyAuthorTitle() {
    const zp = Zotero.getActiveZoteroPane();
    if (!zp) return;

    const raw = await zp.getSelectedItems();
    const items = raw.filter((i: any) => i.isRegularItem());
    if (!items.length) {
        const win = Zotero.getMainWindow(); // ✅ 传入 Window，而不是 null
        await Zotero.alert(win, "提示", "请先在中间列表选中条目");
        return;
    }

    const namesOf = (item: any) => {

        // 如果只看一作
        // const cs = (item.getCreators ? item.getCreators() : (item.creators || [])).slice(0, 1);
        const cs = item.getCreators ? item.getCreators() : (item.creators || []);
        return cs
            .map((c: any) =>
                c.lastName
                    ? (c.firstName ? c.firstName + " " : "") + c.lastName
                    : c.name || ""
            )
            .filter(Boolean)
            .join(", ");
    };

    const titleOf = (item: any) =>
        item.getField ? item.getField("title") : item.title;

    const lines = items.map((it: any) => `${namesOf(it)} — ${titleOf(it)}`);
    const txt = lines.join("\n");

    // ✅ 官方 Utilities API，跨 macOS/Linux 都可用，类型也通过
    await Zotero.Utilities.Internal.copyTextToClipboard(txt);

    // 可选：提示已复制
    // const win = Zotero.getMainWindow();
    // await Zotero.alert(win, "已复制到剪贴板", `${items.length} 条`);
}