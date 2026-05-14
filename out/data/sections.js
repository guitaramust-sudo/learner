import { themes } from "../themes.js";
export const Sections = [
    {
        name: "Computer Science & Networking",
        themes: [
            {
                id: "networking",
                count: 45,
                name: "Networking & Security",
                color: themes.common,
                items: getItemLoader("networking"),
            },
        ],
    },
];
function getItemLoader(name) {
    let dataCache = { items: [], success: false };
    return async function () {
        if (dataCache.success)
            return dataCache;
        try {
            const { data } = await import("./" + name + ".js");
            dataCache.items = data;
            dataCache.success = true;
        }
        catch { }
        return dataCache;
    };
}
// checkItems()
async function checkItems() {
    console.warn("checkItems enabled");
    for (const section of Sections) {
        for (const theme of section.themes) {
            let r = true;
            let id = 0;
            const { items } = await theme.items();
            for (const item of items) {
                const c = items.filter((v) => v.id == item.id).length == 1;
                if (!c) {
                    r = false;
                    id = item.id;
                }
            }
            if (!r)
                console.error(`Same ids in ${theme.id}: ${id}`);
            if (items.length != theme.count)
                console.error(`Wrong count in ${theme.id}, correct: ${items.length}`);
        }
    }
}
