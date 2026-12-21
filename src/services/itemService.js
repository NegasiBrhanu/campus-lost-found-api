let items = [
    {
        id: 1,
        name: "Black Backpack",
        description: "Black backpack containing a blue notebook and two pens",
        location: "Main Library",
        type: "lost",
        status: "open",
        dateReported: "2026-12-15"
    },
    {
        id: 2,
        name: "Student ID Card",
        description: "University student ID card belonging to a third-year student",
        location: "Engineering Building",
        type: "found",
        status: "open",
        dateReported: "2026-12-16"
    },
    {
        id: 3,
        name: "USB-C Charger",
        description: "White 65W laptop charger",
        location: "Computer Laboratory",
        type: "found",
        status: "claimed",
        dateReported: "2026-12-17"
    },
    {
        id: 4,
        name: "House Keys",
        description: "Three silver keys attached to a small blue keychain",
        location: "University Cafeteria",
        type: "lost",
        status: "open",
        dateReported: "2026-12-18"
    },
    {
        id: 5,
        name: "Black Notebook",
        description: "A black notebook containing handwritten lecture notes",
        location: "Lecture Hall 2",
        type: "found",
        status: "open",
        dateReported: "2026-12-19"
    },
    {
        id: 6,
        name: "Wireless Earbuds",
        description: "White wireless earbuds inside a small charging case",
        location: "Student Recreation Center",
        type: "lost",
        status: "open",
        dateReported: "2026-12-20"
    }
];

let nextItemId = Math.max(...items.map(item => item.id)) + 1;
// 1. Get all items
function getAllItems() {
    return items;
}
// 2. Get one item by ID
function getItemById(id) {
    return items.find(item => item.id === id);
}
// 3. Add a new item
function addItem(itemData) {
    const newItem = {
        id: nextItemId++,
        name: itemData.name,
        description: itemData.description,
        location: itemData.location,
        type: itemData.type,
        status: "open",
        dateReported: new Date().toISOString().split("T")[0]
    };
    items.push(newItem);
    return newItem;
}
// 4. Filter items
function getItemsByFilter(filters) {
    return items.filter(item => {
        const matchesType =
            !filters.type || item.type === filters.type;

        const matchesStatus =
            !filters.status || item.status === filters.status;

        return matchesType && matchesStatus;
    });
}
// 5. Update an item
function updateItem(id, itemData) {
    const item = getItemById(id);
    if (!item) {
        return undefined;
    }
    item.name = itemData.name ?? item.name;
    item.description = itemData.description ?? item.description;
    item.location = itemData.location ?? item.location;
    item.type = itemData.type ?? item.type;

    return item;
}
// 6. Delete an item
function deleteItem(id) {
    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        return undefined;
    }
    const deletedItem = items.splice(index, 1);
    return deletedItem[0];
}
// 7. Claim an item
function claimItem(id) {
    const item = getItemById(id);

    if (!item) {
        return undefined;
    }
    if (item.status === "claimed") {
        return null;
    }
    item.status = "claimed";
    return item;
}
export {
    getAllItems,
    getItemById,
    addItem,
    getItemsByFilter,
    updateItem,
    deleteItem,
    claimItem
};
